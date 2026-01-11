
import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { CONTENT } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EngineShowcase from './components/EngineShowcase';
import MatchDemo from './components/MatchDemo';
import VIPZone from './components/VIPZone';
import FeatureGrid from './components/FeatureGrid';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');

  const toggleLang = () => {
    setLang(prev => prev === 'fr' ? 'en' : 'fr');
  };

  return (
    <div className="min-h-screen bg-darkBg text-white font-sans selection:bg-gold/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-gold/10 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-betiqBlue/10 blur-[120px] rounded-full animate-pulse-slow"></div>
      </div>

      <Navbar lang={lang} toggleLang={toggleLang} />
      
      <main>
        <Hero lang={lang} />
        <EngineShowcase lang={lang} />
        
        <div className="max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
              {lang === 'fr' ? 'Démonstration en Direct' : 'Live Demonstration'}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {lang === 'fr' 
                ? "Découvrez comment l'IA de BETIQ décortique un match d'élite avec des statistiques chirurgicales." 
                : "Discover how BETIQ's AI breaks down an elite match with surgical statistics."}
            </p>
          </div>
          <MatchDemo lang={lang} />
        </div>

        <FeatureGrid lang={lang} />
        <VIPZone lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
};

export default App;
