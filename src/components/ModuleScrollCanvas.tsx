"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import type { Module } from "@/data/modules";

interface CanvasProps {
  currentModule: Module;
}

const TOTAL_FRAMES = 200;

export default function ModuleScrollCanvas({ currentModule }: CanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map progress (0 to 1) to frame index (0 to TOTAL_FRAMES - 1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  useEffect(() => {
    let active = true;
    const loadImages = async () => {
      setIsLoaded(false);
      const loadedImages: HTMLImageElement[] = [];

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = `${currentModule.folderPath}/${i}.jpg`;
        await new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve; // Continue even if load fails to prevent hangs
        });
        if (!active) return;
        loadedImages.push(img);
      }
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
    return () => {
      active = false;
    };
  }, [currentModule.folderPath]);

  // Handle Canvas Drawing and Resizing
  useEffect(() => {
    if (!isLoaded || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      // Handle resize
      if (canvas.width !== parent.clientWidth || canvas.height !== parent.clientHeight) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }

      const index = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.floor(frameIndex.get()))
      );
      
      const img = images[index];

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (img && img.complete && img.naturalWidth > 0) {
        // Calculate dynamic dimensions to cover screen proportionally (object-fit: cover or contain)
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="h-[500vh] relative w-full">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden bg-black/50 flex items-center justify-center">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        <canvas ref={canvasRef} className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
