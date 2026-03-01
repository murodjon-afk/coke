"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from 'next/image';

const FLAVORS = [
  { 
    id: 1, 
    name: "Classic", 
    color: "#e31d1d", 
    img: "/coke2.png", 
    tag: "Original Refreshment"
  },
  { 
    id: 2, 
    name: "Orange Vanilla", 
    color: "#ff9100", 
    img: "/coke1.png", 
    tag: "Zesty Fusion"
  },
  { 
    id: 3, 
    name: "Cherry", 
    color: "#8b0000", 
    img: "/coke3.png", 
    tag: "Sweet Twist"
  }
];

export default function Home() {
  const containerRef = useRef(null);
  const [activeFlavor, setActiveFlavor] = useState(FLAVORS[0]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const videoScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.4], [0.6, 0.15]);

  return (
    <main ref={containerRef} className="relative w-full bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-red-600">
      
      {/* 🟢 ФОНОВЫЙ ВИДЕО-СЛОЙ */}
      <div className="fixed inset-0 z-0">
        <motion.div style={{ scale: videoScale, opacity: videoOpacity }} className="w-full h-full">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/coke.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#050505]" />
      </div>

      {/* 🧊 SECTION 1: HERO */}
      <section className="relative h-screen w-full flex flex-col justify-center px-10 md:px-24 z-10">
        <motion.div initial={{ width: 0 }} animate={{ width: 50 }} className="h-[2px] bg-red-600 mb-6" />
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 150 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] md:text-[11vw] font-black leading-[0.85] tracking-tighter uppercase"
          >
            Real <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 italic">Magic</span>
          </motion.h1>
        </div>
      </section>

      {/* 🧊 SECTION 2: THE FOCUS (FLAVOR SWITCHER) */}
      <section className="relative h-screen w-full z-10 flex flex-col items-center justify-center py-12">
        
        {/* Заголовок вкуса */}
        <div className="text-center h-[100px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlavor.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <span className="text-red-600 font-bold tracking-[0.4em] uppercase text-[9px] mb-1">
                {activeFlavor.tag}
              </span>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">
                {activeFlavor.name}
              </h2>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ЦЕНТРАЛЬНЫЙ ОБЪЕКТ: БАНКА */}
        <div className="relative w-full flex-1 max-h-[55vh] flex justify-center items-center my-4">
          <motion.div 
            animate={{ backgroundColor: activeFlavor.color }}
            className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] blur-[120px] opacity-20 rounded-full transition-colors duration-1000"
          />
          
          <div className="relative h-full w-full max-w-[300px] md:max-w-[450px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlavor.id}
                initial={{ y: 100, opacity: 0, rotate: -15, scale: 0.7 }}
                animate={{ y: 0, opacity: 1, rotate: 0, scale: 1 }}
                exit={{ y: -100, opacity: 0, rotate: 15, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
                className="relative w-full h-full"
              >
                <Image
                  src={activeFlavor.img}
                  alt={activeFlavor.name}
                  fill
                  priority
                  className="object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* НИЖНИЙ ПЕРЕКЛЮЧАТЕЛЬ */}
        <div className="relative z-20 flex items-center gap-8 md:gap-12 mt-4">
          {FLAVORS.map((flavor) => (
            <motion.button
              key={flavor.id}
              onClick={() => setActiveFlavor(flavor)}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className={`relative transition-all duration-500 
                ${activeFlavor.id === flavor.id ? "opacity-100 scale-110" : "opacity-30 hover:opacity-50"}
              `}
            >
              <div className="relative w-10 md:w-14 h-16 md:h-20">
                <Image 
                  src={flavor.img} 
                  alt={flavor.name}
                  fill
                  className="object-contain drop-shadow-md" 
                />
              </div>
              {activeFlavor.id === flavor.id && (
                <motion.div 
                  layoutId="active-dot" 
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-600 rounded-full shadow-[0_0_8px_red]" 
                />
              )}
            </motion.button>
          ))}
        </div>
      </section>

      {/* 🍹 КРУТЯЩИЙСЯ БЕЙДЖ */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none scale-75 md:scale-100">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="relative w-20 h-20 flex items-center justify-center"
        >
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
            <text className="text-[11px] uppercase font-bold fill-white/10 tracking-[0.15em]">
              <textPath xlinkHref="#circlePath">Limited Edition • Summer 2026 •</textPath>
            </text>
          </svg>
        </motion.div>
      </div>

      {/* 🧊 SECTION 3: THE EXPERIENCE */}
      <section className="relative min-h-screen w-full z-10 py-32 px-10 md:px-24 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <motion.h3 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black uppercase italic"
          >
            The Perfect <br /> <span className="text-red-600">Chill</span>
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Carbonation", desc: "Micro-bubbles for the sharpest sting." },
              { title: "Temperature", desc: "Best served at exactly 3°C." },
              { title: "Flavor Profile", desc: "A secret blend of 14 natural botanicals." },
              { title: "Eco-Conscious", desc: "100% infinitely recyclable aluminum." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="border-l-2 border-red-600/30 pl-6 py-2"
              >
                <h4 className="font-bold uppercase text-xs tracking-widest text-red-500 mb-2">{item.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 relative aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 bg-red-600/10 blur-[100px] rounded-full" />
          <div className="relative w-full h-full">
            <Image 
              src="/coke.png" 
              alt="Experience" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw" 
              className="object-contain z-10" 
            />
          </div>
        </motion.div>
      </section>

      {/* 🧊 SECTION 4: FINAL CTA */}
      <section className="relative h-[60vh] w-full z-10 flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="space-y-6"
        >
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">
            Ready to <span className="italic text-red-600">Pop?</span>
          </h2>
          <p className="text-white/40 max-w-md mx-auto text-sm md:text-base">
            Find your flavor at the nearest retailer or order a limited edition bundle online.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
            <button className="px-12 py-4 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest transition-colors rounded-sm">
              Shop Now
            </button>
            <button className="px-12 py-4 border border-white/20 hover:bg-white hover:text-black text-white font-bold uppercase tracking-widest transition-all rounded-sm">
              Find Nearby
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}