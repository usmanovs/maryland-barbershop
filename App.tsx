
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIStylist from './components/AIStylist';
import VirtualTryOn from './components/VirtualTryOn';
import Chatbot from './components/Chatbot';
import { BARBERSHOP_INFO } from './constants';
import { Language } from './types';
import { UI_STRINGS, TRANSLATED_SERVICES, TRANSLATED_BARBERS } from './translations';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState<'form' | 'success'>('form');
  
  const t = UI_STRINGS[lang];
  const services = TRANSLATED_SERVICES[lang];
  const barbers = TRANSLATED_BARBERS[lang];

  const encodedAddress = encodeURIComponent(BARBERSHOP_INFO.address);
  const mapUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookNow = () => {
    setIsBookingOpen(true);
    setBookingStep('form');
  };

  const submitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep('success');
  };

  return (
    <div className="min-h-screen">
      <Navbar currentLang={lang} onLangChange={setLang} />
      
      <Hero lang={lang} />

      {/* Services Section */}
      <section id="services" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-gold uppercase tracking-widest text-sm mb-2 block">{t.servicesSubtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t.servicesTitle}</h2>
            <div className="w-24 h-px bg-gold mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {services.map((service) => (
              <div key={service.id} className="group relative border-b border-white/10 pb-8 hover:border-gold transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif font-medium group-hover:text-gold transition-colors">{service.name}</h3>
                  <span className="text-xl font-bold text-gold">{service.price}</span>
                </div>
                <p className="text-gray-400 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">{service.duration}</span>
                  <button 
                    onClick={handleBookNow}
                    className="text-[10px] uppercase tracking-widest font-bold text-gold opacity-0 group-hover:opacity-100 transition-opacity underline decoration-gold/30 underline-offset-4"
                  >
                    Select Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Barbers Section */}
      <section id="barbers" className="py-24 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-gold uppercase tracking-widest text-sm mb-2 block">{t.barbersSubtitle}</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold">{t.barbersTitle}</h2>
            </div>
            <p className="text-gray-400 max-w-md">
              {t.barbersDesc}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {barbers.map((barber) => (
              <div key={barber.id} className="group overflow-hidden">
                <div className="relative mb-6 overflow-hidden">
                  <img 
                    src={barber.imageUrl} 
                    alt={barber.name} 
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white text-sm italic">{barber.bio}</p>
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold mb-1">{barber.name}</h3>
                <p className="text-gold text-sm uppercase tracking-widest font-medium">{barber.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AIStylist lang={lang} />
      
      {/* Virtual Try-On Section */}
      <VirtualTryOn lang={lang} />

      {/* Map Section */}
      <section id="location" className="py-24 bg-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-sm mb-2 block">{t.mapSubtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.mapTitle}</h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              {t.mapDesc}
            </p>
            <div className="inline-block border border-gold/30 px-6 py-3 rounded-full mb-12">
              <p className="text-gold font-medium flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {BARBERSHOP_INFO.address}
              </p>
            </div>
          </div>

          <div className="relative w-full h-[500px] rounded-lg overflow-hidden border border-white/5 shadow-2xl">
            <iframe
              title="The Manor Barber Location"
              width="100%"
              height="100%"
              src={mapUrl}
              className="grayscale-[0.5] contrast-[1.1] hover:grayscale-0 transition-all duration-700 border-none"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Booking / Call to Action */}
      <section id="booking" className="relative py-32 bg-gold flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-center select-none pointer-events-none">
           <span className="text-[20rem] font-serif font-black">MANOR</span>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-black text-4xl md:text-6xl font-serif font-bold mb-8 italic">{t.readyTitle}</h2>
          <p className="text-black/80 text-xl max-w-xl mx-auto mb-12">
            {t.readyDesc}
          </p>
          <button 
            onClick={handleBookNow}
            className="bg-black text-white px-12 py-5 font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-all shadow-2xl rounded-sm transform hover:-translate-y-1"
          >
            {t.bookNow}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            <div>
              <h3 className="text-gold text-xl font-serif font-bold mb-8 uppercase tracking-widest">{t.footerLocation}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{BARBERSHOP_INFO.address}</p>
              <p className="text-white text-lg font-bold mb-8">{BARBERSHOP_INFO.phone}</p>
            </div>
            
            <div>
              <h3 className="text-gold text-xl font-serif font-bold mb-8 uppercase tracking-widest">{t.footerHours}</h3>
              <div className="space-y-4">
                {BARBERSHOP_INFO.hours.map((h, i) => (
                  <div key={i} className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400">{h.day}</span>
                    <span className="text-white font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-gold text-xl font-serif font-bold mb-8 uppercase tracking-widest">{t.footerNewsletter}</h3>
              <p className="text-gray-400 text-sm mb-6">{t.footerNewsletterDesc}</p>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-black/50 border border-white/10 px-4 py-3 flex-1 text-white focus:outline-none focus:border-gold transition-colors rounded-l-sm"
                />
                <button className="bg-white text-black px-6 py-3 font-bold hover:bg-gold transition-colors rounded-r-sm">{t.footerJoin}</button>
              </form>
            </div>
          </div>
          <div className="text-center pt-12 border-t border-white/5">
            <p className="text-gray-600 text-xs tracking-widest uppercase">
              © {new Date().getFullYear()} The Manor Barber Gaithersburg.
            </p>
          </div>
        </div>
      </footer>

      {/* Booking Modal Overlay */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#111] w-full max-w-xl border border-gold/30 rounded-lg overflow-hidden relative shadow-2xl">
            <button 
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white z-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {bookingStep === 'form' ? (
              <div className="p-10">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-serif font-bold text-gold mb-2">Reserve Your Seat</h3>
                  <p className="text-gray-400 text-sm italic">Gaithersburg, Maryland</p>
                </div>
                
                <form onSubmit={submitBooking} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">Full Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-gold outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">Phone Number</label>
                      <input required type="tel" className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-gold outline-none" placeholder="(301) 555-0100" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">Preferred Service</label>
                    <select className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-gold outline-none">
                      {services.map(s => <option key={s.id} value={s.id} className="bg-black">{s.name}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold">Select Artist</label>
                    <select className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-gold outline-none">
                      {barbers.map(b => <option key={b.id} value={b.id} className="bg-black">{b.name}</option>)}
                    </select>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-gold text-black py-4 font-bold uppercase tracking-[0.2em] mt-6 hover:bg-white transition-all rounded-sm"
                  >
                    Confirm Appointment
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-16 text-center animate-scaleUp">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gold/30">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-4 italic">Appointment Secured</h3>
                <p className="text-gray-400 mb-10 leading-relaxed">
                  We have reserved your time at The Manor. A confirmation text has been sent to your device. We look forward to your arrival.
                </p>
                <button 
                  onClick={() => setIsBookingOpen(false)}
                  className="border border-gold text-gold px-10 py-3 font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all rounded-sm"
                >
                  Return to Site
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Chatbot lang={lang} />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        .animate-scaleUp { animation: scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}} />
    </div>
  );
};

export default App;
