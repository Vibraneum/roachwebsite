"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Image as ImageIcon, Maximize2 } from 'lucide-react';

type MediaType = 'image' | 'video';

interface GalleryItemData {
  id: string;
  type: MediaType;
  aspectRatio: string;
  title: string;
  category: string;
  tilt: number;
}

const galleryItems: GalleryItemData[] = [
  { id: '1', type: 'image', aspectRatio: 'aspect-[4/3]', title: 'Neon Nights', category: 'Photography', tilt: -2 },
  { id: '2', type: 'video', aspectRatio: 'aspect-[9/16]', title: 'Hyper Drive', category: 'Motion', tilt: 3 },
  { id: '3', type: 'image', aspectRatio: 'aspect-square', title: 'Future Tech', category: 'Concept', tilt: -1 },
  { id: '4', type: 'image', aspectRatio: 'aspect-[3/4]', title: 'Virtual Reality', category: 'Experience', tilt: 2 },
  { id: '5', type: 'video', aspectRatio: 'aspect-[16/9]', title: 'Holo Display', category: 'Hardware', tilt: -3 },
  { id: '6', type: 'image', aspectRatio: 'aspect-square', title: 'Quantum Core', category: 'Abstract', tilt: 1 },
  { id: '7', type: 'image', aspectRatio: 'aspect-[4/5]', title: 'Synthetic Bio', category: 'Bio-Tech', tilt: -2 },
  { id: '8', type: 'video', aspectRatio: 'aspect-square', title: 'Data Flow', category: 'Generative', tilt: 2 },
  { id: '9', type: 'image', aspectRatio: 'aspect-[16/9]', title: 'Orbit Station', category: 'Space', tilt: -1 },
];

export default function Gallery() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedItem = galleryItems.find(item => item.id === selectedId);

  return (
    <section className="min-h-screen bg-navy py-24 relative overflow-hidden" id="gallery">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-royal-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-display font-bold text-off-white mb-6"
          >
            Digital <span className="text-electric-blue">Gallery</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 font-sans max-w-2xl mx-auto text-lg"
          >
            A curated collection of visual experiments, motion graphics, and interactive concepts.
          </motion.p>
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item) => (
            <div key={item.id} className="break-inside-avoid">
              <motion.div
                layoutId={`card-${item.id}`}
                initial={{ rotate: item.tilt, opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ scale: 1.02, rotate: 0, zIndex: 10 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 20,
                  opacity: { duration: 0.5 }
                }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden bg-navy-card border border-white/5 w-full ${item.aspectRatio} shadow-lg`}
                onClick={() => setSelectedId(item.id)}
              >
                {/* Decorative border */}
                <div className="absolute inset-3 border border-dashed border-white/10 rounded-xl pointer-events-none group-hover:border-electric-blue/50 transition-colors duration-500 z-20" />
                
                {/* Background gradient placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy-light to-navy-card z-0 group-hover:scale-110 transition-transform duration-700" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center">
                    {item.type === 'video' ? (
                      <div className="w-16 h-16 rounded-full bg-electric-blue/20 flex items-center justify-center mb-4 group-hover:bg-electric-blue/40 transition-colors">
                        <Play className="w-6 h-6 text-electric-blue ml-1" />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-royal-blue/20 flex items-center justify-center mb-4 group-hover:bg-royal-blue/40 transition-colors">
                        <ImageIcon className="w-6 h-6 text-royal-blue" />
                      </div>
                    )}
                  </div>
                  
                  <div className="absolute bottom-6 left-6 right-6 text-left transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-bright-yellow text-xs font-sans font-bold tracking-wider uppercase mb-1">{item.category}</p>
                    <h3 className="text-off-white font-display text-xl font-semibold truncate">{item.title}</h3>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  <Maximize2 className="w-5 h-5 text-off-white/70" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedId && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-navy/95 backdrop-blur-xl"
            onClick={() => setSelectedId(null)}
          >
            <motion.button 
              className="absolute top-6 right-6 text-off-white hover:text-bright-yellow transition-colors z-[110] p-3 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10"
              onClick={() => setSelectedId(null)}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
            >
              <X className="w-6 h-6" />
            </motion.button>
            
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative w-full max-w-6xl h-[70vh] md:h-[85vh] bg-navy-card border border-electric-blue/30 rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(0,102,255,0.15)] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
                {/* Large Background Placeholder for Lightbox */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
                  <div className="absolute inset-8 border-2 border-dashed border-white/5 rounded-2xl pointer-events-none" />
                  
                  {selectedItem.type === 'video' ? (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-32 h-32 rounded-full bg-electric-blue/10 flex items-center justify-center border border-electric-blue/30"
                    >
                      <Play className="w-12 h-12 text-electric-blue ml-2" />
                    </motion.div>
                  ) : (
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-32 h-32 rounded-full bg-royal-blue/10 flex items-center justify-center border border-royal-blue/30"
                    >
                      <ImageIcon className="w-12 h-12 text-royal-blue" />
                    </motion.div>
                  )}
                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 inset-x-0 p-8 md:p-12 bg-gradient-to-t from-navy via-navy/80 to-transparent"
                >
                   <p className="text-bright-yellow font-sans font-bold tracking-widest uppercase mb-3 text-sm md:text-base">{selectedItem.category}</p>
                   <h2 className="text-4xl md:text-6xl font-display font-bold text-off-white mb-4">{selectedItem.title}</h2>
                   <p className="text-slate-400 font-sans max-w-2xl text-lg">
                     {selectedItem.type === 'video' 
                       ? 'A high-definition motion sequence exploring digital landscapes and energetic rhythms.'
                       : 'A high-resolution concept art piece capturing the essence of futuristic environments.'}
                   </p>
                </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
