
import React from 'react';
import { Language } from '../types';
import { CONTENT } from '../constants';
import { Target, Search, BarChart3, Smartphone, Zap, ShieldCheck } from 'lucide-react';

const FeatureGrid: React.FC<{ lang: Language }> = ({ lang }) => {
  const content = CONTENT[lang];
  
  const features = [
    {
      icon: <BarChart3 className="text-gold" />,
      title: content.feature1Title,
      desc: content.feature1Desc
    },
    {
      icon: <Target className="text-gold" />,
      title: content.feature2Title,
      desc: content.feature2Desc
    },
    {
      icon: <Search className="text-gold" />,
      title: content.feature3Title,
      desc: content.feature3Desc
    },
    {
      icon: <Smartphone className="text-gold" />,
      title: lang === 'fr' ? 'Expérience Mobile Native' : 'Native Mobile Experience',
      desc: lang === 'fr' ? 'Application ultra-rapide optimisée pour iOS et Android.' : 'Ultra-fast app optimized for iOS and Android.'
    },
    {
      icon: <Zap className="text-gold" />,
      title: lang === 'fr' ? 'Impartialité Totale' : 'Total Impartiality',
      desc: lang === 'fr' ? 'Zéro "biais du domicile". Seules les stats comptent.' : 'Zero "home bias". Only stats matter.'
    },
    {
      icon: <ShieldCheck className="text-gold" />,
      title: lang === 'fr' ? 'Données Certifiées' : 'Certified Data',
      desc: lang === 'fr' ? 'Intégration temps réel via Football API.' : 'Real-time integration via Football API.'
    }
  ];

  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <div key={i} className="glass p-10 rounded-[2.5rem] hover:bg-white/[0.05] transition-all group border-white/5 hover:border-gold/20">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold/10 transition-all">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-outfit font-bold mb-4">{feature.title}</h3>
            <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
