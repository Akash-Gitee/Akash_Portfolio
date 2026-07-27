import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { vertexShader, fragmentShader } from '../utils/shaders';
import { useApp } from '../context';
import { ColorPalette } from '../types';

const getColors = (palette: ColorPalette): [THREE.Color, THREE.Color] => {
  switch (palette) {
    case ColorPalette.CYAN:
      return [new THREE.Color('#00f2ea'), new THREE.Color('#1f2937')];
    case ColorPalette.VIOLET:
      return [new THREE.Color('#8b5cf6'), new THREE.Color('#2e1065')];
    case ColorPalette.GOLD:
      return [new THREE.Color('#fbbf24'), new THREE.Color('#451a03')];
    case ColorPalette.CRIMSON:
      return [new THREE.Color('#f43f5e'), new THREE.Color('#4c0519')];
    default:
      return [new THREE.Color('#00f2ea'), new THREE.Color('#1f2937')];
  }
};

const Orb: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { wireframe, palette, cyclePalette } = useApp();
  
  const [hovered, setHover] = React.useState(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color('#00f2ea') },
      uColorB: { value: new THREE.Color('#1f2937') },
      uHover: { value: 0 },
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
      
      // Smooth color transition
      const [targetA, targetB] = getColors(palette);
      materialRef.current.uniforms.uColorA.value.lerp(targetA, 0.05);
      materialRef.current.uniforms.uColorB.value.lerp(targetB, 0.05);
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.z += 0.001;
      
      // Gentle float
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => {
        setHover(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        cyclePalette();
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
  );
};

export default Orb;