"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Easter egg sequences
const EASTER_EGGS: Record<string, { emoji: string; title: string; message: string; color: string }> = {
  messi: {
    emoji: "⚽",
    title: "GOAT Mode Activated",
    message: "Messi. The GOAT. No debate.",
    color: "#FFD60A",
  },
  nexent: {
    emoji: "📈",
    title: "Nexent Insider",
    message: "The prediction market that sees the future. Watch this space.",
    color: "#0066FF",
  },
  konami: {
    emoji: "🎮",
    title: "+30 Lives",
    message: "↑↑↓↓←→←→BA — You know the code.",
    color: "#3B82F6",
  },
  raaj: {
    emoji: "🌟",
    title: "Hello, Friend.",
    message: "You found me. The world is yours.",
    color: "#FFD60A",
  },
};

// Konami code sequence
const KONAMI_SEQUENCE = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

interface EasterEggToast {
  id: string;
  emoji: string;
  title: string;
  message: string;
  color: string;
}

export default function EasterEggs() {
  const [buffer, setBuffer] = useState<string[]>([]);
  const [konamiBuffer, setKonamiBuffer] = useState<string[]>([]);
  const [toasts, setToasts] = useState<EasterEggToast[]>([]);
  const [triggered, setTriggered] = useState<Set<string>>(new Set());

  const showEasterEgg = useCallback(
    (key: string) => {
      if (triggered.has(key)) return;
      const egg = EASTER_EGGS[key];
      if (!egg) return;

      const id = `${key}-${Date.now()}`;
      setToasts((prev) => [...prev, { id, ...egg }]);
      setTriggered((prev) => new Set([...prev, key]));

      // Auto-dismiss after 5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 5000);
    },
    [triggered]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;

      // Track text buffer (letters only)
      if (key.length === 1 && key.match(/[a-zA-Z]/)) {
        const newBuffer = [...buffer, key.toLowerCase()].slice(-10);
        setBuffer(newBuffer);
        const word = newBuffer.join("");

        // Check for text-based Easter eggs
        for (const eggKey of Object.keys(EASTER_EGGS)) {
          if (eggKey !== "konami" && word.endsWith(eggKey)) {
            showEasterEgg(eggKey);
            setBuffer([]);
            return;
          }
        }
      }

      // Track Konami code
      const newKonami = [...konamiBuffer, key].slice(-KONAMI_SEQUENCE.length);
      setKonamiBuffer(newKonami);
      if (
        newKonami.length === KONAMI_SEQUENCE.length &&
        newKonami.every((k, i) => k === KONAMI_SEQUENCE[i])
      ) {
        showEasterEgg("konami");
        setKonamiBuffer([]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [buffer, konamiBuffer, showEasterEgg]);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none" aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 80, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass-strong rounded-2xl p-4 pr-6 border pointer-events-auto max-w-xs"
            style={{ borderColor: `${toast.color}40` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{toast.emoji}</span>
              <div>
                <div
                  className="font-display font-bold text-sm tracking-wide mb-0.5"
                  style={{ color: toast.color }}
                >
                  {toast.title}
                </div>
                <div className="text-off-white/70 text-xs font-sans leading-snug">
                  {toast.message}
                </div>
              </div>
            </div>
            {/* Animated progress bar */}
            <motion.div
              className="absolute bottom-0 left-0 h-0.5 rounded-full"
              style={{ background: toast.color }}
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 5, ease: "linear" }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
