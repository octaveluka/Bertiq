
import React from 'react';
import { Language, Prediction } from '../types';
import { Flame, Trophy, Percent, Link as LinkIcon } from 'lucide-react';

const MatchDemo: React.FC<{ lang: Language }> = ({ lang }) => {
  const match: Prediction = {
    homeTeam: "Real Madrid",
    awayTeam: "Man City",
    league: "UEFA Champions League",
    date: "14 April, 21:00",
    prediction1X2: "Victoire Real Madrid",
    overUnder: "Over 2.5",
    btts: lang === 'fr' ? "Oui" : "Yes",
    confidence: 89,
    isElite: true,
    stats: {
      corners: "9-12",
      cards: "3-5",
      shots: "14+",
      fouls: "22-25"
    },
    scorers: [
      { name: "Vinícius Júnior", team: "Real Madrid", probability: 68, confidenceLevel: lang === 'fr' ? 'Élevé' : 'High' },
      { name: "Erling Haaland", team: "Man City", probability: 74, confidenceLevel: lang === 'fr' ? 'Élevé' : 'High' }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="glass rounded-[2.5rem] overflow-hidden border-gold/20 shadow-[0_0_50px_rgba(193,140,50,0.1)]">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-betiqBlue to-blue-900 p-8">
          <div className="flex justify-between items-center mb-6">
            <span className="px-4 py-1.5 rounded-full bg-white/10 text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Trophy size={14} className="text-gold" />
              {match.league}
            </span>
            {match.isElite && (
              <span className="px-4 py-1.5 rounded-full bg-gold text-darkBg text-xs font-black uppercase tracking-widest">
                ELITE
              </span>
            )}
          </div>
          
          <div className="flex items-center justify-between gap-4 sm:gap-12">
            <div className="flex flex-col items-center gap-4 text-center flex-1">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <span className="text-3xl font-bold">RM</span>
              </div>
              <h4 className="text-xl font-black font-outfit uppercase tracking-tight">{match.homeTeam}</h4>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="text-3xl font-black text-white/50 mb-2 italic">VS</div>
              <div className="px-4 py-1 bg-black/40 rounded-lg text-sm font-bold text-gray-300">
                {match.date}
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 text-center flex-1">
              <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <span className="text-3xl font-bold">MC</span>
              </div>
              <h4 className="text-xl font-black font-outfit uppercase tracking-tight">{match.awayTeam}</h4>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-8 grid md:grid-cols-2 gap-12">
          {/* Main Predictions */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{lang === 'fr' ? 'Analyse Principale' : 'Main Analysis'}</h5>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-xs text-gray-400 mb-1">1X2</p>
                  <p className="text-lg font-bold text-gold">{match.prediction1X2}</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-xs text-gray-400 mb-1">BTTS</p>
                  <p className="text-lg font-bold text-green-500">{match.btts}</p>
                </div>
              </div>
              <div className="p-6 bg-gold/5 rounded-2xl border border-gold/20 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-300">{lang === 'fr' ? 'Indice de Confiance' : 'Confidence Level'}</p>
                  <p className="text-4xl font-black text-gold font-outfit">{match.confidence}%</p>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-gold/20 flex items-center justify-center">
                   <Percent size={24} className="text-gold" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
               <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                 <LinkIcon size={14} className="text-blue-400" />
                 {lang === 'fr' ? 'Sources Tactiques' : 'Tactical Sources'}
               </h5>
               <div className="text-xs space-y-2 opacity-60">
                 <p className="hover:text-blue-400 cursor-pointer transition-colors underline underline-offset-4">google.com/search?q=real-madrid-tactics-vs-city</p>
                 <p className="hover:text-blue-400 cursor-pointer transition-colors underline underline-offset-4">whoscored.com/matches/ucl-2024-madrid-city</p>
               </div>
            </div>
          </div>

          {/* Stats & Scorers */}
          <div className="space-y-8">
            <div className="space-y-4">
               <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{lang === 'fr' ? 'Buteurs Prédits' : 'Predicted Scorers'}</h5>
               <div className="space-y-3">
                 {match.scorers.map((scorer, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                     <div>
                       <p className="font-bold">{scorer.name}</p>
                       <p className="text-xs text-gray-400">{scorer.team}</p>
                     </div>
                     <div className="text-right">
                       <p className="text-lg font-bold text-gold">{scorer.probability}%</p>
                       <p className="text-[10px] font-bold text-green-500 uppercase">{scorer.confidenceLevel}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="space-y-4">
               <h5 className="text-sm font-bold text-gray-500 uppercase tracking-widest">{lang === 'fr' ? 'Stats de Jeu' : 'Game Stats'}</h5>
               <div className="grid grid-cols-2 gap-4 text-sm">
                 <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Corners</span>
                    <span className="font-bold">{match.stats.corners}</span>
                 </div>
                 <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Cards</span>
                    <span className="font-bold">{match.stats.cards}</span>
                 </div>
                 <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Shots</span>
                    <span className="font-bold text-gold">{match.stats.shots}</span>
                 </div>
                 <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-400">Fouls</span>
                    <span className="font-bold">{match.stats.fouls}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDemo;
