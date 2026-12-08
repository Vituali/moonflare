import * as THREE from "three";

export interface HeroEngineOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  reducedMotion: boolean;
}

export class HeroEngine {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly container: HTMLElement;
  private readonly reducedMotion: boolean;
  private readonly group: THREE.Group;
  private readonly wireMesh: THREE.Mesh;
  private readonly coreMesh: THREE.Mesh;
  private readonly ring: THREE.Mesh;
  private lastFrameTime = 0;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private targetX = 0;
  private targetY = 0;
  private rafId: number | null = null;
  private isVisible = true;
  private isDisposed = false;
  private intersectionObserver: IntersectionObserver | null = null;

  constructor(opts: HeroEngineOptions) {
    this.container = opts.container;
    this.reducedMotion = opts.reducedMotion;

    const isMobile = window.innerWidth < 768;
    this.renderer = new THREE.WebGLRenderer({
      canvas: opts.canvas,
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));

    this.scene = new THREE.Scene();
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    this.camera.position.set(0, 0, 7);

    this.group = new THREE.Group();
    this.group.position.set(w < 1024 ? 0 : 1.9, 0.1, 0);
    this.scene.add(this.group);

    const icoGeo = new THREE.IcosahedronGeometry(1.85, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3f3f46,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    this.wireMesh = new THREE.Mesh(icoGeo, wireMat);
    this.group.add(this.wireMesh);

    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xe05a66,
      wireframe: true,
      transparent: true,
      opacity: 0.85,
    });
    this.coreMesh = new THREE.Mesh(coreGeo, coreMat);
    this.group.add(this.coreMesh);

    const ringGeo = new THREE.TorusGeometry(2.45, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe05a66,
      transparent: true,
      opacity: 0.42,
    });
    this.ring = new THREE.Mesh(ringGeo, ringMat);
    this.ring.rotation.x = Math.PI / 2.6;
    this.ring.rotation.y = Math.PI / 6;
    this.group.add(this.ring);

    this.disposables.push(icoGeo, wireMat, coreGeo, coreMat, ringGeo, ringMat);

    this.handleResize();
    window.addEventListener("resize", this.handleResize, { passive: true });
    if (!this.reducedMotion) {
      window.addEventListener("pointermove", this.handlePointerMove, { passive: true });
    }

    if (typeof IntersectionObserver !== "undefined") {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.isVisible = Boolean(entries[0]?.isIntersecting);
          if (this.isVisible && !this.reducedMotion) {
            this.startLoop();
          } else {
            this.stopLoop();
          }
        },
        { rootMargin: "100px" }
      );
      this.intersectionObserver.observe(this.container);
    }

    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.startLoop();
    }
  }

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const w = Math.max(this.container.clientWidth, 1);
    const h = Math.max(this.container.clientHeight, 1);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.group.position.x = w < 1024 ? 0 : 1.9;
    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    this.targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.45;
    this.targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.35;
  };

  private startLoop(): void {
    if (this.rafId !== null || this.isDisposed || this.reducedMotion) return;
    this.lastFrameTime = performance.now();
    const tick = (now: number) => {
      if (this.isDisposed || !this.isVisible) {
        this.rafId = null;
        return;
      }
      this.rafId = requestAnimationFrame(tick);
      const delta = Math.min(Math.max((now - this.lastFrameTime) / 1000, 0), 0.05);
      this.lastFrameTime = now;
      const scale = delta * 60;
      this.wireMesh.rotation.y += 0.0022 * scale;
      this.wireMesh.rotation.x += 0.001 * scale;
      this.coreMesh.rotation.y -= 0.0035 * scale;
      this.ring.rotation.z += 0.0015 * scale;

      const damp = 1 - Math.exp(-3.2 * delta);
      this.group.rotation.y += (this.targetX - this.group.rotation.y) * damp;
      this.group.rotation.x += (this.targetY - this.group.rotation.x) * damp;

      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public dispose(): void {
    this.isDisposed = true;
    this.stopLoop();
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("pointermove", this.handlePointerMove);
    this.intersectionObserver?.disconnect();
    this.disposables.forEach((d) => d.dispose());
    this.disposables.length = 0;
    this.renderer.dispose();
  }
}
