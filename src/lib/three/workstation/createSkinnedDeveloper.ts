import * as THREE from "three";

export interface FingerBonePair {
  proximal: THREE.Bone;
  distal: THREE.Bone;
  restProximalX: number;
  restDistalX: number;
}

export interface ArmBones {
  shoulder: THREE.Bone;
  upperArm: THREE.Bone;
  forearm: THREE.Bone;
  wrist: THREE.Bone;
  /** Indexed 0=thumb, 1=index, 2=middle, 3=ring, 4=pinky */
  fingers: FingerBonePair[];
}

export interface SkinnedDeveloperRig {
  root: THREE.Group;
  skeleton: THREE.Skeleton;
  skinnedMeshes: THREE.SkinnedMesh[];
  bones: {
    hips: THREE.Bone;
    spine: THREE.Bone;
    chest: THREE.Bone;
    neck: THREE.Bone;
    head: THREE.Bone;
    left: ArmBones;
    right: ArmBones;
  };
  dispose: () => void;
}

interface TubeSegment {
  start: THREE.Vector3;
  end: THREE.Vector3;
  rStart: number;
  rEnd: number;
  boneA: number;
  boneB: number;
  blendStart?: number;
  blendEnd?: number;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Generates a continuous multi-ring lofted mesh along a chain of bone segments
 * with genuine smooth skinIndex & skinWeight blending across every joint.
 */
function buildSkinnedChainGeometry(
  segments: TubeSegment[],
  radialSegments: number,
  ringsPerSegment: number,
  capStart = true,
  capEnd = true
): THREE.BufferGeometry {
  const positions: number[] = [];
  const skinIndices: number[] = [];
  const skinWeights: number[] = [];
  const indices: number[] = [];

  const ringCountPerSeg = ringsPerSegment;
  const ringStarts: number[] = [];

  const pushVertex = (
    pos: THREE.Vector3,
    b0: number,
    w0: number,
    b1: number,
    w1: number
  ) => {
    const sum = w0 + w1 || 1;
    positions.push(pos.x, pos.y, pos.z);
    skinIndices.push(b0, b1, 0, 0);
    skinWeights.push(w0 / sum, w1 / sum, 0, 0);
  };

  let prevTangent = new THREE.Vector3(0, 1, 0);
  let refNormal = new THREE.Vector3(1, 0, 0);

  segments.forEach((seg, segIdx) => {
    const dir = new THREE.Vector3().subVectors(seg.end, seg.start);
    const len = dir.length();
    const tangent = len > 1e-5 ? dir.clone().divideScalar(len) : prevTangent.clone();

    if (segIdx === 0) {
      const up = Math.abs(tangent.y) > 0.9 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
      refNormal = new THREE.Vector3().crossVectors(tangent, up).normalize();
    } else {
      // Parallel transport frame to prevent twisting across elbow/wrist bends
      const axis = new THREE.Vector3().crossVectors(prevTangent, tangent);
      const axisLen = axis.length();
      if (axisLen > 1e-4) {
        const angle = Math.acos(Math.max(-1, Math.min(1, prevTangent.dot(tangent))));
        refNormal.applyAxisAngle(axis.normalize(), angle).normalize();
      }
    }
    prevTangent = tangent;
    const binormal = new THREE.Vector3().crossVectors(tangent, refNormal).normalize();

    const startRing = segIdx === 0 ? 0 : 1;
    const bStart = seg.blendStart ?? 0.28;
    const bEnd = seg.blendEnd ?? 0.72;

    for (let r = startRing; r <= ringCountPerSeg; r++) {
      const t = r / ringCountPerSeg;
      const center = new THREE.Vector3().lerpVectors(seg.start, seg.end, t);
      const radius = THREE.MathUtils.lerp(seg.rStart, seg.rEnd, t);

      // Smooth multi-bone weight transition across the segment
      const wB = smoothstep(bStart, bEnd, t);
      const wA = 1 - wB;

      ringStarts.push(positions.length / 3);

      for (let s = 0; s < radialSegments; s++) {
        const theta = (s / radialSegments) * Math.PI * 2;
        const cos = Math.cos(theta);
        const sin = Math.sin(theta);

        const offset = new THREE.Vector3()
          .addScaledVector(refNormal, cos * radius)
          .addScaledVector(binormal, sin * radius);

        pushVertex(center.clone().add(offset), seg.boneA, wA, seg.boneB, wB);
      }
    }
  });

  // Connect adjacent rings with triangles
  for (let i = 0; i < ringStarts.length - 1; i++) {
    const a0 = ringStarts[i];
    const b0 = ringStarts[i + 1];
    for (let s = 0; s < radialSegments; s++) {
      const sNext = (s + 1) % radialSegments;
      indices.push(a0 + s, b0 + s, b0 + sNext);
      indices.push(a0 + s, b0 + sNext, a0 + sNext);
    }
  }

  // Optional start & end caps
  if (capStart && segments.length > 0) {
    const first = segments[0];
    const capCenterIdx = positions.length / 3;
    pushVertex(first.start.clone(), first.boneA, 1, first.boneB, 0);
    const ring0 = ringStarts[0];
    for (let s = 0; s < radialSegments; s++) {
      const sNext = (s + 1) % radialSegments;
      indices.push(capCenterIdx, ring0 + sNext, ring0 + s);
    }
  }

  if (capEnd && segments.length > 0) {
    const last = segments[segments.length - 1];
    const capCenterIdx = positions.length / 3;
    pushVertex(last.end.clone(), last.boneB, 1, last.boneA, 0);
    const ringLast = ringStarts[ringStarts.length - 1];
    for (let s = 0; s < radialSegments; s++) {
      const sNext = (s + 1) % radialSegments;
      indices.push(capCenterIdx, ringLast + s, ringLast + sNext);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Merges multiple BufferGeometries that already contain position, normal, skinIndex, and skinWeight.
 */
function mergeSkinnedGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalVerts = 0;
  let totalIndices = 0;

  geos.forEach((g) => {
    totalVerts += g.attributes.position.count;
    totalIndices += g.index ? g.index.count : g.attributes.position.count;
  });

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const skinIndices = new Uint16Array(totalVerts * 4);
  const skinWeights = new Float32Array(totalVerts * 4);
  const indices = new Uint32Array(totalIndices);

  let vertOffset = 0;
  let indexOffset = 0;

  geos.forEach((g) => {
    const pos = g.attributes.position as THREE.BufferAttribute;
    const norm = g.attributes.normal as THREE.BufferAttribute;
    const si = g.attributes.skinIndex as THREE.BufferAttribute;
    const sw = g.attributes.skinWeight as THREE.BufferAttribute;

    positions.set(pos.array as Float32Array, vertOffset * 3);
    normals.set(norm.array as Float32Array, vertOffset * 3);
    skinIndices.set(si.array as Uint16Array, vertOffset * 4);
    skinWeights.set(sw.array as Float32Array, vertOffset * 4);

    if (g.index) {
      const idxArr = g.index.array;
      for (let i = 0; i < idxArr.length; i++) {
        indices[indexOffset + i] = idxArr[i] + vertOffset;
      }
      indexOffset += idxArr.length;
    } else {
      for (let i = 0; i < pos.count; i++) {
        indices[indexOffset + i] = i + vertOffset;
      }
      indexOffset += pos.count;
    }

    vertOffset += pos.count;
    g.dispose();
  });

  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  merged.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(skinIndices, 4));
  merged.setAttribute("skinWeight", new THREE.Float32BufferAttribute(skinWeights, 4));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/**
 * Adds skinIndex and skinWeight attributes to a standard geometry centered around a point,
 * with optional vertical gradient blending between two bones (e.g., neck -> head, wrist -> palm).
 */
function createWeightedPrimitive(
  sourceGeo: THREE.BufferGeometry,
  offset: THREE.Vector3,
  boneA: number,
  boneB: number,
  blendAxis: "y" | "z" = "y",
  minVal = -0.1,
  maxVal = 0.1
): THREE.BufferGeometry {
  const geo = sourceGeo.index ? sourceGeo.toNonIndexed() : sourceGeo.clone();
  sourceGeo.dispose();

  geo.translate(offset.x, offset.y, offset.z);
  geo.computeVertexNormals();

  const pos = geo.attributes.position as THREE.BufferAttribute;
  const count = pos.count;
  const si = new Uint16Array(count * 4);
  const sw = new Float32Array(count * 4);

  for (let i = 0; i < count; i++) {
    const coord = blendAxis === "y" ? pos.getY(i) - offset.y : pos.getZ(i) - offset.z;
    const wB = smoothstep(minVal, maxVal, coord);
    const wA = 1 - wB;
    si[i * 4] = boneA;
    si[i * 4 + 1] = boneB;
    sw[i * 4] = wA;
    sw[i * 4 + 1] = wB;
  }

  geo.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(si, 4));
  geo.setAttribute("skinWeight", new THREE.Float32BufferAttribute(sw, 4));
  return geo;
}

/**
 * Creates a genuinely skinned procedural human developer character using
 * THREE.SkinnedMesh, THREE.Skeleton, THREE.Bone hierarchy, and smooth vertex skin weights.
 */
export function createSkinnedDeveloper(): SkinnedDeveloperRig {
  const root = new THREE.Group();
  root.name = "SkinnedDeveloperRig";
  // Positioned seated at the desk facing monitors (-Z)
  root.position.set(0, 0, 0);

  const allBones: THREE.Bone[] = [];
  const registerBone = (name: string, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Bone => {
    const bone = new THREE.Bone();
    bone.name = name;
    bone.position.set(x, y, z);
    parent.add(bone);
    allBones.push(bone);
    return bone;
  };

  // --- 1. Anatomical Bone Hierarchy (Seated Posture over Mechanical Keyboard) ---
  const hips = registerBone("Hips", root, 0, 0.56, 0.48);
  const spine = registerBone("Spine", hips, 0, 0.17, -0.02);
  const chest = registerBone("Chest", spine, 0, 0.22, -0.03);
  const neck = registerBone("Neck", chest, 0, 0.21, -0.02);
  const head = registerBone("Head", neck, 0, 0.12, -0.01);

  const buildArmBones = (side: -1 | 1, prefix: "Left" | "Right"): ArmBones => {
    const shoulder = registerBone(`${prefix}Shoulder`, chest, side * 0.11, 0.15, -0.01);
    const upperArm = registerBone(`${prefix}UpperArm`, shoulder, side * 0.11, -0.02, -0.01);
    // Elbow angled forward toward keyboard
    const forearm = registerBone(`${prefix}Forearm`, upperArm, -side * 0.015, -0.25, -0.15);
    // Wrist hovering naturally above keyboard home row (world ~ y=0.77, z=-0.04)
    const wrist = registerBone(`${prefix}Wrist`, forearm, -side * 0.035, -0.06, -0.27);

    const fingerConfigs: Array<{ name: string; x: number; y: number; z: number; len1: number; len2: number }> = [
      // 0: Thumb (inward, slightly lower, reaching toward spacebar)
      { name: "Thumb", x: -side * 0.036, y: -0.008, z: -0.032, len1: 0.028, len2: 0.024 },
      // 1: Index
      { name: "Index", x: -side * 0.024, y: 0.001, z: -0.064, len1: 0.034, len2: 0.026 },
      // 2: Middle
      { name: "Middle", x: -side * 0.006, y: 0.003, z: -0.068, len1: 0.037, len2: 0.028 },
      // 3: Ring
      { name: "Ring", x: side * 0.012, y: 0.001, z: -0.065, len1: 0.035, len2: 0.026 },
      // 4: Pinky
      { name: "Pinky", x: side * 0.028, y: -0.002, z: -0.058, len1: 0.028, len2: 0.022 },
    ];

    const fingers: FingerBonePair[] = fingerConfigs.map((fc) => {
      const proximal = registerBone(`${prefix}${fc.name}Proximal`, wrist, fc.x, fc.y, fc.z);
      const distal = registerBone(`${prefix}${fc.name}Distal`, proximal, 0, -0.005, -fc.len1);
      return {
        proximal,
        distal,
        restProximalX: -0.18,
        restDistalX: -0.26,
      };
    });

    return { shoulder, upperArm, forearm, wrist, fingers };
  };

  const leftArm = buildArmBones(-1, "Left");
  const rightArm = buildArmBones(1, "Right");

  // Compute bind-pose world positions of all bones so skinned vertices align exactly in bind pose
  root.updateMatrixWorld(true);
  const boneWorldPos = new Map<THREE.Bone, THREE.Vector3>();
  const boneIdx = new Map<THREE.Bone, number>();
  allBones.forEach((b, i) => {
    const p = new THREE.Vector3();
    b.getWorldPosition(p);
    boneWorldPos.set(b, p);
    boneIdx.set(b, i);
  });

  const wp = (b: THREE.Bone) => boneWorldPos.get(b)!.clone();
  const bi = (b: THREE.Bone) => boneIdx.get(b)!;

  // --- 2. Build Genuine SkinnedMesh Geometries with Smooth Joint Weighting ---
  const disposables: Array<{ dispose: () => void }> = [];

  // 2A. Hoodie Torso + Continuous Skinned Sleeves (smooth weights across spine, chest, shoulders, elbows, wrists)
  const torsoGeo = buildSkinnedChainGeometry(
    [
      {
        start: wp(hips).add(new THREE.Vector3(0, -0.05, 0.01)),
        end: wp(spine),
        rStart: 0.175,
        rEnd: 0.165,
        boneA: bi(hips),
        boneB: bi(spine),
        blendStart: 0.15,
        blendEnd: 0.85,
      },
      {
        start: wp(spine),
        end: wp(chest),
        rStart: 0.165,
        rEnd: 0.195,
        boneA: bi(spine),
        boneB: bi(chest),
        blendStart: 0.15,
        blendEnd: 0.85,
      },
      {
        start: wp(chest),
        end: wp(neck).add(new THREE.Vector3(0, -0.02, 0)),
        rStart: 0.195,
        rEnd: 0.088,
        boneA: bi(chest),
        boneB: bi(neck),
        blendStart: 0.45,
        blendEnd: 0.95,
      },
    ],
    18,
    5,
    true,
    true
  );

  const buildSkinnedSleeve = (arm: ArmBones): THREE.BufferGeometry =>
    buildSkinnedChainGeometry(
      [
        {
          start: wp(chest).lerp(wp(arm.shoulder), 0.72),
          end: wp(arm.upperArm),
          rStart: 0.092,
          rEnd: 0.072,
          boneA: bi(chest),
          boneB: bi(arm.shoulder),
          blendStart: 0.2,
          blendEnd: 0.8,
        },
        {
          start: wp(arm.upperArm),
          end: wp(arm.forearm),
          rStart: 0.07,
          rEnd: 0.056,
          boneA: bi(arm.upperArm),
          boneB: bi(arm.forearm),
          blendStart: 0.55,
          blendEnd: 0.98,
        },
        {
          start: wp(arm.forearm),
          end: wp(arm.wrist),
          rStart: 0.055,
          rEnd: 0.04,
          boneA: bi(arm.forearm),
          boneB: bi(arm.wrist),
          blendStart: 0.6,
          blendEnd: 0.98,
        },
      ],
      14,
      6,
      true,
      true
    );

  // Seated thighs/legs (bound to hips)
  const buildThigh = (side: -1 | 1): THREE.BufferGeometry =>
    buildSkinnedChainGeometry(
      [
        {
          start: wp(hips).add(new THREE.Vector3(side * 0.095, -0.02, -0.02)),
          end: wp(hips).add(new THREE.Vector3(side * 0.11, -0.05, -0.38)),
          rStart: 0.088,
          rEnd: 0.07,
          boneA: bi(hips),
          boneB: bi(hips),
        },
      ],
      12,
      3,
      true,
      true
    );

  const hoodieMergedGeo = mergeSkinnedGeometries([
    torsoGeo,
    buildSkinnedSleeve(leftArm),
    buildSkinnedSleeve(rightArm),
    buildThigh(-1),
    buildThigh(1),
  ]);

  const hoodieMat = new THREE.MeshStandardMaterial({
    color: 0x15151c,
    roughness: 0.82,
    metalness: 0.08,
  });

  const hoodieMesh = new THREE.SkinnedMesh(hoodieMergedGeo, hoodieMat);
  hoodieMesh.name = "DeveloperHoodieSkinnedMesh";
  hoodieMesh.castShadow = true;
  hoodieMesh.receiveShadow = true;

  // 2B. Skinned Head + Neck + Hands + Articulated Fingers (human skin tone in dark studio lighting)
  const neckGeo = buildSkinnedChainGeometry(
    [
      {
        start: wp(chest).add(new THREE.Vector3(0, 0.17, -0.02)),
        end: wp(head).add(new THREE.Vector3(0, -0.03, 0)),
        rStart: 0.058,
        rEnd: 0.052,
        boneA: bi(neck),
        boneB: bi(head),
        blendStart: 0.25,
        blendEnd: 0.85,
      },
    ],
    14,
    4,
    true,
    true
  );

  // Sculpted head ellipsoid
  const headSphere = new THREE.SphereGeometry(0.115, 22, 18);
  headSphere.scale(0.92, 1.12, 1.0);
  const headGeo = createWeightedPrimitive(
    headSphere,
    wp(head).add(new THREE.Vector3(0, 0.05, -0.01)),
    bi(neck),
    bi(head),
    "y",
    -0.12,
    -0.02
  );

  // Skinned Palms + 5 Articulated Skinned Fingers per Hand
  const buildHandGeometries = (arm: ArmBones): THREE.BufferGeometry[] => {
    const parts: THREE.BufferGeometry[] = [];
    const wristPos = wp(arm.wrist);

    // Palm (weighted smoothly from forearm -> wrist)
    const palmBox = new THREE.BoxGeometry(0.078, 0.024, 0.068, 4, 2, 4);
    const palmGeo = createWeightedPrimitive(
      palmBox,
      wristPos.clone().add(new THREE.Vector3(0, -0.002, -0.034)),
      bi(arm.forearm),
      bi(arm.wrist),
      "z",
      0.03,
      -0.01
    );
    parts.push(palmGeo);

    // 5 individually skinned 2-segment fingers (wrist -> proximal -> distal)
    arm.fingers.forEach((fp, idx) => {
      const pPos = wp(fp.proximal);
      const dPos = wp(fp.distal);
      const tipOffset = new THREE.Vector3(0, -0.006, idx === 0 ? -0.024 : -0.026);
      const tipPos = dPos.clone().add(tipOffset);
      const baseRadius = idx === 0 ? 0.0095 : idx === 4 ? 0.007 : 0.008;

      const fingerGeo = buildSkinnedChainGeometry(
        [
          {
            start: pPos.clone().add(new THREE.Vector3(0, 0, 0.008)),
            end: dPos,
            rStart: baseRadius,
            rEnd: baseRadius * 0.86,
            boneA: bi(arm.wrist),
            boneB: bi(fp.proximal),
            blendStart: 0.05,
            blendEnd: 0.35,
          },
          {
            start: dPos,
            end: tipPos,
            rStart: baseRadius * 0.86,
            rEnd: baseRadius * 0.65,
            boneA: bi(fp.proximal),
            boneB: bi(fp.distal),
            blendStart: 0.15,
            blendEnd: 0.65,
          },
        ],
        8,
        3,
        true,
        true
      );
      parts.push(fingerGeo);
    });

    return parts;
  };

  const skinMergedGeo = mergeSkinnedGeometries([
    neckGeo,
    headGeo,
    ...buildHandGeometries(leftArm),
    ...buildHandGeometries(rightArm),
  ]);

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x3b363e,
    roughness: 0.58,
    metalness: 0.1,
  });

  const skinMesh = new THREE.SkinnedMesh(skinMergedGeo, skinMat);
  skinMesh.name = "DeveloperSkinSkinnedMesh";
  skinMesh.castShadow = true;
  skinMesh.receiveShadow = true;

  // 2C. Studio Headphones (skinned to Head bone so they move seamlessly with gaze)
  const headCenter = wp(head).add(new THREE.Vector3(0, 0.05, -0.01));
  const headbandRaw = new THREE.TorusGeometry(0.118, 0.011, 10, 24, Math.PI);
  const headbandGeo = createWeightedPrimitive(headbandRaw, headCenter.clone().add(new THREE.Vector3(0, 0.02, 0)), bi(head), bi(head));
  const earCupL = createWeightedPrimitive(
    new THREE.CylinderGeometry(0.036, 0.036, 0.022, 16).rotateZ(Math.PI / 2),
    headCenter.clone().add(new THREE.Vector3(-0.112, 0.005, 0)),
    bi(head),
    bi(head)
  );
  const earCupR = createWeightedPrimitive(
    new THREE.CylinderGeometry(0.036, 0.036, 0.022, 16).rotateZ(Math.PI / 2),
    headCenter.clone().add(new THREE.Vector3(0.112, 0.005, 0)),
    bi(head),
    bi(head)
  );
  const headphonesGeo = mergeSkinnedGeometries([headbandGeo, earCupL, earCupR]);
  const headphonesMat = new THREE.MeshStandardMaterial({
    color: 0x1c1c24,
    roughness: 0.35,
    metalness: 0.55,
  });
  const headphonesMesh = new THREE.SkinnedMesh(headphonesGeo, headphonesMat);
  headphonesMesh.name = "DeveloperHeadphonesSkinnedMesh";

  // Subtle Moonflare crimson LED accent rings on earcups (skinned to Head)
  const ledL = createWeightedPrimitive(
    new THREE.TorusGeometry(0.026, 0.003, 8, 20).rotateY(Math.PI / 2),
    headCenter.clone().add(new THREE.Vector3(-0.124, 0.005, 0)),
    bi(head),
    bi(head)
  );
  const ledR = createWeightedPrimitive(
    new THREE.TorusGeometry(0.026, 0.003, 8, 20).rotateY(Math.PI / 2),
    headCenter.clone().add(new THREE.Vector3(0.124, 0.005, 0)),
    bi(head),
    bi(head)
  );
  const ledGeo = mergeSkinnedGeometries([ledL, ledR]);
  const ledMat = new THREE.MeshStandardMaterial({
    color: 0xe05a66,
    emissive: 0xe05a66,
    emissiveIntensity: 1.4,
    roughness: 0.25,
  });
  const ledMesh = new THREE.SkinnedMesh(ledGeo, ledMat);
  ledMesh.name = "DeveloperHeadphoneAccentSkinnedMesh";

  // --- 3. Bind Shared Skeleton ---
  const skeleton = new THREE.Skeleton(allBones);
  const skinnedMeshes = [hoodieMesh, skinMesh, headphonesMesh, ledMesh];

  skinnedMeshes.forEach((sm) => {
    sm.frustumCulled = false;
    root.add(sm);
  });
  root.updateMatrixWorld(true);
  skeleton.calculateInverses();
  skinnedMeshes.forEach((sm) => {
    sm.bind(skeleton, sm.matrixWorld);
  });

  disposables.push(
    hoodieMergedGeo,
    hoodieMat,
    skinMergedGeo,
    skinMat,
    headphonesGeo,
    headphonesMat,
    ledGeo,
    ledMat
  );

  return {
    root,
    skeleton,
    skinnedMeshes,
    bones: {
      hips,
      spine,
      chest,
      neck,
      head,
      left: leftArm,
      right: rightArm,
    },
    dispose: () => {
      skeleton.dispose();
      disposables.forEach((d) => d.dispose());
      disposables.length = 0;
    },
  };
}
