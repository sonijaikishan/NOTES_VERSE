"use client";

import { motion } from "framer-motion";
import type { Module } from "@/data/modules";

export default function FloatingUIOverlays({ currentModule }: { currentModule: Module }) {
  const sections = [
    currentModule.section1,
    currentModule.section2,
    currentModule.section3,
    currentModule.section4
  ];

  return (
    <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-20 flex flex-col justify-evenly items-center px-6">
      {sections.map((section, idx) => {
        if (!section || !section.title) return null;
        
        return (
          <motion.div
            key={`${currentModule.id}-section-${idx}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            viewport={{ once: false, amount: 0.5, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-2xl bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 text-center shadow-2xl pointer-events-auto"
            style={{
              boxShadow: `0 0 40px -10px ${currentModule.themeColor}80`
            }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{ color: currentModule.themeColor }}>
              {section.title}
            </h2>
            {section.subtitle && (
              <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed">
                {section.subtitle}
              </p>
            )}
            
            {/* Show stats and features on the last section for demo purposes */}
            {idx === 2 && currentModule.features && (
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                {currentModule.features.map(feature => (
                  <span key={feature} className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-sm">
                    {feature}
                  </span>
                ))}
              </div>
            )}
            
            {idx === 3 && currentModule.stats && (
               <div className="mt-10 grid grid-cols-3 gap-6">
                 {currentModule.stats.map(stat => (
                   <div key={stat.label} className="flex flex-col items-center">
                     <span className="text-3xl font-bold text-white">{stat.val}</span>
                     <span className="text-sm text-white/50">{stat.label}</span>
                   </div>
                 ))}
               </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
