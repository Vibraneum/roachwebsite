"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import ChapterNav from "@/components/ChapterNav/ChapterNav";
import ChapterShell from "@/components/ChapterShell/ChapterShell";

const chapterMeta: Record<string, {
  number: string; label: string; subtitle: string;
  theme: "light" | "dark"; accent: string;
}> = {
  nexent:      { number: "02", label: "Nexent",            subtitle: "A prediction market for the next generation.",                theme: "dark",  accent: "#2D9E6B" },
  irise:       { number: "03", label: "iRise Capital",     subtitle: "Navigating markets with discipline and asymmetric thinking.", theme: "dark",  accent: "#2F6FBF" },
  writing:     { number: "07", label: "Writing",           subtitle: "Essays, field notes, observations & letters.",                theme: "light", accent: "#0D0D0D" },
  media:       { number: "05", label: "World Youth Media", subtitle: "Making current affairs accessible to young people.",           theme: "light", accent: "#2F6FBF" },
  gaming:      { number: "06", label: "Vibraneum",         subtitle: "The YouTube channel that started everything.",                theme: "dark",  accent: "#E63946" },
  school:      { number: "08", label: "School",            subtitle: "Round Square, leadership & student life.",                     theme: "light", accent: "#2D9E6B" },
  football:    { number: "09", label: "Football",          subtitle: "Favourite matches, lessons & the feeling of playing.",         theme: "light", accent: "#2D9E6B" },
  music:       { number: "10", label: "Music",             subtitle: "What I make, listen to & think about.",                       theme: "dark",  accent: "#E63946" },
  life:        { number: "11", label: "Life",              subtitle: "Travel, friends, photos & everything else.",                  theme: "light", accent: "#C8714A" },
};

export default function ChapterStubPage({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = use(params);
  const meta = chapterMeta[chapter] ?? {
    number: "—", label: chapter, subtitle: "", theme: "light" as const, accent: "#FFE500",
  };

  const isDark  = meta.theme === "dark";
  const textCol = isDark ? "#EEEEDD" : "#0D0D0D";
  const mutCol  = isDark ? "#6A6A5A" : "#5A5A5A";

  return (
    <>
      <ChapterNav />
      <ChapterShell theme={meta.theme}>
        <div className="col-editorial pt-4 pb-2">
          <Link 
            href="/" 
            className="inline-block bg-[#FFE500] hover:bg-[#FFE500]/90 text-[#0D0D0D] border-3 border-[#0D0D0D] px-4 py-1.5 shadow-[3px_3px_0_#0D0D0D] active:translate-y-0.5 transition-all text-xs uppercase font-bold tracking-wider"
            style={{ fontFamily: "var(--font-bangers)", fontSize: "0.85rem" }}
          >
            ← BACK TO PORTFOLIO
          </Link>
        </div>
        
        <div className="col-editorial min-h-[70vh] flex flex-col items-start justify-center py-10">

          {/* Chapter badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="inline-flex items-center px-3 py-1 mb-6 border-2 border-[#0D0D0D] shadow-[2px_2px_0_#0D0D0D]"
              style={{ background: meta.accent }}
            >
              <span className="t-label text-[11px] text-[#0D0D0D]">Chapter {meta.number}</span>
            </div>

            <h1 className="t-comic-xl mb-4" style={{ color: textCol }}>
              {meta.label}
            </h1>

            {meta.subtitle && (
              <p className="t-body max-w-prose mb-10" style={{ color: mutCol }}>
                {meta.subtitle}
              </p>
            )}

            {/* "Being written" panel */}
            <div
              className="panel p-6 inline-block"
              style={{ background: meta.accent + "22", borderColor: meta.accent }}
            >
              <p
                className="text-sm font-bold"
                style={{ fontFamily: "var(--font-comic)", color: textCol }}
              >
                ✏️ &nbsp;This chapter is being written.
              </p>
            </div>

            <div className="mt-10">
              <Link
                href="/"
                className="t-comic-md text-sm hover:underline"
                style={{ color: meta.accent }}
              >
                ← All Chapters
              </Link>
            </div>
          </motion.div>
        </div>
      </ChapterShell>
    </>
  );
}
