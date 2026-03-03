import React from 'react';
import { ALL_SPOTLIGHTS } from '../constants';
import { Instagram, ChevronRight, ChevronLeft } from 'lucide-react';

const SpotlightPage = () => {
  return (
    <div className="animate-in fade-in duration-500 bg-white text-black min-h-screen">
      
      {/* Page Header */}
      <div className="pt-20 pb-12 px-4 md:px-8 border-b border-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-2 block">
                Fresh Talent
              </span>
              <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-none">
                Artist<br/>Spotlight
              </h1>
            </div>
            <p className="md:max-w-md text-gray-600 font-sans text-sm border-l-4 border-attack-red pl-6 py-1">
              Curated selections of the most exciting new names in electronic music. Who's next? You saw them here first.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_SPOTLIGHTS.map((artist) => (
            <a 
              id={artist.id}
              key={artist.id}
              href={artist.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/5] overflow-hidden bg-gray-100 border border-gray-200"
            >
              <img 
                src={artist.image} 
                alt={artist.name} 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-10px] group-hover:translate-y-0">
                <Instagram className="w-5 h-5 text-white" />
              </div>

              <div className="absolute bottom-0 left-0 p-6 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-attack-red text-[10px] font-bold uppercase tracking-[0.2em] font-condensed block">
                  Featured Artist
                </span>
                <span className="text-white text-2xl font-bold font-condensed uppercase tracking-tight block mt-1">
                  {artist.name}
                </span>
                <p className="text-gray-300 font-sans text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100 line-clamp-2">
                  {artist.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-24 pt-8 border-t border-gray-100 flex justify-between items-center">
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors font-condensed disabled:opacity-50" disabled>
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center bg-black text-white font-condensed font-bold text-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 text-black font-condensed font-bold text-sm transition-colors">2</button>
          </div>

          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-attack-red transition-colors font-condensed">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default SpotlightPage;