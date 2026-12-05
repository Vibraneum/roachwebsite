"use client";

import { useEffect, ReactNode } from "react";
import { motion } from "framer-motion";

interface ChapterShellProps {
  children: ReactNode;
  theme?: "light" | "dark";
  className?: string;
}

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  enter:   { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
};

export default function ChapterShell({
  children,
  theme = "light",
  className = "",
}: ChapterShellProps) {
  useEffect(() => {
    document.documentElement.setAttribute("data-chapter-theme", theme);
    return () => document.documentElement.removeAttribute("data-chapter-theme");
  }, [theme]);

  return (
    <motion.main
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`min-h-screen pt-8 pb-16 ${theme === "dark" ? "chapter-dark" : "chapter-light"} ${className}`}
    >
      {children}
    </motion.main>
  );
}

/* ── Chapter Header ── */
export function ChapterHero({
  number,
  title,
  subtitle,
  theme = "light",
  accentColor = "#FFE500",
}: {
  number: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  accentColor?: string;
}) {
  const textCol  = theme === "dark" ? "#EEEEDD" : "#0D0D0D";
  const mutedCol = theme === "dark" ? "#8A8A7A" : "#5A5A5A";

  return (
    <header className="col-wide pt-10 pb-8 border-b-4 border-[#0D0D0D]">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Chapter number badge */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 mb-4 border-2 border-[#0D0D0D] shadow-[2px_2px_0_#0D0D0D]"
          style={{ background: accentColor }}
        >
          <span className="t-label text-[#0D0D0D] text-[11px]">Chapter {number}</span>
        </div>

        {/* Title */}
        <h1 className="t-comic-xl" style={{ color: textCol }}>
          {title}
        </h1>

        {subtitle && (
          <p className="t-body mt-3 max-w-xl" style={{ color: mutedCol }}>
            {subtitle}
          </p>
        )}
      </motion.div>
    </header>
  );
}
