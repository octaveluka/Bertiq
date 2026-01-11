
import React from 'react';
import { Language } from '../types';

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <footer className="py-16 border-t border-darkBorder bg-black/40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center font-outfit font-black text-darkBg">B</div>
              <span className="text-xl font-outfit font-bold tracking-tight">BET<span className="text-gold">IQ</span></span>
            </div>
            <p className="text-gray-500 max-w-sm">
              {lang === 'fr' 
                ? "La plateforme de pronostics leader, propulsée par l'intelligence artificielle multi-moteur pour une précision sans égale." 
                : "The leading prediction platform, powered by multi-engine artificial intelligence for unparalleled accuracy."}
            </p>
          </div>
          
          <div className="space-y-4">
            <h5 className="font-bold uppercase tracking-widest text-xs text-gold">App</h5>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="/_BETIQ_AI.apk" download className="hover:text-white transition-colors">{lang === 'fr' ? 'Télécharger APK' : 'Download APK'}</a></li>
              <li><a href="#vip" className="hover:text-white transition-colors">Elite VIP</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Guide Stratégique' : 'Strategy Guide'}</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-bold uppercase tracking-widest text-xs text-gold">Legal</h5>
            <ul className="space-y-2 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'fr' ? 'Conditions' : 'Terms'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 uppercase font-bold tracking-widest">
          <p>© 2024 BETIQ AI ENGINE. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/30">Twitter</a>
            <a href="#" className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/30">Telegram</a>
            <a href="#" className="hover:text-gold transition-colors underline underline-offset-4 decoration-gold/30">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
