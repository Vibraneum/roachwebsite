'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  X as XIcon, 
  Camera, 
  Link2, 
  Play, 
  Globe, 
  Film, 
  Hexagon, 
  ArrowUpRight
} from 'lucide-react';

const socials = [
  {
    name: 'X',
    icon: XIcon,
    href: '#',
    description: 'Thoughts & Updates',
    color: 'from-gray-300 via-gray-100 to-gray-500',
    delay: 0.1
  },
  {
    name: 'Instagram',
    icon: Camera,
    href: '#',
    description: 'Visual Journey',
    color: 'from-pink-500 via-red-500 to-yellow-500',
    delay: 0.2
  },
  {
    name: 'LinkedIn',
    icon: Link2,
    href: '#',
    description: 'Professional Network',
    color: 'from-blue-400 via-blue-500 to-blue-700',
    delay: 0.3
  },
  {
    name: 'YouTube Gaming',
    icon: Play,
    href: '#',
    description: 'Live Streams & VODs',
    color: 'from-red-500 via-red-600 to-red-800',
    delay: 0.4
  },
  {
    name: 'World Youth Media',
    icon: Globe,
    href: '#',
    description: 'Global Initiatives',
    color: 'from-emerald-400 via-teal-500 to-emerald-600',
    delay: 0.5
  },
  {
    name: 'Consortia Films',
    icon: Film,
    href: '#',
    description: 'Cinematic Productions',
    color: 'from-purple-500 via-indigo-500 to-purple-700',
    delay: 0.6
  },
  {
    name: 'Nexent',
    icon: Hexagon,
    href: '#',
    description: 'Next-Gen Enterprise',
    color: 'from-[#0066FF] via-[#3B82F6] to-[#0066FF]',
    delay: 0.7
  }
];

export default function SocialHub() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section 
      id="social-hub" 
      ref={containerRef}
      className="relative min-h-screen py-24 flex items-center justify-center overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-[var(--color-electric-blue)] opacity-[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[var(--color-royal-blue)] opacity-[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--color-navy-border)] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-electric-blue)] animate-pulse" />
            <span className="text-sm font-medium text-[var(--color-text-secondary)] uppercase tracking-wider">Connect</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6"
          >
            Digital <span className="gradient-text-blue">Footprint</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[var(--color-text-secondary)] text-lg md:text-xl font-sans"
          >
            Join the conversation across platforms. From quick thoughts to cinematic productions, find me wherever you are.
          </motion.p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-center">
          {socials.map((social, index) => {
            // Calculate grid span to center the last item if needed
            const isLast = index === socials.length - 1;
            const spanClass = isLast && (socials.length % 4 === 1) 
              ? 'xl:col-start-2 xl:col-span-2' 
              : '';

            return (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: social.delay }}
                className={`group relative block h-64 rounded-[2rem] bg-[var(--color-navy-card)] p-[1px] overflow-hidden ${spanClass}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Default static border */}
                <div className="absolute inset-0 bg-[var(--color-navy-border)] rounded-[2rem] transition-opacity duration-500 group-hover:opacity-0" />

                {/* Rotating Border Glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 overflow-hidden rounded-[2rem]">
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-to-r ${social.color} animate-[spin_4s_linear_infinite] opacity-70`} />
                </div>
                
                {/* Inner Mask */}
                <div className="absolute inset-[1px] bg-[var(--color-navy-card)] rounded-[calc(2rem-1px)] z-0 transition-colors duration-500 group-hover:bg-[var(--color-navy-light)]" />

                {/* Content */}
                <div className="relative z-10 h-full w-full rounded-[calc(2rem-1px)] bg-gradient-to-b from-white/[0.03] to-transparent p-6 flex flex-col items-center justify-center gap-5 text-center">
                  
                  {/* Icon Container */}
                  <div className="relative p-4 rounded-full bg-white/[0.02] border border-white/5 group-hover:bg-white/[0.05] group-hover:border-white/10 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <social.icon className="w-8 h-8 text-white/70 group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                    
                    {/* Underlying glow blob */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.color} blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full`} />
                  </div>
                  
                  <div>
                    <h3 className="font-display text-xl font-medium text-white mb-1 group-hover:text-white transition-colors duration-500">
                      {social.name}
                    </h3>
                    <p className="font-sans text-sm text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors duration-500">
                      {social.description}
                    </p>
                  </div>

                  {/* Top Right Arrow */}
                  <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0">
                    <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white/80" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
