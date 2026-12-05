"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ChapterShell, { ChapterHero } from "@/components/ChapterShell/ChapterShell";

export default function MediaChapter() {
  const [revealed, setRevealed] = useState(false);

  return (
    <ChapterShell theme="light" className="p-4 md:p-8">
      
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
        number="05"
        title="World Youth Media"
        subtitle="A global news organization built to empower student journalists and democratize current affairs."
        theme="light"
        accentColor="#2F6FBF"
      />

      {/* Main YouTube style attraction */}
      <section className="col-wide py-10 flex flex-col items-center">
        <motion.div 
          className="panel bg-[#FAFAF0] border-4 border-[#0D0D0D] p-8 max-w-2xl w-full shadow-[8px_8px_0_#0D0D0D] text-center relative overflow-hidden"
          whileHover={{ scale: 1.01 }}
        >
          {/* Halftone BG decoration */}
          <div className="absolute top-0 right-0 w-24 h-24 halftone-bg opacity-20 pointer-events-none" />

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

            <span className="absolute bottom-4 left-4 text-[10px] text-white/60 font-mono tracking-widest uppercase">
              Click play to explore
            </span>
          </div>

          <h3 className="t-comic-lg text-2xl text-[#0D0D0D] mb-2">
            World Youth Media Channel
          </h3>
          <p className="t-comic-sans text-xs text-[#5A5A5A] max-w-md mx-auto mb-6">
            Click the play button to reveal the behind-the-scenes thesis and vision behind this global platform.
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
                <div className="speech-bubble text-left mt-6 border-t-3 border-[#0D0D0D] pt-6 space-y-4">
                  <div>
                    <h4 className="font-bold text-xs uppercase text-[#E63946] tracking-wider mb-1">
                      ★ Why I Started It
                    </h4>
                    <p className="t-comic-sans text-xs text-[#0D0D0D] leading-relaxed">
                      I founded World Youth Media because traditional media channels often ignore or misrepresent the perspective of young people. I wanted to build an independent, objective news network where student journalists could report on current affairs, geopolitics, and cultural shifts directly, without editorial filtering or corporate bias.
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-xs uppercase text-[#E63946] tracking-wider mb-1">
                      ★ What I Achieve From It
                    </h4>
                    <p className="t-comic-sans text-xs text-[#0D0D0D] leading-relaxed">
                      Through World Youth Media, we have created a decentralized training ecosystem. We offer student editors, writers, and designers hands-on experience in publication workflows, media ethics, and project management. It has grown into a community of over 50+ global contributors writing columns and producing podcasts that keep our peers objectively informed.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </section>

      {/* Footer */}
      <footer className="col-wide py-8 border-t-4 border-[#0D0D0D] mt-10">
        <Link href="/" className="t-comic-md text-sm text-[#0D0D0D] hover:text-[#2F6FBF] transition-colors">
          ← Back to Portfolio
        </Link>
      </footer>

    </ChapterShell>
  );
}
