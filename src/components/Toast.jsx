import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingBag } from 'lucide-react';

const Toast = ({ isVisible, message, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[200] pointer-events-none"
        >
          <div className="bg-gradient-to-r from-[#064e3b] to-emerald-800 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 min-w-[300px] backdrop-blur-lg border border-emerald-700/20">
            <div className="relative">
              <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-amber-300" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full flex items-center justify-center"
              >
                <ShoppingBag className="w-2 h-2 text-emerald-950" />
              </motion.div>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm tracking-wide">{message}</p>
              <p className="text-xs text-emerald-100/70 mt-1">Added to your Royal Box</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
