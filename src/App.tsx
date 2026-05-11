/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import scrollama from 'scrollama';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Scale, Shield, Landmark, MessageSquare, ChevronDown } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Logo Component
const Logo = () => (
  <div className="flex items-center gap-3 group cursor-pointer">
    <div className="text-2xl font-bold tracking-tighter uppercase font-sans">
      maga-<span className="italic font-serif normal-case text-indigo-900 group-hover:text-indigo-700 transition-colors">zinde</span>
    </div>
    <div className="h-6 w-[1px] bg-black/20 mx-1 hidden sm:block"></div>
    <div className="text-[10px] font-sans tracking-[0.2em] uppercase font-bold opacity-40 hidden lg:block">Boutique News / Ed. 27</div>
  </div>
);

const steps = [
  {
    id: 1,
    title: "Sessiz Bir Yaz Akşamı",
    description: "2010 yılının Temmuz ayı. Oyuncu Berrak Tüzünataç, evinin terasında Şahan Gökbakar ile görüntülendi. Bu anlar, magazin dünyasında büyük bir fırtına kopardı.",
    icon: <Camera className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1542204172-556a5035674e?auto=format&fit=crop&q=80&w=1200",
    color: "bg-indigo-950"
  },
  {
    id: 2,
    title: "Kamusal mı, Özel mi?",
    description: "Medya, görüntülerin 'kamusal alanda' çekildiğini savundu. Tüzünataç ise evinin en mahrem köşesinin, rızası dışında bir gözetleme kulesine dönüştüğünü belirtti.",
    icon: <Shield className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1516248311543-4dc11c437a33?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#1a1a1a]"
  },
  {
    id: 3,
    title: "Hukukun Yorgun Yolları",
    description: "Türkiye'de başlayan hukuk mücadelesi yıllarca sürdü. Yerel mahkemeler ve nihayetinde Anayasa Mahkemesi (AYM), 'ifade özgürlüğü' vurgusu yaparak ihlal bulmadı.",
    icon: <Landmark className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1200",
    color: "bg-[#2d2d2d]"
  },
  {
    id: 4,
    title: "Strasbourg Kararı",
    description: "Dava Avrupa İnsan Hakları Mahkemesi'ne (AİHM) taşındı. AİHM, Türkiye'nin kararını bozarak Tüzünataç'ı haklı buldu: Özel hayata saygı hakkı ihlal edilmişti.",
    icon: <Scale className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=1200",
    color: "bg-indigo-900"
  },
  {
    id: 5,
    title: "Yeni Bir Eşik",
    description: "Bu karar, magazin ve medya hukuku için yeni bir milat oldu. 'Ünlü' olmanın, evin terasında izlenmeye mahkum olmak anlamına gelmediği tescillendi.",
    icon: <MessageSquare className="w-5 h-5" />,
    image: "https://images.unsplash.com/photo-1473177104440-ffe2f376098c?auto=format&fit=crop&q=80&w=1200",
    color: "bg-black"
  }
];

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const scrollyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollama();

    scroller
      .setup({
        step: '.scrolly-step',
        offset: 0.5,
        debug: false,
      })
      .onStepEnter((response) => {
        setActiveStep(response.index);
      });

    window.addEventListener('resize', scroller.resize);
    return () => {
      scroller.destroy();
      window.removeEventListener('resize', scroller.resize);
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-indigo-900 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 px-8 py-5 flex justify-between items-center bg-white/50 backdrop-blur-md border-b border-black/5">
        <Logo />
        <nav className="hidden md:flex gap-8 text-[11px] font-sans font-bold tracking-widest uppercase opacity-60">
          <a href="#" className="hover:opacity-100 border-b border-black transition-opacity">Dosyalar</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Hukuk</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Kültür</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Arşiv</a>
        </nav>
        <div className="text-[11px] font-sans font-bold hidden sm:block">
          İSTANBUL, 2024
        </div>
      </header>

      {/* Hero */}
      <section className="h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden bg-[#F8F7F2]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl text-center z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30 mb-8 block text-indigo-950">Hukuki Perspektif / No: 275323</span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl leading-[0.85] font-bold mb-10 tracking-tighter">
            TERASIN <br /> ÖTESİNDEKİ <br /> <span className="italic font-serif font-light text-indigo-950">HAKİKAT</span>
          </h1>
          <p className="text-sm md:text-base text-neutral-500 font-medium max-w-lg mx-auto leading-relaxed border-t border-black/10 pt-8 uppercase tracking-widest">
            Berrak Tüzünataç'ın 14 yıl süren hukuk mücadelesi ve AİHM'in mahremiyet üzerine tarihi kararı.
          </p>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-20 flex flex-col items-center gap-2"
          >
            <span className="text-[9px] uppercase font-bold tracking-widest opacity-30">Kaydırın</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-black/20 to-transparent" />
          </motion.div>
        </motion.div>
        
        {/* Subtle texture or subtle grid if needed, keeping it clean for now */}
        <div className="absolute inset-0 -z-10 bg-[#F8F7F2]" />
      </section>

      {/* Scrollytelling Section */}
      <section className="relative bg-[#ECEAE1]" ref={scrollyRef}>
        {/* Sticky Background / Graphic */}
        <div className="sticky top-0 h-screen overflow-hidden pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center md:items-center md:justify-center p-6"
            >
              <div className="relative w-full h-full max-w-screen-xl flex items-center">
                {/* Visual Area - 2/3 feeling */}
                <div className="hidden md:block w-3/5 h-[70vh] relative ml-12">
                  <div className="absolute inset-0 border-[16px] border-white shadow-2xl rounded-sm transform rotate-1"></div>
                  <img 
                    src={steps[activeStep].image} 
                    alt={steps[activeStep].title}
                    className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] object-cover grayscale-[0.2]"
                    referrerPolicy="no-referrer"
                  />
                  <div className={cn("absolute inset-4 opacity-30 mix-blend-multiply transition-colors duration-1000", steps[activeStep].color)} />
                  
                  {/* Floating Elements from theme */}
                  <div className="absolute -top-12 -left-12 w-24 h-24 rounded-full bg-white border border-black/10 shadow-lg flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border-4 border-black/5 flex items-center justify-center overflow-hidden">
                       <img src={steps[activeStep].image} className="w-full h-full object-cover scale-150" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scrollable Steps - Positioned for 1/3 look */}
        <div className="relative z-10 -mt-[100vh]">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={cn(
                "scrolly-step h-screen flex items-center justify-center md:justify-end md:pr-24 group px-6",
                activeStep === index && "is-active"
              )}
            >
              <div className={cn(
                "bg-white p-8 md:p-12 rounded-sm shadow-[20px_20px_0px_0px_rgba(0,0,0,0.02)] max-w-md transition-all duration-500 border border-black/5",
              )}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="h-[1px] w-8 bg-black"></span>
                  <span className="text-[11px] font-sans font-bold uppercase tracking-widest opacity-60">
                    Adım 0{step.id} / {steps.length}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mb-5 leading-tight tracking-tight uppercase">
                  {step.title}
                </h2>
                <p className="text-[#1A1A1A]/70 leading-relaxed text-base font-serif">
                  {step.description}
                </p>
                
                <div className="mt-10 flex items-center justify-between opacity-20">
                  <div className="flex items-center gap-2">
                    {step.icon}
                    <span className="text-[10px] font-bold uppercase tracking-widest">Metadata</span>
                  </div>
                  <div className="w-12 h-[1px] bg-black" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Detail Analysis Section */}
      <section className="bg-white py-32 px-6 border-b border-black/5">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-20">
            <div className="md:col-span-3">
              <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-indigo-900 mb-6 block">Derin Analiz</span>
              <h3 className="text-4xl md:text-5xl font-bold mb-10 leading-[1.1] tracking-tighter">
                Kamusal Figür mü? <br /> <span className="italic font-serif font-light">Sadece Bir İnsan mı?</span>
              </h3>
              <p className="text-lg text-neutral-600 leading-relaxed font-serif mb-10">
                AİHM, kararında Berrak Tüzünataç'ın bir oyuncu olması nedeniyle hayatının her anının kamuyu ilgilendirmediğine hükmetti. Özellikle çekimin yapıldığı yerin 'özel bir alan' olan evinin terası vurgulandı.
              </p>
              <div className="p-10 bg-[#FAFAFA] border-l-4 border-indigo-900 relative overflow-hidden">
                <blockquote className="text-base text-neutral-800 italic leading-relaxed relative z-10">
                  "Başvurucunun evi içinde veya bitişiğinde yer alan, sokaktan bakıldığında görülmeyen bir alanda fotoğrafların çekilmesi, özel hayata saygı hakkına doğrudan bir müdahaledir."
                </blockquote>
                <cite className="not-italic font-bold block mt-6 text-[10px] uppercase tracking-widest text-indigo-900 opacity-60">— AİHM Gerekçeli Karar Tutanakları</cite>
                <div className="absolute -right-8 -bottom-8 opacity-5">
                   <Landmark size={120} />
                </div>
              </div>
            </div>
            <div className="md:col-span-2 flex flex-col justify-center">
               <div className="space-y-12">
                  <div className="border-t border-black/10 pt-6">
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Kilit Madde</span>
                    <h5 className="font-bold text-lg mt-1 group cursor-pointer hover:text-indigo-900 transition-colors">Madde 8: Özel Hayata Saygı</h5>
                    <p className="text-sm text-neutral-500 mt-2 leading-relaxed">Sözleşme'nin 8. maddesi uyarınca herkes özel hayatına, aile hayatına, konutuna ve haberleşmesine saygı gösterilmesi hakkına sahiptir.</p>
                  </div>
                  <div className="border-t border-black/10 pt-6">
                    <span className="text-[9px] font-bold uppercase tracking-widest opacity-40">Emsal Teşkil</span>
                    <h5 className="font-bold text-lg mt-1">Görsel Basın Etiği</h5>
                    <p className="text-sm text-neutral-500 mt-2 leading-relaxed">Bu karar, Türkiye'deki magazin haberciliği için sınırların 'fiziki mekan' üzerinden değil, 'mahremiyet beklentisi' üzerinden çizilmesi gerektiğini gösterdi.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boutique Sections: Newsletter & Trending */}
      <section className="py-32 bg-[#F8F7F2]">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-8">
              <div className="flex items-center gap-4 mb-12">
                <div className="h-px flex-1 bg-black/10"></div>
                <span className="text-[10px] uppercase tracking-widest font-black opacity-30">Günün Öne Çıkanları</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-12">
                {[
                  { tag: "KÜLTÜR", title: "Dijital Çağda Unutulma Hakkı", desc: "Verilerimizin sonsuza dek silinmediği bir dünyada, geçmişimizle nasıl başa çıkarız?" },
                  { tag: "MEDYA", title: "Maga-zinde: Yeni Bir Vizyon", desc: "Hızın değil, derinliğin ve estetiğin peşinde bir içerik platformu." },
                  { tag: "HUKUK", title: "Emsal Kararlar Rehberi", desc: "Bireysel hakların korunmasında AİHM'in son 5 yıldaki rolü." },
                  { tag: "EDİTÖR", title: "Berrak Tüzünataç Röportajı", desc: "Karar sonrası ilk düşünceler ve 14 yıllık sabır testi." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-pointer border-b border-black/5 pb-8">
                    <span className="text-[10px] font-bold text-indigo-900 tracking-widest">{item.tag}</span>
                    <h4 className="text-xl font-bold mt-2 group-hover:text-indigo-900 transition-colors uppercase tracking-tight italic font-serif leading-tight">{item.title}</h4>
                    <p className="text-neutral-500 mt-3 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 bg-[#1A1A1A] text-white p-12 rounded-sm flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Logo />
              </div>
              <div className="relative z-10">
                <h4 className="text-4xl font-serif mb-8 leading-tight italic">Haftalık <br /> Derleme</h4>
                <p className="text-white/40 text-xs font-sans tracking-wide leading-relaxed mb-12 uppercase">
                  En özel dosyalar ve hukuk analizleri her Pazar kutunuzda.
                </p>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="E-posta adresiniz" 
                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xs tracking-widest outline-none focus:border-indigo-400 transition-colors placeholder:opacity-30"
                  />
                  <button className="absolute right-0 bottom-4 text-[10px] uppercase tracking-[0.2em] font-black hover:text-indigo-400 transition-colors">Kaydol</button>
                </div>
              </div>
              <p className="text-[8px] opacity-20 mt-20 uppercase tracking-widest">
                © 2024 maga-zinde / BİANET HUKUK SERVİSİ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white/50 px-8 py-5 flex flex-col md:flex-row justify-between items-center text-[10px] font-sans uppercase tracking-[0.2em]">
        <div className="mb-4 md:mb-0">KAYNAK: BİANET / HUKUK SERVİSİ</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">ABONE OL</a>
          <a href="#" className="hover:text-white transition-colors">BİZE YAZIN</a>
          <span className="opacity-20">© 2024 maga-zinde</span>
        </div>
      </footer>
    </div>
  );
}
