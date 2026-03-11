import { motion } from 'framer-motion';

const BrandLogo = ({ light = false }) => (
  <div className="flex items-center gap-3 cursor-pointer group">
    <div className="relative w-12 h-12 flex items-center justify-center">
      <motion.svg 
        viewBox="0 0 100 100" 
        className={`w-full h-full fill-none ${light ? 'stroke-white' : 'stroke-[#064e3b]'}`}
        whileHover={{ rotate: 15 }}
      >
        <circle cx="50" cy="50" r="45" strokeWidth="1.5" strokeOpacity="0.2" />
        <path d="M75 30 C65 5, 25 15, 25 50 C25 85, 65 95, 75 70" strokeWidth="3" />
        <path d="M50 35 L62 50 L50 65 L38 50 Z" strokeWidth="2" className={light ? 'fill-white/20' : 'fill-[#b45309]/20'} />
      </motion.svg>
    </div>
    <div className="flex flex-col -space-y-1">
      <span className={`font-serif text-2xl tracking-[0.2em] font-bold ${light ? 'text-white' : 'text-[#064e3b]'}`}>CHARVI'S</span>
      <span className={`text-[10px] tracking-[0.5em] font-light uppercase ${light ? 'text-emerald-200' : 'text-emerald-800'}`}>Jewellery</span>
    </div>
  </div>
);

export default BrandLogo;
