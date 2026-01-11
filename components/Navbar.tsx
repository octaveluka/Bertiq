
import React from 'react';
import { Language } from '../types';
import { Languages, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, toggleLang }) => {
  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center font-outfit font-black text-darkBg text-xl shadow-[0_0_20px_rgba(193,140,50,0.3)]">
            B
          </div>
          <span className="text-2xl font-outfit font-bold tracking-tight">
            BET<span className="text-gold">IQ</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#features" className="hover:text-gold transition-colors">{lang === 'fr' ? 'Fonctionnalités' : 'Features'}</a>
          <a href="#engine" className="hover:text-gold transition-colors">{lang === 'fr' ? 'Technologie' : 'Technology'}</a>
          <a href="#vip" className="hover:text-gold transition-colors">VIP</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-darkBorder hover:bg-white/5 transition-all text-sm font-semibold"
          >
            <Languages size={16} className="text-gold" />
            {lang.toUpperCase()}
          </button>
          
          <button className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gold text-darkBg font-bold hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-gold/20">
            <ShieldCheck size={18} />
            {lang === 'fr' ? 'Connexion' : 'Login'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
