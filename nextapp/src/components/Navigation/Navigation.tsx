"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Navigation() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "py-4 bg-navy/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20" 
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Left Side: Logo */}
        <MagneticButton>
          <span className="font-display font-bold text-2xl tracking-tighter text-white">
            RN<span className="text-electric-blue">.</span>
          </span>
        </MagneticButton>

        {/* Right Side: iRise Capital Button */}
        <Link 
          href="/irise"
          className="group relative flex items-center gap-3 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm overflow-hidden"
        >
          {/* Hover background slide effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/0 via-electric-blue/10 to-electric-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          {/* Glowing dot */}
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-electric-blue shadow-[0_0_10px_2px_rgba(0,102,255,0.8)]"></span>
          </span>
          
          {/* Text */}
          <span className="relative font-sans text-sm font-medium text-white/90 group-hover:text-white transition-colors">
            iRise Capital
          </span>
        </Link>
      </div>
    </motion.header>
  );
}
