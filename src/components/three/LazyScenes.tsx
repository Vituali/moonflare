"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { WorkstationSceneCopy } from "./WorkstationScene";

export const LazyHeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

const DynamicWorkstationScene = dynamic(
  () => import("./WorkstationScene").then((m) => m.WorkstationScene),
  {
    ssr: false,
    loading: () => (
      <div className="relative w-full h-[460px] md:h-[560px] rounded border border-dark-outline-variant bg-dark-surface-low tech-grid flex items-center justify-center">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-dark-on-surface-variant">
          Initializing 3D Workstation…
        </span>
      </div>
    ),
  }
);

/**
 * Defers loading the Three.js Workstation bundle until the section approaches the viewport.
 */
export function LazyWorkstationScene({ copy }: { copy: WorkstationSceneCopy }) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holderRef}>
      {shouldMount ? (
        <DynamicWorkstationScene copy={copy} />
      ) : (
        <div className="relative w-full h-[460px] md:h-[560px] rounded border border-dark-outline-variant bg-dark-surface-low tech-grid flex items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-dark-on-surface-variant">
            {copy.sceneLabel}
          </span>
        </div>
      )}
    </div>
  );
}
