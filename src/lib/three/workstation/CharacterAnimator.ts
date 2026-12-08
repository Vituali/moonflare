import * as THREE from "three";
import type { SkinnedDeveloperRig, ArmBones } from "./createSkinnedDeveloper";
import type { KeyboardController, HandSide } from "./KeyboardController";

export class CharacterAnimator {
  private readonly rig: SkinnedDeveloperRig;
  private readonly keyboard: KeyboardController;
  private mixer: THREE.AnimationMixer;
  private usingExternalGlb = false;

  private elapsed = 0;
  private readonly leftTarget = new THREE.Vector3(-0.14, 0.73, -0.11);
  private readonly rightTarget = new THREE.Vector3(0.14, 0.73, -0.11);
  private readonly tempVec = new THREE.Vector3();

  // Per-finger smoothed curl values [0..1]
  private readonly leftFingerCurl = [0, 0, 0, 0, 0];
  private readonly rightFingerCurl = [0, 0, 0, 0, 0];

  constructor(rig: SkinnedDeveloperRig, keyboard: KeyboardController) {
    this.rig = rig;
    this.keyboard = keyboard;
    this.mixer = new THREE.AnimationMixer(rig.root);
    this.setupIdleBreathingClip();
  }

  /**
   * Uses THREE.AnimationMixer for deterministic idle breathing & subtle posture sway
   * on Spine/Chest while procedural controllers drive head gaze, arm targeting, and finger actuation.
   */
  private setupIdleBreathingClip(): void {
    const times = [0, 1.8, 3.6];
    const spineBreath = new THREE.NumberKeyframeTrack("Spine.rotation[x]", times, [-0.03, 0.015, -0.03]);
    const chestBreath = new THREE.NumberKeyframeTrack("Chest.rotation[x]", times, [0.02, -0.025, 0.02]);
    const spineSway = new THREE.NumberKeyframeTrack("Spine.rotation[z]", [0, 2.4, 4.8], [-0.014, 0.016, -0.014]);

    const clip = new THREE.AnimationClip("workstation_idle_breathing", 4.8, [
      spineBreath,
      chestBreath,
      spineSway,
    ]);
    const action = this.mixer.clipAction(clip);
    action.setLoop(THREE.LoopRepeat, Infinity);
    action.play();
  }

  public attachExternalGlb(gltfScene: THREE.Object3D, animations: THREE.AnimationClip[]): void {
    this.mixer.stopAllAction();
    this.mixer = new THREE.AnimationMixer(gltfScene);
    const clip = THREE.AnimationClip.findByName(animations, "typing") || animations[0];
    if (clip) {
      const action = this.mixer.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.play();
    }
    this.usingExternalGlb = true;
  }

  public update(delta: number): void {
    this.elapsed += delta;
    this.mixer.update(delta);

    if (this.usingExternalGlb) return;

    this.updateHeadAndTorso(delta);
    this.updateHandAndFingers("left", this.rig.bones.left, this.leftTarget, this.leftFingerCurl, delta);
    this.updateHandAndFingers("right", this.rig.bones.right, this.rightTarget, this.rightFingerCurl, delta);
  }

  private updateHeadAndTorso(delta: number): void {
    const { neck, head } = this.rig.bones;

    // Natural dual-monitor gaze scan (left monitor -> right monitor -> brief keyboard glance)
    const monitorCycle = Math.sin(this.elapsed * 0.55) * 0.22 + Math.sin(this.elapsed * 0.21) * 0.1;
    const glanceDown = Math.pow(Math.max(0, Math.sin(this.elapsed * 0.38 - 0.9)), 6) * 0.24;
    const targetHeadYaw = monitorCycle;
    const targetHeadPitch = -0.06 - glanceDown + Math.sin(this.elapsed * 1.1) * 0.025;
    const targetHeadRoll = Math.sin(this.elapsed * 0.43) * 0.04;

    const damp = 1 - Math.exp(-5.5 * delta);
    neck.rotation.y += (targetHeadYaw * 0.42 - neck.rotation.y) * damp;
    neck.rotation.x += (targetHeadPitch * 0.38 - neck.rotation.x) * damp;
    head.rotation.y += (targetHeadYaw * 0.58 - head.rotation.y) * damp;
    head.rotation.x += (targetHeadPitch * 0.62 - head.rotation.x) * damp;
    head.rotation.z += (targetHeadRoll - head.rotation.z) * damp;
  }

  private updateHandAndFingers(
    side: HandSide,
    arm: ArmBones,
    smoothedTarget: THREE.Vector3,
    fingerCurls: number[],
    delta: number
  ): void {
    const strike = this.keyboard.getHandStrikeState(side, this.tempVec);
    const moveDamp = 1 - Math.exp(-16 * delta);
    smoothedTarget.lerp(strike.keyWorldPosition, moveDamp);

    const sideSign = side === "left" ? -1 : 1;
    const homeX = side === "left" ? -0.15 : 0.15;
    const homeZ = -0.11;

    // Offset from home position determines shoulder/forearm/wrist targeting over the active key
    const dx = THREE.MathUtils.clamp(smoothedTarget.x - homeX, -0.22, 0.22);
    const dz = THREE.MathUtils.clamp(smoothedTarget.z - homeZ, -0.12, 0.12);

    // Shoulder subtle abduction/reach
    const targetShoulderZ = -dx * 0.18;
    const targetUpperArmX = -dz * 0.55;
    const targetUpperArmY = -dx * 0.42;

    // Forearm subtle typing bounce + lateral sweep
    const targetForearmX = -strike.pressAmount * 0.075 - dz * 0.28;
    const targetForearmY = -dx * 0.62;

    // Wrist pitch & yaw aligned with active key
    const targetWristX = -0.04 - strike.pressAmount * 0.14 - dz * 0.22;
    const targetWristY = -dx * 0.45;
    const targetWristZ = sideSign * 0.04 + dx * 0.15;

    const armDamp = 1 - Math.exp(-14 * delta);
    arm.shoulder.rotation.z += (targetShoulderZ - arm.shoulder.rotation.z) * armDamp;
    arm.upperArm.rotation.x += (targetUpperArmX - arm.upperArm.rotation.x) * armDamp;
    arm.upperArm.rotation.y += (targetUpperArmY - arm.upperArm.rotation.y) * armDamp;
    arm.forearm.rotation.x += (targetForearmX - arm.forearm.rotation.x) * armDamp;
    arm.forearm.rotation.y += (targetForearmY - arm.forearm.rotation.y) * armDamp;
    arm.wrist.rotation.x += (targetWristX - arm.wrist.rotation.x) * armDamp;
    arm.wrist.rotation.y += (targetWristY - arm.wrist.rotation.y) * armDamp;
    arm.wrist.rotation.z += (targetWristZ - arm.wrist.rotation.z) * armDamp;

    // Individual finger articulation synchronized with the pressed key
    const fingerDamp = 1 - Math.exp(-26 * delta);
    arm.fingers.forEach((fp, idx) => {
      const isStriking = strike.fingerIndex === idx && strike.pressAmount > 0.04;
      const desiredCurl = isStriking ? strike.pressAmount : 0;
      fingerCurls[idx] += (desiredCurl - fingerCurls[idx]) * fingerDamp;

      // Subtle micro-hover on resting fingers so hands never look frozen
      const hover = Math.sin(this.elapsed * 3.1 + idx * 1.3 + (side === "left" ? 0 : 2.1)) * 0.03;

      if (idx === 0) {
        // Thumb presses downward/inward on spacebar
        fp.proximal.rotation.x = fp.restProximalX - fingerCurls[idx] * 0.55 + hover;
        fp.distal.rotation.x = fp.restDistalX - fingerCurls[idx] * 0.35;
      } else {
        // Proximal knuckle dips down toward keycap; distal curls naturally
        fp.proximal.rotation.x = fp.restProximalX - fingerCurls[idx] * 0.68 + hover;
        fp.distal.rotation.x = fp.restDistalX - fingerCurls[idx] * 0.42;
      }
    });
  }

  public getDebugStats() {
    return {
      usingExternalGlb: this.usingExternalGlb,
      leftFingerCurls: this.leftFingerCurl.map((v) => Number(v.toFixed(3))),
      rightFingerCurls: this.rightFingerCurl.map((v) => Number(v.toFixed(3))),
      headRotationY: Number(this.rig.bones.head.rotation.y.toFixed(3)),
    };
  }

  public dispose(): void {
    this.mixer.stopAllAction();
  }
}
