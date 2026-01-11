
import React from 'react';
import { Language } from '../types';
import { Layers, Search, ShieldCheck, Database } from 'lucide-react';

const EngineShowcase: React.FC<{ lang: Language }> = ({ lang }) => {
  const steps = [
    {
      icon: <Layers className="text-blue-500" />,
      title: "1. Copilot Custom",
      desc: lang === 'fr' ? "Premier niveau d'analyse tactique profonde." : "First level of deep tactical analysis."
    },
    {
      icon: <Database className="text-purple-500" />,
      title: "2. API Venice",
      desc: lang === 'fr' ? "Vérification statistique croisée." : "Statistical cross-verification."
    },
    {
      icon: <ShieldCheck className="text-gold" />,
      title: "3. Gemini 3 Flash",
      desc: lang === 'fr' ? "Synthèse finale ultra-rapide et secours." : "Ultra-fast final synthesis and failover."
    }
  ];

  return (
    <section id="engine" className="py-24 bg-white/[0.02] border-y border-darkBorder">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-6">
              {lang === 'fr' ? 'Le Tri-Moteur Intelligence' : 'The Triple-Engine Intelligence'}
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              {lang === 'fr' 
                ? "Notre système de 'failover' exclusif garantit que chaque pronostic est validé par trois modèles d'IA distincts avant de vous être présenté."
                : "Our exclusive failover system ensures every prediction is validated by three distinct AI models before being presented to you."}
            </p>
            
            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-6 p-6 rounded-2xl glass hover:bg-white/5 transition-all border-l-4 border-l-transparent hover:border-l-gold">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                    <p className="text-gray-500">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
             <div className="glass p-8 rounded-3xl border-white/5 overflow-hidden">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                    <Search size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{lang === 'fr' ? 'Recherche en Temps Réel' : 'Real-time Research'}</h4>
                    <p className="text-sm text-gray-500">Google Search Grounding</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 font-mono text-xs text-blue-400">
                    GET /api/v3/google-search?q="injuries+real+madrid+vs+manchester+city"
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-sm text-gray-300">
                    <p className="font-bold text-gold mb-2">Sources Found:</p>
                    <ul className="space-y-2 list-disc list-inside opacity-70">
                      <li>Twitter: Kevin De Bruyne absent from training</li>
                      <li>Marca: Rodrygo doubt for tomorrow's match</li>
                      <li>UCL Stats: Real Madrid home win probability updated</li>
                    </ul>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngineShowcase;
