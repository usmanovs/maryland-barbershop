
import React, { useState } from 'react';
import { getStyleRecommendation } from '../services/gemini';
import { StylistRecommendation, Language } from '../types';
import { UI_STRINGS } from '../translations';

interface AIStylistProps {
  lang: Language;
}

const AIStylist: React.FC<AIStylistProps> = ({ lang }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<StylistRecommendation | null>(null);
  const t = UI_STRINGS[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    const result = await getStyleRecommendation(input, lang);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="ai-stylist" className="py-24 bg-[#0f0f0f]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-sm mb-2 block">{t.aiSubtitle}</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.aiTitle}</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.aiDesc}
            </p>
          </div>

          <div className="bg-[#1a1a1a] p-8 rounded-lg shadow-2xl border border-white/5">
            <form onSubmit={handleSubmit} className="mb-10">
              <label className="block text-sm font-medium mb-4 text-gray-300">Tell us about your style goals:</label>
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.aiPlaceholder}
                  className="flex-1 bg-black/50 border border-white/10 rounded-sm px-6 py-4 text-white focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gold text-black px-8 py-4 font-bold uppercase tracking-widest hover:bg-white transition-all disabled:opacity-50 min-w-[200px]"
                >
                  {loading ? t.aiConsulting : t.aiButton}
                </button>
              </div>
            </form>

            {recommendation && (
              <div className="mt-8 p-8 border-l-4 border-gold bg-black/30 rounded-r-lg animate-fadeIn">
                <h3 className="text-2xl font-serif font-bold text-gold mb-2">{recommendation.styleName}</h3>
                <p className="text-gray-300 mb-6 italic leading-relaxed">"{recommendation.description}"</p>
                
                <div className="grid grid-cols-2 gap-6 text-sm">
                  <div>
                    <span className="block uppercase tracking-widest text-gray-500 mb-1">{t.maintenance}</span>
                    <span className="text-white font-medium">{recommendation.maintenanceLevel}</span>
                  </div>
                  <div>
                    <span className="block uppercase tracking-widest text-gray-500 mb-1">{t.idealFor}</span>
                    <span className="text-white font-medium">{recommendation.idealFaceShape}</span>
                  </div>
                </div>
                
                <div className="mt-10">
                   <a href="#booking" className="text-sm font-bold uppercase tracking-widest text-gold hover:text-white transition-colors flex items-center gap-2">
                     {t.aiBookLook}
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                     </svg>
                   </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}} />
    </section>
  );
};

export default AIStylist;
