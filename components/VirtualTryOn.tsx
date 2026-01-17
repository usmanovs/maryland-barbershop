
import React, { useState, useRef, useEffect } from 'react';
import { tryOnHairstyle, generateVideoReveal, generateStyleAudio } from '../services/gemini';
import { Language } from '../types';
import { UI_STRINGS } from '../translations';

interface VirtualTryOnProps {
  lang: Language;
}

const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ lang }) => {
  const t = UI_STRINGS[lang];
  const [image, setImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultVideo, setResultVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [videoLoading, setVideoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reassuringMsgIndex, setReassuringMsgIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const styles = [
    { key: 'fade', name: t.styles.fade },
    { key: 'pompadour', name: t.styles.pompadour },
    { key: 'buzz', name: t.styles.buzz },
    { key: 'sidepart', name: t.styles.sidepart },
    { key: 'textured', name: t.styles.textured },
    { key: 'long', name: t.styles.long }
  ];

  const reassuringMessages = [
    t.reassuringMsg1,
    t.reassuringMsg2,
    t.reassuringMsg3,
    t.reassuringMsg4
  ];

  useEffect(() => {
    let interval: any;
    if (videoLoading) {
      interval = setInterval(() => {
        setReassuringMsgIndex(prev => (prev + 1) % reassuringMessages.length);
      }, 7000); // Slower cycle for the longer high-quality generation process
    }
    return () => clearInterval(interval);
  }, [videoLoading]);

  const decodeAudio = async (base64Audio: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    const ctx = audioContextRef.current;
    const base64Data = base64Audio.split(',')[1];
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    const dataInt16 = new Int16Array(bytes.buffer);
    const frameCount = dataInt16.length;
    const buffer = ctx.createBuffer(1, frameCount, 24000);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i] / 32768.0;
    }
    return buffer;
  };

  const playAudio = async (styleName: string) => {
    try {
      const audioData = await generateStyleAudio(styleName, lang);
      if (audioData) {
        const buffer = await decodeAudio(audioData);
        const source = audioContextRef.current!.createBufferSource();
        source.buffer = buffer;
        source.connect(audioContextRef.current!.destination);
        source.start();
      }
    } catch (e) {
      console.warn("Audio playback failed", e);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResultImage(null);
        setResultVideo(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryStyle = async (styleName: string) => {
    if (!image) return;
    setLoading(true);
    setError(null);
    setResultVideo(null);
    const base64Data = image.split(',')[1];
    const result = await tryOnHairstyle(base64Data, styleName);
    if (result) {
      setResultImage(result);
      playAudio(styleName);
    } else {
      setError("Failed to generate image preview.");
    }
    setLoading(false);
  };

  const handleCinematicReveal = async (styleName: string) => {
    if (!image) return;
    setError(null);
    
    // Check key
    const hasKey = await (window as any).aistudio?.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio?.openSelectKey();
    }

    setVideoLoading(true);
    setResultImage(null);
    const base64Data = image.split(',')[1];
    const result = await generateVideoReveal(base64Data, styleName);
    
    if (result === "AUTH_ERROR") {
      setError("Identity Locking requires a paid project API key. Please select one to proceed.");
      await (window as any).aistudio?.openSelectKey();
    } else if (result) {
      setResultVideo(result);
      playAudio(styleName);
    } else {
      setError("High-fidelity video generation failed. Please try again.");
    }
    setVideoLoading(false);
  };

  return (
    <section id="virtual-mirror" className="py-24 bg-black border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest text-sm mb-2 block">{t.tryOnSubtitle}</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.tryOnTitle}</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">{t.tryOnDesc}</p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          {/* Upload and Controls */}
          <div className="space-y-8">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative h-[400px] border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-gold/50 transition-colors bg-[#0a0a0a] overflow-hidden`}
            >
              {image ? (
                <img src={image} alt="User portrait" className="w-full h-full object-cover opacity-80" />
              ) : (
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="text-white font-medium mb-1">{t.uploadPhoto}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">Portrait Recommended</p>
                </div>
              )}
              {image && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                   <span className="bg-white text-black px-6 py-2 text-xs font-bold uppercase tracking-widest">{t.changePhoto}</span>
                </div>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              className="hidden" 
            />

            <div className={`space-y-6 ${!image ? 'opacity-30 pointer-events-none' : ''}`}>
              <div className="flex justify-between items-center">
                <h3 className="text-gold text-xs uppercase tracking-[0.2em] font-bold">{t.selectStyle}</h3>
                <span className="text-[10px] text-gray-500 italic">{t.billingWarning}</span>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {styles.map((style) => (
                  <div key={style.key} className="flex gap-2">
                    <button
                      onClick={() => handleTryStyle(style.name)}
                      disabled={loading || videoLoading}
                      className="flex-1 bg-[#111] border border-white/10 px-4 py-4 text-xs font-bold uppercase tracking-widest text-white hover:border-gold hover:text-gold transition-all rounded-sm disabled:opacity-50"
                    >
                      {style.name}
                    </button>
                    <button
                      onClick={() => handleCinematicReveal(style.name)}
                      disabled={loading || videoLoading}
                      className="w-14 bg-gold/10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all rounded-sm group relative"
                      title={t.cinematicReveal}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
            
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-lg">
                <p className="text-red-400 text-sm font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Result View */}
          <div className="relative h-[600px] bg-[#0a0a0a] rounded-lg border border-white/5 overflow-hidden flex items-center justify-center shadow-2xl">
            {loading ? (
              <div className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-6">
                  <div className="absolute inset-0 border-2 border-gold/20 rounded-full"></div>
                  <div className="absolute inset-0 border-t-2 border-gold rounded-full animate-spin"></div>
                </div>
                <p className="text-gold uppercase tracking-[0.3em] font-bold text-sm">{t.generating}</p>
              </div>
            ) : videoLoading ? (
              <div className="text-center px-8">
                <div className="w-1 h-24 bg-gold/20 mx-auto mb-12 relative overflow-hidden rounded-full">
                  <div className="absolute top-0 left-0 w-full bg-gold animate-loadingBar"></div>
                </div>
                <h3 className="text-white text-xl font-serif mb-4 animate-pulse">{t.processingVideo}</h3>
                <p className="text-gold/60 text-sm italic h-6 transition-all duration-500">
                  {reassuringMessages[reassuringMsgIndex]}
                </p>
              </div>
            ) : resultVideo ? (
              <div className="w-full h-full relative group animate-fadeIn">
                <video src={resultVideo} autoPlay loop muted={false} className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center bg-black/80 backdrop-blur-md p-6 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div>
                    <span className="text-gold text-[10px] uppercase tracking-widest font-bold block mb-1">Cinematic Reveal</span>
                    <h4 className="text-white font-serif text-xl font-bold">Artisan Consistency</h4>
                  </div>
                  <a href="#booking" className="bg-gold text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
                    Book Now
                  </a>
                </div>
              </div>
            ) : resultImage ? (
              <div className="w-full h-full relative group animate-fadeIn">
                <img src={resultImage} alt="Transformed look" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center bg-black/80 backdrop-blur-md p-6 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div>
                    <span className="text-gold text-[10px] uppercase tracking-widest font-bold block mb-1">Your Selected Style</span>
                    <h4 className="text-white font-serif text-xl font-bold">Identity Preserved</h4>
                  </div>
                  <a href="#booking" className="bg-gold text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
                    Make It Real
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center p-12 opacity-20">
                <div className="w-24 h-24 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl font-serif">M</span>
                </div>
                <p className="font-serif italic text-xl">The Mirror is Waiting</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; filter: blur(10px); }
          to { opacity: 1; filter: blur(0); }
        }
        @keyframes loadingBar {
          0% { height: 0%; top: 0; }
          50% { height: 100%; top: 0; }
          100% { height: 0%; top: 100%; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-loadingBar {
          animation: loadingBar 2s ease-in-out infinite;
        }
      `}} />
    </section>
  );
};

export default VirtualTryOn;
