import React from 'react';
import { Article } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface InterviewCardProps {
  article: Article;
}

const InterviewCard: React.FC<InterviewCardProps> = ({ article }) => {
  return (
    <div id={article.id} className="group relative w-full h-[320px] cursor-pointer overflow-hidden bg-gray-100 transition-all duration-300 shadow-sm hover:shadow-lg">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
            <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale-[10%] group-hover:grayscale-0"
            />
            {/* Slight gradient overlay for better contrast if needed, mostly transparent */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-300" />
        </div>

        {/* Content Box - Bottom Left */}
        <div className="absolute bottom-0 left-0 w-[90%] md:w-[75%] bg-white pt-3 pb-2 px-5 md:pt-4 md:pb-3 md:px-6 translate-y-0 z-10">
             {/* Decorative colored line top of box */}
             <div className="absolute top-0 left-0 w-0 h-[3px] bg-[#40E0D0] group-hover:w-full transition-all duration-500 ease-out" />

             {/* Category */}
             <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1 font-condensed">
                {article.category}
             </span>

             {/* Headline */}
             <h3 className="font-condensed text-2xl md:text-3xl font-bold uppercase leading-[0.85] text-black mb-0 group-hover:mb-2 transition-all duration-300">
                {article.title}
             </h3>

             {/* Excerpt - Hidden initially, revealed on hover */}
             <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out">
                <div className="overflow-hidden">
                    <p className="text-sm font-sans text-gray-600 leading-snug pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                        {article.excerpt}
                    </p>
                    <div className="pt-3 flex items-center text-[9px] font-bold uppercase tracking-widest text-[#40E0D0] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-150">
                        Read Story <ArrowUpRight className="ml-1 w-3 h-3" />
                    </div>
                </div>
             </div>
        </div>
    </div>
  );
};

export default InterviewCard;