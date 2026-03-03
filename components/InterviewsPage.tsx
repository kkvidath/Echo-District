import React from 'react';
import InterviewCard from './InterviewCard';
import { ALL_INTERVIEWS } from '../constants';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const InterviewsPage = () => {
  return (
    <div className="animate-in fade-in duration-500 bg-black text-white min-h-screen">
      
      {/* Page Header */}
      <div className="pt-20 pb-12 px-4 md:px-8 border-b border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-2 block">
                Conversations
              </span>
              <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-none">
                Interviews
              </h1>
            </div>
            <p className="md:max-w-md text-gray-400 font-sans text-sm border-l-4 border-attack-red pl-6 py-1">
              Unfiltered conversations with the artists shaping the soundscape. From legends to future stars.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        
        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {ALL_INTERVIEWS.map((article) => (
            <InterviewCard key={article.id} article={article} />
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-24 pt-8 border-t border-gray-900 flex justify-between items-center">
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-600 hover:text-white transition-colors font-condensed disabled:opacity-50" disabled>
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          
          <div className="flex gap-2">
            <button className="w-8 h-8 flex items-center justify-center bg-white text-black font-condensed font-bold text-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-800 text-white font-condensed font-bold text-sm transition-colors">2</button>
          </div>

          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-attack-red transition-colors font-condensed">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default InterviewsPage;