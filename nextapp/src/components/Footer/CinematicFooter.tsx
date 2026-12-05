"use client";

import React, { useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const StarField = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      duration: Math.random() * 3 + 2,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute inset-0"
        animate={{ y: ["0%", "-5%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "linear",
        }}
      >
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [star.opacity, star.opacity + 0.6, star.opacity],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default function CinematicFooter() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 1]);

  const roles = [
    "Investor",
    "Footballer",
    "Creator",
    "Filmmaker",
    "Media Entrepreneur",
    "Builder",
  ];

  return (
    <footer
      ref={containerRef}
      className="min-h-screen bg-black relative flex flex-col items-center justify-center overflow-hidden"
    >
      <StarField />

      {/* Cinematic Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-royal-blue/10 rounded-t-full blur-[100px] pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center w-full max-w-7xl mx-auto space-y-12">
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <h2 className="font-display text-5xl md:text-8xl lg:text-[10rem] leading-none font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/30 tracking-tighter mb-8 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            RAAJVEER NATH
          </h2>

          <motion.div
            className="flex flex-wrap justify-center gap-x-4 md:gap-x-8 gap-y-3 font-sans text-xs md:text-sm lg:text-lg font-medium text-off-white/70 tracking-[0.2em] uppercase max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {roles.map((role, i) => (
              <React.Fragment key={role}>
                <span className="hover:text-white transition-colors duration-300">
                  {role}
                </span>
                {i < roles.length - 1 && (
                  <span className="text-electric-blue/50 hidden md:inline-block">
                    •
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Glowing Text */}
      <motion.div
        className="absolute bottom-12 left-0 right-0 flex justify-center z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1, delay: 1 }}
      >
        <p className="font-sans text-[10px] md:text-xs tracking-[0.3em] uppercase text-bright-yellow glow-yellow animate-pulse">
          The story is still being written.
        </p>
      </motion.div>
    </footer>
  );
}
