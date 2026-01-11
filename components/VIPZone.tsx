
import React from 'react';
import { Language } from '../types';
import { Crown, Key, Star, CheckCircle2, Trophy, Flame } from 'lucide-react';

const VIPZone: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <section id="vip" className="py-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-1/2 bg-gold/5 blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-black uppercase tracking-widest">
            <Crown size={16} />
            Exclusive Access
          </div>
          <h2 className="text-4xl md:text-6xl font-outfit font-black uppercase tracking-tight">
            Zone <span className="text-gold">Elite VIP</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {lang === 'fr' 
              ? "Accédez aux analyses des plus grands championnats et aux 3 '100% Accurate' du jour." 
              : "Access analyses from top championships and the daily '100% Accurate' top 3 picks."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="glass p-12 rounded-[3rem] border-gold/20 bg-gradient-to-br from-darkCard to-black">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold flex items-center gap-3">
                  <Star className="text-gold fill-gold" size={24} />
                  {lang === 'fr' ? 'Avantages Elite' : 'Elite Benefits'}
                </h3>
                <ul className="space-y-4">
                  {[
                    lang === 'fr' ? "Accès illimité aux matchs UCL & Premier League" : "Unlimited access to UCL & Premier League matches",
                    lang === 'fr' ? "Top 3 sélections 'Confiance Max' quotidiennes" : "Daily Top 3 'Max Confidence' selections",
                    lang === 'fr' ? "Indices de buteurs ultra-précis" : "Ultra-precise goalscorer indices",
                    lang === 'fr' ? "Zéro publicité, support prioritaire" : "Zero ads, priority support"
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-4 text-gray-300">
                      <CheckCircle2 className="text-gold shrink-0 mt-1" size={20} />
                      <span className="font-medium">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-6">
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                  {lang === 'fr' ? 'Débloquer via code VIP' : 'Unlock via VIP code'}
                </p>
                <div className="flex gap-4">
                  <div className="flex-1 bg-black/40 border border-gold/30 rounded-2xl px-6 flex items-center gap-4 focus-within:border-gold transition-colors">
                    <Key size={20} className="text-gold/50" />
                    <input 
                      type="text" 
                      placeholder="BETIQ-138774" 
                      className="bg-transparent border-none outline-none w-full py-4 font-mono text-gold placeholder:text-gold/20"
                    />
                  </div>
                  <button className="px-8 py-4 bg-gold text-darkBg font-black rounded-2xl hover:scale-105 transition-transform">
                    {lang === 'fr' ? 'Activer' : 'Activate'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass p-8 rounded-3xl border-gold/10 hover:border-gold/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                <Trophy size={24} />
              </div>
              <h4 className="text-xl font-bold mb-2">LDC / UCL</h4>
              <p className="text-xs text-gray-500 uppercase font-black">Elite Only</p>
            </div>
            <div className="glass p-8 rounded-3xl border-gold/10 hover:border-gold/40 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                <Flame size={24} />
              </div>
              <h4 className="text-xl font-bold mb-2">P. League</h4>
              <p className="text-xs text-gray-500 uppercase font-black">Elite Only</p>
            </div>
            <div className="col-span-2 glass p-8 rounded-3xl border-gold/10 bg-gold/5">
              <p className="text-gold font-black uppercase tracking-widest text-sm mb-4">Live Pick</p>
              <div className="flex items-center justify-between">
                <div>
                   <p className="text-lg font-bold mb-1">Arsenal vs Liverpool</p>
                   <p className="text-sm text-gray-400">Winner: Arsenal (62%)</p>
                </div>
                <div className="blur-sm select-none opacity-30">
                   <p className="text-xl font-black text-gold">ELITE-KEY</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VIPZone;
