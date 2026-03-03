import React, { useState } from 'react';
import Header from './components/Header';
import ArticleCard from './components/ArticleCard';
import InterviewCard from './components/InterviewCard';
import StoreSection from './components/StoreSection';
import VideoSection from './components/VideoSection';
import SpotlightSection from './components/SpotlightSection';
import FeaturesSection from './components/FeaturesSection';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import NewsArchivePage from './components/NewsArchivePage';
import FeaturesPage from './components/FeaturesPage';
import InterviewsPage from './components/InterviewsPage';
import SpotlightPage from './components/SpotlightPage';
import VideoPage from './components/VideoPage';
import StorePage from './components/StorePage';
import EchoDivisionPage from './components/EchoDivisionPage';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import EditorsPicks from './components/EditorsPicks';
import CMSModal from './components/CMSModal';
import { HERO_ARTICLES, LATEST_NEWS, TECHNIQUE_ARTICLES, INTERVIEW_ARTICLES, INITIAL_EDITORS_PICKS } from './constants';
import { Product, Article } from './types';

const App = () => {
  // Simple state management for routing
  const [currentView, setCurrentView] = useState<'home' | 'contact' | 'about' | 'news-archive' | 'features-archive' | 'interviews-archive' | 'spotlights-archive' | 'video-archive' | 'store-archive'>('home');
  
  // Brand State: 'district' (Magazine) or 'division' (Record Label)
  const [activeBrand, setActiveBrand] = useState<'district' | 'division'>('district');

  // Editor's Picks State (CMS)
  const [editorsPicks, setEditorsPicks] = useState<Article[]>(INITIAL_EDITORS_PICKS);
  const [isCMSOpen, setIsCMSOpen] = useState(false);

  // Cart State
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
    setCartOpen(true);
  };

  const handleRemoveFromCart = (index: number) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-500 ${activeBrand === 'division' ? 'bg-black' : 'bg-white'}`}>
      
      <CartDrawer 
        isOpen={cartOpen} 
        onClose={() => setCartOpen(false)} 
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />

      <CMSModal 
        isOpen={isCMSOpen} 
        onClose={() => setIsCMSOpen(false)} 
        currentPicks={editorsPicks} 
        onSave={setEditorsPicks} 
      />

      <Header 
        onNavigate={(page: string) => setCurrentView(page as any)} 
        activeView={currentView} 
        activeBrand={activeBrand}
        onToggleBrand={setActiveBrand}
        cartCount={cartItems.length}
        onCartClick={() => setCartOpen(true)}
      />

      <main className="flex-grow">
        
        {/* CONDITIONAL RENDERING BASED ON BRAND */}
        
        {activeBrand === 'division' ? (
          <EchoDivisionPage />
        ) : (
          <>
            {/* --- DISTRICT (MAGAZINE) CONTENT --- */}

            {/* --- HOME VIEW --- */}
            {currentView === 'home' && (
              <>
                {/* HERO SECTION */}
                <section className="mb-12">
                  {/* Main Hero Grid */}
                  <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-8 mt-6">
                      
                      {/* Primary Hero Article */}
                      <div className="lg:col-span-8">
                        <ArticleCard 
                          article={HERO_ARTICLES[0]} 
                          variant="text-overlay" 
                          className="h-full shadow-sm"
                        />
                      </div>

                      {/* Secondary Hero / Top Feature (Dynamic Editor's Picks) */}
                      <div className="lg:col-span-4 mt-8 lg:mt-0">
                        <EditorsPicks 
                          picks={editorsPicks} 
                          onOpenCMS={() => setIsCMSOpen(true)} 
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* LATEST NEWS GRID (BLACK) */}
                <section id="news-section" className="py-16 border-t border-gray-900 bg-black text-white">
                  <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-end justify-between mb-10 border-b border-gray-800 pb-4">
                      <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none">
                        Latest News
                      </h2>
                      <button 
                        onClick={() => {
                          setCurrentView('news-archive');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-bold uppercase text-gray-400 hover:text-attack-red font-condensed tracking-widest mb-1 transition-colors"
                      >
                        View Archive
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                      {LATEST_NEWS.map((article) => (
                        <ArticleCard key={article.id} article={article} variant="standard" inverse={true} />
                      ))}
                    </div>
                  </div>
                </section>

                {/* FEATURES SECTION (BLACK) */}
                <FeaturesSection onNavigate={(page: string) => setCurrentView(page as any)} />

                {/* SPOTLIGHT SECTION (WHITE) */}
                <SpotlightSection onNavigate={(page: string) => setCurrentView(page as any)} />

                {/* INTERVIEWS SECTION (WHITE) */}
                <section id="interviews-section" className="py-16 border-b border-gray-100 bg-white text-black">
                  <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-end justify-between mb-10 border-b border-black pb-4">
                      <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none text-black">
                        Interviews
                      </h2>
                      <button 
                        onClick={() => {
                          setCurrentView('interviews-archive');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-bold uppercase text-gray-500 hover:text-attack-red font-condensed tracking-widest mb-1 transition-colors"
                      >
                        View All
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {INTERVIEW_ARTICLES.map((article) => (
                        <InterviewCard key={article.id} article={article} />
                      ))}
                    </div>
                  </div>
                </section>

                {/* VIDEO SECTION (WHITE) */}
                <VideoSection onNavigate={(page: string) => setCurrentView(page as any)} />

                {/* STORE SECTION (BLACK) */}
                <StoreSection 
                  onNavigate={(page: string) => setCurrentView(page as any)} 
                  onAddToCart={handleAddToCart}
                />

                {/* TECHNIQUE & FEATURES SPLIT (BLACK) */}
                <section className="py-20 bg-black text-white">
                  <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                      
                      {/* Technique Column */}
                      <div className="lg:col-span-8">
                        <div className="flex items-end gap-4 mb-10 border-b border-gray-800 pb-4">
                          <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter leading-none">Technique</h2>
                        </div>

                        <div className="space-y-10">
                          {TECHNIQUE_ARTICLES.map((article) => (
                            <div key={article.id} className="border-b border-gray-900 pb-10 last:border-0">
                              <ArticleCard article={article} variant="compact" inverse={true} />
                              <p className="mt-3 text-base text-gray-400 pl-[calc(6rem+1.25rem)] md:pl-[calc(8rem+1.25rem)] hidden md:block leading-snug">
                                {article.excerpt}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sidebar / Newsletter */}
                      <div className="lg:col-span-4">
                        <div className="sticky top-24">
                          <div className="bg-white text-black p-8 text-center relative overflow-hidden border border-gray-800">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-attack-red rounded-full blur-[50px] opacity-10"></div>
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500 rounded-full blur-[60px] opacity-10"></div>
                            
                            <div className="relative z-10">
                              <h3 className="font-condensed font-bold text-3xl uppercase mb-4 leading-none">
                                Join the <span className="text-attack-red">Inner Circle</span>
                              </h3>
                              <p className="text-gray-600 text-sm mb-8 font-sans">
                                Get the best production tips, free samples, and industry news delivered weekly.
                              </p>
                              <form className="space-y-4">
                                <input 
                                  type="email" 
                                  placeholder="YOUR EMAIL ADDRESS" 
                                  className="w-full px-4 py-3 bg-black/5 border border-black/10 text-black placeholder-gray-500 focus:outline-none focus:border-attack-red transition-colors text-xs font-bold uppercase tracking-wide"
                                />
                                <button className="w-full bg-black text-white font-condensed font-bold uppercase tracking-widest py-3 text-sm hover:bg-attack-red hover:text-white transition-colors duration-300">
                                  Subscribe
                                </button>
                              </form>
                              <p className="text-[10px] text-gray-500 mt-6 uppercase tracking-wider">
                                We respect your privacy. Unsubscribe at any time.
                              </p>
                            </div>
                          </div>

                          <div className="mt-12 border-2 border-gray-900 p-8 text-center">
                            <span className="text-[10px] font-bold uppercase text-gray-600 mb-4 block tracking-widest">Advertisement</span>
                            <div className="bg-gray-900 aspect-square flex items-center justify-center border border-dashed border-gray-700">
                              <span className="text-gray-700 font-condensed uppercase tracking-widest text-xl font-bold">Ad Space</span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </section>
              </>
            )}

            {/* --- ARCHIVE VIEWS --- */}
            {currentView === 'news-archive' && <NewsArchivePage />}
            {currentView === 'features-archive' && <FeaturesPage />}
            {currentView === 'interviews-archive' && <InterviewsPage />}
            {currentView === 'spotlights-archive' && <SpotlightPage />}
            {currentView === 'video-archive' && <VideoPage />}
            {currentView === 'store-archive' && (
              <StorePage onAddToCart={handleAddToCart} />
            )}

            {/* --- INFO VIEWS --- */}
            {currentView === 'contact' && <ContactPage />}
            {currentView === 'about' && <AboutPage />}
            
            <Footer onNavigate={(page: string) => setCurrentView(page as any)} />
          </>
        )}

      </main>
    </div>
  );
};

export default App;