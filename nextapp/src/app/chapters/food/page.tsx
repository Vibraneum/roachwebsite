"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import ChapterNav from "@/components/ChapterNav/ChapterNav";
import ChapterShell, { ChapterHero } from "@/components/ChapterShell/ChapterShell";

/* ── Types ── */
interface Review {
  id:        string;
  name:      string;
  area:      string;
  visited:   string;
  summary:   string;   /* one-liner shown on card */
  review:    string;   /* full Google-review style text */
  ratings: {
    taste:      number;
    creaminess: number;
    spice:      number;
    char:       number;
    value:      number;
  };
  overall:   number;   /* out of 5 */
}

/* ── Data ── */
const reviews: Review[] = [
  {
    id:      "srinivasa",
    name:    "Srinivasa Lunch Home",
    area:    "Old City, Hyderabad",
    visited: "November 2023",
    summary: "No menu. No choices. Just whatever they made today. And it was extraordinary.",
    review:  "Ok so I walked in here with zero expectations because my friend basically dragged me. There's no printed menu. The guy just looks at you and says 'sit'. Then food appears. The butter chicken — when it arrives — has this tandoor char on the chicken that smells like something a grandmother with 40 years of experience would make. The gravy is not subtle at all. It is LOUD. Rich, spiced, slightly sweet, with a heat that builds slowly. Absolutely ridiculous value. I genuinely almost cried. 10/10 would let a stranger decide my lunch again.",
    ratings: { taste: 9, creaminess: 8, spice: 9, char: 10, value: 10 },
    overall: 4.8,
  },
  {
    id:      "dum-pukht",
    name:    "Dum Pukht Jolly Nabobs",
    area:    "ITC Kohenur, Hyderabad",
    visited: "March 2024",
    summary: "Technically perfect. Possibly too perfect. Like a butter chicken that went to finishing school.",
    review:  "Right so this is a 5-star hotel restaurant and the butter chicken is genuinely incredible — like, technically flawless. The creaminess is a 10/10, the tomato-to-cream ratio is *chef's kiss*, the chicken is perfectly cooked. But here's the thing. It's almost TOO refined? Like it lost some of that street-food soul along the way. It's the difference between a world-class musician playing perfectly in a concert hall vs. that same tune played by someone busking who really MEANS it. Both are great. This is the concert hall version. Still absolutely worth it if someone else is paying.",
    ratings: { taste: 9, creaminess: 10, spice: 6, char: 8, value: 5 },
    overall: 4.2,
  },
  {
    id:      "paradise",
    name:    "Paradise Restaurant",
    area:    "Secunderabad",
    visited: "January 2024",
    summary: "An institution. The biryani is the star but the butter chicken is quietly very solid.",
    review:  "Look, everyone comes to Paradise for the biryani and honestly they should. But I ordered the butter chicken anyway because science. It's good! Genuinely good. Not life-changing, not going-to-haunt-your-dreams good, but solid, reliable, honest butter chicken. The char is decent, the gravy is slightly thinner than I prefer, but the spice level is just right — warm enough to feel alive but not trying to prove anything. For the price, it's excellent. Would I order it instead of the biryani? No. Would I order it alongside the biryani? Every time.",
    ratings: { taste: 7, creaminess: 7, spice: 8, char: 7, value: 9 },
    overall: 3.8,
  },
];

/* ── Star display ── */
function Stars({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(value);
        const half   = !filled && i < value;
        return (
          <span key={i} className="text-lg" style={{ color: filled || half ? "#F4B942" : "#D1D1D1" }}>
            {filled ? "★" : half ? "⯨" : "☆"}
          </span>
        );
      })}
      <span
        className="ml-1 text-sm font-bold text-[#0D0D0D]"
        style={{ fontFamily: "var(--font-comic)" }}
      >
        {value.toFixed(1)}
      </span>
    </div>
  );
}

/* ── Category bar ── */
function RatingRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span
        style={{ fontFamily: "var(--font-comic)", fontSize: "0.8rem", width: "90px", flexShrink: 0, color: "#5A5A5A" }}
      >
        {label}
      </span>
      <div className="flex-1 h-3 border-2 border-[#0D0D0D] overflow-hidden" style={{ background: "#F2F0DC" }}>
        <motion.div
          className="h-full"
          style={{ background: "#C8714A" }}
          initial={{ width: 0 }}
          whileInView={{ width: `${value * 10}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span
        className="text-sm font-bold w-5 text-right"
        style={{ fontFamily: "var(--font-comic)", color: "#0D0D0D" }}
      >
        {value}
      </span>
    </div>
  );
}

/* ── Google review card ── */
function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [expanded, setExpanded] = useState(false);

  /* Slight rotation alternation for a comic-scattered feel */
  const rotate = index % 2 === 0 ? -0.5 : 0.5;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="panel overflow-hidden"
    >
      {/* ── Restaurant photo placeholder ── */}
      <div
        className="img-placeholder border-b-4 border-[#0D0D0D]"
        style={{ aspectRatio: "16/7" }}
      >
        <span>{review.name} — your photo here</span>
      </div>

      <div className="p-5 md:p-6">
        {/* Restaurant name */}
        <h2 className="t-comic-lg text-[1.4rem] text-[#0D0D0D] mb-0.5">{review.name}</h2>
        <p className="t-caption text-[#5A5A5A] mb-3">{review.area}</p>

        {/* ── Google review card interior ── */}
        <div
          className="border-2 border-[#0D0D0D] shadow-[3px_3px_0_#0D0D0D] overflow-hidden"
          style={{ background: "white" }}
        >
          {/* Google reviewer header */}
          <div
            className="flex items-center gap-3 px-4 py-3 border-b-2 border-[#0D0D0D]"
            style={{ background: "#F8F8F8" }}
          >
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full border-2 border-[#0D0D0D] flex items-center justify-center text-white font-bold flex-shrink-0"
              style={{ background: "#C8714A", fontFamily: "var(--font-comic)" }}
            >
              R
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="font-bold text-sm text-[#0D0D0D]"
                  style={{ fontFamily: "var(--font-comic)" }}
                >
                  Raajveer Nath
                </span>
                <span
                  className="text-xs text-[#5A5A5A] px-1.5 py-0.5 border border-[#D1D1D1]"
                  style={{ fontFamily: "var(--font-comic)" }}
                >
                  Local Connoisseur
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <Stars value={review.overall} />
                <span
                  className="text-xs text-[#5A5A5A]"
                  style={{ fontFamily: "var(--font-comic)" }}
                >
                  · {review.visited}
                </span>
              </div>
            </div>
          </div>

          {/* Review text */}
          <div className="px-4 py-4">
            <p
              className="text-[#0D0D0D] leading-relaxed"
              style={{ fontFamily: "var(--font-comic)", fontSize: "0.95rem" }}
            >
              {expanded ? review.review : `${review.review.slice(0, 200)}...`}
            </p>
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-[#2F6FBF] hover:underline text-sm font-bold"
              style={{ fontFamily: "var(--font-comic)" }}
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          </div>

          {/* Ratings breakdown — only visible when expanded */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div
                  className="px-4 py-4 border-t-2 border-[#0D0D0D] space-y-2.5"
                  style={{ background: "#FFFDF5" }}
                >
                  <p
                    className="text-xs font-bold text-[#5A5A5A] mb-3"
                    style={{ fontFamily: "var(--font-comic)", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    Detailed scores
                  </p>
                  <RatingRow label="Taste"      value={review.ratings.taste} />
                  <RatingRow label="Creaminess" value={review.ratings.creaminess} />
                  <RatingRow label="Spice"      value={review.ratings.spice} />
                  <RatingRow label="Char"       value={review.ratings.char} />
                  <RatingRow label="Value"      value={review.ratings.value} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Helpful / Share row — Google style */}
          <div
            className="flex items-center gap-4 px-4 py-3 border-t-2 border-[#E0E0E0]"
            style={{ background: "#F8F8F8" }}
          >
            <span
              className="text-xs text-[#5A5A5A]"
              style={{ fontFamily: "var(--font-comic)" }}
            >
              Was this review helpful?
            </span>
            <button
              className="text-xs border border-[#D1D1D1] px-2 py-1 hover:bg-[#F0F0F0] transition-colors"
              style={{ fontFamily: "var(--font-comic)" }}
            >
              👍 Yes
            </button>
            <button
              className="text-xs border border-[#D1D1D1] px-2 py-1 hover:bg-[#F0F0F0] transition-colors"
              style={{ fontFamily: "var(--font-comic)" }}
            >
              👎 No
            </button>
          </div>
        </div>

        {/* Summary quote below */}
        <p
          className="mt-4 text-sm italic text-[#5A5A5A]"
          style={{ fontFamily: "var(--font-comic)" }}
        >
          &ldquo;{review.summary}&rdquo;
        </p>
      </div>
    </motion.article>
  );
}

/* ══ PAGE ══ */
export default function FoodChapter() {
  return (
    <>
      <ChapterNav />
      <ChapterShell theme="light">

        {/* Integrated Comic Back Button */}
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
          title="Butter Chicken"
          subtitle="An ongoing, deeply personal, and completely serious review of Hyderabad's finest."
          accentColor="#C8714A"
        />

        {/* Manifesto strip */}
        <div className="border-b-4 border-[#0D0D0D] py-4 px-5 col-wide" style={{ background: "#FFF3E0" }}>
          <p
            className="text-[#0D0D0D] leading-relaxed max-w-2xl"
            style={{ fontFamily: "var(--font-comic)", fontSize: "0.95rem" }}
          >
            ⚠️ <strong>Methodology:</strong> Every review is independent. No restaurant pays for inclusion.
            Scores are out of 10 for detailed ratings and out of 5 for the overall Google-style rating.
            The criteria are Taste, Creaminess, Spice, Char, and Value. This is not satire. I take this very seriously.
          </p>
        </div>

        {/* Reviews grid */}
        <section className="col-wide py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {reviews.map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}

            {/* "More coming soon" panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="panel panel-yellow flex flex-col items-center justify-center min-h-[280px] text-center p-8"
            >
              <span className="text-5xl mb-4">🍗</span>
              <h3 className="t-comic-lg text-xl text-[#0D0D0D] mb-2">More Coming Soon</h3>
              <p
                className="text-sm text-[#5A5A5A] max-w-xs"
                style={{ fontFamily: "var(--font-comic)" }}
              >
                The search continues. If you know somewhere in Hyderabad that deserves to be here,
                I want to know about it.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="col-wide py-8 border-t-4 border-[#0D0D0D]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <Link href="/" className="t-comic-md text-sm text-[#0D0D0D] hover:text-[#C8714A] transition-colors">
              ← Back to Portfolio
            </Link>
            <p
              className="text-xs text-[#AAAAAA]"
              style={{ fontFamily: "var(--font-comic)" }}
            >
              Reviews are independent. All opinions are mine.
            </p>
          </div>
        </footer>

      </ChapterShell>
    </>
  );
}
