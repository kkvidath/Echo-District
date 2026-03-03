import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_EDITORS_PICKS } from '../constants';

const EditorsPickSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % INITIAL_EDITORS_PICKS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentPick = INITIAL_EDITORS_PICKS[currentIndex];

  return (
    <div className="bg-attack-cream p-8 h-full flex flex-col justify-center relative overflow-hidden group">
      {/* Animated background accent */}
      <motion.div 
        className="absolute top-0 right-0 w-32 h-32 bg-attack-red/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="absolute top-0 left-0 w-1 h-full bg-attack-red"></div>
      
      <div className="relative z-10 h-full flex flex-col justify-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-attack-red mb-3 font-condensed">
          Editor's Pick
        </span>

        <div className="relative h-[200px] md:h-[240px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPick.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col"
            >
              <h2 className="font-condensed text-4xl font-bold mb-4 uppercase leading-[0.9] tracking-tight">
                {currentPick.title}
              </h2>
              <p className="font-sans text-gray-600 text-sm leading-relaxed mb-8 line-clamp-3">
                {currentPick.excerpt}
              </p>
              <button className="self-start text-sm font-bold uppercase border-b-2 border-attack-red hover:text-attack-red transition-colors font-condensed tracking-widest">
                Read Editorial
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicators */}
        <div className="flex gap-2 mt-8">
          {INITIAL_EDITORS_PICKS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-attack-red' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EditorsPickSlider;
