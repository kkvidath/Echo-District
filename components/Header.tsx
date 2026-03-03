import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search, ShoppingBag, ArrowRight, ChevronDown } from 'lucide-react';
import { 
  NAV_LINKS, 
  HERO_ARTICLES, 
  LATEST_NEWS, 
  INTERVIEW_ARTICLES, 
  TECHNIQUE_ARTICLES, 
  SPOTLIGHT_ARTISTS, 
  STORE_PRODUCTS, 
  VIDEOS,
  FEATURES_LIST 
} from '../constants';
import { Product } from '../types';

interface HeaderProps {
  onNavigate: (page: string) => void;
  activeView: string;
  activeBrand: 'district' | 'division';
  onToggleBrand: (brand: 'district' | 'division') => void;
  cartCount: number;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, activeView, activeBrand, onToggleBrand, cartCount, onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  
  // Search States
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Aggregate all searchable content
  const getAllContent = () => [
    { id: 'about-page', title: 'About Us', type: 'Page', route: 'about' },
    { id: 'contact-page', title: 'Contact', type: 'Page', route: 'contact' },
    ...HERO_ARTICLES.map(a => ({...a, type: 'Article'})),
    ...LATEST_NEWS.map(a => ({...a, type: 'News'})),
    ...FEATURES_LIST.map(a => ({...a, type: 'Features'})),
    ...INTERVIEW_ARTICLES.map(a => ({...a, type: 'Interview'})),
    ...TECHNIQUE_ARTICLES.map(a => ({...a, type: 'Technique'})),
    ...SPOTLIGHT_ARTISTS.map(a => ({...a, title: a.name, type: 'Spotlight'})),
    ...STORE_PRODUCTS.map(a => ({...a, type: 'Store'})),
    ...Object.values(VIDEOS.featured ? [VIDEOS.featured] : []).map(a => ({...a, type: 'Video'})),
    ...VIDEOS.latest.map(a => ({...a, type: 'Video'})),
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Handle Search Input Change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 1) {
      const allContent = getAllContent();
      const filtered = allContent.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.type.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6); // Limit to 6 results
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchResultClick = (item: any) => {
    setSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);

    if (item.route) {
      onNavigate(item.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      onNavigate('home');
      setTimeout(() => {
        const element = document.getElementById(item.id);
        if (element) {
          const isMobile = window.innerWidth < 768;
          const offset = isMobile ? 53 : 90; // Slightly larger offset for new taller header
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
          
          element.classList.add('ring-4', 'ring-attack-red', 'transition-all', 'duration-500');
          setTimeout(() => {
             element.classList.remove('ring-4', 'ring-attack-red');
          }, 2000);
        } else {
           window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 150);
    }
  };

  // Intersection Observer for Section Highlighting
  useEffect(() => {
    if (activeView !== 'home') {
      setActiveSection('');
      return;
    }
    
    const observerOptions = {
      root: null,
      rootMargin: '-90px 0px -30% 0px', 
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };
    
    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    NAV_LINKS.forEach(link => {
      if (link.href.startsWith('#')) {
         const element = document.getElementById(link.href.substring(1));
         if (element) observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [activeView]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      onNavigate('home');
      setTimeout(() => {
        if (href === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const targetId = href.substring(1);
          const element = document.getElementById(targetId);
          if (element) {
             const isMobile = window.innerWidth < 768;
             const offset = isMobile ? 53 : 90; 

             const elementPosition = element.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.scrollY - offset;

             window.scrollTo({
               top: offsetPosition,
               behavior: "smooth"
             });
          }
        }
      }, 100);
      setMobileMenuOpen(false);
    } else {
        onNavigate('home'); 
    }
  };

  const isDark = activeBrand === 'division';

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled 
          ? isDark ? 'bg-black/95 border-gray-900 py-1' : 'bg-white/95 backdrop-blur-md shadow-sm py-1 border-gray-100' 
          : isDark ? 'bg-black border-transparent py-4' : 'bg-white py-4 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 relative">
          
          {/* LEFT COLUMN: BRAND SWITCHER */}
          {/* Using a fixed width container ensures the center nav remains perfectly centered relative to the screen */}
          <div className="w-[180px] md:w-[240px] flex-shrink-0 flex items-center z-30">
             
             <div className={`flex items-center p-1 rounded-lg transition-colors duration-300 border ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-gray-100 border-gray-200'}`}>
                <div className="relative flex">
                    {/* Animated Background Pill */}
                    <div 
                      className={`absolute inset-y-0 w-1/2 bg-white shadow-sm rounded-md transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${activeBrand === 'district' ? 'left-0' : 'left-1/2'} ${isDark ? 'bg-gray-800' : 'bg-white'}`}
                    />

                    {/* District Button */}
                    <button 
                      onClick={() => {
                        onToggleBrand('district');
                        onNavigate('home');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`relative z-10 px-3 md:px-4 py-1.5 flex flex-col items-center justify-center w-1/2 transition-all duration-300 group ${activeBrand === 'district' ? (isDark ? 'text-white' : 'text-black') : 'opacity-40 hover:opacity-70 text-gray-500'}`}
                    >
                       <span className="font-condensed font-bold text-lg md:text-xl tracking-tighter leading-none">
                         ECHO<span className="text-attack-red">.</span>
                       </span>
                       <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest leading-none mt-0.5">
                         DISTRICT
                       </span>
                    </button>

                    {/* Division Button */}
                    <button 
                      onClick={() => {
                        onToggleBrand('division');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`relative z-10 px-3 md:px-4 py-1.5 flex flex-col items-center justify-center w-1/2 transition-all duration-300 group ${activeBrand === 'division' ? (isDark ? 'text-white' : 'text-black') : 'opacity-40 hover:opacity-70 text-gray-500'}`}
                    >
                       <span className="font-condensed font-bold text-lg md:text-xl tracking-tighter leading-none">
                         ECHO<span className="text-gray-400">.</span>
                       </span>
                       <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest leading-none mt-0.5">
                         DIVISION
                       </span>
                    </button>
                </div>
             </div>

          </div>

          {/* SEARCH OVERLAY (Takes up center space when active) */}
           <div className={`absolute inset-0 z-40 bg-white flex items-center px-4 transition-all duration-300 ${searchOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
             <div className="max-w-4xl mx-auto w-full relative">
                <input 
                  ref={searchInputRef}
                  type="text" 
                  placeholder="SEARCH ECHO DISTRICT..." 
                  className="w-full bg-transparent border-b-2 border-gray-200 focus:border-attack-red py-4 text-2xl md:text-4xl font-condensed font-bold uppercase tracking-tight focus:outline-none transition-colors placeholder-gray-300"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button 
                    onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        setSearchResults([]);
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full"
                >
                    <X className="w-8 h-8 text-gray-400 hover:text-attack-red" />
                </button>
                
                {/* Search Results */}
                {searchResults.length > 0 && (
                  <div className="absolute top-full left-0 w-full bg-white shadow-2xl border border-gray-100 mt-0 max-h-[60vh] overflow-y-auto">
                    {searchResults.map((result, idx) => (
                      <div 
                        key={idx} 
                        className="px-6 py-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer flex items-center justify-between group transition-colors"
                        onClick={() => handleSearchResultClick(result)}
                      >
                         <div>
                           <span className="text-[10px] font-bold uppercase tracking-widest text-attack-red block mb-1">{result.type}</span>
                           <h4 className="font-condensed font-bold text-xl leading-tight uppercase group-hover:text-gray-600 transition-colors">
                             {result.title}
                           </h4>
                         </div>
                         <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-black transition-colors -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 duration-300" />
                      </div>
                    ))}
                  </div>
                )}
             </div>
          </div>

          {/* CENTER COLUMN: NAVIGATION */}
          {/* Flex-1 allows it to take up remaining space, but we center content within it */}
          {activeBrand === 'district' && (
            <nav className={`hidden lg:flex flex-1 justify-center items-center gap-1 transition-opacity duration-200 ${searchOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
              {NAV_LINKS.map((link) => {
                const linkId = link.href.substring(1);
                const isActive = activeSection === linkId;

                if (link.dropdown) {
                  return (
                    <div key={link.name} className="relative group">
                       <a
                         href={link.href}
                         onClick={(e) => handleNavClick(e, link.href)}
                         className={`font-condensed font-bold uppercase tracking-widest text-[13px] xl:text-[14px] px-3 py-2 transition-all duration-300 rounded-full flex items-center gap-1 whitespace-nowrap border border-transparent ${
                           isActive
                             ? 'bg-black text-white hover:bg-gray-800' 
                             : 'bg-transparent text-gray-900 hover:bg-gray-100 hover:text-attack-red'
                         }`}
                       >
                         {link.name}
                         <ChevronDown className="w-3 h-3 mt-0.5 opacity-50" />
                       </a>
                       {/* Dropdown Menu */}
                       <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out z-50">
                          <div className="bg-white border border-gray-200 shadow-xl rounded-sm overflow-hidden p-2">
                             {link.dropdown.map((subItem) => (
                               <div 
                                 key={subItem.name}
                                 onClick={() => {
                                    if (subItem.route) {
                                      onNavigate(subItem.route);
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }
                                 }}
                                 className="block px-4 py-3 text-gray-900 hover:text-white hover:bg-black cursor-pointer font-condensed font-bold uppercase text-xs tracking-[0.15em] transition-colors rounded-sm text-center"
                               >
                                 {subItem.name}
                               </div>
                             ))}
                          </div>
                       </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-condensed font-bold uppercase tracking-widest text-[13px] xl:text-[14px] px-3 py-2 transition-all duration-300 rounded-full whitespace-nowrap border border-transparent ${
                      isActive
                        ? 'bg-black text-white hover:bg-gray-800'
                        : 'bg-transparent text-gray-900 hover:bg-gray-100 hover:text-attack-red'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>
          )}

          {/* RIGHT COLUMN: ICONS */}
          {/* Matches Left Column width for balance */}
          <div className="w-[180px] md:w-[240px] flex-shrink-0 flex items-center justify-end gap-2 md:gap-3 z-30">
            {activeBrand === 'district' && (
                <>
                <button 
                    className="p-2.5 hover:bg-gray-100 rounded-full transition-colors group" 
                    aria-label="Search"
                    onClick={() => {
                        setSearchOpen(!searchOpen);
                        if (!searchOpen) setSearchResults([]);
                    }}
                >
                    <Search className="w-5 h-5 text-gray-700 group-hover:text-attack-red transition-colors" />
                </button>
                
                <button 
                    onClick={onCartClick}
                    className="p-2.5 hover:bg-gray-100 rounded-full transition-colors relative group" 
                    aria-label="Cart"
                >
                    <ShoppingBag className="w-5 h-5 text-gray-700 group-hover:text-attack-red transition-colors" />
                    {cartCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-attack-red text-white text-[9px] font-bold flex items-center justify-center rounded-full shadow-sm animate-in zoom-in">
                        {cartCount}
                    </span>
                    )}
                </button>
                
                <button 
                    className="lg:hidden p-2.5 hover:bg-gray-100 rounded-full transition-colors"
                    onClick={() => {
                        setMobileMenuOpen(!mobileMenuOpen);
                        setSearchOpen(false);
                    }}
                >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
                </>
            )}
            
            {/* Division specific icons if needed */}
            {activeBrand === 'division' && (
               <button 
                  className="lg:hidden p-2.5 hover:bg-gray-800 rounded-full transition-colors text-white"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
               >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
               </button>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && !searchOpen && (
        <div className={`lg:hidden fixed inset-0 z-40 bg-white ${activeBrand === 'division' ? 'bg-black text-white' : 'bg-white text-black'} pt-24 px-6 overflow-y-auto animate-in slide-in-from-top-5 duration-300`}>
          <div className="flex flex-col gap-6">
              {activeBrand === 'district' ? (
                // District Mobile Menu
                NAV_LINKS.map((link) => (
                    <div key={link.name} className="group">
                        <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`font-condensed font-bold uppercase text-4xl tracking-tighter block transition-colors ${activeBrand === 'division' ? 'hover:text-gray-300' : 'hover:text-attack-red'}`}
                        >
                        {link.name}
                        </a>
                        {link.dropdown && (
                        <div className="pl-4 mt-3 space-y-3 border-l-2 border-attack-red ml-1">
                            {link.dropdown.map(subItem => (
                                <div 
                                    key={subItem.name}
                                    onClick={() => {
                                        if (subItem.route) {
                                            onNavigate(subItem.route);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                            setMobileMenuOpen(false);
                                        }
                                    }}
                                    className={`font-condensed font-bold uppercase text-sm tracking-widest cursor-pointer block ${activeBrand === 'division' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-attack-red'}`}
                                >
                                    {subItem.name}
                                </div>
                            ))}
                        </div>
                        )}
                    </div>
                ))
              ) : (
                 // Division Mobile Menu
                 <div className="flex flex-col items-center justify-center h-[60vh] gap-8">
                    <a href="#" className="font-condensed font-bold uppercase text-4xl text-white hover:text-gray-400 transition-colors">Releases</a>
                    <a href="#" className="font-condensed font-bold uppercase text-4xl text-white hover:text-gray-400 transition-colors">Artists</a>
                    <a href="#" className="font-condensed font-bold uppercase text-4xl text-white hover:text-gray-400 transition-colors">Events</a>
                    <a href="#" className="font-condensed font-bold uppercase text-4xl text-white hover:text-gray-400 transition-colors">Contact</a>
                 </div>
              )}
              
              {activeBrand === 'district' && (
                <div className="pt-8 border-t border-gray-100 mt-4">
                    <button 
                    onClick={() => {
                        setMobileMenuOpen(false);
                        onCartClick();
                    }}
                    className="flex items-center gap-3 font-condensed font-bold uppercase text-2xl tracking-tight"
                    >
                    <ShoppingBag className="w-6 h-6" />
                    Cart ({cartCount})
                    </button>
                </div>
              )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;