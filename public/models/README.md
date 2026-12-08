# External 3D Workstation Model (Optional GLB Override)

The Moonflare 3D Developer Workstation (`src/lib/three/workstation/`) ships with a **genuine procedural `THREE.SkinnedMesh` human developer rig** (`createSkinnedDeveloper.ts`) featuring:

- `THREE.Skeleton` and anatomical `THREE.Bone` hierarchy (`Hips` → `Spine` → `Chest` → `Neck` → `Head`, plus `Left`/`Right` `Shoulder` → `UpperArm` → `Forearm` → `Wrist` → 5×2 articulated finger bones).
- Smooth `skinIndex` and `skinWeight` vertex attributes across torso, shoulders, elbows, wrists, and fingers.
- Real-time mechanical keyboard keycap actuation (`KeyboardController.ts`) synchronized with independent left/right hand finger movement.

## Replacing with a Photorealistic / Custom External `.glb`

`WorkstationEngine.ts` includes a built-in `GLTFLoader` mount point. To avoid unnecessary 404 requests when no external model is present, external loading is opt-in via environment variable:

1. Place your rigged `.glb` file at:
   ```text
   public/models/developer-workstation.glb
   ```
2. Set in `.env.local` (or your build environment):
   ```bash
   NEXT_PUBLIC_WORKSTATION_GLB_URL=/models/developer-workstation.glb
   ```

When configured, the scene automatically loads the `.glb` via `GLTFLoader`, swaps out the procedural `SkinnedMesh` character, and drives the external model via `THREE.AnimationMixer`.

### Required Asset Specification
- **Format**: Binary glTF 2.0 (`.glb`), Draco-free or standard mesh buffers (keep under ~3–5 MB for web performance).
- **Scale & Orientation**: 1 unit = 1 meter, seated developer facing `-Z` (toward the monitors), hips seated near `(0, 0.56, 0.48)`, wrists resting over keyboard area `(±0.15, 0.76, -0.11)`.
- **Skinning**: Standard glTF `SkinnedMesh` with normalized 4-bone vertex weights (`JOINTS_0`, `WEIGHTS_0`).
- **Animation Clip**: Include a looping `AnimationClip` named `typing` (or any default clip at index `0`) with continuous sitting typing motion, finger articulation, and subtle head/torso movement.
