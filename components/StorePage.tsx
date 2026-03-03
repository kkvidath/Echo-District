import React from 'react';
import { ALL_PRODUCTS } from '../constants';
import { ShoppingCart, ChevronRight, ChevronLeft } from 'lucide-react';
import { Product } from '../types';

interface StorePageProps {
  onAddToCart?: (product: Product) => void;
}

const StorePage: React.FC<StorePageProps> = ({ onAddToCart }) => {
  return (
    <div className="animate-in fade-in duration-500 bg-black text-white min-h-screen">
      
      {/* Page Header */}
      <div className="pt-20 pb-12 px-4 md:px-8 border-b border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-attack-red font-bold uppercase tracking-widest text-xs font-condensed mb-2 block">
                Merch &amp; Knowledge
              </span>
              <h1 className="font-condensed font-bold text-6xl md:text-8xl uppercase tracking-tighter leading-none">
                Store
              </h1>
            </div>
            <p className="md:max-w-md text-gray-400 font-sans text-sm border-l-4 border-attack-red pl-6 py-1">
              Essential tools for modern production, curated reading, and limited edition apparel.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ALL_PRODUCTS.map((product) => (
            <div id={product.id} key={product.id} className="group bg-white p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-transparent">
              <div className="aspect-square overflow-hidden bg-gray-100 mb-5 relative">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <button 
                  onClick={() => onAddToCart?.(product)}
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

              <p className="text-xs text-gray-500 font-sans leading-relaxed mb-5 line-clamp-2">
                {product.description}
              </p>
              <button 
                onClick={() => onAddToCart?.(product)}
                className="w-full py-3 border-2 border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors font-condensed"
              >
                Add To Cart
              </button>
            </div>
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

export default StorePage;