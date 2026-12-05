"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring, useAnimation, PanInfo } from "framer-motion";

export interface OrbitalImage {
  src: string;
  alt: string;
  label: string;
  subtitle: string;
}

export interface OrbitalImageWheelProps {
  images: OrbitalImage[];
}

export function OrbitalImageWheel({ images }: OrbitalImageWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [radius, setRadius] = useState(400); // 3D radius

  // Adjust radius based on screen size
  useEffect(() => {
    const handleResize = () => {
      // Increased radius significantly to accommodate 20 items
      if (window.innerWidth < 768) {
        setRadius(400); // Mobile
      } else if (window.innerWidth < 1024) {
        setRadius(650); // Tablet
      } else {
        setRadius(950); // Desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const itemCount = images.length;
  const angleStep = 360 / Math.max(itemCount, 1);

  // The base rotation value updated by drag/pan
  const rotation = useMotionValue(0);
  // A springed version for smooth spinning
  const smoothRotation = useSpring(rotation, { damping: 30, stiffness: 200, mass: 1 });

  // Update active index based on rotation
  useEffect(() => {
    return smoothRotation.onChange((v) => {
      // Calculate normalized angle between 0 and 360
      let normalized = ((v % 360) + 360) % 360;
      // Because rotating right (positive v) brings items from the left,
      // the active index goes backwards. We find the item closest to the front (0 deg relative).
      let currentIdx = Math.round((360 - normalized) / angleStep) % itemCount;
      if (currentIdx < 0) currentIdx += itemCount;
      if (currentIdx !== activeIndex) {
        setActiveIndex(currentIdx);
      }
    });
  }, [smoothRotation, angleStep, itemCount, activeIndex]);

  // Handle drag/pan
  const handlePan = (e: any, info: PanInfo) => {
    const current = rotation.get();
    // Rotate based on horizontal drag. The multiplier controls sensitivity.
    rotation.set(current + info.delta.x * 0.4);
  };

  const handlePanEnd = (e: any, info: PanInfo) => {
    // Add momentum/snap
    const current = rotation.get();
    const velocity = info.velocity.x;
    
    // Target rotation based on current pos + velocity
    const target = current + velocity * 0.2;
    // Snap to nearest item angle
    const snappedTarget = Math.round(target / angleStep) * angleStep;
    
    rotation.set(snappedTarget);
  };

  // Keep track of wheel timeout for snapping
  const wheelTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleWheel = (e: React.WheelEvent) => {
    const current = rotation.get();
    // Scroll down (positive deltaY) rotates wheel one way, scroll up the other
    rotation.set(current - e.deltaY * 0.15);

    if (wheelTimeout.current) {
      clearTimeout(wheelTimeout.current);
    }
    
    // Snap when scrolling stops
    wheelTimeout.current = setTimeout(() => {
      const stoppedRotation = rotation.get();
      const snappedTarget = Math.round(stoppedRotation / angleStep) * angleStep;
      rotation.set(snappedTarget);
    }, 150);
  };

  return (
    <div className="pf-orbital-wrapper" ref={containerRef} onWheel={handleWheel}>
      {/* 3D Scene Container */}
      <div className="pf-orbital-scene" style={{ perspective: "2500px" }}>
        
        {/* The rotating wheel */}
        <motion.div
          className="pf-orbital-wheel"
          style={{
            rotateY: smoothRotation,
            transformStyle: "preserve-3d",
          }}
          // We use pan so we don't need an invisible drag overlay,
          // but we attach it to the wheel itself.
          onPan={handlePan}
          onPanEnd={handlePanEnd}
        >
          {images.map((img, i) => {
            const angle = i * angleStep;
            return (
              <motion.div
                key={i}
                className="pf-orbital-item"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  // Pre-calculate to avoid react re-renders inside the loop
                  transformStyle: "preserve-3d",
                }}
              >
                <div className={`pf-orbital-img-wrap ${activeIndex === i ? 'is-active' : ''}`}>
                  {/* If image source exists, render it. Otherwise render a placeholder pattern. */}
                  {img.src ? (
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="pf-orbital-img"
                      draggable={false}
                      onError={(e) => {
                        // Fallback if image not found
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  
                  {/* Placeholder box if image fails or isn't provided */}
                  <div className={`pf-orbital-placeholder ${img.src ? 'hidden' : ''}`}>
                    <span className="pf-orbital-placeholder-text">PHOTO</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Active Item Info */}
      <div className="pf-orbital-info">
        {images.length > 0 && (
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="pf-orbital-text-wrap"
          >
            <h4 className="pf-orbital-label">{images[activeIndex].label}</h4>
            <p className="pf-orbital-subtitle">{images[activeIndex].subtitle}</p>
          </motion.div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: ORBITAL_STYLES }} />
    </div>
  );
}

const ORBITAL_STYLES = `
  .pf-orbital-wrapper {
    position: relative;
    width: 100%;
    height: 700px; /* Base height, adjusted via media queries */
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    touch-action: none; /* Prevent scrolling when dragging the wheel */
    user-select: none;
  }

  .pf-orbital-scene {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    /* Move the perspective origin slightly down to look at the wheel from slightly above */
    perspective-origin: 50% 40%;
  }

  .pf-orbital-wheel {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: grab;
  }
  .pf-orbital-wheel:active {
    cursor: grabbing;
  }

  .pf-orbital-item {
    position: absolute;
    /* Natural fit: each card is wide enough for portrait or landscape */
    width: 280px;
    height: 380px;
    backface-visibility: hidden;
  }

  .pf-orbital-img-wrap {
    width: 100%;
    height: 100%;
    border-radius: 12px;
    overflow: hidden;
    background: #111217;
    filter: grayscale(1) opacity(0.6) brightness(0.8);
    transition: filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Active center item normally gets a slight boost, but hover supersedes */
  .pf-orbital-img-wrap.is-active {
    filter: grayscale(0.8) opacity(0.85) brightness(0.9);
    transform: scale(1.02);
  }

  /* Hover: photo gains full color */
  .pf-orbital-img-wrap:hover {
    filter: grayscale(0) opacity(1) brightness(1.05) !important;
    transform: scale(1.06) !important;
    box-shadow: 0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.1);
  }

  .pf-orbital-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    pointer-events: none;
  }

  .pf-orbital-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed rgba(255,255,255,0.1);
    background: linear-gradient(135deg, rgba(20,20,30,0.5), rgba(10,10,15,0.8));
  }
  .pf-orbital-placeholder-text {
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    color: rgba(255,255,255,0.2);
    font-family: monospace;
  }
  .pf-orbital-placeholder.hidden {
    display: none;
  }

  /* Info text at the bottom */
  .pf-orbital-info {
    position: absolute;
    bottom: 40px;
    left: 0;
    width: 100%;
    text-align: center;
    pointer-events: none;
    z-index: 10;
  }

  .pf-orbital-text-wrap {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
  }

  .pf-orbital-label {
    font-size: clamp(16px, 1.5vw, 22px);
    font-weight: 700;
    color: #E8E2DA;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    margin: 0 0 6px 0;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  .pf-orbital-subtitle {
    font-size: clamp(13px, 1vw, 16px);
    font-weight: 500;
    color: #9B9BA8;
    margin: 0;
    font-family: 'Satoshi', 'Inter', sans-serif;
  }

  /* Responsive sizing */
  @media (min-width: 1200px) {
    .pf-orbital-wrapper { height: 850px; }
    .pf-orbital-item { width: 320px; height: 430px; }
    .pf-orbital-scene { perspective-origin: 50% 35%; }
  }

  @media (max-width: 1024px) {
    .pf-orbital-wrapper { height: 600px; }
    .pf-orbital-item { width: 220px; height: 300px; }
  }

  @media (max-width: 768px) {
    .pf-orbital-wrapper { height: 500px; }
    .pf-orbital-item { width: 160px; height: 215px; }
  }

  /* Reduced Motion */
  @media (prefers-reduced-motion: reduce) {
    .pf-orbital-img-wrap {
      transition: none;
    }
  }
`;
