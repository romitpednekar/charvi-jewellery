import React from 'react';
import BrandLogo from './BrandLogo';

const Footer = () => {
  return (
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
  );
};

export default Footer;
