"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionReveal from "@/components/ui/SectionReveal";
import { Trophy, Image as ImageIcon, Video, Goal, Users, Star, Activity } from "lucide-react";

export default function Football() {
  return (
    <SectionReveal id="football" className="min-h-screen relative bg-navy-card overflow-hidden py-24">
      {/* Floodlight Effects */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        {/* Left Floodlight */}
        <div className="absolute -top-[10%] -left-[10%] w-[400px] h-[1200px] bg-gradient-to-b from-white/10 to-transparent rotate-[-35deg] blur-3xl transform origin-top-left"></div>
        <div className="absolute -top-[10%] -left-[10%] w-[500px] h-[1000px] bg-gradient-to-b from-electric-blue/20 to-transparent rotate-[-45deg] blur-3xl transform origin-top-left"></div>
        
        {/* Right Floodlight */}
        <div className="absolute -top-[10%] -right-[10%] w-[400px] h-[1200px] bg-gradient-to-b from-white/10 to-transparent rotate-[35deg] blur-3xl transform origin-top-right"></div>
        <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[1000px] bg-gradient-to-b from-electric-blue/20 to-transparent rotate-[45deg] blur-3xl transform origin-top-right"></div>
      </div>

      {/* Huge Background Title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center pointer-events-none z-0">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-[18vw] leading-none font-display font-black text-transparent select-none whitespace-nowrap" 
          style={{ WebkitTextStroke: "4px #F8FAFC" }}
        >
          FOOTBALL
        </motion.h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-4 uppercase tracking-wider"
          >
            On The Pitch
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "100px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-electric-blue mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Masonry Grid for Photos */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Match Photos */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 h-64 md:h-80 rounded-2xl border-2 border-dashed border-electric-blue/30 bg-navy/50 flex flex-col items-center justify-center text-electric-blue hover:bg-electric-blue/10 hover:border-electric-blue hover:shadow-[0_0_30px_rgba(0,102,255,0.2)] transition-all duration-300 group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-60 z-0"></div>
              <ImageIcon className="w-12 h-12 mb-4 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 z-10" />
              <span className="font-display font-semibold text-xl tracking-wide z-10">MATCH PHOTOS</span>
              <div className="absolute bottom-4 text-white/40 text-sm font-sans z-10 opacity-0 group-hover:opacity-100 transition-opacity">Image Placeholder</div>
            </motion.div>

            {/* Goals */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="h-56 md:h-64 rounded-2xl border-2 border-dashed border-bright-yellow/30 bg-navy/50 flex flex-col items-center justify-center text-bright-yellow hover:bg-bright-yellow/10 hover:border-bright-yellow hover:shadow-[0_0_30px_rgba(255,214,10,0.15)] transition-all duration-300 group relative"
            >
              <Goal className="w-10 h-10 mb-3 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="font-display font-semibold text-lg tracking-wide">GOALS</span>
              <div className="absolute bottom-4 text-white/40 text-sm font-sans z-10 opacity-0 group-hover:opacity-100 transition-opacity">Image Placeholder</div>
            </motion.div>

            {/* Tournaments */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="h-56 md:h-72 mt-0 md:-mt-8 rounded-2xl border-2 border-dashed border-royal-blue/30 bg-navy/50 flex flex-col items-center justify-center text-royal-blue hover:bg-royal-blue/10 hover:border-royal-blue hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300 group relative"
            >
              <Trophy className="w-10 h-10 mb-3 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="font-display font-semibold text-lg tracking-wide">TOURNAMENTS</span>
              <div className="absolute bottom-4 text-white/40 text-sm font-sans z-10 opacity-0 group-hover:opacity-100 transition-opacity">Image Placeholder</div>
            </motion.div>

            {/* Team Pictures */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="md:col-span-2 h-48 rounded-2xl border-2 border-dashed border-white/30 bg-navy/50 flex flex-col items-center justify-center text-white hover:bg-white/5 hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-all duration-300 group relative"
            >
              <Users className="w-10 h-10 mb-3 group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300" />
              <span className="font-display font-semibold text-lg tracking-wide">TEAM PICTURES</span>
              <div className="absolute bottom-4 text-white/40 text-sm font-sans z-10 opacity-0 group-hover:opacity-100 transition-opacity">Image Placeholder</div>
            </motion.div>
          </div>

          {/* Right Column: Stats & Video */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Animated Stats Card */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-strong p-8 rounded-3xl border border-white/10 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-electric-blue/30 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-bright-yellow/20 blur-3xl rounded-full"></div>
              
              <h3 className="font-display text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Activity className="text-electric-blue w-5 h-5" />
                </div>
                Player Stats
              </h3>
              
              <div className="space-y-6 relative z-10">
                <div className="group">
                  <p className="text-white/60 text-xs font-sans mb-1 uppercase tracking-wider font-semibold">Goals Scored</p>
                  <div className="flex items-end gap-2">
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                      className="text-6xl font-black font-display text-bright-yellow drop-shadow-[0_0_15px_rgba(255,214,10,0.4)]"
                    >
                      42
                    </motion.span>
                    <span className="text-white/40 pb-2 text-sm font-medium">career</span>
                  </div>
                </div>
                
                <div className="w-full h-[1px] bg-gradient-to-r from-electric-blue/40 via-white/10 to-transparent"></div>
                
                <div className="group">
                  <p className="text-white/60 text-xs font-sans mb-1 uppercase tracking-wider font-semibold">Man of the Match</p>
                  <div className="flex items-end gap-2">
                    <motion.span 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8, type: "spring" }}
                      className="text-5xl font-black font-display text-electric-blue drop-shadow-[0_0_15px_rgba(0,102,255,0.4)]"
                    >
                      12
                    </motion.span>
                    <span className="text-white/40 pb-1.5 text-sm font-medium">awards</span>
                  </div>
                </div>

                <div className="w-full h-[1px] bg-gradient-to-r from-electric-blue/40 via-white/10 to-transparent"></div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5"
                >
                  <Star className="text-bright-yellow fill-bright-yellow/40 w-6 h-6" />
                  <span className="text-white font-medium text-sm tracking-wide">Top Scorer 2023 Season</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Video Placeholder */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex-grow min-h-[250px] rounded-3xl border-2 border-dashed border-electric-blue/40 bg-navy-light/40 flex flex-col items-center justify-center text-center p-6 hover:bg-electric-blue/10 hover:border-electric-blue hover:shadow-[0_0_30px_rgba(0,102,255,0.15)] transition-all duration-300 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="w-16 h-16 rounded-full bg-electric-blue/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-electric-blue/30 transition-all duration-300 relative z-10">
                <Video className="w-8 h-8 text-electric-blue ml-1" />
              </div>
              <h4 className="font-display text-xl font-bold text-white mb-2 relative z-10">Future Video Uploads</h4>
              <p className="text-white/50 text-sm max-w-[200px] relative z-10">Click to explore highlights, match recordings, and skills</p>
            </motion.div>

          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
