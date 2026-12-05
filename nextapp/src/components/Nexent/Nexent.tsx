"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Activity, Shield, TrendingUp, Zap, Trophy, Users, BookOpen } from "lucide-react";

export default function Nexent() {
  const [markets, setMarkets] = useState([
    { id: 1, name: "AI Surpasses Human Intelligence by 2030", yes: 45, no: 55 },
    { id: 2, name: "Next Presidential Election Winner (Party X)", yes: 60, no: 40 },
    { id: 3, name: "Mars Landing Before 2035", yes: 32, no: 68 },
    { id: 4, name: "Bitcoin Reaches $250k by 2028", yes: 78, no: 22 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets((prevMarkets) =>
        prevMarkets.map((market) => {
          const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
          let newYes = market.yes + change;
          if (newYes > 99) newYes = 99;
          if (newYes < 1) newYes = 1;
          return { ...market, yes: newYes, no: 100 - newYes };
        })
      );
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-navy py-24 relative overflow-hidden" id="nexent">
      {/* Background Holographic Grids */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,102,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,102,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_20%,transparent_100%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-electric-blue/30 bg-electric-blue/10 text-electric-blue mb-6 backdrop-blur-md">
            <Activity className="w-4 h-4 animate-pulse" />
            <span className="text-sm font-medium tracking-wider uppercase">Live Markets</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold font-display text-white mb-6 uppercase tracking-tight">
            <span className="text-electric-blue glow-blue">NEXENT</span> PREDICTION MARKET
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-sans">
            A high-performance trading floor for ideas. Powered by a robust LMSR market maker, Nexent transforms raw beliefs into actionable probabilities.
          </p>
        </motion.div>

        {/* Real-time Odds Graph Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass border border-electric-blue/20 rounded-2xl p-8 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
              <BarChart2 className="w-48 h-48 text-electric-blue" />
            </div>
            <h3 className="text-2xl font-bold font-display text-white mb-6 flex items-center gap-3">
              <TrendingUp className="text-electric-blue" />
              Real-Time Order Book
            </h3>
            
            <div className="space-y-6 relative z-10">
              {markets.map((market) => (
                <div key={market.id} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-gray-300 font-medium">{market.name}</span>
                    <div className="flex gap-4 text-sm font-bold">
                      <span className="text-emerald-400">YES {market.yes}%</span>
                      <span className="text-rose-400">NO {market.no}%</span>
                    </div>
                  </div>
                  <div className="h-3 w-full bg-navy-light rounded-full overflow-hidden flex shadow-inner">
                    <motion.div
                      className="h-full bg-emerald-500 relative"
                      animate={{ width: `${market.yes}%` }}
                      transition={{ type: "spring", stiffness: 50, damping: 15 }}
                    >
                      <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite]"></div>
                    </motion.div>
                    <motion.div
                      className="h-full bg-rose-500"
                      animate={{ width: `${market.no}%` }}
                      transition={{ type: "spring", stiffness: 50, damping: 15 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-center gap-6"
          >
            <div className="glass border border-white/10 rounded-2xl p-6 hover:border-electric-blue/50 transition-colors duration-300">
              <h4 className="text-xl font-bold font-display text-white mb-2 flex items-center gap-2">
                <Shield className="text-electric-blue w-5 h-5" />
                LMSR Market Maker
              </h4>
              <p className="text-gray-400 text-sm">
                Logarithmic Market Scoring Rule algorithm ensuring infinite liquidity and bounded loss for the market maker while instantly adjusting prices based on order volume.
              </p>
            </div>
            
            <div className="glass border border-white/10 rounded-2xl p-6 hover:border-electric-blue/50 transition-colors duration-300">
              <h4 className="text-xl font-bold font-display text-white mb-2 flex items-center gap-2">
                <Zap className="text-bright-yellow w-5 h-5" />
                How I Built It
              </h4>
              <p className="text-gray-400 text-sm">
                Engineered with high-frequency trading principles in mind. Built using Next.js for a lightning-fast frontend, WebSockets for real-time price action, and a robust scalable backend.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass border border-white/5 rounded-2xl p-8 hover:bg-navy-light transition-all"
          >
            <BookOpen className="w-10 h-10 text-electric-blue mb-4" />
            <h4 className="text-lg font-bold font-display text-white mb-3">Prediction Markets Explained</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Traders buy and sell shares in future events. The price of a share directly correlates to the probability of the event occurring, creating a decentralized wisdom-of-the-crowd oracle.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="glass border border-white/5 rounded-2xl p-8 hover:bg-navy-light transition-all"
          >
            <Users className="w-10 h-10 text-royal-blue mb-4" />
            <h4 className="text-lg font-bold font-display text-white mb-3">School Adoption</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Deployed across university campuses to forecast student body election outcomes, sports events, and administrative decisions with stunning accuracy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass border border-white/5 rounded-2xl p-8 hover:bg-navy-light transition-all"
          >
            <Trophy className="w-10 h-10 text-bright-yellow mb-4" />
            <h4 className="text-lg font-bold font-display text-white mb-3">Achievements</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Achieved 94% accuracy across 50+ resolved markets. Processed over 10,000 simulated trades during peak volatility events with zero downtime.
            </p>
          </motion.div>
        </div>

        {/* Demo Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full aspect-video rounded-3xl overflow-hidden border border-electric-blue/30 shadow-[0_0_50px_rgba(0,102,255,0.2)] group mb-16"
        >
          <div className="absolute inset-0 bg-navy-card flex flex-col items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-dashed border-electric-blue/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Activity className="w-10 h-10 text-electric-blue" />
            </div>
            <p className="text-xl font-display text-electric-blue font-semibold tracking-wide uppercase">Interactive Demo Interface</p>
            <p className="text-gray-500 mt-2 text-sm">Trading floor screenshot goes here</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a
            href="#"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-display font-bold text-white transition-all duration-300 bg-electric-blue rounded-full hover:bg-royal-blue overflow-hidden shadow-[0_0_30px_rgba(0,102,255,0.5)] glow-blue"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 flex items-center gap-3">
              Launch Nexent
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
