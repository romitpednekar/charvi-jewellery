import React, { useState, useMemo, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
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
  Minus,
  Sparkles,
  Crown
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import ProductCard from './components/ProductCard';
import ProductDetailView from './components/ProductDetailView';
import FilterModal from './components/FilterModal';
import CartDrawer from './components/CartDrawer';
import Toast from './components/Toast';
import { fetchJewelleryData } from './services/jewelleryApi';

// Main app content that uses router hooks
function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [jewelleryData, setJewelleryData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const useImageLogo = true;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'All',
    gender: 'All',
    priceRange: 'All',
    material: 'All'
  });

  // Get active tab from URL path
  const getActiveTabFromPath = () => {
    const path = location.pathname;
    if (path === '/' || path === '/featured') return 'featured';
    if (path === '/bespoke') return 'designs';
    if (path === '/contact') return 'contact';
    return 'featured';
  };

  const [activeTab, setActiveTab] = useState(getActiveTabFromPath());

  useEffect(() => {
    fetchJewelleryData().then(data => setJewelleryData(data));
  }, []);

  // Sync active tab with URL path
  useEffect(() => {
    setActiveTab(getActiveTabFromPath());
  }, [location.pathname]);

  const activeFilterCount = Object.entries(filters).filter(([, val]) => val !== 'All').length;

  const filteredProducts = useMemo(() => {
    return jewelleryData.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = filters.category === 'All' || item.category === filters.category;
      const matchesGender = filters.gender === 'All' || item.gender === filters.gender;
      const matchesMaterial = filters.material === 'All' || item.material.includes(filters.material);
      
      return matchesSearch && matchesCat && matchesGender && matchesMaterial;
    });
  }, [jewelleryData, searchTerm, filters]);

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
    navigate(`/product/${product.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab) => {
    setSelectedProduct(null);
    setActiveTab(tab);
    
    // Navigate to corresponding URL
    if (tab === 'featured') navigate('/');
    else if (tab === 'designs') navigate('/bespoke');
    else if (tab === 'contact') navigate('/contact');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 font-sans selection:bg-[#064e3b] selection:text-white transition-colors duration-500">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full z-50 bg-[#064e3b]/95 backdrop-blur-lg border-b border-emerald-900/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div onClick={() => {handleTabChange('featured');}}>
            <BrandLogo light useImage={useImageLogo} />
          </div>
          
          <div className="hidden lg:flex items-center gap-12">
            {['featured', 'designs', 'contact'].map((tab) => (
              <button 
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`font-medium transition-colors ${
                  activeTab === tab ? 'text-amber-300' : 'text-emerald-50/70 hover:text-emerald-50'
                }`}
              >
                {tab === 'featured' ? 'Featured' : tab === 'designs' ? 'Bespoke' : 'Contact Us'}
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
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden text-white p-2" aria-label="Menu">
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
      
      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm z-[130]" 
            />
            <motion.div 
              initial={{ x: '-100%', opacity: 0 }} 
              animate={{ x: 0, opacity: 1 }} 
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-full max-w-sm bg-white z-[140] shadow-2xl flex flex-col"
            >
              {/* MOBILE MENU HEADER */}
              <div className="relative bg-gradient-to-r from-[#064e3b] to-emerald-800 px-6 pt-6 pb-8">
                <div className="absolute top-4 right-4">
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all group"
                  >
                    <X className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" />
                  </button>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-amber-400/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-amber-400/30">
                    <Crown className="w-6 h-6 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-serif text-3xl text-white mb-1">CHARVI'S</h3>
                    <p className="text-emerald-100 text-sm font-medium">Fine Jewellery</p>
                  </div>
                </div>
              </div>

              {/* MOBILE MENU ITEMS */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-2">
                {['featured', 'designs', 'contact'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => {
                      handleTabChange(tab); 
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full py-4 px-4 rounded-2xl font-medium transition-all text-left ${
                      activeTab === tab 
                        ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-200' 
                        : 'text-slate-700 hover:bg-slate-50 border-2 border-transparent'
                    }`}
                  >
                    {tab === 'featured' ? 'Featured Collection' : tab === 'designs' ? 'Bespoke Designs' : 'Contact Us'}
                  </button>
                ))}
              </div>

              {/* MOBILE MENU FOOTER */}
              <div className="px-6 py-6 border-t border-slate-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">+91 22 2444 8888</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">contact@charvijewellery.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">Marine Drive, Mumbai</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="pt-24 pb-20">
        <Routes>
          <Route path="/product/:id" element={
            selectedProduct ? (
              <ProductDetailView 
                key="detail" 
                product={selectedProduct} 
                onBack={() => {
                  setSelectedProduct(null);
                  navigate(-1);
                }} 
                onAdd={addToCart}
                cart={cart}
              />
            ) : <div>Product not found</div>
          } />
          
          <Route path="/contact" element={
            <div className="max-w-6xl mx-auto px-6 py-16">
              <h1 className="font-serif text-5xl md:text-7xl text-[#064e3b] mb-6 text-center">Get in Touch</h1>
              <p className="text-lg text-slate-600 mb-8 text-center max-w-2xl mx-auto">We invite you to experience the artistry of Charvi's fine jewellery.</p>
              <div className="w-20 h-1 bg-amber-400 mx-auto mb-16" />
              
              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div className="bg-white rounded-[3rem] p-10 shadow-xl">
                  <h3 className="font-serif text-2xl text-emerald-950 mb-6">Contact Us</h3>
                  <div className="space-y-4 text-slate-600">
                    <p className="flex items-center gap-3">
                      <Phone className="w-4 h-4" />
                      +91 22 2444 8888
                    </p>
                    <p className="flex items-center gap-3">
                      <Mail className="w-4 h-4" />
                      contact@charvijewellery.com
                    </p>
                    <p className="flex items-center gap-3">
                      <MapPin className="w-4 h-4" />
                      Level 4, The Royal Promenade, Marine Drive, Mumbai, 400020
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-[3rem] p-10 shadow-xl">
                  <h3 className="font-serif text-2xl text-emerald-950 mb-6">Our Services</h3>
                  <div className="space-y-4 text-slate-600">
                    <p><strong>Private Viewings:</strong> By appointment only</p>
                    <p><strong>Custom Design:</strong> Bespoke jewellery creation</p>
                    <p><strong>Expert Consultation:</strong> Personalized styling sessions</p>
                    <p><strong>After Care:</strong> Lifetime maintenance service</p>
                  </div>
                </div>
              </div>
            </div>
          } />
          
          <Route path="/bespoke" element={
            <div className="px-4 md:px-8 mt-8 mb-12">
              <h1 className="font-serif text-3xl md:text-5xl text-[#064e3b] mb-4 text-center">The Bespoke Collection</h1>
              <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-emerald-800/60 font-medium text-center mb-8">Where every piece tells a story</p>
              
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                  {filteredProducts.filter(p => !p.featured).map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} onClick={() => handleProductClick(p)} />
                  ))}
                  {filteredProducts.filter(p => !p.featured).length === 0 && (
                    <div className="col-span-full text-center py-20">
                      <Info className="w-12 h-12 mx-auto text-slate-200 mb-4" />
                      <p className="text-slate-400">No bespoke pieces found.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          } />
          
          <Route path="/" element={
            <div className="px-4 md:px-8 mt-8 mb-12">
              <h1 className="font-serif text-3xl md:text-5xl text-[#064e3b] mb-4 text-center">A Legacy of Radiant Artistry</h1>
              <p className="text-xs md:text-sm tracking-[0.4em] uppercase text-emerald-800/60 font-medium text-center mb-8">Where every piece tells a story</p>
              
              <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                  {filteredProducts.filter(p => p.featured).map((p, i) => (
                    <ProductCard key={p.id} product={p} index={i} onClick={() => handleProductClick(p)} />
                  ))}
                  {filteredProducts.filter(p => p.featured).length === 0 && (
                    <div className="col-span-full text-center py-20">
                      <Info className="w-12 h-12 mx-auto text-slate-200 mb-4" />
                      <p className="text-slate-400">No featured pieces found.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          } />
        </Routes>
      </main>

      <footer className="bg-[#022c22] text-white py-16 md:py-24 mt-12 md:mt-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <BrandLogo light useImage={useImageLogo} />
            <p className="text-emerald-50/40 text-sm leading-relaxed max-w-xs">
              Meticulously handcrafted since 1994. We celebrate the intersection of heritage techniques and contemporary brilliance.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-amber-400 uppercase tracking-widest text-[10px] font-bold">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm text-emerald-50/60">
              <a href="#" onClick={(e) => {e.preventDefault(); handleTabChange('contact');}} className="hover:text-amber-200 transition-colors">Schedule Consultation</a>
              <a href="#" onClick={(e) => {e.preventDefault(); handleTabChange('contact');}} className="hover:text-amber-200 transition-colors">Visit Our Atelier</a>
              <a href="#" onClick={(e) => {e.preventDefault(); handleTabChange('contact');}} className="hover:text-amber-200 transition-colors">Private Viewings</a>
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

// Main App component with Router wrapper
export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
