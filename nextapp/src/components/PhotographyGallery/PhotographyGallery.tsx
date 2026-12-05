"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/* ── Three Instagram posts, 10 slides each ───────────────────── */
const POSTS: { id: string; photos: string[] }[] = [
  {
    id: "post-1",
    photos: [
      "/photos/photo20.jpg",
      "/photos/photo01.jpg",
      "/photos/photo02.jpg",
      "/photos/photo03.jpg",
      "/photos/photo04.jpg",
      "/photos/photo05.jpg",
      "/photos/photo06.jpg",
      "/photos/photo07.jpg",
      "/photos/photo08.jpg",
      "/photos/photo09.jpg",
    ],
  },
  {
    id: "post-2",
    photos: [
      "/photos/photo13.jpg",
      "/photos/photo10.jpg",
      "/photos/photo11.jpg",
      "/photos/photo12.jpg",
      "/photos/photo14.jpg",
      "/photos/photo15.jpg",
      "/photos/photo16.jpg",
      "/photos/photo17.jpg",
      "/photos/photo18.jpg",
      "/photos/photo19.jpg",
    ],
  },
  {
    id: "post-3",
    photos: [
      "/photos/photo22.jpg",
      "/photos/photo21.jpg",
      "/photos/photo23.jpg",
      "/photos/photo24.jpg",
      "/photos/photo25.jpg",
      "/photos/photo26.jpg",
      "/photos/photo27.jpg",
      "/photos/photo28.jpg",
      "/photos/photo29.jpg",
      "/photos/photo30.jpg",
    ],
  },
];

/* ── Icons ───────────────────────────────────────────────────── */
function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "#E8E2DA" : "none"} stroke="#E8E2DA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8E2DA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E8E2DA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

/* ── Individual Instagram Post Card ──────────────────────────── */
function InstagramPost({ photos, delay = 0, inView }: { photos: string[]; delay?: number; inView: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState(false);
  const [heartAnim, setHeartAnim] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const total = photos.length;

  const goTo = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: idx * track.clientWidth, behavior: "smooth" });
    setCurrent(idx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const { scrollLeft, clientWidth } = track;
      if (clientWidth > 0) {
        setCurrent(Math.round(scrollLeft / clientWidth));
      }
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  /* Auto-advance every 7 seconds unless user is hovering/touching */
  useEffect(() => {
    if (paused || total <= 1) return;
    const timer = setInterval(() => {
      const nextIdx = (current + 1) % total;
      goTo(nextIdx);
    }, 7000);
    return () => clearInterval(timer);
  }, [current, total, paused, goTo]);

  const handleDoubleTap = useCallback((idx: number) => {
    setLiked(true);
    setHeartAnim(idx);
    setTimeout(() => setHeartAnim(null), 700);
  }, []);

  return (
    <motion.div
      className="ig-card"
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
    >
      {/* Top bar */}
      <div className="ig-topbar">
        <div className="ig-avatar-ring">
          <img src="/profile.jpg" alt="Raajveer" className="ig-avatar-img" />
        </div>
        <div className="ig-topbar-info">
          <span className="ig-username">raajveer_nath</span>
        </div>
        <span className="ig-counter">{current + 1} / {total}</span>
      </div>

      {/* Photo strip (snap scroll) */}
      <div className="ig-photo-wrap">
        <div className="ig-track" ref={trackRef}>
          {photos.map((src, i) => (
            <div className="ig-slide" key={src} onDoubleClick={() => handleDoubleTap(i)}>
              <img src={src} alt={`Photo ${i + 1}`} className="ig-photo" draggable={false} />
              <AnimatePresence>
                {heartAnim === i && (
                  <motion.div
                    className="ig-heart-burst"
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1.2 }}
                    exit={{ opacity: 0, scale: 1.6 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <HeartIcon filled />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Prev / Next arrows */}
        {current > 0 && (
          <button className="ig-arrow ig-arrow--left" onClick={() => goTo(current - 1)} aria-label="Previous">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}
        {current < total - 1 && (
          <button className="ig-arrow ig-arrow--right" onClick={() => goTo(current + 1)} aria-label="Next">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* Dot indicators */}
      <div className="ig-dots">
        {photos.map((_, i) => (
          <button
            key={i}
            className={`ig-dot ${i === current ? "ig-dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to photo ${i + 1}`}
          />
        ))}
      </div>

      {/* Action bar */}
      <div className="ig-actions">
        <div className="ig-actions-left">
          <button
            className={`ig-action-btn ${liked ? "ig-action-btn--liked" : ""}`}
            onClick={() => setLiked(l => !l)}
            aria-label="Like"
          >
            <HeartIcon filled={liked} />
          </button>
          <button className="ig-action-btn" aria-label="Comment">
            <CommentIcon />
          </button>
          <button className="ig-action-btn" aria-label="Share">
            <ShareIcon />
          </button>
        </div>
      </div>

      {liked && (
        <div className="ig-likes-count">1 like</div>
      )}
    </motion.div>
  );
}

/* ── Main section ────────────────────────────────────────────── */
export function PhotographyGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="ig-section" aria-label="Photo Gallery">
      <motion.div
        className="ig-header"
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <h2 className="ig-heading">A Little More<br />Of My World</h2>
        <p className="ig-subheading">A collection of moments, places, and people along the way.</p>
      </motion.div>

      <div className="ig-grid">
        {POSTS.map((post, idx) => (
          <InstagramPost
            key={post.id}
            photos={post.photos}
            delay={0.1 + idx * 0.1}
            inView={inView}
          />
        ))}
      </div>

      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
    </section>
  );
}

/* ── Styles ──────────────────────────────────────────────────── */
const STYLES = `
  .ig-section {
    padding: 160px 60px 120px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 64px;
    background: #0B0C11;
  }

  /* ── Heading ── */
  .ig-header {
    text-align: center;
    padding: 0 24px;
  }
  .ig-heading {
    font-size: clamp(52px, 7vw, 120px);
    font-weight: 800;
    color: #E8E2DA;
    letter-spacing: -0.03em;
    text-transform: uppercase;
    line-height: 0.9;
    margin: 0 0 28px;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }
  .ig-subheading {
    font-size: clamp(14px, 1.2vw, 20px);
    font-weight: 500;
    color: #9B9BA8;
    line-height: 1.6;
    margin: 0;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  /* ── 3-column grid ── */
  .ig-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
    width: 100%;
    max-width: 1320px;
    align-items: start;
  }

  /* ── Card shell ── */
  .ig-card {
    width: 100%;
    background: #131419;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.07);
    box-shadow:
      0 2px 8px rgba(0,0,0,0.4),
      0 24px 64px rgba(0,0,0,0.5),
      0 0 0 1px rgba(255,255,255,0.03);
    overflow: hidden;
  }

  /* ── Top bar ── */
  .ig-topbar {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .ig-avatar-ring {
    width: 32px; height: 32px;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #E8E2DA 0%, #9B9BA8 100%);
    flex-shrink: 0;
  }
  .ig-avatar-img {
    width: 100%; height: 100%;
    border-radius: 50%;
    object-fit: cover;
    object-position: top;
    display: block;
    border: 2px solid #131419;
  }
  .ig-topbar-info { flex: 1; min-width: 0; }
  .ig-username {
    font-size: 0.82rem;
    font-weight: 700;
    color: #E8E2DA;
    letter-spacing: -0.01em;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }
  .ig-counter {
    font-size: 0.72rem;
    font-weight: 600;
    color: #9B9BA8;
    letter-spacing: 0.04em;
    font-family: 'Satoshi', 'Inter', sans-serif;
    white-space: nowrap;
  }

  /* ── Photo strip ── */
  .ig-photo-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 5;
    background: #0B0C11;
  }
  .ig-track {
    display: flex;
    width: 100%;
    height: 100%;
    overflow-x: scroll;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .ig-track::-webkit-scrollbar { display: none; }

  .ig-slide {
    flex: 0 0 100%;
    width: 100%;
    height: 100%;
    scroll-snap-align: center;
    scroll-snap-stop: always;
    position: relative;
    overflow: hidden;
    background: #0B0C11;
  }
  .ig-photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
    pointer-events: none;
    user-select: none;
  }

  /* Heart burst on double tap */
  .ig-heart-burst {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    color: #E8E2DA;
    filter: drop-shadow(0 0 20px rgba(232,226,218,0.6));
  }
  .ig-heart-burst svg { width: 72px; height: 72px; }

  /* ── Prev/Next arrows ── */
  .ig-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28px; height: 28px;
    border-radius: 50%;
    background: rgba(11,12,17,0.72);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255,255,255,0.12);
    color: #E8E2DA;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
    z-index: 10;
  }
  .ig-arrow:hover {
    background: rgba(232,226,218,0.15);
    transform: translateY(-50%) scale(1.08);
  }
  .ig-arrow--left  { left: 10px; }
  .ig-arrow--right { right: 10px; }

  /* ── Dot indicators ── */
  .ig-dots {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 11px 14px 3px;
  }
  .ig-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: rgba(255,255,255,0.2);
    border: none;
    cursor: pointer;
    padding: 0;
    transition: background 0.3s ease, width 0.3s ease;
    flex-shrink: 0;
  }
  .ig-dot--active {
    background: #E8E2DA;
    width: 15px;
    border-radius: 3px;
  }

  /* ── Action bar ── */
  .ig-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px 12px;
  }
  .ig-actions-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .ig-action-btn {
    background: none;
    border: none;
    padding: 2px;
    cursor: pointer;
    color: #E8E2DA;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.18s ease, opacity 0.18s ease;
    border-radius: 50%;
  }
  .ig-action-btn:hover { opacity: 0.7; transform: scale(1.12); }
  .ig-action-btn:active { transform: scale(0.9); }
  .ig-action-btn--liked svg { fill: #E8E2DA; }

  /* ── Likes count ── */
  .ig-likes-count {
    padding: 0 14px 14px;
    font-size: 0.78rem;
    font-weight: 700;
    color: #E8E2DA;
    letter-spacing: -0.01em;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  /* ── Responsive ── */
  @media (max-width: 1024px) {
    .ig-section { padding: 120px 32px 96px; }
    .ig-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 22px;
    }
  }
  @media (max-width: 680px) {
    .ig-section { padding: 100px 20px 80px; gap: 48px; }
    .ig-heading { font-size: clamp(42px, 11vw, 68px); }
    .ig-grid {
      grid-template-columns: 1fr;
      max-width: 440px;
      gap: 28px;
    }
  }
`;
