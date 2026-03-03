import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Search } from 'lucide-react';
import { Article } from '../types';
import { ARCHIVE_ARTICLES, FEATURES_LIST, TECHNIQUE_ARTICLES, INTERVIEW_ARTICLES, HERO_ARTICLES } from '../constants';

interface CMSModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPicks: Article[];
  onSave: (newPicks: Article[]) => void;
}

const CMSModal: React.FC<CMSModalProps> = ({ isOpen, onClose, currentPicks, onSave }) => {
  const [selectedPicks, setSelectedPicks] = useState<Article[]>(currentPicks);
  const [searchQuery, setSearchQuery] = useState('');

  const allAvailableArticles = [
    ...HERO_ARTICLES,
    ...ARCHIVE_ARTICLES,
    ...FEATURES_LIST,
    ...TECHNIQUE_ARTICLES,
    ...INTERVIEW_ARTICLES
  ];

  const filteredArticles = allAvailableArticles.filter(article => 
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleArticle = (article: Article) => {
    if (selectedPicks.find(p => p.id === article.id)) {
      setSelectedPicks(selectedPicks.filter(p => p.id !== article.id));
    } else {
      if (selectedPicks.length < 5) {
        setSelectedPicks([...selectedPicks, article]);
      } else {
        alert("You can only select up to 5 picks.");
      }
    }
  };

  const handleSave = () => {
    if (selectedPicks.length === 0) {
      alert("Please select at least one pick.");
      return;
    }
    onSave(selectedPicks);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-white text-black overflow-hidden flex flex-col max-h-[90vh] shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div>
                <h2 className="font-condensed text-2xl font-bold uppercase tracking-tight">Trending Now CMS</h2>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Select 5 articles to feature in the trending section</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Search & Selection Info */}
            <div className="p-6 bg-white border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none focus:ring-2 focus:ring-attack-red transition-all text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold font-condensed uppercase tracking-wider">
                  Selected: <span className={selectedPicks.length === 5 ? 'text-green-600' : 'text-attack-red'}>{selectedPicks.length}/5</span>
                </span>
                <button 
                  onClick={handleSave}
                  className="bg-black text-white px-6 py-2 font-condensed font-bold uppercase tracking-widest hover:bg-attack-red transition-colors text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>

            {/* Article Grid */}
            <div className="flex-grow overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-gray-50">
              {filteredArticles.map((article) => {
                const isSelected = selectedPicks.find(p => p.id === article.id);
                return (
                  <div 
                    key={article.id}
                    onClick={() => toggleArticle(article)}
                    className={`relative cursor-pointer group border-2 transition-all duration-300 ${
                      isSelected ? 'border-attack-red bg-white shadow-lg' : 'border-transparent bg-white hover:border-gray-200'
                    }`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={article.image} 
                        alt={article.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] font-bold uppercase text-attack-red tracking-widest">{article.category}</span>
                      <h3 className="font-condensed font-bold text-sm uppercase mt-1 leading-tight line-clamp-2">{article.title}</h3>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-attack-red text-white p-1 rounded-full shadow-lg">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CMSModal;
