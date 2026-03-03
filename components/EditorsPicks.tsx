import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Article } from '../types';
import { ChevronLeft, ChevronRight, Settings } from 'lucide-react';

interface EditorsPicksProps {
  picks: Article[];
  onOpenCMS: () => void;
}

const EditorsPicks: React.FC<EditorsPicksProps> = ({ picks, onOpenCMS }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % picks.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [picks.length]);

  const pick1 = picks[index % picks.length];
  const pick2 = picks[(index + 1) % picks.length];

  const PickBox = ({ article, label }: { article: Article, label: string }) => (
    <div className="bg-attack-cream h-full flex flex-col relative overflow-hidden group border border-black/5">
      {/* Background Image with Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={article.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover opacity-10 grayscale group-hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-attack-cream via-attack-cream/60 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-center">
        <div className="absolute top-0 left-0 w-1 h-full bg-attack-red"></div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-attack-red font-condensed">
                Trending Now
              </span>
              <span className="text-[10px] font-bold text-black/20 font-condensed">
                {label}
              </span>
            </div>
            <h2 className="font-condensed text-2xl font-bold mb-2 uppercase leading-[0.9] tracking-tight group-hover:text-attack-red transition-colors">
              {article.title}
            </h2>
            <p className="font-sans text-gray-600 text-xs leading-snug mb-4 line-clamp-2">
              {article.excerpt}
            </p>
            <button className="self-start text-[10px] font-bold uppercase border-b border-attack-red hover:text-attack-red transition-colors font-condensed tracking-widest">
              Read Editorial
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col gap-4 relative">
      <div className="flex-1 min-h-0">
        <PickBox article={pick1} label="01" />
      </div>
      <div className="flex-1 min-h-0">
        <PickBox article={pick2} label="02" />
      </div>

      {/* CMS Trigger */}
      <button 
        onClick={onOpenCMS}
        className="absolute top-2 right-2 p-1 text-gray-400 hover:text-black transition-colors z-20 bg-white/50 rounded-full"
        title="Open CMS"
      >
        <Settings size={14} />
      </button>
    </div>
  );
};

export default EditorsPicks;
