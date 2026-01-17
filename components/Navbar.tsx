
import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { UI_STRINGS } from '../translations';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentLang, onLangChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const t = UI_STRINGS[currentLang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.navServices, href: '#services' },
    { name: t.navBarbers, href: '#barbers' },
    { name: t.navTryOn, href: '#virtual-mirror' },
    { name: t.navAI, href: '#ai-stylist' },
    { name: t.navLocation, href: '#location' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'es', label: 'ES' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-[60] transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-black/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-2xl font-serif font-bold tracking-widest text-gold z-50">
            THE MANOR <span className="text-white/50 text-sm block font-sans font-light -mt-1 tracking-widest uppercase">Barber Co.</span>
          </a>
          
          <div className="hidden md:flex space-x-8 items-center">
            <div className="flex bg-white/5 border border-white/10 rounded-full px-2 py-1 mr-4">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => onLangChange(l.code)}
                  className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all ${
                    currentLang === l.code ? 'bg-gold text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm uppercase tracking-widest hover:text-gold transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="bg-gold text-black px-6 py-2 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:-translate-y-0.5"
            >
              {t.bookNow}
            </a>
          </div>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2 relative z-[70]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`md:hidden fixed inset-0 bg-black/98 backdrop-blur-xl z-50 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
            <div className="flex bg-white/5 border border-white/10 rounded-full px-2 py-1 mb-6">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => {
                    onLangChange(l.code);
                    setIsMenuOpen(false);
                  }}
                  className={`text-xs font-bold px-6 py-2 rounded-full transition-all ${
                    currentLang === l.code ? 'bg-gold text-black' : 'text-gray-400'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-3xl font-serif font-bold tracking-widest text-white hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, '#booking')}
              className="w-full max-w-xs bg-gold text-black px-10 py-5 text-center font-bold uppercase tracking-widest text-lg rounded-sm"
            >
              {t.bookNow}
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
