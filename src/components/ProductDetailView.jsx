import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Check } from 'lucide-react';

const ProductDetailView = ({ product, onBack, onAdd, cart }) => {
  const [activeImg, setActiveImg] = useState(0);
  
  const getCartItemQuantity = () => {
    const cartItem = cart.find(item => item.id === product.id);
    return cartItem ? cartItem.quantity : 0;
  };
  
  const isMaxQuantityReached = getCartItemQuantity() >= 2;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 py-4"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-3 text-slate-400 hover:text-emerald-800 mb-6 md:mb-10 group"
      >
        <div className="p-2 rounded-full border border-slate-100 group-hover:border-emerald-200 transition-all">
          <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Return to Gallery</span>
      </button>

      <div className="grid lg:grid-cols-12 gap-8 md:gap-20">
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          <div className="relative aspect-[1/1] bg-white rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-xl md:shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImg}
                src={product.images[activeImg]}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {product.images.length > 1 && (
              <div className="absolute inset-y-0 w-full flex items-center justify-between px-4 md:px-8 pointer-events-none">
                <button 
                  onClick={() => setActiveImg(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                  className="pointer-events-auto p-3 md:p-5 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all shadow-lg"
                >
                  <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button 
                  onClick={() => setActiveImg(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto p-3 md:p-5 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all shadow-lg"
                >
                  <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-3 md:gap-4 overflow-x-auto pb-4 px-2">
            {product.images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-20 h-20 md:w-24 md:h-24 rounded-xl md:rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImg === i ? 'border-amber-400 ring-4 ring-amber-100 scale-105 shadow-xl' : 'border-transparent opacity-40 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center space-y-8 md:space-y-12">
          <div>
            <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Bespoke Masterpiece</span>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-emerald-950 mb-4 md:mb-6 leading-tight">{product.name}</h1>
            <p className="text-2xl md:text-4xl font-light text-emerald-800">${product.price.toLocaleString()}</p>
          </div>

          <p className="text-slate-500 leading-relaxed text-sm md:text-lg font-light">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-x-8 md:gap-x-12 gap-y-6 md:gap-y-8 pt-6 md:pt-8 border-t border-slate-100">
             <Spec label="Design Style" value={product.pattern} />
             <Spec label="Signature Metal" value={product.material} />
             <Spec label="Net Weight" value={product.grams} />
             <Spec label="Handcrafting" value={product.makingCharges} />
          </div>

          <div className="pt-8 md:pt-10 space-y-4 md:space-y-6">
            <button 
              onClick={() => onAdd(product)}
              disabled={isMaxQuantityReached}
              className={`w-full py-5 md:py-7 rounded-2xl md:rounded-3xl font-bold text-base md:text-lg shadow-2xl transition-all flex items-center justify-center gap-4 group ${
                isMaxQuantityReached 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-[#064e3b] text-emerald-50 hover:bg-emerald-900 hover:shadow-emerald-900/40'
              }`}
            >
              {isMaxQuantityReached ? (
                <>
                  <Check className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="text-sm md:text-base">Maximum Quantity Added ({getCartItemQuantity()}/2)</span>
                </>
              ) : (
                <>
                  <span className="text-sm md:text-base">Add to Royal Box</span>
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform" />
                </>
              )}
            </button>
            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              <Check className="w-3 h-3 text-emerald-500" /> Insured White-Glove Delivery
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Spec = ({ label, value }) => {
  return (
    <div className="space-y-1">
      <p className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">{label}</p>
      <p className="font-medium text-emerald-950">{value}</p>
    </div>
  );
};

export default ProductDetailView;
