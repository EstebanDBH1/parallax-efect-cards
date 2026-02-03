import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { projects } from './constants';
import { Card } from './components/Card';
import SmoothScroll from './components/SmoothScroll';
import { Menu, Code2 } from 'lucide-react';

export default function App() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <SmoothScroll>
      <div className="bg-neutral-950 min-h-[200vh] text-white selection:bg-white/20 selection:text-white">
        
        {/* Header / Nav */}
        <nav className="fixed top-0 left-0 w-full px-8 md:px-12 py-8 flex justify-between items-center z-50 mix-blend-difference text-white">
          <div className="flex items-center gap-2">
            <span className="font-bold tracking-tighter text-xl">ioskon.sahu.com</span>
          </div>
          <button className="flex flex-col gap-1.5 p-2 hover:opacity-70 transition-opacity group">
             <div className="w-8 h-[2px] bg-white group-hover:w-6 transition-all"></div>
             <div className="w-8 h-[2px] bg-white"></div>
             <div className="w-8 h-[2px] bg-white group-hover:w-4 transition-all self-end"></div>
          </button>
        </nav>

        {/* Hero Section */}
        <header className="h-[80vh] flex flex-col justify-center px-8 md:px-20 max-w-7xl mx-auto">
           <div className="opacity-0 animate-[fadeIn_1s_ease-out_forwards]">
            <h1 className="text-6xl md:text-[8rem] font-sans font-bold leading-[0.9] tracking-tighter mb-8">
                Selected <br /> Work
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
                A showcase of projects that blend technical complexity with aesthetic precision.
            </p>
           </div>
        </header>

        {/* Parallax Stack Section */}
        <main ref={container} className="relative mt-[10vh]">
          {projects.map((project, i) => {
            // Refined scale calculation for a tighter stack
            const targetScale = 1 - ((projects.length - 1 - i) * 0.05);
            
            // The range determines at what point in the scroll this specific card is "active"
            const rangeStart = i * (1 / projects.length);
            const rangeEnd = 1;

            return (
              <Card
                key={i}
                i={i}
                project={project}
                progress={scrollYProgress}
                range={[rangeStart, rangeEnd]}
                targetScale={targetScale}
              />
            );
          })}
        </main>
        
        {/* Footer */}
        <footer className="h-[70vh] bg-neutral-900 text-white flex flex-col items-center justify-center relative z-20 overflow-hidden">
            <p className="uppercase tracking-widest mb-6 text-sm font-bold text-neutral-500">Get in touch</p>
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-12 text-center">Let's work <br/> together.</h2>
            <div className="flex gap-4">
                <a href="#" className="px-8 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300">
                    hello@example.com
                </a>
            </div>
        </footer>

      </div>
      
      {/* Simple global styles for animations */}
      <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </SmoothScroll>
  );
}