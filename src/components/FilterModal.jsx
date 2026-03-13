import { X, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import {useState} from 'react';

const FilterModal = ({ isOpen, onClose, filters, setFilters }) => {
  if (!isOpen) return null;
  
  const [priceValue, setPriceValue] = useState(
    filters.priceRange === 'low' ? 1000 : 
    filters.priceRange === 'mid' ? 3500 : 
    filters.priceRange === 'high' ? 7500 : 10000
  );

  const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];
  const genders = ["All", "Male", "Female"];
  
  const getPriceRange = (value) => {
    if (value <= 2000) return 'low';
    if (value <= 5000) return 'mid';
    return 'high';
  };
  
  const getPriceLabel = (value) => {
    if (value >= 10000) return 'All Prices';
    if (value <= 2000) return `Under $${value.toLocaleString()}`;
    return `Up to $${value.toLocaleString()}`;
  };

  const handlePriceChange = (value) => {
    setPriceValue(value);
    const range = value >= 10000 ? 'All' : getPriceRange(value);
    setFilters({...filters, priceRange: range});
  };

  return (
    <>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          background: #064e3b;
          border: 2px solid white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          transition: all 0.2s;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #064e3b;
          border: 2px solid white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          transition: all 0.2s;
        }
        .slider::-moz-range-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
      `}</style>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md" onClick={onClose} />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-lg rounded-[2rem] md:rounded-[4rem] p-6 md:p-12 relative z-10 shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-8 md:mb-12">
          <h3 className="font-serif text-2xl md:text-4xl text-emerald-950">Refine Your Selection</h3>
          <button onClick={onClose} className="p-2 md:p-3 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-4 h-4 md:w-5 md:h-5" />
          </button>
        </div>

        <div className="space-y-8 md:space-y-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-600 mb-4 md:mb-6">Product Category</p>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {categories.map(c => (
                <button 
                  key={c}
                  onClick={() => setFilters({...filters, category: c})}
                  className={`px-4 py-2 md:px-6 md:py-3 rounded-xl md:rounded-2xl text-sm font-semibold transition-all ${filters.category === c ? 'bg-[#064e3b] text-emerald-50 shadow-xl shadow-emerald-900/20' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-600 mb-4 md:mb-6">Gender</p>
            <div className="flex gap-3 md:gap-4">
              {genders.map(g => (
                <button 
                  key={g}
                  onClick={() => setFilters({...filters, gender: g})}
                  className={`flex-1 py-3 md:py-4 rounded-xl md:rounded-2xl text-sm font-semibold transition-all border-2 ${filters.gender === g ? 'border-[#064e3b] bg-[#064e3b]/5 text-emerald-900' : 'border-slate-100 text-slate-400'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-600 mb-4 md:mb-6">Price Range</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-base md:text-lg font-semibold text-emerald-900">{getPriceLabel(priceValue)}</span>
                <span className="text-sm md:text-base text-slate-500">${priceValue.toLocaleString()}</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="100"
                  value={priceValue}
                  onChange={(e) => handlePriceChange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #064e3b 0%, #064e3b ${(priceValue / 10000) * 100}%, #e2e8f0 ${(priceValue / 10000) * 100}%, #e2e8f0 100%)`
                  }}
                />
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>$0</span>
                  <span>$10,000+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16 flex gap-3 md:gap-4">
           <button 
             onClick={() => setFilters({category: 'All', gender: 'All', priceRange: 'All', material: 'All'})}
             className="flex-1 py-3 md:py-5 rounded-xl md:rounded-3xl text-slate-400 font-bold hover:bg-slate-50 transition-colors text-sm md:text-base"
           >
             Reset Filters
           </button>
           <button 
             onClick={onClose}
             className="flex-[2] py-3 md:py-5 rounded-xl md:rounded-3xl bg-emerald-950 text-emerald-50 font-bold hover:bg-emerald-900 transition-colors shadow-xl text-sm md:text-base"
           >
             Show Gallery
           </button>
        </div>
      </motion.div>
      </div>
    </>
  );
};

export default FilterModal;
