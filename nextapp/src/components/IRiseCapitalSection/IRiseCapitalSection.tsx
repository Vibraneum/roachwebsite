"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { TrendingUp, TrendingDown, ChevronDown, FileText, Image as ImageIcon, Activity } from "lucide-react";

// Ticker Data
const TICKER_DATA = [
  { symbol: "BTC", price: "64,230.00", change: "+2.4%", up: true },
  { symbol: "ETH", price: "3,420.50", change: "+1.2%", up: true },
  { symbol: "SPY", price: "520.15", change: "-0.5%", up: false },
  { symbol: "AAPL", price: "175.43", change: "+0.8%", up: true },
  { symbol: "TSLA", price: "192.10", change: "-2.1%", up: false },
  { symbol: "NVDA", price: "850.20", change: "+4.5%", up: true },
  { symbol: "SOL", price: "145.80", change: "+5.1%", up: true },
];

const ACCORDION_DATA = [
  {
    id: "started",
    title: "How I Started",
    content: "My journey in finance began with a fascination for market psychology and algorithmic trading. Early on, I recognized the power of blending technical analysis with long-term fundamental insights. What started as managing a personal portfolio evolved into iRise Capital—a formalization of strategies honed over years of navigating volatile markets.",
    icon: Activity
  },
  {
    id: "philosophy",
    title: "Investment Philosophy",
    content: "I believe in asymmetric risk-reward opportunities. My approach is rooted in data-driven decision making, identifying macro trends before they mainstream, and maintaining disciplined risk management. iRise Capital focuses on the intersection of emerging technologies and traditional finance.",
    icon: TrendingUp
  },
  {
    id: "research",
    title: "Market Research",
    content: "Deep-dive analysis is the cornerstone of our strategy. We actively monitor on-chain data, macroeconomic indicators, and sector-specific catalysts. Our research isn't just about what's happening now, but projecting where capital flows will move next.",
    icon: FileText
  },
  {
    id: "vision",
    title: "Future Vision",
    content: "The future of iRise Capital involves expanding our algorithmic trading models, launching a dedicated research portal, and ultimately establishing a decentralized autonomous fund. We aim to democratize access to institutional-grade financial strategies.",
    icon: TrendingUp
  }
];

export default function IRiseCapitalSection() {
  const [activeAccordion, setActiveAccordion] = useState<string>("started");

  return (
    <section className="min-h-screen bg-navy-card py-24 relative overflow-hidden flex flex-col items-center justify-center z-0">
      
      {/* Background Animated Charts */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden">
        {/* Animated SVG Path for chart background */}
        <motion.svg 
          viewBox="0 0 1000 300" 
          className="absolute bottom-10 w-[200%] md:w-[150%] left-0 h-96 text-electric-blue drop-shadow-lg"
          preserveAspectRatio="none"
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          <path 
            d="M0,200 L50,150 L100,180 L150,120 L200,160 L250,80 L300,140 L350,110 L400,170 L450,90 L500,200 L550,150 L600,180 L650,120 L700,160 L750,80 L800,140 L850,110 L900,170 L950,90 L1000,200"
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
          />
          <path 
            d="M0,200 L50,150 L100,180 L150,120 L200,160 L250,80 L300,140 L350,110 L400,170 L450,90 L500,200 L550,150 L600,180 L650,120 L700,160 L750,80 L800,140 L850,110 L900,170 L950,90 L1000,200 L1000,300 L0,300 Z"
            fill="url(#gradient-blue)" 
            opacity="0.3"
          />
          <defs>
            <linearGradient id="gradient-blue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
        </motion.svg>
        
        {/* Secondary blur elements */}
        <div className="absolute top-1/4 left-1/4 w-32 h-64 bg-royal-blue/5 blur-3xl rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-electric-blue/5 blur-3xl rounded-full" />
      </div>

      {/* Moving Ticker */}
      <div className="absolute top-0 left-0 w-full bg-navy/80 backdrop-blur-md border-b border-white/5 py-3 overflow-hidden z-20">
        <motion.div 
          className="flex whitespace-nowrap w-max space-x-12 px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 25, repeat: Infinity }}
        >
          {/* We duplicate the array to create a seamless loop */}
          {[...TICKER_DATA, ...TICKER_DATA, ...TICKER_DATA, ...TICKER_DATA].map((item, i) => (
            <div key={i} className="flex items-center space-x-2 text-sm font-sans">
              <span className="text-white font-bold">{item.symbol}</span>
              <span className="text-off-white/80">${item.price}</span>
              <span className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${item.up ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {item.up ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                {item.change}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="container mx-auto px-4 z-10 w-full max-w-6xl mt-16 md:mt-8">
        
        {/* Header section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-electric-blue text-sm font-medium tracking-wider mb-6">
            PREMIUM FINANCE EXPERIENCE
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-display tracking-tight text-white mb-6">
            <span className="bg-gradient-to-r from-electric-blue to-royal-blue bg-clip-text text-transparent">iRISE</span> CAPITAL
          </h2>
          <p className="text-off-white/70 max-w-2xl mx-auto text-lg md:text-xl font-sans">
            Navigating the intersection of traditional markets and emerging digital assets.
            Data-driven. Algorithm-enhanced. Future-focused.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column - Accordion */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {ACCORDION_DATA.map((item, index) => {
              const isActive = activeAccordion === item.id;
              const Icon = item.icon;
              
              return (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`glass rounded-2xl border transition-all duration-300 ${
                    isActive ? "border-electric-blue/50 bg-navy-light/80 shadow-[0_0_30px_rgba(0,102,255,0.15)]" : "border-white/5 bg-navy-light/40 hover:bg-navy-light/60"
                  }`}
                >
                  <button
                    onClick={() => setActiveAccordion(isActive ? "" : item.id)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${isActive ? "bg-electric-blue/20 text-electric-blue" : "bg-white/5 text-off-white/60"}`}>
                        <Icon size={24} />
                      </div>
                      <h3 className={`text-xl font-display font-semibold ${isActive ? "text-white" : "text-off-white/80"}`}>
                        {item.title}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`p-2 rounded-full ${isActive ? "bg-electric-blue/10 text-electric-blue" : "text-off-white/40"}`}
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0 text-off-white/70 font-sans leading-relaxed border-t border-white/5 mt-2 pt-6">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column - Cards & Placeholders */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Top Stat Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-6 rounded-2xl border border-white/5 bg-navy-light/40"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-off-white/60 text-sm font-sans mb-1">Total Trading Volume</h4>
                  <div className="text-3xl font-display font-bold text-white">$12.4M+</div>
                </div>
                <div className="flex items-center text-green-400 bg-green-500/10 px-2 py-1 rounded-md text-sm">
                  <TrendingUp size={14} className="mr-1" />
                  +18.2%
                </div>
              </div>
              <div className="w-full h-24 border border-dashed border-white/10 rounded-xl flex items-center justify-center bg-navy/50 relative overflow-hidden">
                <ImageIcon className="text-off-white/20 absolute" size={48} />
                <span className="text-off-white/40 text-xs font-sans z-10 bg-navy/80 px-2 py-1 rounded">Chart Visualization Placeholder</span>
              </div>
            </motion.div>

            {/* Research Placeholder */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-6 rounded-2xl border border-white/5 bg-navy-light/40 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center justify-between mb-4 relative z-10">
                <h4 className="text-white font-display font-semibold">Latest Market Research</h4>
                <FileText className="text-electric-blue" size={20} />
              </div>
              
              <div className="space-y-3 relative z-10">
                {[1, 2].map((i) => (
                  <div key={i} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-electric-blue/30 transition-colors cursor-pointer">
                    <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center border border-white/5">
                      <ImageIcon className="text-off-white/40" size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white mb-0.5">Q{i} Macro Outlook Report</div>
                      <div className="text-xs text-off-white/50">PDF • 2.4 MB</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4"
            >
              <Link href="/irise" className="group relative w-full inline-flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-royal-blue rounded-xl blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative w-full bg-navy px-8 py-5 rounded-xl border border-white/10 flex items-center justify-between overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/20 to-royal-blue/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  
                  <span className="relative z-10 font-display font-bold text-white text-lg">
                    Visit iRise Capital
                  </span>
                  
                  <div className="relative z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <TrendingUp className="text-bright-yellow" size={18} />
                  </div>
                </div>
              </Link>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
