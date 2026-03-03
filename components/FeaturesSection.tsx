import React from 'react';
import ArticleCard from './ArticleCard';
import { FEATURES_LIST } from '../constants';

interface FeaturesSectionProps {
  onNavigate: (page: string) => void;
}

const FeaturesSection: React.FC<FeaturesSectionProps> = ({ onNavigate }) => {
  return (
    <section id="features-section" className="py-16 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-end justify-between mb-10 border-b border-black pb-4">
          <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none text-black">
            Features
          </h2>
          <button 
            onClick={() => {
              onNavigate('features-archive');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-bold uppercase text-gray-500 hover:text-attack-red font-condensed tracking-widest mb-1 transition-colors"
          >
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {FEATURES_LIST.map((article) => (
            <ArticleCard key={article.id} article={article} variant="standard" inverse={false} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;