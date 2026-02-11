import React, { useState } from 'react';
import Scene from './components/Scene';
import { Hero, About, Experience, Projects, Footer } from './components/UI';

const ACCENT_PALETTE = [
  '#00f0ff', // Cyan
  '#7000ff', // Violet
  '#ff003c', // Electric Red
  '#39ff14', // Neon Green
  '#fcee0a', // Cyber Yellow
];

function App() {
  const [accentIndex, setAccentIndex] = useState(0);

  const accentColor = ACCENT_PALETTE[accentIndex];

  const [isNavVisible, setIsNavVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        // Scrolling down & past top buffer -> Hide Nav
        setIsNavVisible(false);
      } else {
        // Scrolling up -> Show Nav
        setIsNavVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleAccent = () => {
    setAccentIndex((prev) => (prev + 1) % ACCENT_PALETTE.length);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-[#e0e0e0] selection:bg-white/20 selection:text-white">

      {/* 3D Background Layer */}
      <Scene
        wireframe={false}
        accentColor={accentColor}
        toggleAccent={toggleAccent}
      />

      {/* Cinematic Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[5] opacity-[0.03] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[5] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* UI Content Layer */}
      {/* Note: We keep z-index high to float above canvas, but pointer-events-none lets clicks pass through to the Orb */}
      <main className="relative z-10 w-full pointer-events-none">
        <Hero accentColor={accentColor} toggleAccent={toggleAccent} />
        <About accentColor={accentColor} toggleAccent={toggleAccent} />
        <Experience accentColor={accentColor} toggleAccent={toggleAccent} />
        <Projects accentColor={accentColor} toggleAccent={toggleAccent} />
        <Footer accentColor={accentColor} toggleAccent={toggleAccent} />
      </main>

      {/* Navigation - Fixed */}
      <nav
        className={`fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none mix-blend-difference text-white transition-transform duration-300 ${isNavVisible ? 'translate-y-0' : '-translate-y-full'}`}
      >
        <div className="flex gap-8 pointer-events-auto">
          {['ABOUT', 'EXPERIENCE', 'WORK', 'CONTACT'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace('work', 'work')}`}
              className="font-grotesk text-xs font-bold tracking-[0.2em] hover:opacity-50 transition-opacity cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                const id = item.toLowerCase().replace('work', 'work');
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {item}
            </a>
          ))}
        </div>
        <div className="pointer-events-auto">
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all" onClick={toggleAccent}>
            <div className="w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]" style={{ backgroundColor: accentColor, color: accentColor }}></div>
          </div>
        </div>
      </nav>

    </div>
  );
}

export default App;