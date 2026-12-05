"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, Film, Clapperboard, Video, ArrowRight } from "lucide-react";

const posters = [
  { id: 1, title: "The Quantum Enigma", category: "Sci-Fi Short", delay: 0.1 },
  { id: 2, title: "Neon Nights", category: "Cyberpunk Feature", delay: 0.3 },
  { id: 3, title: "Echoes of Time", category: "Documentary", delay: 0.5 },
];

const videos = [
  { id: 1, title: "Director's Cut: Neon Nights", duration: "12:45" },
  { id: 2, title: "Behind the Score", duration: "08:20" },
  { id: 3, title: "VFX Breakdown", duration: "15:30" },
];

export default function ConsortiaFilms() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yPoster1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const yPoster2 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const yPoster3 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  // Mouse Parallax for Spotlights
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="min-h-screen bg-black py-24 relative overflow-hidden text-off-white"
    >
      {/* Background Animated Film Reel */}
      <motion.div 
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] opacity-10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-electric-blue">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Film reel spokes */}
          <line x1="50" y1="10" x2="50" y2="40" stroke="currentColor" strokeWidth="2" />
          <line x1="50" y1="60" x2="50" y2="90" stroke="currentColor" strokeWidth="2" />
          <line x1="10" y1="50" x2="40" y2="50" stroke="currentColor" strokeWidth="2" />
          <line x1="60" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" />
          <line x1="21" y1="21" x2="42" y2="42" stroke="currentColor" strokeWidth="2" />
          <line x1="79" y1="79" x2="58" y2="58" stroke="currentColor" strokeWidth="2" />
          <line x1="21" y1="79" x2="42" y2="58" stroke="currentColor" strokeWidth="2" />
          <line x1="79" y1="21" x2="58" y2="42" stroke="currentColor" strokeWidth="2" />
        </svg>
      </motion.div>

      {/* Spotlights */}
      <motion.div 
        className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] rounded-full opacity-30 pointer-events-none blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(0,102,255,0.8) 0%, rgba(0,0,0,0) 70%)',
          x: mousePosition.x * -2,
          y: mousePosition.y * -2,
        }}
      />
      <motion.div 
        className="absolute top-[-10%] right-[-10%] w-[60%] h-[70%] rounded-full opacity-20 pointer-events-none blur-[150px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,214,10,0.6) 0%, rgba(0,0,0,0) 70%)',
          x: mousePosition.x * 2,
          y: mousePosition.y * 2,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4 text-electric-blue">
            <Film className="w-6 h-6" />
            <span className="uppercase tracking-widest text-sm font-semibold font-outfit">Cinematic Division</span>
            <Film className="w-6 h-6" />
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-outfit uppercase tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-off-white to-gray-500">
            Consortia Films
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-400 font-inter">
            Crafting visually stunning, thought-provoking cinematic experiences. 
            From short films to feature-length masterpieces, we push the boundaries of storytelling.
          </p>
        </motion.div>

        {/* Floating Posters Section */}
        <div className="relative h-[600px] mb-32 hidden md:block">
          {posters.map((poster, index) => {
            const transforms = [yPoster1, yPoster2, yPoster3];
            const alignments = ["left-10", "left-1/2 -translate-x-1/2", "right-10"];
            
            return (
              <motion.div
                key={poster.id}
                className={`absolute top-1/4 ${alignments[index]} w-72 h-[400px] rounded-2xl overflow-hidden glass border border-white/10 group cursor-pointer`}
                style={{ y: transforms[index] }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: poster.delay }}
                whileHover={{ y: -10, scale: 1.05, transition: { duration: 0.2 } }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10" />
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-500">
                   <div className="w-16 h-16 rounded-full bg-electric-blue/20 flex items-center justify-center backdrop-blur-md border border-electric-blue/50 group-hover:scale-110 transition-transform duration-300">
                     <Play className="w-6 h-6 text-bright-yellow fill-bright-yellow ml-1" />
                   </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full p-6 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-bright-yellow text-xs font-bold tracking-wider mb-2 uppercase">{poster.category}</div>
                  <h3 className="text-2xl font-bold font-outfit text-white mb-2">{poster.title}</h3>
                  <div className="h-1 w-0 bg-electric-blue group-hover:w-12 transition-all duration-300 ease-out" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Posters (simplified) */}
        <div className="flex flex-col gap-8 mb-24 md:hidden">
          {posters.map((poster) => (
             <motion.div
               key={poster.id}
               className="w-full h-[400px] rounded-2xl overflow-hidden glass border border-white/10 relative group"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
             >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                  <div className="text-bright-yellow text-xs font-bold tracking-wider mb-2 uppercase">{poster.category}</div>
                  <h3 className="text-2xl font-bold font-outfit text-white mb-2">{poster.title}</h3>
                </div>
             </motion.div>
          ))}
        </div>

        {/* Video Gallery Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {videos.map((video, idx) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative rounded-xl overflow-hidden bg-navy-card border border-white/5 aspect-video flex flex-col justify-end"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors duration-300">
                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm group-hover:bg-electric-blue/20 transition-colors border border-white/20 group-hover:border-electric-blue/50">
                    <Play className="w-4 h-4 text-white group-hover:text-bright-yellow fill-transparent group-hover:fill-bright-yellow ml-0.5 transition-colors" />
                 </div>
              </div>
              <div className="absolute top-4 right-4 bg-black/60 px-2 py-1 rounded text-xs font-mono text-gray-300 backdrop-blur-md">
                {video.duration}
              </div>
              <div className="relative z-10 p-5 bg-gradient-to-t from-black to-transparent">
                <h4 className="font-outfit font-medium text-lg">{video.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Behind The Scenes */}
        <motion.div 
          className="relative rounded-3xl overflow-hidden glass border border-white/10 p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-electric-blue/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-bright-yellow text-sm font-medium mb-6">
                <Clapperboard className="w-4 h-4" />
                <span className="font-outfit">Behind The Scenes</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold font-outfit mb-6">The Magic In The Making</h3>
              <p className="text-gray-400 mb-8 font-inter text-lg">
                Get an exclusive look at how we bring stories to life. From storyboarding and set design to VFX and sound engineering, explore the meticulous craftsmanship behind every Consortia production.
              </p>
              
              <motion.a 
                href="#"
                className="inline-flex items-center gap-2 text-electric-blue font-semibold hover:text-bright-yellow transition-colors font-outfit"
                whileHover={{ x: 5 }}
              >
                View BTS Gallery <ArrowRight className="w-5 h-5" />
              </motion.a>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden bg-navy/50 aspect-[4/5] border border-white/5 flex items-center justify-center relative group">
                  <Video className="w-8 h-8 text-gray-600 group-hover:text-electric-blue transition-colors" />
                </div>
                <div className="rounded-xl overflow-hidden bg-navy/50 aspect-square border border-white/5 flex items-center justify-center relative group">
                  <Film className="w-8 h-8 text-gray-600 group-hover:text-electric-blue transition-colors" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-xl overflow-hidden bg-navy/50 aspect-square border border-white/5 flex items-center justify-center relative group">
                  <Clapperboard className="w-8 h-8 text-gray-600 group-hover:text-electric-blue transition-colors" />
                </div>
                <div className="rounded-xl overflow-hidden bg-navy/50 aspect-[4/5] border border-white/5 flex items-center justify-center relative group">
                  <Video className="w-8 h-8 text-gray-600 group-hover:text-electric-blue transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <a href="#" className="inline-block relative group">
            <div className="absolute inset-0 bg-electric-blue rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            <button className="relative px-10 py-5 bg-navy-card border border-electric-blue/50 rounded-full font-bold text-white tracking-wide uppercase font-outfit overflow-hidden">
              <span className="relative z-10 flex items-center gap-3">
                Watch Films <Play className="w-4 h-4 fill-current" />
              </span>
              <div className="absolute inset-0 bg-electric-blue transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
