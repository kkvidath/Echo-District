import React from 'react';
import { STORE_PRODUCTS } from '../constants';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface StoreSectionProps {
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product) => void;
}

const StoreSection: React.FC<StoreSectionProps> = ({ onNavigate, onAddToCart }) => {
  return (
    <section id="store-section" className="py-20 bg-white text-black border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-10 pb-4 border-b border-black">
          <div>
            <h2 className="font-condensed font-bold text-5xl uppercase tracking-tighter text-black leading-none">
              Store
            </h2>
            <p className="text-gray-600 font-sans text-sm mt-2">Tools for modern production.</p>
          </div>
          <button 
            onClick={() => {
              onNavigate('store-archive');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden md:inline-flex items-center text-xs font-bold uppercase tracking-widest text-attack-red hover:text-black transition-colors font-condensed mb-1"
          >
            View All Products &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STORE_PRODUCTS.map((product) => (
            <div id={product.id} key={product.id} className="group bg-gray-50 p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100">
              <div className="aspect-square overflow-hidden bg-gray-100 mb-5 relative">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <button 
                  onClick={() => onAddToCart(product)}
                  className="absolute bottom-0 right-0 bg-black text-white p-3 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-attack-red cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              </div>
              <div className="flex justify-between items-start mb-2">
                 <h3 className="font-condensed font-bold text-xl leading-none uppercase text-black group-hover:text-attack-red transition-colors">
                   {product.title}
                 </h3>
                 <span className="font-condensed font-bold text-sm text-attack-red">${product.price.toFixed(2)}</span>
              </div>
              
              <p className="text-sm text-gray-500 font-sans leading-snug mb-5 line-clamp-2">
                {product.description}
              </p>
              <button 
                onClick={() => onAddToCart(product)}
                className="w-full py-3 border-2 border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors font-condensed"
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <button 
             onClick={() => {
              onNavigate('store-archive');
              window.scrollTo({ top: 0, behavior: 'smooth' });
             }}
             className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-attack-red font-condensed"
           >
            View All Products &rarr;
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoreSection;