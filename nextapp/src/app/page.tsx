"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { TiltCard } from "@/components/unlumen-ui/tilt-card";
import { PhotographyGallery } from "@/components/PhotographyGallery/PhotographyGallery";

/* ─────────────────────────────────────────────────────────
   DATA — edit these arrays to update content
───────────────────────────────────────────────────────── */
const LINKS = {
  instagram: "https://www.instagram.com/raajveer_nath?igsi=MTdpajI0dXZreTFmaw%3D%3D&utm_source=qr",
  linkedin:  "https://www.linkedin.com/in/raajveernath?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github:    "https://github.com/raajveernath",
  email:     "mailto:hello@raajveernath.dev",
};

// Each album: replace `image` with the real path when ready
const ALBUMS: { id: string; title: string; artist: string; image: string | null; link?: string }[] = [
  { id: "a1", title: "Making Memories", artist: "Karan Aujla", image: "/album1.jpg", link: "https://music.youtube.com/playlist?list=OLAK5uy_kmgCET1_BuGLmF8AVokVHF8bQ0BxxnaQk&si=0Yz1T6Y2LyCaBYzP" },
  { id: "a2", title: "Nevermind", artist: "Nirvana", image: "/album2.jpg", link: "https://music.youtube.com/playlist?list=OLAK5uy_lYnxawfGdkGePjdFhIYaS6LjP-Md6UYf0&si=BBtCL5-j-LVKysoj" },
  { id: "a3", title: "Album 3", artist: "Unknown Artist", image: "/album4.jpg", link: "https://music.youtube.com/playlist?list=OLAK5uy_mwBKAsTr40eAsSEDTgy6iiEoI2edmH9q8&si=Yo9GGLfyMXz12_xP" },
  { id: "a4", title: "Graduation", artist: "Kanye West", image: "/album3.jpg", link: "https://music.youtube.com/playlist?list=OLAK5uy_n4negEHWAKSsnUfvxnK-hbGuYASJ1IBa4&si=NOiPtT_GaMqYgGAj" },
  { id: "a5", title: "Yeh Jawaani Hai Deewani", artist: "Pritam", image: "/album5.jpg", link: "https://music.youtube.com/playlist?list=OLAK5uy_kmOkMBRTqsEVhlWDGC27PjX8fMpt5BO18&si=-24xEPbU98vhF9o2" },
];

// Each project: replace `image` with a screenshot path when ready
// Icon types: "youtube" | "web" | "instagram"
const PROJECTS: {
  id: string; title: string; description: string;
  tech: string[]; image: string | null; live: string;
  badge?: string; iconType: "youtube" | "web" | "instagram";
}[] = [
  // ── YouTube channels ──────────────────────────────────────────────────────
  {
    id: "vibraneum-gaming",
    title: "Vibraneum Gaming",
    description:
      "A Minecraft gaming YouTube channel built around exploration, creativity, and community. Sharing the journey one block at a time.",
    tech: ["YouTube", "Gaming", "Minecraft"],
    badge: "Gaming",
    image: null,
    iconType: "youtube",
    live: "#", // TODO: replace with Vibraneum Gaming YouTube channel URL
  },
  {
    id: "world-youth-media",
    title: "World Youth Media",
    description:
      "A media platform dedicated to amplifying youth voices and perspectives from around the world.",
    tech: ["YouTube", "Media"],
    badge: "Media",
    image: null,
    iconType: "youtube",
    live: "#", // TODO: replace with World Youth Media YouTube channel URL
  },
  {
    id: "konsortia-films",
    title: "Konsortia Films",
    description:
      "A film production initiative focused on storytelling, visual craft, and bringing compelling narratives to life.",
    tech: ["YouTube", "Film"],
    badge: "Film",
    image: null,
    iconType: "youtube",
    live: "#", // TODO: replace with Konsortia Films YouTube channel URL
  },
  // ── Websites ─────────────────────────────────────────────────────────────
  {
    id: "nexent",
    title: "Nexent",
    description:
      "A prediction market platform for the next generation of thinkers — where opinions become stakes and real-time odds surface collective intelligence.",
    tech: ["Next.js", "Prisma", "PostgreSQL"],
    badge: "Web3 · Markets",
    image: null,
    iconType: "web",
    live: "https://nazrai.com",
  },
  {
    id: "irise-capital",
    title: "iRise Capital",
    description:
      "Investment advisory platform for modern investors — consultative, research-driven, built with discipline and asymmetric thinking at its core.",
    tech: ["Next.js", "Framer Motion", "TypeScript"],
    badge: "Finance",
    image: null,
    iconType: "web",
    live: "/irise",
  },
  // ── Instagram ────────────────────────────────────────────────────────────
  {
    id: "art-inclusivity-programme",
    title: "Art Inclusivity Programme",
    description:
      "An initiative making art accessible and celebratory for everyone, fostering creativity and expression across communities.",
    tech: ["Community", "Art"],
    badge: "Initiative",
    image: null,
    iconType: "instagram",
    live: "#", // TODO: replace with Art Inclusivity Programme Instagram URL
  },
];

/* ─────────────────────────────────────────────────────────
   SMALL HELPERS
───────────────────────────────────────────────────────── */
function ImgPlaceholder({
  label, style, className = "",
}: { label: string; style?: React.CSSProperties; className?: string }) {
  return (
    <div
      className={className}
      style={{
        background: "#16171D",
        border: "1.5px dashed #2A2D3E",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 8,
        flexShrink: 0,
        ...style,
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2A2D3E" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <span style={{ color: "#2A2D3E", fontSize: "0.65rem", letterSpacing: "0.12em", fontFamily: "inherit", textTransform: "uppercase" }}>
        {label}
      </span>
    </div>
  );
}

function CircleBtn({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = !href.startsWith("/");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="pf-circle-btn"
    >
      {children}
    </a>
  );
}

function Reveal({
  children, delay = 0, className = "", style,
}: { children: React.ReactNode; delay?: number; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   SCOPED CSS — isolated from all other routes
───────────────────────────────────────────────────────── */
const STYLES = `
  @import url('https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,800,900&display=swap');

  /* ── Cursor: desktop only ─────────────────────── */
  @media (hover: hover) {
    .pf-root, .pf-root * { cursor: none !important; }
  }

  /* ── Bubble cursor element ────────────────────── */
  .pf-cursor {
    position: fixed;
    top: 0; left: 0;
    width: 36px; height: 36px;
    border-radius: 50%;
    background: rgba(232, 226, 218, 0.10);
    border: 1px solid rgba(232, 226, 218, 0.22);
    backdrop-filter: blur(3px);
    -webkit-backdrop-filter: blur(3px);
    pointer-events: none;
    z-index: 9999;
    will-change: transform;
    transition: opacity 0.4s ease, width 0.25s ease, height 0.25s ease;
  }
  .pf-cursor.pf-cursor--hidden { opacity: 0; }
  .pf-cursor.pf-cursor--hover  { width: 48px; height: 48px; background: rgba(232,226,218,0.05); }

  /* Hide cursor on touch ─── */
  @media (hover: none) { .pf-cursor, .pf-text-overlay { display: none !important; } }

  /* ── Text highlight overlay ───────────────────── */
  /*  mix-blend-mode: screen — white spotlight brightens
      cream text locally while barely touching the dark bg. */
  .pf-text-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9998;
    mix-blend-mode: screen;
    will-change: background-image;
    transition: opacity 0.3s ease;
  }

  /* ── Root ─────────────────────────────────────── */
  .pf-root {
    background: #0B0C11;
    color: #E8E2DA;
    font-family: 'Satoshi', 'Inter', system-ui, sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    isolation: isolate;
  }
  .pf-root ::-webkit-scrollbar       { width: 4px; }
  .pf-root ::-webkit-scrollbar-track { background: #0B0C11; }
  .pf-root ::-webkit-scrollbar-thumb { background: #2A2D3E; border-radius: 3px; }
  ::selection { background: #E8E2DA; color: #0B0C11; }

  /* ── Navigation ───────────────────────────────── */
  .pf-nav {
    position: fixed; top: 0; left: 0; right: 0;
    z-index: 500;
    display: flex; align-items: center; justify-content: flex-end;
    padding: 28px 80px;
    transition: background 0.45s ease, backdrop-filter 0.45s ease;
  }
  .pf-nav.pf-nav--scrolled {
    background: rgba(11,12,17,0.85);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  /* Magnetic wrapper — unused, kept for future */
  .pf-magnet-wrap { display: inline-block; }

  .pf-nav-links { display: flex; align-items: center; gap: 56px; }
  .pf-nav-link {
    font-size: 1.25rem; font-weight: 600;
    color: #E8E2DA; text-decoration: none;
    opacity: 0.78; letter-spacing: -0.01em;
    display: inline-block;
    transition: opacity 0.25s ease, transform 0.25s ease;
  }
  .pf-nav-link:hover { opacity: 1; transform: translateY(-1px); }

  /* ── HERO ─────────────────────────────────────── */
  .pf-hero {
    position: relative; height: 100vh; min-height: 720px;
    display: flex; flex-direction: column; overflow: visible;
    isolation: isolate;
  }
  /* Atmospheric layers */
  .pf-hero-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
  .pf-blob {
    position: absolute; border-radius: 50%;
    will-change: transform; backface-visibility: hidden;
  }
  .pf-blob-1 {
    width: 65vw; height: 65vw;
    background: radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 60%);
    filter: blur(80px); top: 5%; left: 17%;
    animation: blob1 24s ease-in-out infinite;
  }
  .pf-blob-2 {
    width: 45vw; height: 45vw;
    background: radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 65%);
    filter: blur(90px); top: 25%; right: 5%;
    animation: blob2 30s ease-in-out infinite;
  }
  .pf-blob-3 {
    width: 35vw; height: 35vw;
    background: radial-gradient(circle, rgba(255,255,255,0.035) 0%, transparent 65%);
    filter: blur(85px); bottom: 10%; left: 35%;
    animation: blob3 19s ease-in-out infinite;
  }
  /* Film grain */
  .pf-grain {
    position: absolute; inset: -40%; width: 180%; height: 180%;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px 200px;
    opacity: 0.036; mix-blend-mode: screen; pointer-events: none;
    animation: grain 0.45s steps(3) infinite;
    will-change: transform;
  }
  @keyframes blob1 {
    0%,100% { transform: translate(0,0) scale(1); }
    33%      { transform: translate(3%,5%) scale(1.07); }
    66%      { transform: translate(-2%,-2%) scale(0.95); }
  }
  @keyframes blob2 {
    0%,100% { transform: translate(0,0) scale(1); }
    40%      { transform: translate(-4%,3%) scale(1.05); }
    70%      { transform: translate(2%,-3%) scale(0.97); }
  }
  @keyframes blob3 {
    0%,100% { transform: translate(0,0) scale(1); }
    50%      { transform: translate(4%,-4%) scale(1.06); }
  }
  @keyframes grain {
    0%   { transform: translate(0,0); }
    33%  { transform: translate(-2%,-1%); }
    66%  { transform: translate(1.5%,2%); }
    100% { transform: translate(-1%,1%); }
  }
  
  /* Name */
  .pf-hero-name-wrap {
    position: absolute; top: 50%; left: 0; right: 0;
    transform: translateY(-60%);
    text-align: center;
    pointer-events: none; user-select: none; z-index: 1;
  }
  .pf-name {
    display: block;
    font-size: clamp(100px, 17vw, 320px);
    font-weight: 800; color: #E8E2DA;
    letter-spacing: -0.04em; line-height: 0.82;
  }
  
  /* Avatar Placeholder — reduced so it doesn't overlap the name text */
  .pf-avatar-wrap {
    position: absolute; left: 50%; top: 50%;
    transform: translate(-50%, 42%);
    width: clamp(160px, 14vw, 220px); 
    aspect-ratio: 1 / 1.05;
    border-radius: 32px; overflow: hidden; z-index: 2; pointer-events: auto;
    background: #1B1C22;
    border: 1px solid rgba(255,255,255,0.06);
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
  }
  
  /* Hero bottom */
  .pf-hero-bottom {
    position: absolute; bottom: 50px; left: clamp(40px, 5vw, 80px); right: clamp(40px, 5vw, 80px);
    display: flex; align-items: flex-end; justify-content: space-between; gap: 20px;
    z-index: 2;
  }
  .pf-hero-text {
    font-size: clamp(13px, 1.1vw, 17px);
    font-weight: 500; color: #E8E2DA; line-height: 1.65; 
    max-width: clamp(240px, 24vw, 340px);
  }
  .pf-hero-text a { color: #E8E2DA; text-decoration: underline; text-underline-offset: 3px; }

  /* ── ABOUT ────────────────────────────────────── */
  .pf-about { padding: 175px 80px 0; }
  .pf-giant-headline {
    font-size: clamp(52px, 5.3vw, 104px);
    font-weight: 800; color: #E8E2DA;
    letter-spacing: -0.026em; line-height: 0.9;
    text-transform: uppercase; margin-bottom: 80px;
  }
  .pf-about-cols { display: grid; grid-template-columns: 63fr 37fr; gap: 80px; padding-bottom: 175px; }
  .pf-about-body p { font-size: clamp(16px, 1.4vw, 24px); font-weight: 400; color: #9B9BA8; line-height: 1.65; margin: 0; }
  .pf-about-body p+p { margin-top: 46px; }
  .pf-sk-head { font-size: 0.82rem; font-weight: 700; color: #E8E2DA; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 10px; }
  .pf-sk-head:not(:first-child) { margin-top: 40px; }
  .pf-sk-body { font-size: 0.88rem; font-weight: 400; color: #9B9BA8; line-height: 1.75; margin: 0; }

  /* ── DIVIDER ──────────────────────────────────── */
  .pf-divider { height: 1px; background: #141520; margin: 0 80px; }

  /* ── MUSIC ────────────────────────────────────── */
  .pf-music { padding: 100px 0 0; }
  /* overflow:hidden on parent clips the track */
  .pf-music-outer { overflow: hidden; }
  .pf-music-track {
    display: flex; gap: 14px; width: max-content;
    padding: 0 80px;
    animation: carousel 34s linear infinite;
    will-change: transform;
  }
  @keyframes carousel {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  .pf-music-card {
    flex: 0 0 280px; height: 280px;
    border-radius: 18px; overflow: hidden;
    /* no transform here — scale is on inner so it's clipped */
  }
  .pf-music-card-inner {
    width: 100%; height: 100%;
    filter: grayscale(1) saturate(0.6);
    transition: filter 0.55s ease, transform 0.55s ease;
    transform-origin: center;
  }
  .pf-music-card:hover .pf-music-card-inner {
    filter: grayscale(0) saturate(1.1);
    transform: scale(1.04);
  }
  .pf-music-caption {
    text-align: center; margin-top: 50px;
    font-size: clamp(12px, 1vw, 18px); font-weight: 700;
    color: #9B9BA8; letter-spacing: 0.09em; text-transform: uppercase; line-height: 1.68;
    padding: 0 80px;
  }

  /* ── CIRCLE BUTTON ────────────────────────────── */
  .pf-circle-btn {
    width: 56px; height: 56px; border-radius: 50%;
    background: #F0F0F0; display: inline-flex; align-items: center; justify-content: center;
    text-decoration: none; flex-shrink: 0;
    transition: transform 0.28s ease, background 0.28s ease;
  }
  .pf-circle-btn:hover { background: #D8D8D8; transform: scale(0.92); }

  /* ── PROJECTS ─────────────────────────────────── */
  .pf-projects { padding: 210px 80px 0; }
  .pf-projects-heading {
    font-size: clamp(68px, 9vw, 158px); font-weight: 800; color: #E8E2DA;
    letter-spacing: -0.032em; text-transform: uppercase; text-align: center;
    line-height: 0.9; margin-bottom: 32px;
  }
  .pf-projects-intro {
    text-align: center; max-width: 640px; margin: 0 auto 72px;
    font-size: clamp(12px, 1vw, 18px); font-weight: 600; color: #9B9BA8;
    letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.7;
  }
  /* TiltCard grid */
  .pf-tilt-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
  }
  @media (max-width: 960px) {
    .pf-tilt-grid { grid-template-columns: 1fr; }
  }

  /* Card glow: wrapper clips a large rotating conic-gradient
     so only the 1.5px padding strip is visible as a moving glow line */
  .pf-card-glow {
    position: relative; border-radius: 32px;
    overflow: hidden; padding: 1.5px;
    isolation: isolate; margin-bottom: 36px;
    transition: transform 0.42s cubic-bezier(0.16,1,0.3,1);
  }
  .pf-card-glow:hover { transform: translateY(-4px); }
  /* Spinning glow ring */
  .pf-card-glow::before {
    content: '';
    position: absolute; width: 200%; height: 200%; top: -50%; left: -50%;
    background: conic-gradient(
      from 0deg,
      transparent 0%,
      rgba(245,245,245,0.22) 7%,
      transparent 14%,
      transparent 100%
    );
    animation: glow-spin 6s linear infinite;
    z-index: 0; will-change: transform;
  }
  .pf-card-glow:hover::before {
    background: conic-gradient(
      from 0deg,
      transparent 0%,
      rgba(245,245,245,0.42) 9%,
      transparent 17%,
      transparent 100%
    );
  }
  @keyframes glow-spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  /* Inner card sits on z-index:1 so it covers the background, exposing only the 1.5px padding */
  .pf-project-card {
    position: relative; background: #202431; border-radius: 30.5px;
    padding: 66px; display: grid; grid-template-columns: 1fr 1fr;
    gap: 52px; align-items: center; z-index: 1;
  }
  .pf-project-left { display: flex; flex-direction: column; }
  .pf-project-btns { display: flex; gap: 14px; margin-bottom: 36px; }
  .pf-project-title {
    font-size: clamp(36px, 3.8vw, 60px); font-weight: 700; color: #E8E2DA;
    letter-spacing: -0.025em; line-height: 1; margin-bottom: 20px;
  }
  .pf-project-desc {
    font-size: clamp(13px, 1.1vw, 20px); font-weight: 400; color: #9B9BA8;
    line-height: 1.6; margin-bottom: 42px; max-width: 500px;
  }
  .pf-project-tech { display: flex; flex-wrap: wrap; gap: 24px; margin-top: auto; }
  .pf-project-tech span {
    font-size: clamp(13px, 1.05vw, 19px); font-weight: 700;
    color: #E8E2DA; text-transform: uppercase; letter-spacing: 0.04em;
  }

  /* Laptop mockup */
  .pf-laptop-wrap { display: flex; align-items: center; justify-content: center; }
  .pf-laptop { width: 100%; max-width: 560px; }
  .pf-laptop-bezel {
    background: #1A1C24; border-radius: 13px 13px 3px 3px;
    padding: 14px 14px 7px; border: 2px solid #2A2D3E;
    box-shadow: 0 32px 60px rgba(0,0,0,0.5); overflow: hidden;
    transition: transform 0.42s ease;
  }
  .pf-card-glow:hover .pf-laptop-bezel { transform: scale(1.015); }
  .pf-laptop-screen {
    background: #16171D; border-radius: 5px;
    aspect-ratio: 16/10; overflow: hidden; border: 1px solid #2A2D3E;
  }
  .pf-laptop-screen-inner {
    width: 100%; height: 100%;
    filter: grayscale(0.25); transition: filter 0.5s ease;
  }
  .pf-card-glow:hover .pf-laptop-screen-inner { filter: grayscale(0); }
  .pf-laptop-chin {
    background: #1A1C24; height: 16px; border-radius: 0 0 6px 6px;
    border: 2px solid #2A2D3E; border-top: none; margin: 0 -5px;
    position: relative;
  }
  .pf-laptop-chin::after {
    content: ''; position: absolute; bottom: -11px; left: 50%;
    transform: translateX(-50%); width: 34%; height: 11px;
    background: #1A1C24; border: 2px solid #2A2D3E;
    border-top: none; border-radius: 0 0 4px 4px;
  }

  /* ── CONTACT ──────────────────────────────────── */
  .pf-contact { padding: 240px 80px 0; overflow: hidden; }
  .pf-lets-talk {
    font-size: clamp(90px, 15vw, 280px); font-weight: 800; color: #E8E2DA;
    letter-spacing: -0.042em; text-transform: uppercase; line-height: 0.86;
    white-space: nowrap; margin-bottom: 80px;
  }
  .pf-contact-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; padding-bottom: 130px; }
  .pf-contact-q {
    font-size: clamp(12px, 1vw, 18px); font-weight: 700; color: #E8E2DA;
    letter-spacing: 0.09em; text-transform: uppercase; line-height: 1.68; margin-bottom: 34px;
  }
  .pf-contact-links { display: flex; gap: 32px; flex-wrap: wrap; }
  .pf-contact-link {
    font-size: clamp(14px, 1.25vw, 21px); font-weight: 600; color: #E8E2DA;
    text-decoration: underline; text-underline-offset: 4px;
    text-decoration-color: rgba(232,226,218,0.35);
    transition: text-decoration-color 0.3s ease, opacity 0.3s ease;
  }
  .pf-contact-link:hover { text-decoration-color: #E8E2DA; }
  .pf-social-links { display: flex; align-items: center; gap: 48px; padding-top: 16px; }
  .pf-social-link {
    font-size: clamp(17px, 1.55vw, 26px); font-weight: 600; color: #9B9BA8;
    text-decoration: none; display: inline-block;
    transition: color 0.28s ease, transform 0.28s ease;
  }
  .pf-social-link:hover { color: #E8E2DA; transform: translateY(-2px); }

  /* ── FOOTER ───────────────────────────────────── */
  .pf-footer {
    padding: 68px 80px; display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid #141520; margin-top: 48px;
  }
  .pf-footer-copy { font-size: 0.78rem; font-weight: 500; color: #30334A; letter-spacing: 0.04em; }

  /* ── REDUCED MOTION ───────────────────────────── */
  @media (prefers-reduced-motion: reduce) {
    .pf-blob-1, .pf-blob-2, .pf-blob-3, .pf-grain,
    .pf-music-track, .pf-card-glow::before { animation: none !important; }
    .pf-cursor, .pf-text-overlay { display: none !important; }
    .pf-card-glow:hover { transform: none; }
  }

  /* ── RESPONSIVE ───────────────────────────────── */
  @media (max-width: 960px) {
    .pf-nav { padding: 20px 24px; }
    .pf-nav-links { gap: 26px; }
    .pf-nav-link { font-size: 0.95rem; }
    .pf-name { font-size: clamp(62px, 17vw, 120px); }
    .pf-avatar-wrap { width: 140px; height: 140px; border-radius: 18px; }
    .pf-hero-bottom { flex-direction: column; align-items: flex-start; left: 24px; right: 24px; bottom: 28px; gap: 14px; }
    .pf-hero-text { font-size: 0.88rem; max-width: 100%; }
    .pf-about { padding: 88px 24px 0; }
    .pf-about-cols { grid-template-columns: 1fr; gap: 40px; padding-bottom: 72px; }
    .pf-giant-headline { font-size: clamp(38px, 9vw, 66px); margin-bottom: 42px; }
    .pf-divider { margin: 0 24px; }
    .pf-music-track { padding: 0 24px; }
    .pf-music-card { flex: 0 0 240px; height: 170px; }
    .pf-music-caption { padding: 0 24px; font-size: 0.72rem; }
    .pf-projects { padding: 96px 24px 0; }
    .pf-projects-heading { font-size: clamp(52px, 14vw, 88px); }
    .pf-project-card { grid-template-columns: 1fr; padding: 30px; gap: 24px; }
    .pf-contact { padding: 96px 24px 0; }
    .pf-lets-talk { font-size: clamp(62px, 16vw, 110px); }
    .pf-contact-cols { grid-template-columns: 1fr; gap: 40px; padding-bottom: 64px; }
    .pf-footer { padding: 36px 24px; flex-direction: column; align-items: flex-start; gap: 12px; }
  }
`;

/* ─────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────── */
export default function RaajveerPortfolio() {
  /* — Cursor refs (no React state → no re-renders per frame) — */
  const mousePosRef  = useRef({ x: -200, y: -200 });
  const bubblePosRef = useRef({ x: -200, y: -200 });
  const cursorRef    = useRef<HTMLDivElement>(null);
  const overlayRef   = useRef<HTMLDivElement>(null);
  const rafIdRef     = useRef<number>(0);
  const cursorHidden = useRef(true);
  const isHovering   = useRef(false);

  /* — Nav scroll ref — */
  const navRef = useRef<HTMLElement>(null);

  /* — Magnetic button ref — removed with Book a Call */
  // const bookBtnRef = useRef<HTMLAnchorElement>(null);

  /* — Music carousel track ref (pause without re-render) — */
  const trackRef = useRef<HTMLDivElement>(null);

  /* ── RAF cursor + text highlight loop ── */
  useEffect(() => {
    // Touch devices: skip
    if (!window.matchMedia("(hover: hover)").matches) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const onMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
      if (cursorHidden.current && cursorRef.current) {
        cursorHidden.current = false;
        cursorRef.current.classList.remove("pf-cursor--hidden");
      }
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.classList.add("pf-cursor--hidden");
      cursorHidden.current = true;
    };

    const onEnterLink = () => {
      isHovering.current = true;
      cursorRef.current?.classList.add("pf-cursor--hover");
    };
    const onLeaveLink = () => {
      isHovering.current = false;
      cursorRef.current?.classList.remove("pf-cursor--hover");
    };

    // Add link hover detection to interactive elements
    const interactives = document.querySelectorAll("a, button, .pf-music-card, .pf-card-glow");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });

    const tick = () => {
      const bx = lerp(bubblePosRef.current.x, mousePosRef.current.x, 0.11);
      const by = lerp(bubblePosRef.current.y, mousePosRef.current.y, 0.11);
      bubblePosRef.current = { x: bx, y: by };

      // Move cursor bubble (GPU transform)
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${bx - 18}px, ${by - 18}px)`;
      }
      // Move text highlight overlay (uses lerped position — matches bubble)
      if (overlayRef.current) {
        overlayRef.current.style.backgroundImage =
          `radial-gradient(circle 100px at ${bx}px ${by}px, rgba(255,255,255,0.065) 0%, transparent 100%)`;
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      interactives.forEach(el => {
        el.removeEventListener("mouseenter", onEnterLink);
        el.removeEventListener("mouseleave", onLeaveLink);
      });
    };
  }, []);

  /* ── Nav scroll tint ── */
  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return;
      navRef.current.classList.toggle("pf-nav--scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Magnetic Book-a-Call — kept for future use, no longer rendered ── */
  const onMagnetMove = useCallback((_e: React.MouseEvent) => {}, []);
  const onMagnetLeave = useCallback(() => {}, []);

  /* ── Carousel pause (direct DOM, no re-render) ── */
  const onCarouselEnter = useCallback(() => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  }, []);
  const onCarouselLeave = useCallback(() => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  }, []);

  /* ── JSX ── */
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />

      {/* Bubble cursor */}
      <div ref={cursorRef} className="pf-cursor pf-cursor--hidden" aria-hidden="true" />

      {/* Text highlight overlay — screen blend over everything */}
      <div ref={overlayRef} className="pf-text-overlay" aria-hidden="true" />

      <div className="pf-root">

        {/* ════════════════════ NAV ════════════════════ */}
        <nav ref={navRef} className="pf-nav" role="navigation" aria-label="Main">
          <div className="pf-nav-links">
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="pf-nav-link">Instagram</a>
            <a href={LINKS.linkedin}  target="_blank" rel="noopener noreferrer" className="pf-nav-link">LinkedIn</a>
          </div>
        </nav>

        {/* ════════════════════ HERO ════════════════════ */}
        <section className="pf-hero" aria-label="Hero">
          {/* Atmospheric background — grain + slow blobs */}
          <div className="pf-hero-bg" aria-hidden="true">
            <div className="pf-blob pf-blob-1" />
            <div className="pf-blob pf-blob-2" />
            <div className="pf-blob pf-blob-3" />
            <div className="pf-grain" />
          </div>

          {/* Giant name behind avatar */}
          <div className="pf-hero-name-wrap">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              <span className="pf-name">Raajveer</span>
              <span className="pf-name">Nath</span>
            </motion.div>
          </div>

          {/* Profile image */}
          <div className="pf-avatar-wrap">
            <motion.div
              style={{ width: "100%", height: "100%" }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src="/profile.jpg"
                alt="Raajveer Nath"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
              />
            </motion.div>
          </div>

          {/* Bottom text */}
          <div className="pf-hero-bottom">
            <motion.p
              className="pf-hero-text"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              I’m interested in markets, investing, and the businesses behind the numbers. I also create content around the things I’m learning along the way and love to build on ideas.
            </motion.p>
            <motion.p
              className="pf-hero-text"
              style={{ textAlign: "right" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              Outside of all that, I’m passionate about football, trekking, and music, while always finding time to get involved in different activities and experiences.
            </motion.p>
          </div>
        </section>

        {/* ════════════════════ ABOUT ════════════════════ */}
        <section className="pf-about" aria-label="About">
          <Reveal>
            <h2 className="pf-giant-headline">
              I Build Startups,<br />
              Accelerate Growth,<br />
              Create Empires.
            </h2>
          </Reveal>

          <div className="pf-about-cols">
            {/* Left — body copy */}
            <div className="pf-about-body">
              <Reveal delay={0.05}>
                <p>
                  I specialise in crafting high-converting landing pages and digital products for SaaS, Web3 &amp; AI startups. I&apos;m passionate about building software that makes a difference.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Beyond code, I&apos;m deep into markets, media, and community-building — which keeps my eye for product sharp and my understanding of user psychology sharper. Everything I build is informed by how people actually behave, not how we assume they do.
                </p>
              </Reveal>
            </div>

            {/* Right — skill stack */}
            <Reveal delay={0.14}>
              <div>
                <p className="pf-sk-head">Frontend</p>
                <p className="pf-sk-body">React, Next.js, TypeScript, Framer Motion, Redux, Formik, Vitest, HTML5, CSS3, Git.</p>
                <p className="pf-sk-head">Backend &amp; Data</p>
                <p className="pf-sk-body">Node.js, Express, PostgreSQL, Prisma, GraphQL, Supabase, Firebase, Vercel Edge.</p>
                <p className="pf-sk-head">Design &amp; Motion</p>
                <p className="pf-sk-body">Figma, GSAP, Framer, Lottie, Three.js, Rive.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="pf-divider" />

        {/* ════════════════════ MUSIC ════════════════════ */}
        <section className="pf-music" aria-label="Music">
          <div
            className="pf-music-outer"
            onMouseEnter={onCarouselEnter}
            onMouseLeave={onCarouselLeave}
          >
            {/* Track is doubled → seamless loop: translateX(0 → -50%) */}
            <div ref={trackRef} className="pf-music-track">
              {[...ALBUMS, ...ALBUMS].map((album, i) => (
                <div className="pf-music-card" key={`${album.id}-${i}`}>
                  {album.link ? (
                    <a href={album.link} target="_blank" rel="noopener noreferrer" className="pf-music-card-inner" style={{ display: "block", textDecoration: "none" }}>
                      {album.image
                        ? <img src={album.image} alt={album.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        : <ImgPlaceholder label={album.title} style={{ width: "100%", height: "100%", border: "none" }} />
                      }
                    </a>
                  ) : (
                    <div className="pf-music-card-inner">
                      {album.image
                        ? <img src={album.image} alt={album.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                        : <ImgPlaceholder label={album.title} style={{ width: "100%", height: "100%", border: "none" }} />
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Reveal delay={0.05}>
            <p className="pf-music-caption">
              A few songs I can recommend if you&apos;re looking for<br />
              some fresh tunes :)
            </p>
          </Reveal>
        </section>

        <div className="pf-divider" style={{ marginTop: 100 }} />

        {/* ════════════════════ PROJECTS ════════════════════ */}
        <section className="pf-projects" aria-label="Projects">
          <Reveal>
            <h2 className="pf-projects-heading">My Projects</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <p className="pf-projects-intro">
              From high-conversion landing pages to AI-powered dashboards —
              every build here solves a real problem with craft and precision.
            </p>
          </Reveal>

          <Reveal delay={0.04}>
            <div className="pf-tilt-grid">
              {PROJECTS.map((proj) => (
                <TiltCard
                  key={proj.id}
                  title={proj.title}
                  description={proj.description}
                  badgeLabel={proj.badge}
                  imageSrc={proj.image}
                  href={proj.live}
                  tags={proj.tech}
                  iconType={proj.iconType}
                  liveHref={proj.live}
                />
              ))}
            </div>
          </Reveal>
        </section>

        <PhotographyGallery />

        {/* ════════════════════ CONTACT ════════════════════ */}
        <section className="pf-contact" aria-label="Contact">
          <Reveal>
            <div className="pf-lets-talk" aria-label="Let's Talk">Let&apos;s Talk</div>
          </Reveal>

          <div className="pf-contact-cols">
            <Reveal delay={0.05}>
              <div>
                <p className="pf-contact-q">
                  Got a question, proposal, project, or<br />
                  want to work together on something?
                </p>
                <div className="pf-contact-links">
                  <a href={LINKS.email} className="pf-contact-link">Send me an Email</a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="pf-social-links">
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="pf-social-link">LinkedIn</a>
                <a href={LINKS.github}   target="_blank" rel="noopener noreferrer" className="pf-social-link">GitHub</a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════════════════════ FOOTER ════════════════════ */}
        <footer className="pf-footer" role="contentinfo">
          <span className="pf-footer-copy">© {new Date().getFullYear()} Raajveer Nath. All rights reserved.</span>
          <span className="pf-footer-copy">Designed with intention.</span>
        </footer>

      </div>
    </>
  );
}
