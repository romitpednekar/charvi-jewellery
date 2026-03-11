import { X, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const FilterModal = ({ isOpen, onClose, filters, setFilters }) => {
  if (!isOpen) return null;

  const categories = ["All", "Rings", "Necklaces", "Earrings", "Bracelets"];
  const genders = ["All", "Male", "Female"];
  const prices = [
    { id: 'All', label: 'All Tiers' },
    { id: 'low', label: 'Under $2,000' },
    { id: 'mid', label: '$2,000 - $5,000' },
    { id: 'high', label: 'Above $5,000' }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md" onClick={onClose} />
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-xl rounded-[4rem] p-12 relative z-10 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-12">
          <h3 className="font-serif text-4xl text-emerald-950">Refine Your Selection</h3>
          <button onClick={onClose} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"><X /></button>
        </div>

        <div className="space-y-12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-300 mb-6">Product Category</p>
            <div className="flex flex-wrap gap-3">
              {categories.map(c => (
                <button 
                  key={c}
                  onClick={() => setFilters({...filters, category: c})}
                  className={`px-6 py-3 rounded-2xl text-sm font-semibold transition-all ${filters.category === c ? 'bg-[#064e3b] text-emerald-50 shadow-xl shadow-emerald-900/20' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-300 mb-6">Gender</p>
            <div className="flex gap-4">
              {genders.map(g => (
                <button 
                  key={g}
                  onClick={() => setFilters({...filters, gender: g})}
                  className={`flex-1 py-4 rounded-2xl text-sm font-semibold transition-all border-2 ${filters.gender === g ? 'border-[#064e3b] bg-[#064e3b]/5 text-emerald-900' : 'border-slate-100 text-slate-400'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-300 mb-6">Price Tier</p>
            <div className="grid grid-cols-2 gap-4">
              {prices.map(p => (
                <button 
                  key={p.id}
                  onClick={() => setFilters({...filters, priceRange: p.id})}
                  className={`p-5 rounded-3xl border-2 text-sm font-semibold text-left transition-all flex items-center justify-between ${filters.priceRange === p.id ? 'border-amber-400 bg-amber-50 text-amber-900' : 'border-slate-50 bg-slate-50 text-slate-400'}`}
                >
                  {p.label}
                  {filters.priceRange === p.id && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex gap-4">
           <button 
             onClick={() => setFilters({category: 'All', gender: 'All', priceRange: 'All', material: 'All'})}
             className="flex-1 py-5 rounded-3xl text-slate-400 font-bold hover:bg-slate-50 transition-colors"
           >
             Reset Filters
           </button>
           <button 
             onClick={onClose}
             className="flex-[2] py-5 rounded-3xl bg-emerald-950 text-emerald-50 font-bold hover:bg-emerald-900 transition-colors shadow-xl"
           >
             Show Curated Gallery
           </button>
        </div>
      </motion.div>
    </div>
  );
};

export default FilterModal;
