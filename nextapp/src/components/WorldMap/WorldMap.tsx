"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Location = {
  id: number;
  label: string;
  icon: string;
  top: string;
  left: string;
  color: string;
};

const locations: Location[] = [
  { id: 1, label: "Football", icon: "⚽", top: "15%", left: "10%", color: "glow-blue" },
  { id: 2, label: "iRise Capital", icon: "📈", top: "25%", left: "45%", color: "glow-yellow" },
  { id: 3, label: "World Youth Media", icon: "📰", top: "50%", left: "15%", color: "glow-blue" },
  { id: 4, label: "Gaming", icon: "🎮", top: "65%", left: "55%", color: "glow-yellow" },
  { id: 5, label: "Consortia Films", icon: "🎬", top: "20%", left: "75%", color: "glow-blue" },
  { id: 6, label: "School Leadership", icon: "🏛", top: "45%", left: "80%", color: "glow-yellow" },
  { id: 7, label: "Nexent", icon: "📊", top: "80%", left: "30%", color: "glow-blue" },
];

export default function WorldMap() {
  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center bg-navy py-20">
      {/* 3D CSS Grid Perspective Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div 
          className="w-[200vw] h-[200vh] opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 102, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 102, 255, 0.4) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            transform: 'perspective(1000px) rotateX(60deg) scale(1) translateY(-20%)',
            transformOrigin: 'top center'
          }}
        ></div>
        {/* Radial gradient to fade out the grid at the edges */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#07111F_70%)]"></div>
      </div>
      
      <div className="z-10 text-center mb-8 md:mb-16 mt-8">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl text-white font-bold"
        >
          Explore My World
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-electric-blue mt-4 font-sans text-lg md:text-xl max-w-2xl mx-auto px-4"
        >
          Navigate through my ventures, passions, and digital footprint.
        </motion.p>
      </div>

      <div className="relative w-full max-w-6xl flex-grow min-h-[500px] sm:min-h-[600px] z-10 mx-auto">
        {locations.map((loc, i) => (
          <MapLocation key={loc.id} loc={loc} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
}

function MapLocation({ loc, delay }: { loc: Location, delay: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="absolute flex flex-col items-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
      style={{ top: loc.top, left: loc.left }}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 100, damping: 15, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 3 + (delay % 2), // random-ish float durations
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay % 2,
        }}
        className="relative"
      >
        <motion.div
          whileHover={{ scale: 1.2 }}
          className={`w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center text-2xl md:text-4xl glass transition-all duration-300 relative z-10 
            ${isHovered ? loc.color + " border-electric-blue border-2 shadow-[0_0_30px_rgba(0,102,255,0.6)]" : "border-navy-card border bg-navy-card/50"}`}
        >
          {loc.icon}
        </motion.div>
        
        {/* Glow effect underneath */}
        {isHovered && (
          <div className={`absolute inset-0 rounded-full blur-xl z-0 ${loc.color.includes('yellow') ? 'bg-bright-yellow/40' : 'bg-electric-blue/40'}`}></div>
        )}
      </motion.div>
      
      <motion.div 
        animate={{ 
          opacity: isHovered ? 1 : 0.7, 
          y: isHovered ? 0 : -5,
          scale: isHovered ? 1.05 : 1
        }}
        className={`mt-4 font-sans text-xs md:text-sm font-semibold whitespace-nowrap px-4 py-2 rounded-full transition-colors duration-300 pointer-events-none
          ${isHovered 
            ? 'bg-navy-light text-white border border-electric-blue shadow-[0_0_15px_rgba(0,102,255,0.4)]' 
            : 'bg-navy-card/80 text-gray-300 border border-white/5 backdrop-blur-md'}`}
      >
        {loc.label}
      </motion.div>
    </motion.div>
  );
}
