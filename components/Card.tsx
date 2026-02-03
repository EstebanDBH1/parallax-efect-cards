import React, { useRef } from 'react';
import { motion, useTransform, useScroll, MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CardProps } from '../types';

export const Card: React.FC<CardProps> = ({ i, project, progress, range, targetScale }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  // Scale animation: The card scales down as it moves up (leaving the view)
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const cardScale = useTransform(progress, range, [1, targetScale]);
  
  // Filter/Opacity animation for depth
  // As the next card comes in, this card gets darker/faded
  // Note: We animate 'progress' which comes from the parent's scroll
  // The range logic ensures we only animate when THIS card is the active one being covered.
  
  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div
        style={{
          scale: cardScale,
          backgroundColor: project.color,
          top: `calc(-10vh + ${i * 25}px)`, // Stacking offset
        }}
        className="relative flex flex-col relative rounded-3xl w-[90%] md:w-[1000px] h-[75vh] md:h-[650px] overflow-hidden shadow-2xl origin-top border border-white/10"
      >
        <div className="flex flex-col md:flex-row h-full p-8 md:p-12 gap-8 md:gap-12">
            
            {/* Left Column: Index + Title + Description */}
            <div className="flex flex-col justify-between w-full md:w-[45%] h-full z-10">
                {/* Index Top Left */}
                <div className="flex items-center gap-3 opacity-40">
                    <div className="text-sm font-bold tracking-widest uppercase">Project</div>
                    <div className="h-[1px] w-8 bg-white/50"></div>
                    <div className="text-sm font-mono">0{i + 1} / 04</div>
                </div>

                {/* Main Content Bottom Left */}
                <div className="flex flex-col gap-6 md:gap-8">
                    <h2 className="text-5xl md:text-7xl font-sans font-semibold tracking-tighter leading-[0.9] text-white">
                        {project.title}
                    </h2>
                    
                    <p className="text-base text-white/70 leading-relaxed font-light">
                        {project.description}
                    </p>

                    <a 
                        href={project.link} 
                        className="group flex items-center gap-3 text-white transition-colors mt-2 w-fit"
                    >
                        <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <ArrowUpRight className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-bold tracking-widest uppercase opacity-80 group-hover:opacity-100">
                            Visit Site
                        </span>
                    </a>
                </div>
            </div>

            {/* Right Column: Categories + Image */}
            <div className="flex flex-col w-full md:w-[55%] h-full gap-6">
                
                {/* Header Info (Category & Tags) */}
                <div className="flex flex-col gap-4 items-start md:items-start pl-2">
                    <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/50">
                        {project.category}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, idx) => (
                            <span 
                                key={idx} 
                                className="px-3 py-1 rounded-full border border-white/20 text-xs font-medium text-white/80 uppercase tracking-wide bg-white/5"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Image Container */}
                <div className="relative flex-1 rounded-2xl overflow-hidden bg-black/20 w-full mt-2">
                    <motion.div
                        style={{ scale: imageScale }}
                        className="w-full h-full"
                    >
                        <img
                            src={project.src}
                            alt={project.title}
                            className="w-full h-full object-cover opacity-90 transition-opacity duration-500 hover:opacity-100"
                        />
                    </motion.div>
                </div>
            </div>

        </div>
      </motion.div>
    </div>
  );
};