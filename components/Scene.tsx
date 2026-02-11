import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import { Environment, Stars, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { SceneProps } from '../types';

// --- Shaders adapted for the new Orb component ---

const fragmentShader = `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uHover;
uniform vec3 uCursor;
uniform float uCursorActive;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

// Simplex 3D Noise 
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
  float n_ = 0.142857142857;
  vec3  ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );
  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
}

void main() {
  float noise = snoise(vNormal * (2.0 + uHover) + uTime * 0.3);
  
  // Mix colors based on noise
  vec3 color = mix(uColorA, uColorB, noise * 0.5 + 0.5);
  
  // Fresnel effect
  vec3 viewDir = normalize(cameraPosition - vNormal); 
  float fresnel = pow(1.0 - dot(viewDir, vNormal), 3.0);
  
  // Add hover glow
  color += uColorA * uHover * 0.2;
  
  // Cursor Interaction Glow
  float dist = distance(vPosition, uCursor);
  float cursorGlow = smoothstep(0.5, 0.0, dist) * uCursorActive;
  color += uColorA * cursorGlow * 0.6;
  
  // Final composite
  gl_FragColor = vec4(color + fresnel * 0.4, 1.0);
}
`;

const vertexShader = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
uniform float uTime;
uniform float uHover;
uniform vec3 uCursor;
uniform float uCursorActive;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  
  // Organic pulsation with hover intensity
  vec3 pos = position;
  float intensity = 0.08 + (uHover * 0.05);
  float pulse = sin(uTime * 0.8 + position.y * 3.0) * intensity;
  float wave = cos(uTime * 1.2 + position.x * 2.0) * (intensity * 0.6);
  
  // Cursor Distortion Effects
  float dist = distance(pos, uCursor);
  
  // Ripple effect
  float ripple = sin(dist * 12.0 - uTime * 5.0) * exp(-dist * 4.0) * 0.05 * uCursorActive;
  
  // Bulge/Warp towards cursor
  float warp = exp(-dist * 2.5) * 0.15 * uCursorActive;
  
  pos += normal * (pulse + wave + ripple + warp);
  
  vPosition = pos; // Pass local position to fragment for glow calculation

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const Orb: React.FC<SceneProps & { position: [number, number, number] }> = ({ wireframe, accentColor, toggleAccent, position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const [hovered, setHover] = useState(false);
  
  // Ref to track if cursor is over the orb for uniform smoothing
  const cursorActiveTarget = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(accentColor) },
      uColorB: { value: new THREE.Color('#1f2937') },
      uHover: { value: 0 },
      uCursor: { value: new THREE.Vector3() },
      uCursorActive: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      
      // Smooth hover transition
      materialRef.current.uniforms.uHover.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uHover.value,
        hovered ? 1 : 0,
        0.05
      );

      // Smooth cursor active transition
      materialRef.current.uniforms.uCursorActive.value = THREE.MathUtils.lerp(
        materialRef.current.uniforms.uCursorActive.value,
        cursorActiveTarget.current,
        0.1
      );
      
      // Smooth color transition
      const targetA = new THREE.Color(accentColor);
      const targetB = new THREE.Color('#1f2937');
      
      materialRef.current.uniforms.uColorA.value.lerp(targetA, 0.05);
      materialRef.current.uniforms.uColorB.value.lerp(targetB, 0.05);
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.z += 0.001;
      
      // Gentle organic float animation
      const t = state.clock.getElapsedTime();
      // Combine sine and cosine waves for a less robotic, more fluid motion
      const floatY = Math.sin(t * 0.5) * 0.15 + Math.cos(t * 0.3) * 0.05;
      meshRef.current.position.y = position[1] + floatY;
    }
  });

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (meshRef.current && materialRef.current) {
      // Convert world intersection point to local space
      const localPoint = meshRef.current.worldToLocal(e.point.clone());
      materialRef.current.uniforms.uCursor.value.copy(localPoint);
      cursorActiveTarget.current = 1;
    }
  };

  return (
    <group position={[position[0], 0, position[2]]}>
        <mesh
        ref={meshRef}
        onPointerOver={() => {
            setHover(true);
            cursorActiveTarget.current = 1;
            document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
            setHover(false);
            cursorActiveTarget.current = 0;
            document.body.style.cursor = 'auto';
        }}
        onPointerMove={handlePointerMove}
        onClick={(e) => {
            e.stopPropagation();
            toggleAccent();
        }}
        scale={2}
        >
        <icosahedronGeometry args={[1, 64]} />
        <shaderMaterial
            ref={materialRef}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            uniforms={uniforms}
            wireframe={wireframe}
            transparent={true}
            side={THREE.DoubleSide}
        />
        </mesh>
    </group>
  );
};

const Experience: React.FC<SceneProps> = (props) => {
  return (
    <>
      <color attach="background" args={['#050505']} />
      
      <Environment preset="city" environmentIntensity={0.4} />
      
      <ambientLight intensity={0.1} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00f0ff" />
      <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={1} color="#7000ff" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <Orb {...props} position={[0, 0, 0]} />

      <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.5} far={10} color="#000000" />
      
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial 
            color="#050505" 
            roughness={0.1} 
            metalness={0.8} 
        />
      </mesh>
    </>
  );
};

const Scene: React.FC<SceneProps> = (props) => {
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]} 
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <Experience {...props} />
      </Canvas>
    </div>
  );
};

export default Scene;