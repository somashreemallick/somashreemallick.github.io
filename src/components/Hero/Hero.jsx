import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="w-full flex flex-col items-center pt-24 pb-16 px-6 md:px-20 text-center gap-8">
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-body text-sm md:text-base font-semibold tracking-[0.2em] text-lavender-base uppercase"
      >
        Hello, I'm Somashree
      </motion.p>
      
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-heading text-4xl md:text-7xl font-bold text-text-main max-w-4xl leading-tight"
      >
        Crafting beautiful,<br className="hidden md:block"/>elegant web experiences.
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="font-body text-base md:text-xl text-text-sub max-w-2xl leading-relaxed"
      >
        I specialize in clean UI design, component-based architecture, 
        and creating vibrant, memorable aesthetics.
      </motion.p>
      
      <motion.button 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 flex items-center gap-3 bg-lavender-base text-white px-8 py-4 rounded-full font-body text-lg font-medium shadow-[0_8px_24px_rgba(157,114,255,0.4)] hover:shadow-[0_12px_32px_rgba(157,114,255,0.6)] hover:-translate-y-1 transition-all"
      >
        View My Work
        <ArrowRight size={20} />
      </motion.button>
    </section>
  );
};

export default Hero;
