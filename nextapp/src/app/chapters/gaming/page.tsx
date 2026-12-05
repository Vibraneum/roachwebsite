"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ChapterShell, { ChapterHero } from "@/components/ChapterShell/ChapterShell";

export default function GamingChapter() {
  const [revealed, setRevealed] = useState(false);

  return (
    <ChapterShell theme="dark" className="p-4 md:p-8">
      
      {/* Integrated Back Button */}
      <div className="col-wide pt-4 pb-2">
        <Link 
          href="/" 
          className="inline-block bg-[#FFE500] hover:bg-[#FFE500]/90 text-[#0D0D0D] border-3 border-[#0D0D0D] px-4 py-1.5 shadow-[3px_3px_0_#0D0D0D] active:translate-y-0.5 transition-all text-xs uppercase font-bold tracking-wider"
          style={{ fontFamily: "var(--font-bangers)", fontSize: "0.85rem" }}
        >
          ← BACK TO PORTFOLIO
        </Link>
      </div>

      <ChapterHero
        number="06"
        title="Vibraneum"
        subtitle="A high-growth gaming channel and content network scaled to over 100,000 subscribers."
        theme="dark"
        accentColor="#E63946"
      />

      {/* Main YouTube style attraction */}
      <section className="col-wide py-10 flex flex-col items-center">
        <motion.div 
          className="panel-dark bg-[#1A1A2E] border-4 border-[#E63946] p-8 max-w-2xl w-full shadow-[8px_8px_0_#0D0D0D] text-center relative overflow-hidden"
          whileHover={{ scale: 1.01 }}
        >
          {/* Halftone BG decoration */}
          <div className="absolute top-0 right-0 w-24 h-24 halftone-bg opacity-10 pointer-events-none" />

          {/* YouTube Video Mock Frame */}
          <div className="relative w-full aspect-video bg-black border-4 border-[#0D0D0D] rounded-xl flex items-center justify-center group overflow-hidden mb-6">
            <div className="absolute inset-0 bg-[#E63946]/5 group-hover:bg-transparent transition-colors duration-300" />
            
            {/* Pulsing Play Button */}
            <motion.button
              onClick={() => setRevealed(!revealed)}
              className="relative w-20 h-14 bg-[#E63946] border-3 border-[#0D0D0D] rounded-2xl flex items-center justify-center cursor-pointer shadow-[4px_4px_0_#0D0D0D] active:translate-y-0.5 transition-all z-10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Play symbol triangle */}
              <div 
                className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[18px] border-l-white ml-1"
              />
            </motion.button>

            <span className="absolute bottom-4 left-4 text-[10px] text-white/40 font-mono tracking-widest uppercase">
              Click play to view metrics
            </span>
          </div>

          <h3 className="t-comic-lg text-2xl text-white mb-2">
            Vibraneum Gaming Channel
          </h3>
          <p className="t-comic-sans text-xs text-slate-400 max-w-md mx-auto mb-6">
            Click the play button to expand the backstory and learning metrics of the 100K+ subscriber channel.
          </p>

          {/* Expandable Info Space */}
          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="text-left mt-6 border-t-3 border-[#E63946]/40 pt-6 space-y-4">
                  <div className="border-l-3 border-[#E63946] pl-3 py-1">
                    <h4 className="font-bold text-xs uppercase text-[#E63946] tracking-wider mb-1">
                      ★ Why I Started It
                    </h4>
                    <p className="t-comic-sans text-xs text-slate-300 leading-relaxed">
                      I started Vibraneum as a creative lab to study digital distribution networks, content production, and organic traffic cycles first-hand. What began as a personal hobby quickly became an intensive lesson in video editing workflows, graphical thumbnail design, script formatting, and the operational systems of YouTube search algorithm optimization.
                    </p>
                  </div>
                  
                  <div className="border-l-3 border-[#E63946] pl-3 py-1">
                    <h4 className="font-bold text-xs uppercase text-[#E63946] tracking-wider mb-1">
                      ★ What I Achieve From It
                    </h4>
                    <p className="t-comic-sans text-xs text-slate-300 leading-relaxed">
                      By scaling the channel past 100,000+ subscribers, I gained practical knowledge of consumer retention models, community funneling, and audience monetization strategies. Managing this scale provided deep, quantitative insights into digital branding and the direct economics of the modern creator economy.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </section>

      {/* Footer */}
      <footer className="col-wide py-8 border-t border-slate-800 mt-10">
        <Link href="/" className="text-sm text-slate-400 hover:text-[#E63946] transition-colors">
          ← Back to Portfolio
        </Link>
      </footer>

    </ChapterShell>
  );
}
