
import React from 'react';
import { Language } from '../types';
import { CONTENT } from '../constants';
import { BrainCircuit, ChevronRight, Zap, Download } from 'lucide-react';

const Hero: React.FC<{ lang: Language }> = ({ lang }) => {
  const content = CONTENT[lang];

  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-betiqBlue/10 border border-betiqBlue/20 text-blue-400 text-sm font-bold animate-fade-in">
              <Zap size={16} />
              {lang === 'fr' ? 'NOUVEAU : Moteur Gemini 3 Flash intégré' : 'NEW: Gemini 3 Flash Engine Integrated'}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-outfit font-extrabold leading-tight">
              {content.heroTitle.split(' ').map((word, i) => (
                word === 'Intelligence' || word === 'Artificial' ? 
                  <span key={i} className="text-gold block sm:inline"> {word} </span> : word + ' '
              ))}
            </h1>
            
            <p className="text-xl text-gray-400 max-w-xl leading-relaxed">
              {content.heroSub}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-2xl bg-gold text-darkBg font-black text-lg flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(193,140,50,0.4)] transition-all transform hover:-translate-y-1">
                {content.ctaGetStarted}
                <ChevronRight size={20} />
              </button>
              <a 
                href="/_BETIQ_AI.apk" 
                download
                className="px-8 py-4 rounded-2xl border border-darkBorder bg-white/5 font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <Download size={20} className="text-gold" />
                {lang === 'fr' ? 'Télécharger APK' : 'Download APK'}
              </a>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-darkBorder">
              <div>
                <p className="text-3xl font-bold font-outfit">94%</p>
                <p className="text-gray-500 text-sm uppercase tracking-wider font-semibold">Accuracy Rating</p>
              </div>
              <div className="w-px h-12 bg-darkBorder"></div>
              <div>
                <p className="text-3xl font-bold font-outfit">10k+</p>
                <p className="text-gray-500 text-sm uppercase tracking-wider font-semibold">Active Users</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gold/20 blur-2xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative glass p-4 rounded-[2rem] border-white/10 shadow-2xl">
               <img 
                src="https://picsum.photos/seed/betiq-ui/800/1000" 
                alt="App Interface" 
                className="rounded-[1.5rem] w-full h-auto object-cover"
              />
              <div className="absolute -right-8 top-1/4 glass p-4 rounded-2xl shadow-2xl animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-white">Live Win Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
