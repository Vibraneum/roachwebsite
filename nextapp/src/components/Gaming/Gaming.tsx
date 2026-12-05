"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { Play, Gamepad2, ChevronRight } from "lucide-react";

const thumbnails = [
  { id: 1, title: "100 Player Battle Royale Victory | Intense Endgame", duration: "18:24", views: "1.2M views" },
  { id: 2, title: "Speedrun World Record Attempt - PB Pace!", duration: "24:15", views: "850K views" },
  { id: 3, title: "Top 10 Hidden Easter Eggs You Missed", duration: "12:05", views: "2.1M views" },
];

export default function Gaming() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const [achieved, setAchieved] = useState(false);
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const displayCount = useTransform(rounded, (latest) => latest.toLocaleString() + "+");

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, 100000, {
        duration: 3.5,
        ease: "easeOut",
        onComplete: () => setAchieved(true),
      });
      return controls.stop;
    }
  }, [isInView, count]);

  return (
    <section 
      ref={sectionRef}
      className="min-h-screen bg-navy relative py-24 overflow-hidden flex flex-col items-center justify-center"
    >
      {/* RGB Lighting Backgrounds */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, -100, 0],
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-600/30 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          x: [0, -100, 0], 
          y: [0, 100, 0],
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{ repeat: Infinity, duration: 12, ease: "linear", delay: 2 }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          x: [0, 50, -50, 0], 
          y: [0, 50, -50, 0],
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear", delay: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-green-500/20 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10 w-full max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-6"
          >
            <Gamepad2 className="w-8 h-8 text-electric-blue hidden sm:block" />
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight uppercase">
              GAMING <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">&</span> YOUTUBE
            </h2>
            <Play className="w-10 h-10 text-red-500 hidden sm:block" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl text-slate-300 font-sans max-w-2xl mx-auto"
          >
            Built a gaming YouTube channel with a highly engaged community of over{" "}
            <span className="text-bright-yellow font-bold">100,000 subscribers</span>.
          </motion.p>
        </div>

        {/* Counter & Call to action */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-20 bg-navy-card/60 border border-slate-800 rounded-3xl p-8 md:p-12 backdrop-blur-md relative overflow-hidden shadow-2xl">
          
          {/* Milestone Achievement Glow */}
          {achieved && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 2, 4] }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute inset-0 bg-bright-yellow/20 blur-3xl pointer-events-none mix-blend-screen"
            />
          )}
          
          {achieved && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 bg-white/10 pointer-events-none"
            />
          )}

          {/* Left: Counter */}
          <div className="flex-1 text-center md:text-left relative z-10">
            <p className="text-electric-blue uppercase tracking-widest text-sm font-bold mb-2">Community Size</p>
            <div className="flex items-end justify-center md:justify-start gap-2">
              <motion.span 
                className={`text-6xl md:text-8xl font-display font-black tracking-tighter transition-all duration-700 ${achieved ? 'text-bright-yellow drop-shadow-[0_0_25px_rgba(255,214,10,0.6)] scale-105' : 'text-white'}`}
                style={{ transformOrigin: "left bottom" }}
              >
                {displayCount}
              </motion.span>
              <span className="text-xl md:text-2xl text-slate-400 font-medium pb-2 md:pb-4">Subs</span>
            </div>
          </div>

          {/* Right: CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex-1 flex justify-center md:justify-end relative z-10"
          >
            <a 
              href="#" 
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:-translate-y-1"
            >
              <Play className="w-6 h-6" />
              <span className="text-lg">Visit Channel</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Thumbnails Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {thumbnails.map((thumb, index) => (
            <motion.div
              key={thumb.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-navy-card border border-slate-800 hover:border-electric-blue/50 hover:shadow-[0_0_20px_rgba(0,102,255,0.15)] transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Thumbnail Image Placeholder */}
              <div className="aspect-video bg-slate-900 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-purple-900/30 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
                
                {/* Decorative wireframe / placeholder vibe */}
                <div className="absolute inset-4 border border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-navy/40 backdrop-blur-[2px]">
                  <Play className="w-12 h-12 text-slate-500 group-hover:text-electric-blue group-hover:scale-110 transition-all duration-300 drop-shadow-lg" />
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md text-white text-xs font-mono px-2 py-1 rounded shadow-lg">
                  {thumb.duration}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-white font-bold font-sans text-lg line-clamp-2 group-hover:text-electric-blue transition-colors mb-auto leading-tight">
                  {thumb.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-400 font-medium">
                  <span>{thumb.views}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-600" />
                  <span>2 days ago</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
