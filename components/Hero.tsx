
import React from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../translations';

interface HeroProps {
  lang: Language;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = UI_STRINGS[lang];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2000" 
          alt="Premium Barbershop Interior" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-[kenburns_20s_ease_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-2xl">
          <span className="text-gold uppercase tracking-[0.3em] font-medium text-sm mb-4 block">{t.heroTagline}</span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-6">
            {t.heroTitle} <br />
            <span className="italic text-gold">{t.heroTitleSpan}</span>
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-lg leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#booking" 
              onClick={(e) => handleNavClick(e, '#booking')}
              className="bg-gold text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-white transition-all text-center rounded-sm"
            >
              {t.bookNow}
            </a>
            <a 
              href="#services" 
              onClick={(e) => handleNavClick(e, '#services')}
              className="border border-white/30 backdrop-blur-sm px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all text-center rounded-sm"
            >
              {t.viewServices}
            </a>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes kenburns {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}} />
    </section>
  );
};

export default Hero;
