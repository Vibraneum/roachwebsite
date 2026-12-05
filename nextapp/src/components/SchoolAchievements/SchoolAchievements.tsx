"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

// --- Mock Data ---
const achievementsData = [
  {
    id: "prefect",
    category: "Leadership",
    title: "School Prefect",
    description: "Elected by peers and faculty to represent the student body and uphold school values.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v7" />
      </svg>
    ),
    details: [
      { type: "story", content: "Served as a role model, organizing weekly assemblies and leading student council meetings." },
      { type: "certificate", title: "Prefect Appointment Letter" }
    ],
    color: "from-electric-blue to-royal-blue",
    glow: "glow-blue"
  },
  {
    id: "round-square",
    category: "Global Perspectives",
    title: "Round Square Conference",
    description: "Represented the school at the international Round Square conference, collaborating on global issues.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    details: [
      { type: "photo", content: "Conference Group Photo" },
      { type: "story", content: "Engaged in intercultural dialogue and community service projects with students from 20+ countries." }
    ],
    color: "from-bright-yellow to-yellow-500",
    glow: "glow-yellow"
  },
  {
    id: "community-service",
    category: "Community Service",
    title: "Outreach Lead",
    description: "Spearheaded local outreach programs, volunteering over 200 hours at community centers.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    details: [
      { type: "video", content: "Community Project Highlights" },
      { type: "photo", content: "Tree Planting Drive" }
    ],
    color: "from-green-400 to-emerald-600",
    glow: "shadow-[0_0_30px_rgba(52,211,153,0.3)]"
  },
  {
    id: "clubs",
    category: "Clubs & Societies",
    title: "Debate Club President",
    description: "Led the debate team to regional finals, organizing workshops and inter-school tournaments.",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    details: [
      { type: "certificate", title: "Best Speaker Award" },
      { type: "photo", content: "Regional Finals Team" }
    ],
    color: "from-purple-500 to-indigo-600",
    glow: "shadow-[0_0_30px_rgba(168,85,247,0.3)]"
  },
];

// --- 3D Trophy Card Component ---
const TrophyCard = ({ achievement, onClick, isSelected }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(achievement)}
      layoutId={`card-${achievement.id}`}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative w-full h-80 rounded-2xl cursor-pointer group glass ${achievement.glow} transition-shadow duration-500`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* 3D Content Wrapper */}
      <div
        className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center"
        style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
      >
        <motion.div
          layoutId={`icon-${achievement.id}`}
          className={`w-20 h-20 mb-6 rounded-full flex items-center justify-center bg-gradient-to-br ${achievement.color} text-white shadow-lg`}
          style={{ transform: "translateZ(40px)" }}
        >
          {achievement.icon}
        </motion.div>
        
        <motion.h3
          layoutId={`title-${achievement.id}`}
          className="text-2xl font-display font-bold text-off-white mb-2"
          style={{ transform: "translateZ(30px)" }}
        >
          {achievement.title}
        </motion.h3>
        
        <motion.span
          layoutId={`category-${achievement.id}`}
          className="text-sm uppercase tracking-wider text-electric-blue font-bold mb-4"
          style={{ transform: "translateZ(20px)" }}
        >
          {achievement.category}
        </motion.span>
        
        <div 
          className="text-sm text-text-secondary line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ transform: "translateZ(10px)" }}
        >
          {achievement.description}
        </div>
      </div>
      
      {/* Subtle border reflection */}
      <div className="absolute inset-0 rounded-2xl border border-white/10 group-hover:border-white/30 transition-colors pointer-events-none" />
    </motion.div>
  );
};

// --- Main Section Component ---
export default function SchoolAchievements() {
  const [selectedAchievement, setSelectedAchievement] = useState<any | null>(null);

  // Close modal on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAchievement(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="min-h-screen bg-navy-light py-24 relative overflow-hidden flex flex-col items-center z-10">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-bright-yellow/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-4 tracking-tight">
            THE <span className="gradient-text-mixed">TROPHY ROOM</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A showcase of milestones, leadership roles, and moments of growth during the school years.
          </p>
        </motion.div>

        {/* 3D Grid container */}
        <div style={{ perspective: 1000 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievementsData.map((achievement) => (
              <TrophyCard
                key={achievement.id}
                achievement={achievement}
                onClick={setSelectedAchievement}
                isSelected={selectedAchievement?.id === achievement.id}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Expanded Modal View */}
      <AnimatePresence>
        {selectedAchievement && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAchievement(null)}
              className="fixed inset-0 bg-navy/80 backdrop-blur-md z-40"
            />
            
            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 pointer-events-none">
              <motion.div
                layoutId={`card-${selectedAchievement.id}`}
                className={`glass-strong rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto ${selectedAchievement.glow} relative flex flex-col`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedAchievement(null)}
                  className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-navy/50 flex items-center justify-center text-white/70 hover:text-white hover:bg-navy transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Header */}
                <div className="p-8 md:p-12 pb-6 border-b border-navy-border flex items-center gap-6">
                  <motion.div
                    layoutId={`icon-${selectedAchievement.id}`}
                    className={`w-24 h-24 rounded-full flex items-center justify-center shrink-0 bg-gradient-to-br ${selectedAchievement.color} text-white shadow-lg [&>svg]:w-12 [&>svg]:h-12`}
                  >
                    {selectedAchievement.icon}
                  </motion.div>
                  
                  <div>
                    <motion.span
                      layoutId={`category-${selectedAchievement.id}`}
                      className="text-sm uppercase tracking-wider text-electric-blue font-bold"
                    >
                      {selectedAchievement.category}
                    </motion.span>
                    <motion.h3
                      layoutId={`title-${selectedAchievement.id}`}
                      className="text-3xl md:text-4xl font-display font-bold text-off-white mt-2 mb-3"
                    >
                      {selectedAchievement.title}
                    </motion.h3>
                    <p className="text-lg text-text-secondary max-w-xl">
                      {selectedAchievement.description}
                    </p>
                  </div>
                </div>

                {/* Content Grid (Placeholders for media) */}
                <div className="p-8 md:p-12 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {selectedAchievement.details.map((detail: any, index: number) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      key={index}
                      className="placeholder-img h-48 md:h-64 flex-col gap-4 text-center p-6 group cursor-pointer hover:border-electric-blue/50 transition-colors"
                    >
                      {detail.type === "photo" && (
                        <svg className="w-10 h-10 text-royal-blue/50 group-hover:text-royal-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      )}
                      {detail.type === "video" && (
                        <svg className="w-10 h-10 text-royal-blue/50 group-hover:text-royal-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                      )}
                      {detail.type === "certificate" && (
                        <svg className="w-10 h-10 text-bright-yellow/50 group-hover:text-bright-yellow transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      )}
                      {detail.type === "story" && (
                        <svg className="w-10 h-10 text-electric-blue/50 group-hover:text-electric-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      )}
                      
                      <div>
                        <div className="text-sm font-bold text-white uppercase tracking-wider mb-1">{detail.type}</div>
                        <div className="text-sm text-text-secondary">{detail.title || detail.content}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
