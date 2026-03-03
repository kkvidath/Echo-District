import React from 'react';
import { Facebook, Twitter, Youtube, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault();
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-b border-gray-900 pb-16">
          
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter mb-8 leading-none">
              ECHO<span className="text-attack-red">.</span>DISTRICT
            </h2>
            <p className="text-gray-400 font-sans max-w-md mb-8 leading-relaxed text-sm">
              Echo District is the premier voice in underground electronic culture. We document the sound, the scene, and the technology driving the future of music.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-condensed font-bold text-xl uppercase tracking-widest mb-6 text-white">Sections</h4>
            <ul className="space-y-3 font-condensed text-base uppercase tracking-wide text-gray-500">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-attack-red transition-colors">News</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-attack-red transition-colors">Technique</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-attack-red transition-colors">Features</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-attack-red transition-colors">Reviews</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-attack-red transition-colors">Store</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-condensed font-bold text-xl uppercase tracking-widest mb-6 text-white">Information</h4>
            <ul className="space-y-3 font-condensed text-base uppercase tracking-wide text-gray-500">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-attack-red transition-colors">About Us</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-attack-red transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-attack-red transition-colors">Advertising</a></li>
              <li><a href="#" className="hover:text-attack-red transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-attack-red transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-sans uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} ECHO DISTRICT. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <span className="opacity-50">Designed with ❤️ for the Underground</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;