"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { modules } from "@/data/modules";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ModuleScrollCanvas from "@/components/ModuleScrollCanvas";
import FloatingUIOverlays from "@/components/FloatingUIOverlays";

export default function Home() {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const currentModule = modules[currentModuleIndex];

  return (
    <div className="min-h-screen font-[family-name:var(--font-jakarta)] bg-black text-white selection:bg-nebula-purple selection:text-white">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentModule.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="relative w-full"
          style={{ background: currentModule.gradient }}
        >
          {/* A container to provide relative positioning to the scroll canvas and absolute overlays */}
          <div className="relative w-full">
            <ModuleScrollCanvas currentModule={currentModule} />
            <FloatingUIOverlays currentModule={currentModule} />
          </div>

          {/* Pricing & CTA Section after the 500vh scrollytelling ends */}
          <div className="py-32 px-6 flex flex-col items-center justify-center min-h-screen relative z-10 bg-black/60 backdrop-blur-2xl">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl text-center"
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{ color: currentModule.themeColor }}>
                Ready to explore {currentModule.name}?
              </h2>
              <p className="text-2xl text-white/70 mb-12">
                Join thousands of intergalactic thinkers. Start for {currentModule.price}.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button
                  className="px-8 py-4 rounded-full text-xl font-bold bg-white text-black hover:scale-105 transition-transform"
                  style={{ boxShadow: `0 0 30px ${currentModule.themeColor}80` }}
                >
                  Start your journey
                </button>
                <button className="px-8 py-4 rounded-full text-xl font-bold border border-white/20 hover:bg-white/10 transition-colors">
                  View full specs
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Module Switcher */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-2 p-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/10">
        {modules.map((mod, idx) => (
          <button
            key={mod.id}
            onClick={() => setCurrentModuleIndex(idx)}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all ${
              idx === currentModuleIndex 
                ? "bg-white text-black shadow-lg" 
                : "text-white/60 hover:text-white hover:bg-white/10"
            }`}
          >
            {mod.name}
          </button>
        ))}
      </div>

      <Footer />
    </div>
  );
}
