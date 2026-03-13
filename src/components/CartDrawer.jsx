import { AnimatePresence, motion } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, Sparkles, Crown, Check } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cart, setCart, updateCartQuantity, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose} 
            className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm z-[110]" 
          />
          <motion.div 
            initial={{ x: '100%', opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }} 
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-[#faf9f6] to-white z-[120] shadow-2xl flex flex-col font-sans"
          >
            {/* HEADER */}
            <div className="relative bg-gradient-to-r from-[#064e3b] to-emerald-800 px-6 pt-6 pb-10 rounded-b-3xl">
              <div className="absolute top-4 right-4">
                <button 
                  onClick={onClose} 
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all group"
                >
                  <X className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>
              
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-amber-400/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-amber-400/30">
                  <Crown className="w-6 h-6 text-amber-300" />
                </div>
                <div>
                  <h3 className="font-serif text-3xl text-white mb-1">The Royal Box</h3>
                  <p className="text-emerald-100 text-sm font-sans font-medium">Your Featured Selection</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  <span>{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
                </div>
                <div className="h-4 w-px bg-white/20"></div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Limited Edition</span>
                </div>
              </div>
            </div>

            {/* CART ITEMS */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center gap-4">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-emerald-300" />
                  </div>
                  <div>
                    <p className="font-serif text-xl text-emerald-900 mb-2">Your Royal Box is Empty</p>
                    <p className="text-slate-500 text-sm font-sans">Discover timeless pieces to add to your collection</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-6 py-2 bg-emerald-900 text-white rounded-2xl font-medium hover:bg-emerald-800 transition-colors text-sm"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 border border-emerald-100/50 hover:border-emerald-200"
                  >
                    <div className="flex gap-4">
                      {/* PRODUCT IMAGE */}
                      <div className="relative flex-shrink-0">
                        <div className="w-24 h-28 rounded-2xl overflow-hidden shadow-md border-2 border-white">
                          <img 
                            src={item.images[0]} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            alt={item.name} 
                          />
                        </div>
                        {(item.quantity || 1) > 1 && (
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                            <span className="text-xs font-bold text-emerald-900">{item.quantity}</span>
                          </div>
                        )}
                      </div>

                      {/* PRODUCT DETAILS */}
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-serif text-lg text-emerald-950 mb-1 leading-tight line-clamp-1">{item.name}</h4>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-amber-600 font-bold font-sans">${item.price.toLocaleString()}</span>
                            <span className="text-slate-400 text-xs font-sans">×</span>
                            <span className="text-emerald-700 font-semibold text-xs font-sans">{item.quantity || 1}</span>
                            <span className="text-emerald-900 font-medium text-xs font-sans">= ${(item.price * (item.quantity || 1)).toLocaleString()}</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full font-sans">
                              {item.material}
                            </span>
                            <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-medium rounded-full font-sans">
                              {item.category}
                            </span>
                          </div>
                        </div>
                        
                        {/* QUANTITY CONTROLS */}
                        <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                          <div className="flex items-center gap-1 bg-emerald-50 rounded-xl p-1">
                            <button 
                              onClick={() => updateCartQuantity(item.id, -1)}
                              disabled={(item.quantity || 1) <= 1}
                              className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-emerald-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                            >
                              <Minus className="w-3 h-3 text-emerald-700" />
                            </button>
                            <span className="w-8 text-center font-bold text-emerald-900 text-sm font-sans">
                              {item.quantity || 1}
                            </span>
                            <button 
                              onClick={() => updateCartQuantity(item.id, 1)}
                              disabled={(item.quantity || 1) >= 2}
                              className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-emerald-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm"
                            >
                              <Plus className="w-3 h-3 text-emerald-700" />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="w-7 h-7 rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all flex items-center justify-center group"
                          >
                            <Trash2 className="w-3 h-3 group-hover:scale-110 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* FOOTER */}
            {cart.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-emerald-50 to-amber-50 px-6 py-6 border-t border-emerald-100"
              >
                <div className="space-y-4">
                  {/* TOTAL */}
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-slate-600 text-xs uppercase tracking-wider font-medium mb-1 font-sans">Total Valuation</p>
                      <p className="text-3xl font-serif text-emerald-950">${total.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-amber-600 font-sans">{totalItems} {totalItems === 1 ? 'Piece' : 'Pieces'}</p>
                    </div>
                  </div>
                  
                  {/* CTA BUTTONS */}
                  <div className="space-y-2">
                    <button className="w-full bg-gradient-to-r from-[#064e3b] to-emerald-700 text-white py-4 rounded-2xl font-bold text-base hover:shadow-lg hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 group font-sans">
                      <Crown className="w-4 h-4" />
                      Request Private Viewing
                      <Sparkles className="w-3 h-3 group-hover:rotate-12 transition-transform" />
                    </button>
                    <button 
                      onClick={onClose}
                      className="w-full bg-white text-emerald-900 py-3 rounded-2xl font-semibold border-2 border-emerald-200 hover:bg-emerald-50 transition-all text-sm font-sans"
                    >
                      Continue Shopping
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-center gap-1 text-xs text-slate-500 font-sans">
                    <Check className="w-3 h-3 text-emerald-500" />
                    <span>Complimentary white-glove delivery</span>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
