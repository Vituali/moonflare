"use client";

import { useEffect, useRef, useState } from "react";
import type { CameraPresetKey } from "@/lib/three/workstation/CameraLightingController";
import { WorkstationEngine, type RigMode } from "@/lib/three/workstation/WorkstationEngine";

export interface WorkstationSceneCopy {
  sceneLabel: string;
  statusSkinned: string;
  statusGlb: string;
  mountHint: string;
  camWide: string;
  camShoulder: string;
  camKeys: string;
  fallbackTitle: string;
  fallbackDesc: string;
  reducedMotionNote: string;
}

export function WorkstationScene({ copy }: { copy: WorkstationSceneCopy }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<WorkstationEngine | null>(null);

  const [preset, setPreset] = useState<CameraPresetKey>("wide");
  const [rigMode, setRigMode] = useState<RigMode>("skinned");
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion] = useState<boolean>(() =>
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let engine: WorkstationEngine | null = null;
    try {
      engine = new WorkstationEngine({
        canvas,
        container,
        reducedMotion,
        externalModelUrl: process.env.NEXT_PUBLIC_WORKSTATION_GLB_URL,
        onRigModeChange: (mode) => setRigMode(mode),
      });
      engineRef.current = engine;
    } catch {
      queueMicrotask(() => setWebglFailed(true));
    }

    return () => {
      engine?.dispose();
      engineRef.current = null;
    };
  }, [reducedMotion]);

  const handlePreset = (next: CameraPresetKey) => {
    setPreset(next);
    engineRef.current?.setCameraPreset(next);
  };

  const presets: Array<{ key: CameraPresetKey; label: string }> = [
    { key: "wide", label: copy.camWide },
    { key: "shoulder", label: copy.camShoulder },
    { key: "keys", label: copy.camKeys },
  ];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[460px] md:h-[560px] rounded border border-dark-outline-variant bg-dark-surface-low overflow-hidden tech-grid"
    >
      {/* Atmospheric Moonflare #E05A66 Rim Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(224, 90, 102, 0.18) 0%, rgba(17, 17, 21, 0) 62%)",
        }}
      />

      {webglFailed ? (
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-8 text-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-moonflare-red" />
          <h3 className="font-display text-xl text-dark-on-surface">{copy.fallbackTitle}</h3>
          <p className="font-body text-sm text-dark-on-surface-variant max-w-md">{copy.fallbackDesc}</p>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          id="dev-workstation-canvas"
          className="w-full h-full block"
          aria-label="Interactive 3D developer workstation scene"
        />
      )}

      {/* Top-Left Technical Rig Metadata */}
      <div className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 flex flex-col gap-1 bg-dark-surface/85 backdrop-blur-sm border border-dark-outline-variant rounded px-3.5 py-2.5 max-w-[calc(100%-2rem)]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-moonflare-red-bright shrink-0" />
          <span className="font-mono text-[11px] tracking-[0.08em] text-dark-on-surface uppercase">
            {copy.sceneLabel}
          </span>
        </div>
        <span
          id="rig-status"
          className="font-mono text-[11px] tracking-[0.05em] text-moonflare-red-bright truncate"
        >
          {rigMode === "glb" ? copy.statusGlb : copy.statusSkinned}
        </span>
        <span className="font-mono text-[11px] text-dark-on-surface-variant hidden sm:inline">
          {reducedMotion ? copy.reducedMotionNote : copy.mountHint}
        </span>
      </div>

      {/* Bottom-Right Camera Angle Controls */}
      {!webglFailed && (
        <div
          role="group"
          aria-label="Camera presets"
          className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 flex flex-wrap items-center gap-1.5 bg-dark-surface/90 backdrop-blur-sm border border-dark-outline-variant rounded p-1.5"
        >
          {presets.map((p) => {
            const active = preset === p.key;
            return (
              <button
                key={p.key}
                type="button"
                data-cam={p.key}
                aria-pressed={active}
                onClick={() => handlePreset(p.key)}
                className={`px-3 py-1.5 rounded font-mono text-[11px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  active
                    ? "bg-moonflare-red text-on-moonflare"
                    : "text-dark-on-surface-variant hover:text-dark-on-surface"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
