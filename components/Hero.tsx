
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_TEXT, FEATURED_IDS } from '../constants';
import { ArrowDown, Cpu, Network, Box, ChevronRight } from 'lucide-react';

interface HeroProps {
  onEnter: () => void;
}

const Hero: React.FC<HeroProps> = ({ onEnter }) => {
  const [isNavigating, setIsNavigating] = useState(false);

  const handleSystemEntry = () => {
    setIsNavigating(true);
    setTimeout(() => {
        onEnter();
        setTimeout(() => {
            const el = document.getElementById(FEATURED_IDS[0]);
            if (el) {
                const offset = 80;
                const elementPosition = el.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }, 100);
        
        setTimeout(() => setIsNavigating(false), 600);
    }, 0);
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-neural/5 rounded-full blur-3xl mix-blend-screen animate-pulse" 
        />
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl mix-blend-screen" 
        />
      </div>

      <div className="z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
            <h2 className="text-lg md:text-xl font-mono text-slate-500 dark:text-neutral-500 tracking-[0.4em] uppercase">
                Vibhor Joshi
            </h2>
        </motion.div>

        <motion.div 
          className="mb-10 min-h-[120px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                {HERO_TEXT.headline}
            </h1>
        </motion.div>

        <motion.div 
            className="mx-auto w-fit mat-thin rounded-full px-5 py-2 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 text-slate-700 dark:text-neutral-300 text-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
        >
            <div className="flex items-center gap-2">
                <Box size={14} className="text-amber-500 dark:text-alert" />
                <span className="font-bold text-slate-800 dark:text-white">AI engineering</span>
            </div>
            <span className="hidden md:inline text-neutral-700 opacity-50">|</span>
            <div className="flex items-center gap-2">
                <Cpu size={14} className="text-blue-500 dark:text-neural" />
                <span>Causal inference</span>
            </div>
            <span className="hidden md:inline text-neutral-700 opacity-50">|</span>
            <div className="flex items-center gap-2">
                <Network size={14} className="text-purple-500" />
                <span>Open source</span>
            </div>
        </motion.div>

        <motion.div 
            className="mt-20 flex flex-col items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
        >
            <div className="flex gap-8 items-center">
                {/* Interactive Enter Systems Button */}
                <button
                    onClick={handleSystemEntry}
                    disabled={isNavigating}
                    className="group mat-thin press rounded-full px-7 py-3 text-sm font-semibold tracking-tight text-slate-900 dark:text-white inline-flex items-center gap-2"
                >
                    <span>See my work</span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Secondary Link */}
                <button 
                    className="press rounded-full px-5 py-3 text-sm font-medium text-slate-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors duration-300"
                    onClick={() => {
                        onEnter(); // Also unlock if user clicks this
                        setTimeout(() => {
                            const el = document.getElementById('archive');
                            el?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                    }}
                >
                    Archive
                                    </button>
            </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 dark:text-neutral-700 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, delay: 0.4, repeat: Infinity }}
      >
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
};

export default Hero;
