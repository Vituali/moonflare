import * as THREE from "three";

export type HandSide = "left" | "right";

export interface MechanicalKey {
  id: string;
  row: number;
  col: number;
  hand: HandSide;
  /** 0 = thumb, 1 = index, 2 = middle, 3 = ring, 4 = pinky */
  fingerIndex: number;
  mesh: THREE.Mesh;
  material: THREE.MeshStandardMaterial;
  restY: number;
  /** Current physical depression in meters (0 .. MAX_TRAVEL) */
  depth: number;
  targetDepth: number;
  velocity: number;
  localPosition: THREE.Vector3;
}

export interface HandStrikeState {
  keyId: string | null;
  fingerIndex: number;
  /** 0 = released, 1 = bottomed out */
  pressAmount: number;
  keyWorldPosition: THREE.Vector3;
  active: boolean;
}

interface KeySpec {
  id: string;
  widthUnits: number;
  hand: HandSide;
  fingerIndex: number;
}

const KEY_ROWS: KeySpec[][] = [
  [
    { id: "1", widthUnits: 1, hand: "left", fingerIndex: 4 },
    { id: "2", widthUnits: 1, hand: "left", fingerIndex: 3 },
    { id: "3", widthUnits: 1, hand: "left", fingerIndex: 2 },
    { id: "4", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "5", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "6", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "7", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "8", widthUnits: 1, hand: "right", fingerIndex: 2 },
    { id: "9", widthUnits: 1, hand: "right", fingerIndex: 3 },
    { id: "0", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "-", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "BS", widthUnits: 1.5, hand: "right", fingerIndex: 4 },
  ],
  [
    { id: "Q", widthUnits: 1, hand: "left", fingerIndex: 4 },
    { id: "W", widthUnits: 1, hand: "left", fingerIndex: 3 },
    { id: "E", widthUnits: 1, hand: "left", fingerIndex: 2 },
    { id: "R", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "T", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "Y", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "U", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "I", widthUnits: 1, hand: "right", fingerIndex: 2 },
    { id: "O", widthUnits: 1, hand: "right", fingerIndex: 3 },
    { id: "P", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "[", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "]", widthUnits: 1.3, hand: "right", fingerIndex: 4 },
  ],
  [
    { id: "A", widthUnits: 1, hand: "left", fingerIndex: 4 },
    { id: "S", widthUnits: 1, hand: "left", fingerIndex: 3 },
    { id: "D", widthUnits: 1, hand: "left", fingerIndex: 2 },
    { id: "F", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "G", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "H", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "J", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "K", widthUnits: 1, hand: "right", fingerIndex: 2 },
    { id: "L", widthUnits: 1, hand: "right", fingerIndex: 3 },
    { id: ";", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "ENTER", widthUnits: 2.1, hand: "right", fingerIndex: 4 },
  ],
  [
    { id: "Z", widthUnits: 1, hand: "left", fingerIndex: 4 },
    { id: "X", widthUnits: 1, hand: "left", fingerIndex: 3 },
    { id: "C", widthUnits: 1, hand: "left", fingerIndex: 2 },
    { id: "V", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "B", widthUnits: 1, hand: "left", fingerIndex: 1 },
    { id: "N", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: "M", widthUnits: 1, hand: "right", fingerIndex: 1 },
    { id: ",", widthUnits: 1, hand: "right", fingerIndex: 2 },
    { id: ".", widthUnits: 1, hand: "right", fingerIndex: 3 },
    { id: "/", widthUnits: 1, hand: "right", fingerIndex: 4 },
    { id: "RSHIFT", widthUnits: 1.8, hand: "right", fingerIndex: 4 },
  ],
];

// Independent natural coding patterns for left and right hands
const LEFT_SEQUENCES: string[][] = [
  ["C", "A", "S", "E", "T", "R", "A", "F", "E", "D", "R", "W"],
  ["F", "E", "A", "T", "S", "T", "A", "G", "E", "D", "C", "V"],
  ["W", "E", "B", "G", "A", "T", "E", "R", "S", "D", "F", "Q"],
  ["1", "2", "3", "R", "E", "A", "C", "T", "S", "E", "T", "G"],
];

const RIGHT_SEQUENCES: string[][] = [
  ["O", "N", "I", "P", "U", "L", "K", "J", "M", "H", "I", "O", "ENTER"],
  ["I", "N", "U", "M", "O", "L", "P", "K", "Y", "J", ".", ";", "ENTER"],
  ["H", "U", "N", "I", "K", "O", "M", "L", "P", "[", "]", "BS"],
  ["J", "K", "L", "I", "O", "U", "N", "M", "Y", "H", ",", "ENTER"],
];

/**
 * Deterministic PRNG so typing rhythm feels organic without Math.random() chaos.
 */
function createPrng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

interface HandScheduler {
  side: HandSide;
  sequences: string[][];
  seqIdx: number;
  stepIdx: number;
  timer: number;
  holdTimer: number;
  activeKeyId: string | null;
  burstRemaining: number;
  rng: () => number;
}

export class KeyboardController {
  public readonly group = new THREE.Group();
  public readonly keys = new Map<string, MechanicalKey>();

  private readonly maxTravel = 0.011;
  private readonly keyPitch = 0.056;
  private readonly rowPitch = 0.056;
  private readonly baseKeyColor = new THREE.Color(0x23232c);
  private readonly accentKeyColor = new THREE.Color(0xe05a66);
  private readonly emissiveOff = new THREE.Color(0x000000);
  private readonly emissivePressed = new THREE.Color(0xe05a66);

  private readonly leftScheduler: HandScheduler;
  private readonly rightScheduler: HandScheduler;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private totalKeystrokes = 0;
  private spacebarCooldown = 0.9;
  private spacebarHold = 0;

  constructor() {
    this.group.name = "MechanicalKeyboard";
    this.group.position.set(0, 0.695, -0.11);
    // Subtle ergonomic typing angle toward developer
    this.group.rotation.x = 0.07;

    this.buildChassis();
    this.buildKeys();

    this.leftScheduler = {
      side: "left",
      sequences: LEFT_SEQUENCES,
      seqIdx: 0,
      stepIdx: 0,
      timer: 0.08,
      holdTimer: 0,
      activeKeyId: null,
      burstRemaining: 6,
      rng: createPrng(1337),
    };

    this.rightScheduler = {
      side: "right",
      sequences: RIGHT_SEQUENCES,
      seqIdx: 0,
      stepIdx: 0,
      timer: 0.16,
      holdTimer: 0,
      activeKeyId: null,
      burstRemaining: 7,
      rng: createPrng(9001),
    };
  }

  private buildChassis(): void {
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x15151b,
      roughness: 0.45,
      metalness: 0.48,
    });
    const plateMat = new THREE.MeshStandardMaterial({
      color: 0x0e0e13,
      roughness: 0.6,
      metalness: 0.3,
    });
    const underglowMat = new THREE.MeshStandardMaterial({
      color: 0xe05a66,
      emissive: 0xe05a66,
      emissiveIntensity: 1.05,
      roughness: 0.35,
    });
    this.disposables.push(chassisMat, plateMat, underglowMat);

    const chassisGeo = new THREE.BoxGeometry(0.79, 0.028, 0.31);
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    chassis.position.set(0, 0.014, 0);
    chassis.castShadow = true;
    chassis.receiveShadow = true;

    const plateGeo = new THREE.BoxGeometry(0.75, 0.008, 0.275);
    const plate = new THREE.Mesh(plateGeo, plateMat);
    plate.position.set(0, 0.029, 0);

    // Subtle Moonflare crimson underglow diffuser strip around the chassis rim
    const glowGeo = new THREE.BoxGeometry(0.76, 0.006, 0.285);
    const glow = new THREE.Mesh(glowGeo, underglowMat);
    glow.position.set(0, 0.004, 0);

    this.disposables.push(chassisGeo, plateGeo, glowGeo);
    this.group.add(chassis, plate, glow);
  }

  private buildKeys(): void {
    const startZ = -0.105;
    const baseY = 0.041;
    const rowStaggers = [0, 0.014, 0.022, 0.032];

    KEY_ROWS.forEach((rowSpecs, rowIdx) => {
      let cursorX = -0.345 + rowStaggers[rowIdx];
      const z = startZ + rowIdx * this.rowPitch;

      rowSpecs.forEach((spec, colIdx) => {
        const keyWidth = spec.widthUnits * this.keyPitch - 0.007;
        const keyDepth = this.rowPitch - 0.008;
        const centerX = cursorX + keyWidth * 0.5;
        cursorX += spec.widthUnits * this.keyPitch;

        const isAccent = spec.id === "ENTER";
        this.addKey({
          id: spec.id,
          row: rowIdx,
          col: colIdx,
          hand: spec.hand,
          fingerIndex: spec.fingerIndex,
          x: centerX,
          y: baseY,
          z,
          width: keyWidth,
          depthSize: keyDepth,
          isAccent,
        });
      });
    });

    // Dedicated mechanical Spacebar on row 4
    this.addKey({
      id: "SPACE",
      row: 4,
      col: 4,
      hand: "right",
      fingerIndex: 0,
      x: -0.01,
      y: baseY,
      z: startZ + 4 * this.rowPitch - 0.002,
      width: 0.31,
      depthSize: this.rowPitch - 0.009,
      isAccent: false,
    });
  }

  private addKey(opts: {
    id: string;
    row: number;
    col: number;
    hand: HandSide;
    fingerIndex: number;
    x: number;
    y: number;
    z: number;
    width: number;
    depthSize: number;
    isAccent: boolean;
  }): void {
    const geo = new THREE.BoxGeometry(opts.width, 0.017, opts.depthSize);
    const mat = new THREE.MeshStandardMaterial({
      color: opts.isAccent ? this.accentKeyColor : this.baseKeyColor,
      emissive: this.emissiveOff.clone(),
      emissiveIntensity: 0,
      roughness: 0.42,
      metalness: 0.18,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = `Key_${opts.id}`;
    mesh.position.set(opts.x, opts.y, opts.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);

    this.disposables.push(geo, mat);

    this.keys.set(opts.id, {
      id: opts.id,
      row: opts.row,
      col: opts.col,
      hand: opts.hand,
      fingerIndex: opts.fingerIndex,
      mesh,
      material: mat,
      restY: opts.y,
      depth: 0,
      targetDepth: 0,
      velocity: 0,
      localPosition: new THREE.Vector3(opts.x, opts.y, opts.z),
    });
  }

  public pressKey(keyId: string, intensity = 1): void {
    const key = this.keys.get(keyId);
    if (!key) return;
    key.targetDepth = this.maxTravel * Math.min(Math.max(intensity, 0.35), 1);
    this.totalKeystrokes += 1;
  }

  public releaseKey(keyId: string): void {
    const key = this.keys.get(keyId);
    if (!key) return;
    key.targetDepth = 0;
  }

  public getKeyWorldPosition(keyId: string, target = new THREE.Vector3()): THREE.Vector3 {
    const key = this.keys.get(keyId);
    if (!key) return target.set(0, 0.73, -0.11);
    this.group.updateWorldMatrix(true, false);
    target.copy(key.localPosition);
    return this.group.localToWorld(target);
  }

  private stepScheduler(sched: HandScheduler, delta: number): void {
    if (sched.activeKeyId) {
      sched.holdTimer -= delta;
      if (sched.holdTimer <= 0) {
        this.releaseKey(sched.activeKeyId);
        sched.activeKeyId = null;
      }
    }

    sched.timer -= delta;
    if (sched.timer > 0) return;

    const seq = sched.sequences[sched.seqIdx];
    const nextKeyId = seq[sched.stepIdx];
    sched.stepIdx += 1;
    if (sched.stepIdx >= seq.length) {
      sched.stepIdx = 0;
      sched.seqIdx = (sched.seqIdx + 1) % sched.sequences.length;
    }

    if (sched.activeKeyId) {
      this.releaseKey(sched.activeKeyId);
    }

    this.pressKey(nextKeyId, 0.85 + sched.rng() * 0.15);
    sched.activeKeyId = nextKeyId;
    sched.holdTimer = 0.055 + sched.rng() * 0.05;

    sched.burstRemaining -= 1;
    if (sched.burstRemaining <= 0) {
      // Natural micro-pause between typing bursts (thinking / reading code)
      sched.burstRemaining = 4 + Math.floor(sched.rng() * 7);
      sched.timer = 0.24 + sched.rng() * 0.32;
    } else {
      // Organic inter-key cadence (different per hand)
      const baseCadence = sched.side === "left" ? 0.095 : 0.11;
      sched.timer = baseCadence + sched.rng() * 0.085;
    }
  }

  public update(delta: number): void {
    // 1. Advance independent left & right hand typing schedulers
    this.stepScheduler(this.leftScheduler, delta);
    this.stepScheduler(this.rightScheduler, delta);

    // 2. Natural spacebar taps with right thumb
    if (this.spacebarHold > 0) {
      this.spacebarHold -= delta;
      if (this.spacebarHold <= 0) {
        this.releaseKey("SPACE");
      }
    } else {
      this.spacebarCooldown -= delta;
      if (this.spacebarCooldown <= 0) {
        this.pressKey("SPACE", 0.95);
        this.spacebarHold = 0.075;
        this.spacebarCooldown = 0.72 + (this.totalKeystrokes % 5) * 0.14;
      }
    }

    // 3. Physical spring-damper keycap motion + subtle emissive response
    const stiffness = 420;
    const damping = 32;

    this.keys.forEach((key) => {
      const accel = (key.targetDepth - key.depth) * stiffness - key.velocity * damping;
      key.velocity += accel * delta;
      key.depth = Math.max(0, Math.min(this.maxTravel * 1.15, key.depth + key.velocity * delta));

      key.mesh.position.y = key.restY - key.depth;

      const normalized = Math.min(1, key.depth / this.maxTravel);
      if (normalized > 0.02) {
        key.material.emissive.copy(this.emissivePressed);
        key.material.emissiveIntensity = normalized * 0.65;
      } else if (key.material.emissiveIntensity > 0) {
        key.material.emissiveIntensity = 0;
      }
    });
  }

  public getHandStrikeState(side: HandSide, out = new THREE.Vector3()): HandStrikeState {
    // Check spacebar for right thumb first if pressed
    if (side === "right") {
      const spaceKey = this.keys.get("SPACE");
      if (spaceKey && spaceKey.depth > 0.0015) {
        return {
          keyId: "SPACE",
          fingerIndex: 0,
          pressAmount: Math.min(1, spaceKey.depth / this.maxTravel),
          keyWorldPosition: this.getKeyWorldPosition("SPACE", out),
          active: true,
        };
      }
    }

    const sched = side === "left" ? this.leftScheduler : this.rightScheduler;
    const activeId = sched.activeKeyId;
    if (activeId) {
      const key = this.keys.get(activeId);
      if (key) {
        return {
          keyId: activeId,
          fingerIndex: key.fingerIndex,
          pressAmount: Math.min(1, key.depth / this.maxTravel),
          keyWorldPosition: this.getKeyWorldPosition(activeId, out),
          active: true,
        };
      }
    }

    // Fall back to most depressed key on that side (during spring return)
    let bestKey: MechanicalKey | null = null;
    this.keys.forEach((k) => {
      if (k.hand === side && k.depth > 0.001) {
        if (!bestKey || k.depth > bestKey.depth) {
          bestKey = k;
        }
      }
    });

    if (bestKey) {
      const bk = bestKey as MechanicalKey;
      return {
        keyId: bk.id,
        fingerIndex: bk.fingerIndex,
        pressAmount: Math.min(1, bk.depth / this.maxTravel),
        keyWorldPosition: this.getKeyWorldPosition(bk.id, out),
        active: false,
      };
    }

    const homeKey = side === "left" ? "F" : "J";
    return {
      keyId: homeKey,
      fingerIndex: 1,
      pressAmount: 0,
      keyWorldPosition: this.getKeyWorldPosition(homeKey, out),
      active: false,
    };
  }

  public getDebugStats() {
    let depressedCount = 0;
    let maxCurrentDepth = 0;
    const depressedKeys: string[] = [];
    this.keys.forEach((k) => {
      if (k.depth > 0.0015) {
        depressedCount += 1;
        depressedKeys.push(k.id);
      }
      if (k.depth > maxCurrentDepth) {
        maxCurrentDepth = k.depth;
      }
    });
    return {
      totalKeys: this.keys.size,
      totalKeystrokes: this.totalKeystrokes,
      depressedCount,
      depressedKeys,
      maxCurrentDepth: Number(maxCurrentDepth.toFixed(5)),
    };
  }

  public dispose(): void {
    this.disposables.forEach((d) => d.dispose());
    this.disposables.length = 0;
    this.keys.clear();
  }
}
