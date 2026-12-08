"use client";

import { useEffect, useRef, useState } from "react";
import { HeroEngine } from "@/lib/three/HeroEngine";

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let engine: HeroEngine | null = null;
    try {
      engine = new HeroEngine({ canvas, container, reducedMotion });
    } catch {
      queueMicrotask(() => setWebglFailed(true));
    }

    return () => {
      engine?.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
      {!webglFailed && <canvas ref={canvasRef} id="hero-canvas" className="w-full h-full block" />}
    </div>
  );
}
