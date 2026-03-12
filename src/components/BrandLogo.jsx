import { motion } from 'framer-motion';
import brandImage from '../assets/images/charvi.png';

const BrandLogo = ({ light = false, useImage = false }) => (
  <div className="flex items-center gap-3 cursor-pointer group">
    <div className="relative w-16 h-16 flex items-center justify-center">
      {useImage ? (
        <motion.img 
          src={brandImage}
          alt="Charvi's Jewellery"
          className="w-full h-full object-contain"
          whileHover={{ rotate: 15 }}
        />
      ) : (
        <motion.svg 
          viewBox="0 0 500 500" 
          className={`w-full h-full ${light ? '' : ''}`}
          whileHover={{ rotate: 15 }}
        >
          <defs>
            <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C59341" />
              <stop offset="25%" stopColor="#E2C17D" />
              <stop offset="50%" stopColor="#FDF1B8" />
              <stop offset="75%" stopColor="#D4AF60" />
              <stop offset="100%" stopColor="#A67B27" />
            </linearGradient>
            
            <radialGradient id="diamond" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#EAEFF5" />
              <stop offset="100%" stopColor="#A1B0C4" />
            </radialGradient>
          </defs>

          <g transform="translate(10, -20)">
            <path d="M 270 140 C 150 120, 80 230, 110 330 C 130 390, 180 430, 250 420 C 310 410, 340 360, 345 320" 
                  fill="none" stroke="url(#gold)" strokeWidth="6" strokeLinecap="round" />

            <path d="M 310 180 C 230 150, 140 220, 160 320 C 170 380, 230 400, 280 370 C 320 345, 335 320, 345 320" 
                  fill="none" stroke="url(#gold)" strokeWidth="20" strokeLinecap="round" />

            <path d="M 230 155 C 290 120, 380 150, 340 220 C 320 255, 270 230, 260 200" 
                  fill="none" stroke="url(#gold)" strokeWidth="12" strokeLinecap="round" />

            <g transform="translate(345, 320)">
              <circle cx="0" cy="0" r="32" fill="url(#gold)" />
              
              <circle cx="0" cy="0" r="26" fill="url(#diamond)" />
              
              <path d="M 0 -26 L 18 -18 L 26 0 L 18 18 L 0 26 L -18 18 L -26 0 L -18 -18 Z" 
                    fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.9"/>
              <path d="M -13 -13 L 13 13 M 13 -13 L -13 13" 
                    stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6"/>
              <circle cx="0" cy="0" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.8"/>
            </g>
          </g>
        </motion.svg>
      )}
    </div>
    <div className="flex flex-col -space-y-1">
      <span className={`font-serif text-2xl tracking-[0.2em] font-bold bg-gradient-to-r from-[#C59341] via-[#E2C17D] to-[#FDF1B8] bg-clip-text text-transparent drop-shadow-sm ${light ? '' : ''}`}>CHARVI'S</span>
      <span className={`text-[10px] tracking-[0.5em] font-light uppercase bg-gradient-to-r from-[#D4AF60] via-[#FDF1B8] to-[#C59341] bg-clip-text text-transparent ${light ? '' : ''}`}>Jewellery</span>
    </div>
  </div>
);

export default BrandLogo;
