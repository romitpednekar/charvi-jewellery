import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ShoppingBag, 
  X, 
  Filter, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Check,
  Info,
  Menu
} from 'lucide-react';

/** * JSON DATA SOURCE
 * Structured for easy API replacement.
 */
const JEWELLERY_DATA = [
  { 
    id: 1, 
    name: "Celestial Diamond Ring", 
    category: "Rings", 
    gender: "Female",
    material: "18k White Gold",
    price: 2500, 
    grams: "4.5g",
    makingCharges: "12%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544161515-4ad6ce6ec894?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1588444839138-eb6a5c305a2a?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A breathtaking celestial-inspired ring featuring a 1-carat brilliant-cut diamond surrounded by a halo of starlight-grade pave stones.",
    pattern: "Solitaire Halo",
    availability: "In Stock"
  },
  { 
    id: 2, 
    name: "Royal Emerald Majesty", 
    category: "Necklaces", 
    gender: "Female",
    material: "22k Yellow Gold",
    price: 8900, 
    grams: "42.0g",
    makingCharges: "15%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616150638538-ffb0679a3fc4?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Hand-selected Zambian emeralds totaling 15 carats, interlaced with intricate gold filigree. A piece fit for royalty.",
    pattern: "Antique Filigree",
    availability: "Made to Order"
  },
  { 
    id: 3, 
    name: "Classic Men's Signet", 
    category: "Rings", 
    gender: "Male",
    material: "950 Platinum",
    price: 1500, 
    grams: "12.0g",
    makingCharges: "10%",
    featured: false, 
    images: [
      "https://images.unsplash.com/photo-1603561591411-071c4f723935?auto=format&fit=crop&q=80&w=800"
    ],
    description: "A bold, minimalist signet ring crafted from pure platinum with a brushed satin finish for the modern gentleman.",
    pattern: "Brushed Satin",
    availability: "In Stock"
  },
  { 
    id: 4, 
    name: "Starlight Bracelet", 
    category: "Bracelets", 
    gender: "Female",
    material: "Rose Gold",
    price: 3400, 
    grams: "18.5g",
    makingCharges: "14%",
    featured: true, 
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800"
    ],
    description: "Fluid rose gold links that catch the light like a night sky. Features an invisible diamond clasp.",
    pattern: "Tennis Link",
    availability: "In Stock"
  }
];

// --- LOGO COMPONENT ---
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

export default function App() {
  const [activeTab, setActiveTab] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    gender: 'All',
    priceRange: 'All',
    material: 'All'
  });

  const activeFilterCount = Object.entries(filters).filter(([key, val]) => val !== 'All').length;

  const filteredProducts = useMemo(() => {
    return JEWELLERY_DATA.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = filters.category === 'All' || item.category === filters.category;
      const matchesGender = filters.gender === 'All' || item.gender === filters.gender;
      const matchesMaterial = filters.material === 'All' || item.material.includes(filters.material);
      
      let matchesPrice = true;
      if (filters.priceRange === 'low') matchesPrice = item.price < 2000;
      if (filters.priceRange === 'mid') matchesPrice = item.price >= 2000 && item.price <= 5000;
      if (filters.priceRange === 'high') matchesPrice = item.price > 5000;

      const baseFilter = activeTab === 'featured' ? item.featured : true;
      return baseFilter && matchesSearch && matchesCat && matchesGender && matchesMaterial && matchesPrice;
    });
  }, [searchTerm, filters, activeTab]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 font-sans selection:bg-[#064e3b] selection:text-white transition-colors duration-500">
      
      {/* --- NAVIGATION --- */}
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

      {/* --- DRAWERS --- */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cart={cart} setCart={setCart} />
      <FilterModal 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        filters={filters} 
        setFilters={setFilters} 
      />

      {/* --- MAIN CONTENT --- */}
      <main className="pt-24 pb-20">
        <AnimatePresence mode="wait">
          {selectedProduct ? (
            <ProductDetailView 
              key="detail" 
              product={selectedProduct} 
              onBack={() => setSelectedProduct(null)} 
              onAdd={addToCart}
            />
          ) : (
            <motion.div 
              key="grid"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
            >
              {/* SEARCH SECTION */}
              <div className="max-w-5xl mx-auto px-4 mt-12 mb-16">
                <div className="text-center mb-12">
                  <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-4xl md:text-6xl text-[#064e3b] mb-4"
                  >
                    {activeTab === 'featured' ? 'A Legacy of Radiant Artistry' : 'The Bespoke Collection'}
                  </motion.h1>
                  <p className="text-sm tracking-[0.4em] uppercase text-emerald-800/60 font-medium">Where every piece tells a story</p>
                  <div className="w-16 h-[1px] bg-amber-400 mx-auto mt-6" />
                </div>

                <div className="relative group max-w-2xl mx-auto">
                  <div className="absolute inset-y-0 left-6 flex items-center">
                    <Search className="w-5 h-5 text-slate-300 group-focus-within:text-emerald-700" />
                  </div>
                  <input 
                    type="text"
                    placeholder="Search by name, category or material..."
                    className="w-full bg-white border border-slate-100 rounded-2xl py-5 pl-16 pr-20 text-lg shadow-sm focus:shadow-xl focus:ring-1 focus:ring-emerald-100 outline-none transition-all placeholder:text-slate-300"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button 
                    onClick={() => setIsFilterOpen(true)}
                    className={`absolute inset-y-2 right-2 px-6 rounded-xl flex items-center gap-2 transition-all ${
                      activeFilterCount > 0 ? 'bg-[#064e3b] text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm font-semibold">Refine</span>
                    {activeFilterCount > 0 && (
                      <span className="bg-amber-400 text-emerald-950 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* PRODUCT GRID */}
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {filteredProducts.map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} onClick={() => handleProductClick(p)} />
                  ))}
                </div>
                {filteredProducts.length === 0 && (
                  <div className="text-center py-40 bg-white/50 rounded-[3rem] border border-dashed border-slate-200">
                    <Info className="w-12 h-12 mx-auto text-slate-200 mb-4" />
                    <p className="text-slate-400 font-medium italic">No treasures found matching your criteria.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-[#022c22] text-white py-24 mt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <BrandLogo light />
            <p className="text-emerald-50/40 text-sm leading-relaxed max-w-xs">
              Meticulously handcrafted since 1994. We celebrate the intersection of heritage techniques and contemporary brilliance.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-amber-400 uppercase tracking-widest text-[10px] font-bold">The Atelier</h4>
            <div className="flex flex-col gap-3 text-sm text-emerald-50/60">
              <a href="#" className="hover:text-amber-200 transition-colors">Bespoke Design Journey</a>
              <a href="#" className="hover:text-amber-200 transition-colors">Sourcing Ethos</a>
              <a href="#" className="hover:text-amber-200 transition-colors">Private Viewings</a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-amber-400 uppercase tracking-widest text-[10px] font-bold">Location</h4>
            <p className="text-sm text-emerald-50/60 leading-relaxed">
              Level 4, The Royal Promenade, <br /> Marine Drive, Mumbai, 400020
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function ProductCard({ product, index, onClick }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-2">
        <motion.img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-emerald-950/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
           <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-between shadow-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-900">View Details</span>
              <ArrowRight className="w-4 h-4 text-emerald-900" />
           </div>
        </div>
        {product.featured && (
          <div className="absolute top-6 left-6">
            <span className="bg-[#064e3b] text-emerald-50 text-[9px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-lg">Featured</span>
          </div>
        )}
      </div>
      <div className="mt-6 px-2 space-y-1">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-xl text-slate-800 group-hover:text-emerald-800 transition-colors">{product.name}</h3>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-400 uppercase tracking-widest">{product.category}</p>
          <p className="text-emerald-900 font-bold tracking-tight">${product.price.toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ProductDetailView({ product, onBack, onAdd }) {
  const [activeImg, setActiveImg] = useState(0);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 py-4"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-3 text-slate-400 hover:text-emerald-800 mb-10 group"
      >
        <div className="p-2 rounded-full border border-slate-100 group-hover:border-emerald-200 transition-all">
          <ChevronLeft className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Return to Gallery</span>
      </button>

      <div className="grid lg:grid-cols-12 gap-20">
        <div className="lg:col-span-7 space-y-8">
          <div className="relative aspect-[4/5] bg-white rounded-[4rem] overflow-hidden shadow-2xl">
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
              <div className="absolute inset-y-0 w-full flex items-center justify-between px-8 pointer-events-none">
                <button 
                  onClick={() => setActiveImg(prev => (prev === 0 ? product.images.length - 1 : prev - 1))}
                  className="pointer-events-auto p-5 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all shadow-lg"
                >
                  <ChevronLeft />
                </button>
                <button 
                  onClick={() => setActiveImg(prev => (prev === product.images.length - 1 ? 0 : prev + 1))}
                  className="pointer-events-auto p-5 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all shadow-lg"
                >
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 px-2">
            {product.images.map((img, i) => (
              <button 
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-28 h-28 rounded-3xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImg === i ? 'border-amber-400 ring-4 ring-amber-100 scale-105 shadow-xl' : 'border-transparent opacity-40 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center space-y-12">
          <div>
            <span className="text-amber-600 font-bold tracking-[0.4em] uppercase text-[10px] mb-4 block">Bespoke Masterpiece</span>
            <h1 className="font-serif text-5xl md:text-6xl text-emerald-950 mb-6 leading-tight">{product.name}</h1>
            <p className="text-4xl font-light text-emerald-800">${product.price.toLocaleString()}</p>
          </div>

          <p className="text-slate-500 leading-relaxed text-lg font-light">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 pt-8 border-t border-slate-100">
             <Spec label="Design Style" value={product.pattern} />
             <Spec label="Signature Metal" value={product.material} />
             <Spec label="Net Weight" value={product.grams} />
             <Spec label="Handcrafting" value={product.makingCharges} />
          </div>

          <div className="pt-10 space-y-6">
            <button 
              onClick={() => onAdd(product)}
              className="w-full bg-[#064e3b] text-emerald-50 py-7 rounded-3xl font-bold text-lg hover:bg-emerald-900 shadow-2xl hover:shadow-emerald-900/40 transition-all flex items-center justify-center gap-4 group"
            >
              Add to Royal Box <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
              <Check className="w-3 h-3 text-emerald-500" /> Insured White-Glove Delivery
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Spec({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">{label}</p>
      <p className="font-medium text-emerald-950">{value}</p>
    </div>
  );
}

function FilterModal({ isOpen, onClose, filters, setFilters }) {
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
             Show Featured Gallery
           </button>
        </div>
      </motion.div>
    </div>
  );
}

function CartDrawer({ isOpen, onClose, cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const removeItem = (idx) => {
    const newCart = [...cart];
    newCart.splice(idx, 1);
    setCart(newCart);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-emerald-950/30 backdrop-blur-md z-[110]" />
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#faf9f6] z-[120] shadow-2xl p-10 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12 pb-6 border-b border-emerald-900/5">
               <h3 className="font-serif text-4xl text-emerald-950">The Royal Box</h3>
               <button onClick={onClose} className="p-3 bg-white hover:shadow-md rounded-full transition-all"><X /></button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-10 pr-2 scrollbar-hide">
              {cart.length === 0 ? (
                <div className="py-32 text-center flex flex-col items-center gap-6 opacity-20">
                  <ShoppingBag className="w-16 h-16" />
                  <p className="font-medium tracking-widest text-sm uppercase">Selection Box Empty</p>
                </div>
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="flex gap-6 items-center group">
                    <div className="w-24 h-28 rounded-3xl overflow-hidden shadow-lg border border-white">
                      <img src={item.images[0]} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="font-serif text-xl text-emerald-950">{item.name}</h4>
                      <p className="text-amber-700 font-bold">${item.price.toLocaleString()}</p>
                      <p className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">{item.material}</p>
                    </div>
                    <button onClick={() => removeItem(i)} className="text-slate-200 hover:text-red-400 transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="mt-12 space-y-8 pt-10 border-t border-emerald-900/5">
                <div className="flex justify-between items-end">
                   <div>
                      <p className="text-slate-300 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Total Valuation</p>
                      <p className="text-4xl font-serif text-emerald-950">${total.toLocaleString()}</p>
                   </div>
                </div>
                <button className="w-full bg-emerald-950 text-emerald-50 py-7 rounded-[2rem] font-bold text-lg hover:bg-emerald-900 shadow-2xl transition-all">
                  Request Private Viewing
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}