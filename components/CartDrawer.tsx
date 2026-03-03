import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Product[];
  onRemoveItem: (index: number) => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemoveItem }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full md:w-[400px] bg-white z-[70] shadow-2xl transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
               <ShoppingBag className="w-5 h-5" />
               <h2 className="font-condensed font-bold text-2xl uppercase tracking-tighter">Your Cart</h2>
               <span className="text-sm font-bold bg-attack-red text-white w-6 h-6 rounded-full flex items-center justify-center ml-2">{cartItems.length}</span>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
             {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                   <ShoppingBag className="w-12 h-12 mb-4 opacity-20" />
                   <p className="font-condensed font-bold uppercase tracking-widest">Your cart is empty</p>
                </div>
             ) : (
                cartItems.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex gap-4 animate-in fade-in slide-in-from-right-4 duration-500 fill-mode-backwards" style={{ animationDelay: `${index * 50}ms` }}>
                    <div className="w-20 h-20 bg-gray-100 shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-condensed font-bold text-lg leading-tight uppercase mb-1">{item.title}</h4>
                      <p className="text-gray-500 text-sm mb-2">${item.price.toFixed(2)}</p>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(index)}
                      className="text-gray-400 hover:text-attack-red transition-colors self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
             )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <div className="flex justify-between items-end mb-4">
              <span className="font-condensed font-bold uppercase tracking-widest text-gray-500 text-sm">Total</span>
              <span className="font-condensed font-bold text-3xl tracking-tighter">${total.toFixed(2)}</span>
            </div>
            <button 
              className="w-full bg-black text-white font-condensed font-bold uppercase tracking-widest py-4 hover:bg-attack-red transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={cartItems.length === 0}
            >
              Checkout
            </button>
            <button 
               onClick={onClose}
               className="w-full text-center mt-3 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black"
            >
               Continue Shopping
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default CartDrawer;