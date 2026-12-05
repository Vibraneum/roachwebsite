"use client";

/**
 * TiltCard — unlumen-ui compatible
 * Physics-based 3D tilt using Framer Motion springs.
 * Matches the API: title, description, price, badgeLabel, imageSrc, href.
 * Styled to fit the dark editorial portfolio design (#0B0C11 / #202431 palette).
 */

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

/* ─── Types ─────────────────────────────────────────── */
export interface TiltCardProps {
  /** Card heading */
  title: string;
  /** Short description below the title */
  description: string;
  /** Optional price / label shown bottom-right (e.g. "Free", "Open Source") */
  price?: string;
  /** Optional badge shown top-right on the image area (e.g. "Popular", "New") */
  badgeLabel?: string;
  /** Path to the card's preview image. Pass null to show a placeholder. */
  imageSrc?: string | null;
  /** Where the card links to on click */
  href: string;
  /** Tech stack tags shown at the bottom */
  tags?: string[];
  /** Optional extra class on the outer wrapper */
  className?: string;
  /** Icon to show on the card: "youtube" | "web" | "instagram" */
  iconType?: "youtube" | "web" | "instagram";
  /** Live/external URL — shown as a small icon link */
  liveHref?: string;
}

/* ─── Spring config ─────────────────────────────────── */
const SPRING = { stiffness: 280, damping: 28, mass: 0.6 };
/* Max tilt in degrees */
const MAX_TILT = 10;

/* ─── Component ─────────────────────────────────────── */
export function TiltCard({
  title,
  description,
  price,
  badgeLabel,
  imageSrc,
  href,
  tags = [],
  className = "",
  iconType,
  liveHref,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  /* Raw motion values from mouse position (-0.5 → 0.5) */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  /* Springy versions */
  const springX = useSpring(rawX, SPRING);
  const springY = useSpring(rawY, SPRING);

  /* Map to rotation */
  const rotateY = useTransform(springX, [-0.5, 0.5], [`-${MAX_TILT}deg`, `${MAX_TILT}deg`]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [`${MAX_TILT}deg`, `-${MAX_TILT}deg`]);

  /* Subtle highlight/glare that slides with tilt */
  const glareX = useTransform(springX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(springY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width  - 0.5);
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isExternal = href.startsWith("http");

  return (
    <div
      ref={cardRef}
      className={`pf-tilt-outer ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "900px" }}
    >
      <motion.div
        className="pf-tilt-card"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Full card link (covers everything except higher z-index buttons) */}
        <Link
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="pf-tilt-full-link"
          aria-label={`View ${title}`}
        />

        {/* ── Image / Preview area ─────────────────── */}
        <div className="pf-tilt-img-wrap">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={title}
              className="pf-tilt-img"
            />
          ) : (
            <div className="pf-tilt-placeholder">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2A2D3E" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
              <span className="pf-tilt-placeholder-label">Screenshot</span>
            </div>
          )}

          {/* Badge top-right */}
          {badgeLabel && (
            <span className="pf-tilt-badge">{badgeLabel}</span>
          )}

          {/* Glare layer — slides with tilt */}
          <motion.div
            className="pf-tilt-glare"
            style={{
              background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.06) 0%, transparent 60%)`,
            }}
          />
        </div>

        {/* ── Content area ─────────────────────────── */}
        <div className="pf-tilt-body" style={{ transform: "translateZ(20px)" }}>
          {/* Icon button — single icon per card based on iconType */}
          {(iconType || liveHref) && (
            <div className="pf-tilt-icons">
              {liveHref && (
                <a href={liveHref} target={liveHref.startsWith("http") ? "_blank" : undefined} rel={liveHref.startsWith("http") ? "noopener noreferrer" : undefined} aria-label="Visit" className="pf-tilt-icon-btn">
                  {iconType === "youtube" && (
                    /* YouTube play icon */
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  )}
                  {iconType === "web" && (
                    /* Globe/web icon */
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <line x1="2" y1="12" x2="22" y2="12"/>
                      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                    </svg>
                  )}
                  {iconType === "instagram" && (
                    /* Instagram icon */
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  )}
                  {!iconType && (
                    /* Fallback: external link arrow */
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                  )}
                </a>
              )}
            </div>
          )}

          <h3 className="pf-tilt-title">{title}</h3>
          <p  className="pf-tilt-desc">{description}</p>

          {/* Tags row */}
          {tags.length > 0 && (
            <div className="pf-tilt-tags">
              {tags.map(t => <span key={t} className="pf-tilt-tag">{t}</span>)}
            </div>
          )}

          {/* Price / CTA row */}
          {price && (
            <div className="pf-tilt-footer">
              <span className="pf-tilt-price">{price}</span>
              <Link
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="pf-tilt-cta"
              >
                View Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          )}
        </div>
      </motion.div>

      {/* ── Scoped styles ─────────────────────────── */}
      <style dangerouslySetInnerHTML={{ __html: TILT_STYLES }} />
    </div>
  );
}

/* ─── Styles ─────────────────────────────────────────── */
const TILT_STYLES = `
  .pf-tilt-outer {
    width: 100%;
    /* perspective set inline so it wraps each card individually */
  }

  .pf-tilt-card {
    background: #202431;
    border-radius: 22px;
    overflow: hidden;
    will-change: transform;
    box-shadow:
      0 2px 4px rgba(0,0,0,0.3),
      0 12px 32px rgba(0,0,0,0.45),
      0 0 0 1px rgba(255,255,255,0.05);
    transition: box-shadow 0.4s ease;
  }
  .pf-tilt-card:hover {
    box-shadow:
      0 4px 8px rgba(0,0,0,0.4),
      0 24px 56px rgba(0,0,0,0.55),
      0 0 0 1px rgba(255,255,255,0.09),
      0 0 40px rgba(232,226,218,0.04);
  }

  /* ── Image area ── */
  .pf-tilt-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 16/9;
    overflow: hidden;
    background: #16171D;
  }
  .pf-tilt-img {
    width: 100%; height: 100%;
    object-fit: cover; display: block;
    filter: grayscale(0.2) saturate(0.9);
    transition: filter 0.5s ease, transform 0.5s ease;
  }
  .pf-tilt-card:hover .pf-tilt-img {
    filter: grayscale(0) saturate(1.1);
    transform: scale(1.03);
  }
  .pf-tilt-placeholder {
    width: 100%; height: 100%;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 8px;
    background: #16171D;
    border-bottom: 1px solid #2A2D3E;
  }
  .pf-tilt-placeholder-label {
    color: #2A2D3E; font-size: 0.65rem; letter-spacing: 0.14em;
    text-transform: uppercase; font-family: inherit;
  }

  /* Badge */
  .pf-tilt-badge {
    position: absolute; top: 14px; right: 14px;
    background: rgba(232,226,218,0.12);
    border: 1px solid rgba(232,226,218,0.18);
    color: #E8E2DA;
    font-size: 0.65rem; font-weight: 700; letter-spacing: 0.12em;
    text-transform: uppercase; font-family: inherit;
    padding: 4px 10px; border-radius: 20px;
    backdrop-filter: blur(8px);
  }

  /* Glare */
  .pf-tilt-glare {
    position: absolute; inset: 0; pointer-events: none;
    border-radius: inherit; transition: opacity 0.3s ease;
  }

  /* ── Body ── */
  .pf-tilt-body {
    padding: 24px 26px 26px;
    display: flex; flex-direction: column; gap: 0;
  }
  
  .pf-tilt-full-link {
    position: absolute; inset: 0; z-index: 5;
  }
  
  .pf-tilt-icons {
    display: flex; gap: 10px; margin-bottom: 18px;
    position: relative; z-index: 10;
  }
  .pf-tilt-icon-btn {
    width: 36px; height: 36px; border-radius: 50%;
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.1);
    display: inline-flex; align-items: center; justify-content: center;
    color: #9B9BA8; text-decoration: none;
    transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
  }
  .pf-tilt-icon-btn:hover {
    background: rgba(255,255,255,0.12);
    color: #E8E2DA;
    transform: scale(0.94);
  }

  .pf-tilt-title {
    font-size: clamp(18px, 1.6vw, 26px);
    font-weight: 700; color: #E8E2DA;
    letter-spacing: -0.02em; line-height: 1.15;
    margin: 0 0 10px;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }
  .pf-tilt-desc {
    font-size: clamp(12px, 0.9vw, 15px);
    font-weight: 400; color: #9B9BA8; line-height: 1.6;
    margin: 0 0 18px;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  /* Tags */
  .pf-tilt-tags {
    display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px;
  }
  .pf-tilt-tag {
    font-size: 0.68rem; font-weight: 700;
    color: #9B9BA8; text-transform: uppercase; letter-spacing: 0.1em;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    padding: 3px 10px; border-radius: 4px;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  /* Footer row */
  .pf-tilt-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 18px;
    border-top: 1px solid rgba(255,255,255,0.06);
    margin-top: auto;
    position: relative; z-index: 10;
  }
  .pf-tilt-price {
    font-size: 0.78rem; font-weight: 700; color: #9B9BA8;
    letter-spacing: 0.08em; text-transform: uppercase;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }
  .pf-tilt-cta {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 0.78rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
    color: #E8E2DA; text-decoration: none;
    transition: gap 0.25s ease, opacity 0.25s ease;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }
  .pf-tilt-cta:hover { gap: 10px; opacity: 0.8; }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .pf-tilt-card { will-change: auto; }
  }
`;
