import React, { useState } from 'react';
import { Article } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'featured' | 'compact' | 'text-overlay';
  className?: string;
  inverse?: boolean;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'standard', className = '', inverse = false }) => {
  const [imgError, setImgError] = useState(false);

  // Fallback image if the original link is broken (common with scraped URLs)
  const imageUrl = imgError 
    ? `https://picsum.photos/seed/${article.id}/800/600` 
    : article.image;

  if (variant === 'text-overlay') {
    return (
      <motion.div 
        id={article.id} 
        whileHover={{ y: -5 }}
        className={`group relative w-full overflow-hidden cursor-pointer ${className}`}
      >
        <div className="img-zoom-container aspect-[16/10] w-full relative">
          <img 
            src={imageUrl} 
            alt={article.title}
            onError={() => setImgError(true)}
            className="img-zoom w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 transition-opacity duration-300" />
          
          <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white">
            <motion.span 
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1, x: 5 }}
              className="inline-block mb-3 text-sm md:text-base font-condensed font-bold tracking-widest uppercase text-attack-red"
            >
              {article.category}
            </motion.span>
            <h3 className="font-condensed text-3xl md:text-5xl font-bold leading-[0.9] mb-4 uppercase tracking-tight">
              {article.title}
            </h3>
            {article.excerpt && (
              <p className="hidden md:block text-gray-300 text-lg font-sans leading-snug max-w-2xl">
                {article.excerpt}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'compact') {
    return (
      <motion.div 
        id={article.id} 
        whileHover={{ x: 10 }}
        className={`group flex gap-5 items-start cursor-pointer ${className}`}
      >
        <div className="img-zoom-container w-24 h-24 md:w-32 md:h-32 shrink-0 relative overflow-hidden bg-gray-100">
          <img 
            src={imageUrl} 
            alt={article.title}
            onError={() => setImgError(true)}
            className="img-zoom w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all"
          />
        </div>
        <div className="flex flex-col justify-center py-1">
          <span className="text-attack-red text-xs font-bold uppercase tracking-widest mb-2 font-condensed">
            {article.category}
          </span>
          <h3 className={`font-condensed text-xl md:text-2xl font-bold leading-none uppercase group-hover:text-attack-red transition-colors duration-200 ${inverse ? 'text-white' : 'text-black'}`}>
            {article.title}
          </h3>
        </div>
      </motion.div>
    );
  }

  // Standard Card Style (Echo District Style)
  return (
    <motion.div 
      id={article.id} 
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group flex flex-col h-full cursor-pointer ${className}`}
    >
      <div className="img-zoom-container w-full aspect-[4/3] relative overflow-hidden mb-5 bg-gray-100">
        <img 
          src={imageUrl} 
          alt={article.title}
          onError={() => setImgError(true)}
          className="img-zoom w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute top-0 left-0">
           <span className="bg-attack-red px-3 py-1 text-xs font-condensed font-bold uppercase tracking-widest text-white">
            {article.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col grow">
        <h3 className={`font-condensed text-2xl md:text-3xl font-bold leading-[0.95] mb-3 uppercase tracking-tight group-hover:text-attack-red transition-colors ${inverse ? 'text-white' : 'text-black'}`}>
          {article.title}
        </h3>
        {article.excerpt && (
          <p className={`font-sans text-base leading-snug line-clamp-3 mb-4 grow ${inverse ? 'text-gray-400' : 'text-gray-600'}`}>
            {article.excerpt}
          </p>
        )}
        <div className={`mt-auto pt-4 border-t ${inverse ? 'border-gray-800 text-white' : 'border-gray-100 text-black'} flex items-center text-xs font-bold uppercase tracking-widest group-hover:text-attack-red transition-colors font-condensed`}>
          Read Story <ArrowUpRight className="ml-1 w-3 h-3" />
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;