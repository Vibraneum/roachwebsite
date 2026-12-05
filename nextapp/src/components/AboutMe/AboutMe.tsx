"use client";

import { motion } from "framer-motion";

const lines = [
  "I chase ideas.",
  "I build communities.",
  "I study markets.",
  "I tell stories.",
  "I love football.",
  "I create things that outlive me.",
  "And I'm only getting started.",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.2, 0.65, 0.3, 0.9] as const,
    },
  },
};

export default function AboutMe() {
  return (
    <section className="min-h-screen bg-navy relative flex items-center justify-center py-24 px-6 md:px-12 overflow-hidden z-10">
      {/* Background glowing effects for depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-bright-yellow/5 rounded-full blur-[100px] pointer-events-none" />

      <motion.div
        className="max-w-6xl w-full mx-auto flex flex-col items-start space-y-6 md:space-y-8 relative z-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {lines.map((line, index) => {
          const isSecondToLast = index === lines.length - 2;
          const isLast = index === lines.length - 1;

          let colorClass = "text-white/80 hover:text-white transition-colors duration-300";
          if (isSecondToLast) colorClass = "text-electric-blue drop-shadow-[0_0_15px_rgba(0,102,255,0.3)]";
          if (isLast) colorClass = "text-bright-yellow drop-shadow-[0_0_15px_rgba(255,214,10,0.3)] mt-8 md:mt-16";

          return (
            <motion.div key={index} variants={itemVariants} className="w-full">
              <h2
                className={`font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none ${colorClass}`}
              >
                {line}
              </h2>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
