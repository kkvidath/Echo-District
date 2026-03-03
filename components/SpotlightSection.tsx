import React from 'react';
import { SPOTLIGHT_ARTISTS } from '../constants';
import { Instagram, ArrowUpRight } from 'lucide-react';

interface SpotlightSectionProps {
  onNavigate: (page: string) => void;
}

const SpotlightSection: React.FC<SpotlightSectionProps> = ({ onNavigate }) => {
  return (
    <section id="spotlight-section" className="py-16 bg-black text-white border-y border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-10 border-b border-white pb-4">
          <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none text-white">
            Artist Spotlight
          </h2>
          <button 
            onClick={() => {
              onNavigate('spotlights-archive');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden md:inline-flex items-center text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-attack-red font-condensed mb-1 transition-colors"
          >
            View All <ArrowUpRight className="ml-1 w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SPOTLIGHT_ARTISTS.map((artist) => (
            <a 
              id={artist.id}
              key={artist.id}
              href={artist.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/5] overflow-hidden bg-gray-900 border border-gray-800"
            >
              {/* Image */}
              <img 
                src={artist.image} 
                alt={artist.name} 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out grayscale-[20%] group-hover:grayscale-0"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              
              {/* Instagram Icon */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-10px] group-hover:translate-y-0">
                <Instagram className="w-5 h-5 text-white" />
              </div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 p-6 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-attack-red text-[10px] font-bold uppercase tracking-[0.2em] font-condensed block">
                  Featured Artist
                </span>
                <span className="text-white text-2xl font-bold font-condensed uppercase tracking-tight block mt-1">
                  {artist.name}
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SpotlightSection;