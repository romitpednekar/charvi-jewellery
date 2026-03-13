import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, index, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:rounded-[2.5rem] bg-slate-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-1 sm:group-hover:-translate-y-2">
        <motion.img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-emerald-950/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
           <div className="bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center justify-between shadow-xl">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-emerald-900">View Details</span>
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-900" />
           </div>
        </div>
        {product.featured && (
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <span className="bg-[#064e3b] text-emerald-50 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full shadow-lg">Featured</span>
          </div>
        )}
      </div>
      <div className="mt-4 sm:mt-6 px-2 space-y-1">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg sm:text-xl text-slate-800 group-hover:text-emerald-800 transition-colors line-clamp-1">{product.name}</h3>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-xs text-slate-400 uppercase tracking-widest">{product.category}</p>
          <p className="text-sm sm:text-base text-emerald-900 font-bold tracking-tight">${product.price.toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
