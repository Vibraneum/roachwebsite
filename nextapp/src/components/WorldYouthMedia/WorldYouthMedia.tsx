"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionReveal from "@/components/ui/SectionReveal";
import { 
  Play, 
  FileText, 
  Trophy, 
  Globe, 
  Video, 
  Radio, 
  ExternalLink 
} from "lucide-react";

const MapNodes = () => (
  <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="#0066FF" />
          <circle cx="32" cy="32" r="1" fill="#FFD60A" opacity="0.3" />
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#0066FF" strokeWidth="0.5" strokeOpacity="0.1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      {/* Glowing nodes to look like active global locations */}
      <g className="animate-pulse">
        <circle cx="20%" cy="30%" r="4" fill="#FFD60A" className="glow-yellow" />
        <circle cx="75%" cy="25%" r="4" fill="#0066FF" className="glow-blue" />
        <circle cx="50%" cy="45%" r="6" fill="#FFD60A" className="glow-yellow" />
        <circle cx="85%" cy="60%" r="5" fill="#0066FF" className="glow-blue" />
        <circle cx="30%" cy="70%" r="4" fill="#FFD60A" className="glow-yellow" />
        <circle cx="60%" cy="80%" r="3" fill="#0066FF" className="glow-blue" />
      </g>
      
      {/* Connecting lines indicating global data flow */}
      <path d="M 20% 30% Q 35% 20% 50% 45% T 75% 25%" fill="none" stroke="#0066FF" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.5" className="animate-pulse" />
      <path d="M 50% 45% Q 65% 65% 85% 60%" fill="none" stroke="#0066FF" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.5" />
      <path d="M 20% 30% Q 25% 50% 30% 70%" fill="none" stroke="#FFD60A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.3" />
      <path d="M 50% 45% Q 55% 65% 60% 80%" fill="none" stroke="#FFD60A" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.3" />
    </svg>
    <div className="absolute inset-0 bg-gradient-to-b from-navy via-transparent to-navy" />
  </div>
);

const Ticker = ({ reverse = false }: { reverse?: boolean }) => {
  const headlines = [
    "BREAKING: Youth Climate Summit 2026 Concludes With Historic Accord",
    "NEW EPISODE: The Future of AI in Education Now Streaming",
    "GLOBAL IMPACT: Students Lead Reforestation Efforts in the Amazon",
    "TECH TRENDS: Quantum Computing Basics for the Next Generation",
    "SPOTLIGHT: Young Innovators Honored at International Science Fair",
  ];
  
  return (
    <div className="w-full bg-electric-blue/10 backdrop-blur-md text-bright-yellow py-3 border-y border-electric-blue/20 overflow-hidden flex z-20 relative font-mono text-sm md:text-base uppercase tracking-wider shadow-[0_0_15px_rgba(0,102,255,0.2)]">
      <motion.div
        className="flex whitespace-nowrap w-max"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center pr-12">
            {headlines.map((hl, j) => (
              <div key={j} className="flex items-center gap-12">
                <span>{hl}</span>
                <span className="w-2 h-2 rounded-full bg-electric-blue glow-blue animate-pulse"></span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}

const GlassCard = ({ children, className = "", title, icon: Icon }: GlassCardProps) => (
  <div className={`glass rounded-2xl p-6 border border-white/10 hover:border-electric-blue/30 transition-colors relative overflow-hidden group ${className}`}>
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex items-center gap-3 mb-6 relative z-10">
      {Icon && <Icon className="w-6 h-6 text-bright-yellow" />}
      <h3 className="text-xl font-display font-semibold text-white tracking-wide uppercase">{title}</h3>
    </div>
    <div className="relative z-10 h-[calc(100%-3rem)]">
      {children}
    </div>
  </div>
);

export default function WorldYouthMedia() {
  return (
    <section className="min-h-screen bg-navy relative py-24 overflow-hidden flex flex-col justify-center">
      <MapNodes />
      
      {/* Top Ticker */}
      <div className="absolute top-0 w-full z-20">
        <Ticker />
      </div>

      <SectionReveal className="container mx-auto px-6 relative z-10 my-12">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-bright-yellow/30 bg-bright-yellow/5 text-bright-yellow text-sm font-mono tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-bright-yellow animate-pulse" />
            LIVE BROADCAST
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tight">
            World Youth <span className="text-electric-blue glow-blue">Media</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-sans">
            Empowering the next generation of storytellers with immersive, digital-first journalism from around the globe.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 max-w-6xl mx-auto">
          {/* Mission */}
          <GlassCard title="Our Mission" icon={Globe} className="col-span-12 lg:col-span-8">
            <div className="flex flex-col md:flex-row gap-6 h-full">
              <div className="flex-1 flex flex-col justify-between">
                <p className="text-lg text-white/80 leading-relaxed font-sans">
                  World Youth Media is the premier global platform empowering the next generation of storytellers. We amplify young voices, uncover diverse perspectives, and inspire positive change through interactive multimedia and digital journalism.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {["Journalism", "Documentaries", "Podcasts", "Live Events"].map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-mono border border-electric-blue/30 bg-electric-blue/10 text-electric-blue rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="w-full md:w-1/3 relative min-h-[160px] rounded-lg border-2 border-dashed border-electric-blue/30 hover:border-electric-blue/60 transition-colors flex items-center justify-center bg-navy-light group overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.8)_0%,transparent_70%)] group-hover:opacity-40 transition-opacity" />
                 <div className="absolute top-2 right-2 text-[10px] font-mono text-white/40 uppercase">Media Placeholder</div>
                 <Radio className="w-12 h-12 text-electric-blue group-hover:animate-ping absolute" />
                 <Radio className="w-12 h-12 text-electric-blue relative z-10" />
                 <span className="absolute bottom-4 font-mono text-xs text-electric-blue uppercase tracking-widest font-bold">On Air</span>
              </div>
            </div>
          </GlassCard>

          {/* Achievements / Impact */}
          <GlassCard title="Impact" icon={Trophy} className="col-span-12 lg:col-span-4">
            <div className="grid grid-cols-2 gap-4 h-full content-center">
              <div className="bg-navy-light/50 border border-electric-blue/20 rounded-lg p-4 flex flex-col items-center justify-center text-center group hover:border-bright-yellow/50 transition-colors">
                 <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-bright-yellow transition-colors">50+</div>
                 <div className="text-xs text-white/60 font-mono uppercase">Awards</div>
              </div>
              <div className="bg-navy-light/50 border border-electric-blue/20 rounded-lg p-4 flex flex-col items-center justify-center text-center group hover:border-electric-blue/50 transition-colors">
                 <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-electric-blue transition-colors">120</div>
                 <div className="text-xs text-white/60 font-mono uppercase">Countries</div>
              </div>
              <div className="bg-navy-light/50 border border-electric-blue/20 rounded-lg p-4 flex flex-col items-center justify-center text-center group hover:border-bright-yellow/50 transition-colors">
                 <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-bright-yellow transition-colors">2M+</div>
                 <div className="text-xs text-white/60 font-mono uppercase">Followers</div>
              </div>
              <div className="bg-navy-light/50 border border-electric-blue/20 rounded-lg p-4 flex flex-col items-center justify-center text-center group hover:border-electric-blue/50 transition-colors">
                 <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-electric-blue transition-colors">1K+</div>
                 <div className="text-xs text-white/60 font-mono uppercase">Stories</div>
              </div>
            </div>
          </GlassCard>

          {/* Videos */}
          <GlassCard title="Latest Videos" icon={Video} className="col-span-12 lg:col-span-6">
            <div className="relative h-full min-h-[220px] w-full bg-navy-light rounded-lg border-2 border-dashed border-electric-blue/30 hover:border-electric-blue/60 overflow-hidden group flex items-center justify-center transition-colors">
              <div className="absolute inset-0 bg-gradient-to-t from-navy-card/90 via-navy-card/20 to-transparent z-10" />
              
              {/* YouTube Play Button Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-electric-blue/90 rounded-full flex items-center justify-center z-20 group-hover:scale-110 transition-transform cursor-pointer shadow-[0_0_20px_rgba(0,102,255,0.6)]">
                 <Play className="text-white w-6 h-6 ml-1 fill-white" />
              </div>
              
              <div className="absolute bottom-0 left-0 w-full p-5 z-20 flex flex-col items-start">
                <span className="px-2 py-1 text-[10px] font-mono bg-bright-yellow text-navy rounded uppercase font-bold mb-2 inline-block">Featured Video</span>
                <h4 className="text-lg md:text-xl font-display text-white font-medium drop-shadow-md">Global Youth Summit 2026 Recap</h4>
              </div>

              <div className="absolute top-4 right-4 z-20 text-white/30 group-hover:text-white/60 transition-colors flex items-center gap-2 font-mono text-xs font-bold bg-navy-card/80 px-2 py-1 rounded">
                <Video className="w-4 h-4" /> <span>VIDEO PLACEHOLDER</span>
              </div>

              {/* Abstract waves pattern inside the placeholder */}
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity bg-[radial-gradient(circle_at_center,rgba(0,102,255,0.8)_0%,transparent_70%)]" />
              <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#FFF_10px,#FFF_20px)]" />
            </div>
          </GlassCard>

          {/* Stories */}
          <GlassCard title="Top Stories" icon={FileText} className="col-span-12 lg:col-span-6">
            <div className="flex flex-col gap-3 h-full justify-between">
              {[
                { title: "Youth Climate Summit Concludes With Historic Accord", date: "OCT 14", read: "5 MIN" },
                { title: "Young Innovators Honored at Int'l Science Fair", date: "OCT 12", read: "3 MIN" },
                { title: "The Rise of Student-Led AI Tech Initiatives", date: "OCT 10", read: "7 MIN" }
              ].map((story, i) => (
                <div key={i} className="flex gap-4 items-center group cursor-pointer p-3 bg-navy-light/30 hover:bg-electric-blue/10 border border-transparent hover:border-electric-blue/20 rounded-lg transition-all">
                  
                  {/* Article Image Placeholder */}
                  <div className="w-16 h-16 bg-navy border-2 border-dashed border-white/20 rounded flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden group-hover:border-electric-blue/50 transition-colors">
                    <FileText className="w-4 h-4 text-white/30 group-hover:text-electric-blue transition-colors mb-1" />
                    <span className="text-[6px] font-mono text-white/30 group-hover:text-electric-blue/70 text-center leading-none px-1 uppercase font-bold">Image<br/>Hold</span>
                  </div>
                  
                  <div className="flex-1">
                    <h5 className="text-off-white font-medium text-sm md:text-base group-hover:text-electric-blue transition-colors leading-tight mb-1">{story.title}</h5>
                    <p className="text-[10px] text-white/50 font-mono tracking-wider">{story.date} • {story.read} READ</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
        
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-electric-blue hover:bg-royal-blue text-white rounded-full font-display font-medium text-lg transition-all hover:scale-105 glow-blue group"
          >
            Visit World Youth Media
            <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </SectionReveal>
      
      {/* Bottom Ticker */}
      <div className="absolute bottom-0 w-full z-20">
        <Ticker reverse />
      </div>
    </section>
  );
}
