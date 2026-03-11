import React, { useState, useMemo, useEffect } from 'react';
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
  ChevronLeft,
  ChevronRight,
  Check,
  Info,
  Menu,
  Plus,
  Minus
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import ProductCard from './components/ProductCard';
import ProductDetailView from './components/ProductDetailView';
import FilterModal from './components/FilterModal';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import { fetchJewelleryData } from './services/jewelleryApi';

export default function App() {
  const [jewelleryData, setJewelleryData] = useState([]);
  const [activeTab, setActiveTab] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    gender: 'All',
    priceRange: 'All',
    material: 'All'
  });

  useEffect(() => {
    fetchJewelleryData().then(data => setJewelleryData(data));
  }, []);

  const activeFilterCount = Object.entries(filters).filter(([, val]) => val !== 'All').length;

  const filteredProducts = useMemo(() => {
    return jewelleryData.filter(item => {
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
  }, [jewelleryData, searchTerm, filters, activeTab]);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    const currentQuantity = existingItem ? existingItem.quantity : 0;
    
    if (currentQuantity >= 2) {
      setToastMessage(`${product.name} - Maximum quantity reached`);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
      return;
    }
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
      setToastMessage(`${product.name} - Quantity increased`);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      setToastMessage(`${product.name} - Added to Royal Box`);
    }
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const updateCartQuantity = (productId, change) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + change;
        if (newQuantity <= 0) return null;
        if (newQuantity > 2) return item;
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 font-sans selection:bg-[#064e3b] selection:text-white transition-colors duration-500">
      
      {/* NAVIGATION */}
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
                {tab === 'featured' ? 'Curated' : tab === 'designs' ? 'Bespoke' : 'Atelier'}
                {activeTab === tab && <motion.div layoutId="navline" className="h-0.5 bg-amber-300 mt-1" />}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setIsCartOpen(true)} className="relative p-3 bg-white/5 hover:bg-white/10 text-emerald-50 rounded-full transition-all">
              <ShoppingBag className="w-5 h-5" />
              {cart.reduce((total, item) => total + (item.quantity || 1), 0) > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-emerald-900">
                  {cart.reduce((total, item) => total + (item.quantity || 1), 0)}
                </span>
              )}
            </button>
            <button className="lg:hidden text-white p-2" aria-label="Menu">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* DRAWERS */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart} 
        setCart={setCart}
        updateCartQuantity={updateCartQuantity}
        removeFromCart={removeFromCart}
      />
      <FilterModal 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)} 
        filters={filters} 
        setFilters={setFilters} 
      />

      {/* MAIN CONTENT */}
      <main className="pt-24 pb-20">
        <AnimatePresence mode="wait">
          {selectedProduct ? (
            <ProductDetailView 
              key="detail" 
              product={selectedProduct} 
              onBack={() => setSelectedProduct(null)} 
              onAdd={addToCart}
              cart={cart}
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
                  {filteredProducts.length === 0 && (
                    <div className="text-center py-40 bg-white/50 rounded-[3rem] border border-dashed border-slate-200">
                      <Info className="w-12 h-12 mx-auto text-slate-200 mb-4" />
                      <p className="text-slate-400 font-medium italic">No treasures found matching your criteria.</p>
                    </div>
                  )}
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
      
      {/* TOAST NOTIFICATION */}
      <Toast 
        isVisible={showToast} 
        message={toastMessage} 
        onClose={() => setShowToast(false)} 
      />
    </div>
  );
}
