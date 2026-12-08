import * as THREE from "three";

export type CameraPresetKey = "wide" | "shoulder" | "keys";

interface CameraPreset {
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

const PRESETS: Record<CameraPresetKey, CameraPreset> = {
  wide: {
    pos: new THREE.Vector3(2.55, 2.05, 3.35),
    look: new THREE.Vector3(0, 0.85, -0.18),
  },
  shoulder: {
    pos: new THREE.Vector3(-1.35, 1.62, 1.85),
    look: new THREE.Vector3(0.06, 0.96, -0.68),
  },
  keys: {
    pos: new THREE.Vector3(0.82, 1.18, 0.95),
    look: new THREE.Vector3(0, 0.74, -0.1),
  },
};

export class CameraLightingController {
  public readonly camera: THREE.PerspectiveCamera;
  private readonly moonflareRim: THREE.PointLight;
  private readonly screenGlow: THREE.PointLight;
  private readonly keyFill: THREE.DirectionalLight;
  private readonly ambient: THREE.AmbientLight;
  private readonly underDeskFill: THREE.PointLight;

  private activePreset: CameraPresetKey = "wide";
  private readonly currentLook = PRESETS.wide.look.clone();
  private readonly targetPos = PRESETS.wide.pos.clone();
  private pointerX = 0;
  private pointerY = 0;
  private scrollOffset = 0;
  private phase = 0;

  constructor(scene: THREE.Scene, aspect: number) {
    this.camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 60);
    this.camera.position.copy(PRESETS.wide.pos);
    this.camera.lookAt(PRESETS.wide.look);

    // Cinematic dark-studio lighting rig with Moonflare crimson (#E05A66) rim & screen glow
    this.ambient = new THREE.AmbientLight(0x27272f, 1.35);
    scene.add(this.ambient);

    this.moonflareRim = new THREE.PointLight(0xe05a66, 5.2, 11, 1.6);
    this.moonflareRim.position.set(-2.1, 2.45, -1.65);
    scene.add(this.moonflareRim);

    this.screenGlow = new THREE.PointLight(0xe05a66, 2.4, 5.5, 1.8);
    this.screenGlow.position.set(0, 1.32, -0.62);
    scene.add(this.screenGlow);

    this.underDeskFill = new THREE.PointLight(0x3f3f52, 1.4, 4.5, 1.8);
    this.underDeskFill.position.set(0.6, 0.95, 0.85);
    scene.add(this.underDeskFill);

    this.keyFill = new THREE.DirectionalLight(0xe4e4ea, 1.15);
    this.keyFill.position.set(2.8, 4.2, 2.6);
    scene.add(this.keyFill);
  }

  public setPreset(preset: CameraPresetKey): void {
    if (PRESETS[preset]) {
      this.activePreset = preset;
    }
  }

  public getPreset(): CameraPresetKey {
    return this.activePreset;
  }

  public setPointer(normX: number, normY: number): void {
    this.pointerX = THREE.MathUtils.clamp(normX, -0.5, 0.5) * 0.28;
    this.pointerY = THREE.MathUtils.clamp(normY, -0.5, 0.5) * 0.16;
  }

  public setScrollInfluence(normalizedScroll: number): void {
    this.scrollOffset = THREE.MathUtils.clamp(normalizedScroll, -0.18, 0.18);
  }

  public resize(aspect: number): void {
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
  }

  public update(delta: number): void {
    this.phase += delta;

    // Subtle atmospheric lighting pulse (Moonflare crimson rim & monitor glow)
    this.moonflareRim.intensity = 4.9 + Math.sin(this.phase * 1.9) * 0.45;
    this.screenGlow.intensity = 2.3 + Math.sin(this.phase * 3.4) * 0.18;

    const preset = PRESETS[this.activePreset];
    this.targetPos.set(
      preset.pos.x + this.pointerX,
      preset.pos.y - this.pointerY + this.scrollOffset,
      preset.pos.z
    );

    const damp = 1 - Math.exp(-5.2 * delta);
    this.camera.position.lerp(this.targetPos, damp);
    this.currentLook.lerp(preset.look, damp);
    this.camera.lookAt(this.currentLook);
  }
}
