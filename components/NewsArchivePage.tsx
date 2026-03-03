import React from 'react';
import ArticleCard from './ArticleCard';
import { ARCHIVE_ARTICLES } from '../constants';
import { ArrowLeft, ChevronRight, ChevronLeft } from 'lucide-react';

const NewsArchivePage = () => {
  // Use the first item as a featured highlight, rest as standard grid
  const featuredArticle = ARCHIVE_ARTICLES[0];
  const standardArticles = ARCHIVE_ARTICLES.slice(1);

  return (
    <div className="animate-in fade-in duration-500 bg-white">
      
      {/* Page Header */}
      <div className="bg-black text-white pt-20 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-2 block">
                Archive
              </span>
              <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-none">
                Latest<br/>News
              </h1>
            </div>
            <p className="md:max-w-md text-gray-400 font-sans text-sm border-l-4 border-attack-red pl-6 py-1">
              The definitive source for dance music news. Industry updates, tech releases, and cultural happenings from around the globe.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        
        {/* Featured Archive Item */}
        <div className="mb-20">
          <ArticleCard 
            article={featuredArticle} 
            variant="text-overlay" 
            className="h-[500px]"
          />
        </div>

        {/* Filter / Sort Bar (Mock) */}
        <div className="flex flex-wrap items-center justify-between border-b-2 border-black pb-4 mb-10 gap-4">
          <div className="flex gap-6 text-sm font-condensed font-bold uppercase tracking-widest text-gray-400">
            <button className="text-black">All News</button>
            <button className="hover:text-black transition-colors">Tech</button>
            <button className="hover:text-black transition-colors">Industry</button>
            <button className="hover:text-black transition-colors">Events</button>
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Showing {ARCHIVE_ARTICLES.length} Articles
          </span>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {standardArticles.map((article) => (
            <ArticleCard key={article.id} article={article} variant="standard" />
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
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 text-black font-condensed font-bold text-sm transition-colors">3</button>
            <span className="w-8 h-8 flex items-center justify-center text-gray-400">...</span>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 text-black font-condensed font-bold text-sm transition-colors">12</button>
          </div>

          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black hover:text-attack-red transition-colors font-condensed">
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default NewsArchivePage;