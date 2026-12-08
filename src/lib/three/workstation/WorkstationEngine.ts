import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { createSkinnedDeveloper, type SkinnedDeveloperRig } from "./createSkinnedDeveloper";
import { KeyboardController } from "./KeyboardController";
import { CharacterAnimator } from "./CharacterAnimator";
import { CameraLightingController, type CameraPresetKey } from "./CameraLightingController";

export type RigMode = "skinned" | "glb";

export interface WorkstationEngineOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  reducedMotion: boolean;
  externalModelUrl?: string;
  onRigModeChange?: (mode: RigMode) => void;
}

declare global {
  interface Window {
    __MOONFLARE_WORKSTATION__?: {
      getTelemetry: () => {
        rigMode: RigMode;
        skinnedMeshCount: number;
        boneCount: number;
        hasSkinIndexAndWeight: boolean;
        vertexCount: number;
        cameraPreset: CameraPresetKey;
        keyboard: ReturnType<KeyboardController["getDebugStats"]>;
        character: ReturnType<CharacterAnimator["getDebugStats"]>;
        isRunning: boolean;
      };
    };
  }
}

/**
 * Generates a lightweight procedural monitor screen texture (dark IDE + Moonflare accents)
 * without external image dependencies.
 */
function createMonitorCanvasTexture(variant: "code" | "telemetry"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0d0d12";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Top window chrome
    ctx.fillStyle = "#16161d";
    ctx.fillRect(0, 0, canvas.width, 26);
    ctx.fillStyle = "#e05a66";
    ctx.beginPath();
    ctx.arc(16, 13, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3f3f46";
    ctx.beginPath();
    ctx.arc(30, 13, 4, 0, Math.PI * 2);
    ctx.arc(44, 13, 4, 0, Math.PI * 2);
    ctx.fill();

    if (variant === "code") {
      const lines = [
        [0.14, 0.42, "#e05a66"],
        [0.2, 0.56, "#a1a1aa"],
        [0.2, 0.34, "#71717a"],
        [0.26, 0.48, "#f2848e"],
        [0.26, 0.62, "#a1a1aa"],
        [0.2, 0.3, "#71717a"],
        [0.14, 0.5, "#e05a66"],
        [0.2, 0.44, "#a1a1aa"],
        [0.26, 0.58, "#71717a"],
        [0.26, 0.36, "#f2848e"],
        [0.2, 0.46, "#a1a1aa"],
        [0.14, 0.28, "#71717a"],
      ] as const;

      lines.forEach(([xFrac, wFrac, color], i) => {
        ctx.fillStyle = color;
        ctx.fillRect(xFrac * canvas.width, 44 + i * 18, wFrac * canvas.width, 7);
      });
    } else {
      // System topology & telemetry bars
      ctx.strokeStyle = "#27272f";
      ctx.lineWidth = 1;
      for (let x = 24; x < canvas.width - 24; x += 44) {
        ctx.beginPath();
        ctx.moveTo(x, 42);
        ctx.lineTo(x, 260);
        ctx.stroke();
      }
      const heights = [64, 110, 88, 136, 98, 122, 76, 142];
      heights.forEach((h, i) => {
        const bx = 36 + i * 56;
        const by = 248 - h;
        ctx.fillStyle = "#1e1e26";
        ctx.fillRect(bx, by, 34, h);
        ctx.fillStyle = i % 3 === 0 ? "#e05a66" : "#52525b";
        ctx.fillRect(bx, by, 34, 4);
      });
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class WorkstationEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly container: HTMLElement;
  private readonly reducedMotion: boolean;
  private readonly onRigModeChange?: (mode: RigMode) => void;

  private readonly keyboard: KeyboardController;
  private readonly developer: SkinnedDeveloperRig;
  private readonly animator: CharacterAnimator;
  private readonly cameraLighting: CameraLightingController;
  private lastFrameTime = 0;

  private readonly disposables: Array<{ dispose: () => void }> = [];
  private externalGlbRoot: THREE.Object3D | null = null;
  private rigMode: RigMode = "skinned";
  private readonly externalModelUrl?: string;

  private rafId: number | null = null;
  private isVisible = true;
  private isTabVisible = true;
  private isDisposed = false;
  private intersectionObserver: IntersectionObserver | null = null;

  constructor(opts: WorkstationEngineOptions) {
    this.container = opts.container;
    this.reducedMotion = opts.reducedMotion;
    this.externalModelUrl = opts.externalModelUrl;
    this.onRigModeChange = opts.onRigModeChange;

    const isMobile = window.innerWidth < 768;

    this.renderer = new THREE.WebGLRenderer({
      canvas: opts.canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x09090b, 0.085);

    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.renderer.setSize(width, height, false);

    this.cameraLighting = new CameraLightingController(this.scene, width / height);
    this.buildStudioEnvironment();

    this.keyboard = new KeyboardController();
    this.scene.add(this.keyboard.group);

    this.developer = createSkinnedDeveloper();
    this.scene.add(this.developer.root);

    this.animator = new CharacterAnimator(this.developer, this.keyboard);

    this.tryLoadExternalGlb();
    this.bindEvents();
    this.exposeDebugHandle();

    if (this.reducedMotion) {
      this.keyboard.update(0.016);
      this.animator.update(0.016);
      this.cameraLighting.update(0.016);
      this.renderer.render(this.scene, this.cameraLighting.camera);
    } else {
      this.startLoop();
    }
  }

  private buildStudioEnvironment(): void {
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x16161d,
      roughness: 0.48,
      metalness: 0.32,
    });
    const deskPadMat = new THREE.MeshStandardMaterial({
      color: 0x0e0e13,
      roughness: 0.85,
      metalness: 0.05,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x1d1d25,
      roughness: 0.4,
      metalness: 0.55,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0f,
      roughness: 0.62,
      metalness: 0.22,
    });
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x111116,
      roughness: 0.4,
      metalness: 0.45,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xe05a66,
      emissive: 0xe05a66,
      emissiveIntensity: 0.9,
      roughness: 0.3,
    });

    const codeTex = createMonitorCanvasTexture("code");
    const telemetryTex = createMonitorCanvasTexture("telemetry");
    const screenLeftMat = new THREE.MeshStandardMaterial({
      map: codeTex,
      emissiveMap: codeTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.22,
    });
    const screenRightMat = new THREE.MeshStandardMaterial({
      map: telemetryTex,
      emissiveMap: telemetryTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.85,
      roughness: 0.22,
    });

    this.disposables.push(
      deskMat,
      deskPadMat,
      metalMat,
      floorMat,
      bezelMat,
      accentMat,
      codeTex,
      telemetryTex,
      screenLeftMat,
      screenRightMat
    );

    // Subtle reflective studio floor
    const floorGeo = new THREE.PlaneGeometry(14, 14);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    this.scene.add(floor);
    this.disposables.push(floorGeo);

    // Matte graphite desk slab + legs
    const deskTopGeo = new THREE.BoxGeometry(2.6, 0.06, 1.18);
    const deskTop = new THREE.Mesh(deskTopGeo, deskMat);
    deskTop.position.set(0, 0.665, -0.28);
    this.scene.add(deskTop);

    const padGeo = new THREE.BoxGeometry(1.18, 0.006, 0.48);
    const deskPad = new THREE.Mesh(padGeo, deskPadMat);
    deskPad.position.set(0.06, 0.698, -0.11);
    this.scene.add(deskPad);

    const legGeo = new THREE.BoxGeometry(0.06, 0.64, 0.92);
    const legL = new THREE.Mesh(legGeo, metalMat);
    legL.position.set(-1.18, 0.32, -0.28);
    const legR = new THREE.Mesh(legGeo, metalMat);
    legR.position.set(1.18, 0.32, -0.28);
    this.scene.add(legL, legR);

    // Subtle mouse on right side of desk mat
    const mouseGeo = new THREE.BoxGeometry(0.068, 0.026, 0.11);
    const mouse = new THREE.Mesh(mouseGeo, metalMat);
    mouse.position.set(0.52, 0.714, -0.11);
    this.scene.add(mouse);

    // Dual Angled Monitors on central articulated stand
    const monGroup = new THREE.Group();
    monGroup.position.set(0, 1.24, -0.74);

    const bezelGeo = new THREE.BoxGeometry(1.06, 0.6, 0.032);
    const screenGeo = new THREE.PlaneGeometry(1.0, 0.54);

    const monLeftGroup = new THREE.Group();
    monLeftGroup.position.set(-0.56, 0, 0.08);
    monLeftGroup.rotation.y = 0.18;
    const bezelL = new THREE.Mesh(bezelGeo, bezelMat);
    const screenL = new THREE.Mesh(screenGeo, screenLeftMat);
    screenL.position.z = 0.017;
    monLeftGroup.add(bezelL, screenL);

    const monRightGroup = new THREE.Group();
    monRightGroup.position.set(0.56, 0, 0.08);
    monRightGroup.rotation.y = -0.18;
    const bezelR = new THREE.Mesh(bezelGeo, bezelMat);
    const screenR = new THREE.Mesh(screenGeo, screenRightMat);
    screenR.position.z = 0.017;
    monRightGroup.add(bezelR, screenR);

    const standGeo = new THREE.CylinderGeometry(0.032, 0.048, 0.56, 16);
    const stand = new THREE.Mesh(standGeo, metalMat);
    stand.position.set(0, -0.28, -0.02);

    const ledStripGeo = new THREE.BoxGeometry(1.6, 0.01, 0.01);
    const ledStrip = new THREE.Mesh(ledStripGeo, accentMat);
    ledStrip.position.set(0, -0.54, -0.1);

    monGroup.add(monLeftGroup, monRightGroup, stand, ledStrip);
    this.scene.add(monGroup);

    // Ergonomic studio chair behind developer
    const chairGroup = new THREE.Group();
    chairGroup.position.set(0, 0, 0.54);
    const seatGeo = new THREE.BoxGeometry(0.46, 0.06, 0.44);
    const seat = new THREE.Mesh(seatGeo, deskPadMat);
    seat.position.set(0, 0.49, -0.04);

    const backrestGeo = new THREE.BoxGeometry(0.42, 0.58, 0.05);
    const backrest = new THREE.Mesh(backrestGeo, deskPadMat);
    backrest.position.set(0, 0.84, 0.17);
    backrest.rotation.x = -0.08;

    const chairPostGeo = new THREE.CylinderGeometry(0.03, 0.035, 0.46, 12);
    const chairPost = new THREE.Mesh(chairPostGeo, metalMat);
    chairPost.position.set(0, 0.24, -0.02);

    const chairBaseGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.04, 5);
    const chairBase = new THREE.Mesh(chairBaseGeo, metalMat);
    chairBase.position.set(0, 0.02, -0.02);

    chairGroup.add(seat, backrest, chairPost, chairBase);
    this.scene.add(chairGroup);

    this.disposables.push(
      deskTopGeo,
      padGeo,
      legGeo,
      mouseGeo,
      bezelGeo,
      screenGeo,
      standGeo,
      ledStripGeo,
      seatGeo,
      backrestGeo,
      chairPostGeo,
      chairBaseGeo
    );
  }

  /**
   * Optional GLTFLoader integration: mounts an external rigged .glb/.gltf when
   * externalModelUrl (e.g. NEXT_PUBLIC_WORKSTATION_GLB_URL=/models/developer-workstation.glb)
   * is configured. Avoids noisy 404 requests when running with the built-in SkinnedMesh rig.
   */
  private tryLoadExternalGlb(): void {
    const modelUrl = this.externalModelUrl?.trim();
    if (!modelUrl || this.isDisposed) return;

    const loader = new GLTFLoader();
    loader.load(
      modelUrl,
      (gltf) => {
        if (this.isDisposed) return;
        this.scene.remove(this.developer.root);
        this.externalGlbRoot = gltf.scene;
        this.scene.add(gltf.scene);
        this.animator.attachExternalGlb(gltf.scene, gltf.animations);
        this.rigMode = "glb";
        this.onRigModeChange?.("glb");
      },
      undefined,
      () => {
        // Keep procedural SkinnedMesh rig if external GLB fails to load
      }
    );
  }

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    const isMobile = window.innerWidth < 768;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    this.renderer.setSize(width, height, false);
    this.cameraLighting.resize(width / height);
    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.cameraLighting.camera);
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.reducedMotion) return;
    const rect = this.container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    this.cameraLighting.setPointer(nx, ny);
  };

  private handleScroll = (): void => {
    if (this.reducedMotion) return;
    const rect = this.container.getBoundingClientRect();
    const vh = Math.max(window.innerHeight, 1);
    const centerNorm = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
    this.cameraLighting.setScrollInfluence(centerNorm * 0.14);
  };

  private handleVisibilityChange = (): void => {
    this.isTabVisible = document.visibilityState === "visible";
    if (this.isTabVisible && this.isVisible && !this.reducedMotion) {
      this.lastFrameTime = performance.now();
      this.startLoop();
    } else {
      this.stopLoop();
    }
  };

  private bindEvents(): void {
    window.addEventListener("resize", this.handleResize, { passive: true });
    window.addEventListener("scroll", this.handleScroll, { passive: true });
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    this.container.addEventListener("pointermove", this.handlePointerMove, { passive: true });

    if (typeof IntersectionObserver !== "undefined") {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          this.isVisible = Boolean(entry?.isIntersecting);
          if (this.isVisible && this.isTabVisible && !this.reducedMotion) {
            this.lastFrameTime = performance.now();
            this.startLoop();
          } else {
            this.stopLoop();
          }
        },
        { rootMargin: "120px" }
      );
      this.intersectionObserver.observe(this.container);
    }
  }

  private startLoop(): void {
    if (this.rafId !== null || this.isDisposed || this.reducedMotion) return;
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      if (this.isDisposed || !this.isVisible || !this.isTabVisible) {
        this.rafId = null;
        return;
      }
      this.rafId = requestAnimationFrame(tick);
      const delta = Math.min(Math.max((now - this.lastFrameTime) / 1000, 0), 0.05);
      this.lastFrameTime = now;
      // Keyboard & Character run continuously on delta time, independent of scroll/mouse/camera
      this.keyboard.update(delta);
      this.animator.update(delta);
      this.cameraLighting.update(delta);
      this.renderer.render(this.scene, this.cameraLighting.camera);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public setCameraPreset(preset: CameraPresetKey): void {
    this.cameraLighting.setPreset(preset);
    if (this.reducedMotion) {
      this.cameraLighting.update(1);
      this.renderer.render(this.scene, this.cameraLighting.camera);
    }
  }

  private exposeDebugHandle(): void {
    window.__MOONFLARE_WORKSTATION__ = {
      getTelemetry: () => {
        let vertexCount = 0;
        let hasSkinAttrs = true;
        this.developer.skinnedMeshes.forEach((sm) => {
          const geo = sm.geometry;
          vertexCount += geo.attributes.position?.count ?? 0;
          if (!geo.attributes.skinIndex || !geo.attributes.skinWeight) {
            hasSkinAttrs = false;
          }
        });
        return {
          rigMode: this.rigMode,
          skinnedMeshCount: this.developer.skinnedMeshes.length,
          boneCount: this.developer.skeleton.bones.length,
          hasSkinIndexAndWeight: hasSkinAttrs && this.developer.skinnedMeshes.length > 0,
          vertexCount,
          cameraPreset: this.cameraLighting.getPreset(),
          keyboard: this.keyboard.getDebugStats(),
          character: this.animator.getDebugStats(),
          isRunning: this.rafId !== null,
        };
      },
    };
  }

  public dispose(): void {
    this.isDisposed = true;
    this.stopLoop();

    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    this.container.removeEventListener("pointermove", this.handlePointerMove);
    this.intersectionObserver?.disconnect();
    this.intersectionObserver = null;

    if (window.__MOONFLARE_WORKSTATION__) {
      delete window.__MOONFLARE_WORKSTATION__;
    }

    this.animator.dispose();
    this.keyboard.dispose();
    this.developer.dispose();

    if (this.externalGlbRoot) {
      this.externalGlbRoot.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          const mat = mesh.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose();
        }
      });
    }

    this.disposables.forEach((d) => d.dispose());
    this.disposables.length = 0;
    this.renderer.dispose();
  }
}
