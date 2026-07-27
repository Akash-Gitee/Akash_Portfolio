import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Project } from '../types';
import { Github, Linkedin, Mail, ArrowDown, ExternalLink, FileText } from 'lucide-react';

const projects: Project[] = [
  {
    id: 1,
    title: "Custom WebGL Editor",
    description: "A proprietary real-time 3D rendering engine and editor built from scratch. Features a complete PBR pipeline, GLTF 2.0 parsing, and a hierarchical scene graph system.",
    tags: ["WebGL", "TypeScript", "PBR", "GLTF", "GLSL"],
    link: "https://akashwebgl.vercel.app/",
    video: "/Video Project.mp4"
  },
  {
    id: 2,
    title: "Interactive WebGL Orb",
    description: "A professional-grade real-time 3D orb editor with custom WebGL shaders and interactive PBR material controls.",
    tags: ["WebGL", "GLSL", "PBR", "Interactive UI"],
    link: "https://lumina-sphere.vercel.app",
    video: "/LuminaSphere.mp4"
  },
  {
    id: 3,
    title: "Animated 3D Mesh",
    description: "A sleek Three.js visualization featuring an animated icosahedron with procedural shader effects.",
    tags: ["Three.js", "GLSL", "Animation", "3D Mesh"],
    link: "https://akash-threejs.vercel.app/",
    video: "/Icosahedron.mp4"
  },
];

interface UIProps {
  accentColor: string;
  toggleAccent?: () => void;
}

const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className, id }) => (
  <section id={id} className={`min-h-screen w-full flex flex-col justify-center px-6 md:px-20 relative z-10 ${className}`}>
    {children}
  </section>
);

export const Hero: React.FC<UIProps> = ({ accentColor }) => {
  return (
    <Section id="hero">
      <div className="relative z-10 select-none pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-inter text-sm md:text-base tracking-[0.3em] uppercase opacity-70 mb-4 drop-shadow-lg"
        >
          Chennai, India
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-grotesk text-6xl md:text-9xl font-bold leading-tight mix-blend-difference drop-shadow-2xl"
        >
          AKASH V
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-grotesk text-3xl md:text-5xl font-light text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 drop-shadow-xl"
          style={{ filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}
        >
          Graphics Engineer
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 max-w-lg"
        >
          <div className="bg-black/40 backdrop-blur-xl p-6 rounded-sm border-l-2 border-white/10 shadow-2xl">
            <p className="font-inter text-gray-300 leading-relaxed text-sm md:text-base drop-shadow-md">
              Graphics Engineer specializing in performance-focused WebGL & WebGPU rendering systems.
              I build production-grade graphics engines, custom shader pipelines, and low-level system designs.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <ArrowDown className="w-6 h-6 animate-bounce text-gray-500" />
      </motion.div>
    </Section>
  );
};

export const About: React.FC<UIProps> = ({ accentColor }) => {
  return (
    <Section id="about" className="items-start md:items-end text-left">
      <div className="max-w-2xl bg-black/40 backdrop-blur-lg p-8 md:p-12 rounded-sm border-l-2 md:border-l-0 md:border-r-2 border-white/10 shadow-2xl pointer-events-auto">
        <h3 className="font-grotesk text-4xl mb-6 text-white drop-shadow-lg">Graphics Systems Architect</h3>
        <p className="font-inter text-gray-300 mb-6 leading-loose text-lg drop-shadow-md">
          I am a Graphics Engineer with <span style={{ color: accentColor, transition: 'color 0.5s ease', textShadow: `0 0 15px ${accentColor}` }}>3 years of experience</span> specializing in real-time rendering and browser-based 3D graphics. With a background in Mathematics from Loyola College, I architect custom rendering engines and GPU-optimized pipelines. Currently, I am a Software Developer at Hexr Factory, where I build production-scale engine architectures using WebGL and WebGPU.
        </p>
        <p className="font-inter text-gray-400 leading-loose drop-shadow-md">
          My expertise spans shader programming in GLSL and WGSL, Physically Based Rendering (PBR), and real-time physics integration with NVIDIA PhysX and Rapier. I am dedicated to pushing the boundaries of web-based 3D, delivering modular graphics systems that solve low-level performance challenges and bridge the gap between technical precision and visual excellence.
        </p>
        <div className="mt-10">
          <h4 className="font-grotesk text-sm font-bold mb-4 text-white/30 uppercase tracking-[0.2em]">Skills</h4>
          <div className="flex gap-4 flex-wrap">
            {['WebGL', 'WebGPU', 'GLSL/WGSL', 'Three.js', 'TypeScript', 'JavaScript', 'PhysX/Rapier', 'PBR', 'Lighting Models', 'HDRI Mapping', 'Scene Graphs', 'GLTF/GLB', 'AutoCAD', 'BIM'].map(tech => (
              <span key={tech} className="text-xs font-inter tracking-widest border border-white/20 px-3 py-1 rounded-full uppercase text-gray-400 hover:text-white hover:border-white transition-colors cursor-default backdrop-blur-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export const Projects: React.FC<UIProps> = ({ accentColor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [xRange, setXRange] = React.useState(0);

  React.useLayoutEffect(() => {
    const updateRange = () => {
      if (contentRef.current) {
        const contentWidth = contentRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        // Extra padding so the last card doesn't get cut off
        setXRange(Math.max(0, contentWidth - viewportWidth + 80));
      }
    };

    // Delay so DOM is fully painted before measuring
    const timeout = setTimeout(updateRange, 100);
    window.addEventListener('resize', updateRange);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateRange);
    };
  }, []);

  // Scroll [0 → 0.95] drives cards from x=0 → x=-xRange
  const x = useTransform(scrollYProgress, [0, 0.95], [0, -xRange]);

  return (
    // Height = 100vh base + 150vh per project card → 550vh for 3 projects
    <div
      id="work"
      ref={containerRef}
      className="relative bg-transparent mb-20"
      style={{ height: `${100 + projects.length * 150}vh` }}
    >
      {/* Sticky viewport — stays pinned while user scrolls through the tall container */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

        {/* ── Section Title (horizontal, always fully visible) ── */}
        <div className="px-6 md:px-20 mb-6 select-none pointer-events-none">
          <motion.h3
            className="font-grotesk text-4xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent opacity-30 hover:opacity-100 transition-opacity duration-700 cursor-default"
            style={{
              backgroundImage: `linear-gradient(to right, #ffffff 40%, ${accentColor}cc 100%)`,
              filter: `drop-shadow(0 0 25px ${accentColor}30)`
            }}
          >
            ACTIVE PROJECTS
          </motion.h3>
        </div>

        {/* ── Horizontally animated cards row ── */}
        <motion.div
          ref={contentRef}
          style={{ x }}
          className="flex gap-8 md:gap-10 px-6 md:px-20 items-center w-max"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group relative w-[80vw] md:w-[35vw] shrink-0 h-[70vh] md:h-[80vh] bg-white/5 backdrop-blur-md border border-white/10 p-6 pb-10 flex flex-col gap-4 transition-all hover:bg-black/40 shadow-2xl pointer-events-auto cursor-default overflow-hidden rounded-xl"
              whileHover={{ scale: 1.02, borderColor: 'rgba(255,255,255,0.2)' }}
            >
              {/* Title + Number */}
              <div className="flex justify-between items-start shrink-0">
                <h4
                  className="font-grotesk text-3xl md:text-4xl font-bold drop-shadow-lg tracking-tight transition-colors duration-500"
                  style={{ color: accentColor, textShadow: `0 0 20px ${accentColor}40` }}
                >
                  {project.title}
                </h4>
                <div
                  className="text-xs font-bold font-grotesk text-white/30 mt-2 transition-colors duration-500 group-hover:text-white"
                  style={{ textShadow: `0 0 10px ${accentColor}50` }}
                >
                  {project.id.toString().padStart(2, '0')}
                </div>
              </div>

              {/* Video / Image Preview */}
              <div
                className="relative w-full flex-1 min-h-[180px] rounded-lg overflow-hidden border border-white/10 shadow-lg group-hover:border-white/30 transition-colors cursor-pointer"
                onClick={() => project.link && window.open(project.link, '_blank')}
              >
                {project.video ? (
                  <video autoPlay loop muted playsInline className="w-full h-full object-cover">
                    <source src={project.video} type="video/mp4" />
                  </video>
                ) : project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-black/50 flex items-center justify-center text-white/20 font-grotesk uppercase tracking-widest">
                    No Preview
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
              </div>

              {/* Description */}
              <div className="group/desc cursor-text">
                <p className="font-inter text-gray-400 text-sm leading-relaxed line-clamp-2 shrink-0 transition-all duration-500 group-hover/desc:text-white group-hover/desc:translate-x-1">
                  {project.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 shrink-0">
                {project.tags.slice(0, 4).map(tag => (
                  <span
                    key={tag}
                    className="text-[10px] font-inter uppercase tracking-widest text-gray-500 border border-white/10 px-3 py-1 rounded-full bg-white/5 transition-all duration-500 group-hover:border-white/60 group-hover:text-white group-hover:bg-white/10 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Live Demo Button */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto self-end px-4 py-2 bg-white/5 border border-white/10 text-white font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white/10 hover:text-white transition-all flex items-center gap-2 group/btn z-20"
                  style={{
                    boxShadow: `0 0 15px -5px ${accentColor}80`,
                    borderColor: `${accentColor}40`
                  }}
                >
                  <span style={{ textShadow: `0 0 8px ${accentColor}` }}>Live Demo</span>
                  <ExternalLink className="w-3 h-3 text-white/0 group-hover/btn:text-white transition-colors" />
                </a>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const experiences = [
  {
    role: "Software Developer – Immersive Web Graphics",
    company: "Hexr Factory Immersive Tech Pvt Ltd",
    period: "September 2023 – Present",
    location: "Chennai, Tamil Nadu, India",
    responsibilities: [
      "Architected and developed a production-grade custom 3D rendering engine for real-time web graphics using TypeScript, WebGL, and WebGPU.",
      "Designed modular shader systems in GLSL and WGSL supporting multiple light types, Physically Based Rendering (PBR), and optimized GPU data flow, reducing draw calls by 30%.",
      "Built a complete GLTF/GLB asset pipeline with PBR material support, reducing scene load time by 40% through asset compression and lazy loading.",
      "Implemented real-time lighting, camera control systems, and scene navigation for interactive 3D web applications.",
      "Integrated physics simulations using NVIDIA PhysX (WebAssembly) and Rapier to enable realistic object interactions and collision handling.",
      "Achieved consistent 60 FPS real-time rendering performance through GPU optimization, efficient buffer management, and render loop profiling.",
      "Collaborated with designers, frontend engineers, and product teams to deliver scalable and performance-focused 3D web graphics solutions for client projects."
    ]
  }
];

export const Experience: React.FC<UIProps> = ({ accentColor }) => {
  return (
    <Section id="experience" className="relative py-20">
      <div className="flex flex-col gap-10 max-w-5xl">
        <div className="flex items-center gap-6 mb-4 group select-none">
          <h3
            className="font-grotesk text-4xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent transition-all duration-700 origin-left opacity-30 hover:opacity-100 cursor-default"
            style={{
              backgroundImage: `linear-gradient(to bottom, #ffffff 30%, ${accentColor}cc 100%)`,
              filter: `drop-shadow(0 0 25px ${accentColor}40)`
            }}
          >
            EXPERIENCE
          </h3>
          <div
            className="h-[1px] flex-1 self-end mb-4 opacity-20 group-hover:opacity-50 transition-all duration-700"
            style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}
          />
        </div>

        <div className="relative pl-8 border-l border-white/10 ml-4 flex flex-col gap-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group/card transition-all duration-300 pointer-events-auto"
            >
              {/* Timeline Dot */}
              <div
                className="absolute -left-[41px] top-6 w-5 h-5 rounded-full border-2 border-white/20 z-20 group-hover/card:border-white transition-colors duration-300"
                style={{ backgroundColor: accentColor, boxShadow: `0 0 15px ${accentColor}` }}
              />

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl group-hover/card:bg-black/60 group-hover/card:border-white/30 transition-all duration-500 relative overflow-hidden group">
                {/* Accent left bar */}
                <div
                  className="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ backgroundColor: accentColor }}
                />

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-grotesk text-2xl md:text-3xl font-bold text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="font-inter text-lg opacity-80" style={{ color: accentColor }}>
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-grotesk text-xs tracking-widest uppercase text-white/40 mb-1">
                      {exp.period}
                    </p>
                    <p className="font-inter text-[10px] tracking-widest uppercase text-white/20">
                      {exp.location}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-col gap-4 relative z-10">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex gap-4 group/item">
                      <span className="text-white/20 mt-1.5 text-xs font-bold font-grotesk group-hover/item:text-white transition-colors">
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                      <p className="font-inter text-gray-400 text-sm md:text-base leading-relaxed group-hover/item:text-gray-200 transition-colors">
                        {resp}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export const Footer: React.FC<UIProps> = ({ accentColor }) => {
  return (
    <Section id="contact" className="items-center text-center">

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none z-0"
        style={{ backgroundColor: accentColor }}
      />

      <div className="relative z-10 p-10 md:p-16 rounded-[2rem] bg-black/40 backdrop-blur-2xl border border-white/10 shadow-2xl pointer-events-auto flex flex-col items-center max-w-4xl mx-6 transition-all duration-500 hover:border-white/20">

        <h2 className="font-grotesk text-4xl md:text-7xl font-bold mb-10 drop-shadow-2xl tracking-tight relative z-10">
          Let's build the <br className="md:hidden" />
          <span style={{ color: accentColor, transition: 'color 0.5s ease', textShadow: `0 0 35px ${accentColor}` }}>impossible</span>.
        </h2>

        <div className="flex flex-col md:flex-row gap-6 items-center mb-10">
          <div className="flex gap-4">
            <a href="https://github.com/Akash-Gitee" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 group">
              <Github className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a href="https://linkedin.com/in/akash-v-03958a277" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 group">
              <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=akashakash26857@gmail.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 group">
              <Mail className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>

          <a
            href="/Akash_CV.pdf"
            download
            className="px-6 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 group flex items-center gap-3 text-gray-400 hover:text-white"
          >
            <FileText className="w-5 h-5 transition-colors" />
            <span className="font-grotesk font-bold tracking-wider uppercase text-xs">Download Resume</span>
          </a>
        </div>

        <div className="text-gray-300 font-inter text-sm mb-8 flex flex-col items-center gap-2">
          <span>+91 9080464789</span>
          <span className="opacity-80 tracking-widest uppercase text-[10px]">Chennai, Tamil Nadu, India</span>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        <p className="font-inter text-xs text-gray-400 tracking-[0.2em] uppercase mb-3 drop-shadow-sm">
          © Coded by Akash V.
        </p>
      </div>
    </Section>
  );
};