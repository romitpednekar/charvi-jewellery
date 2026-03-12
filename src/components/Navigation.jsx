import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Menu } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Navigation = ({ activeTab, setActiveTab, setSelectedProduct, cart, setIsCartOpen }) => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#064e3b]/95 backdrop-blur-lg border-b border-emerald-900/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        <div onClick={() => {setActiveTab('featured'); setSelectedProduct(null);}}>
          <BrandLogo light />
        </div>
        
        <div className="hidden lg:flex items-center gap-12">
          {['featured', 'designs', 'contact'].map((tab) => (
            <button 
              key={tab}
              onClick={() => {setActiveTab(tab); setSelectedProduct(null);}}
              className={`text-xs tracking-widest uppercase font-semibold transition-all duration-300 ${
                activeTab === tab ? 'text-amber-300' : 'text-emerald-50/70 hover:text-emerald-50'
              }`}
            >
              {tab === 'featured' ? 'Featured' : tab === 'designs' ? 'Bespoke' : 'Atelier'}
              {activeTab === tab && <motion.div layoutId="navline" className="h-0.5 bg-amber-300 mt-1" />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-3 bg-white/5 hover:bg-white/10 text-emerald-50 rounded-full transition-all"
          >
            <ShoppingBag className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-emerald-900">
                {cart.length}
              </span>
            )}
          </button>
          <button className="lg:hidden text-white p-2" aria-label="Menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
