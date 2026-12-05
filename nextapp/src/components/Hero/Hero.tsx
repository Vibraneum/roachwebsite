"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Globe from "./Globe";
import Particles from "./Particles";
import MagneticButton from "@/components/ui/MagneticButton";

const roles = [
  "Investor",
  "Footballer",
  "Creator",
  "Filmmaker",
  "Media Entrepreneur",
  "Student Leader",
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#07111F]">
      {/* Background Elements */}
      <Particles />
      <Globe />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center mt-12">
        <motion.h1 
          className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-white tracking-tighter"
          style={{ textShadow: '0 0 40px rgba(0, 102, 255, 0.4)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          RAAJVEER NATH
        </motion.h1>

        <div className="h-16 md:h-24 mt-2 md:mt-4 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoleIndex}
              initial={{ opacity: 0, y: 40, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -40, rotateX: 90 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="font-sans text-2xl md:text-4xl font-light text-[#FFD60A] tracking-widest uppercase"
              style={{ transformOrigin: "center center" }}
            >
              {roles[currentRoleIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          className="mt-12 md:mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <MagneticButton 
            href="#"
            className="px-8 py-4 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/30 text-white backdrop-blur-md hover:bg-[#0066FF]/20 transition-all font-sans uppercase tracking-widest text-sm flex items-center justify-center gap-3 group min-w-[240px]"
          >
            Explore My World
            <span className="w-2 h-2 rounded-full bg-[#FFD60A] group-hover:shadow-[0_0_10px_#FFD60A] transition-shadow duration-300"></span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Bottom gradient overlay to blend with next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#07111F] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
