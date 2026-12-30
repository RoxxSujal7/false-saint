import * as THREE from 'three';
import { CROSS_PATH } from '../data/festival';

const HUB_Y = 18.6;
const SCALE = 0.042;

function parseCrossContour(): [number, number][] {
  const pts: [number, number][] = [];
  const re = /([ML])\s*(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(CROSS_PATH)) !== null) {
    // Flip Y from SVG (down+) to Three.js (up+)
    pts.push([parseFloat(m[2]), -parseFloat(m[3])]);
  }
  return pts;
}

/**
 * Computes the 3D cross center-ridge point for any contour vertex index `idx`
 * belonging to the 106-point CCW/CW CROSS_PATH contour.
 * Matches the razor-sharp 4-way diamond pyramid relief in mc-e5e40a.webp
 * and stage_cross-b5ca59.webp with zero self-intersecting bevels.
 */
function ridgePointFor(
  x: number,
  y: number,
  idx: number,
): { rx: number; ry: number; rz: number } {
  // Normalized distance from hub along each arm
  if (idx >= 94 || idx <= 12) {
    // Top arm (vertical ridge from hub to y=50)
    const t = Math.max(0, Math.min(1, (y - HUB_Y) / (50.0 - HUB_Y)));
    return { rx: 0, ry: Math.max(HUB_Y, y), rz: 0.56 * (1 - t) + 0.14 * t };
  }
  if (idx >= 12 && idx <= 36) {
    // Right arm (horizontal ridge from hub to x=31.5)
    const t = Math.max(0, Math.min(1, x / 31.5));
    return { rx: Math.max(0, x), ry: HUB_Y, rz: 0.56 * (1 - t) + 0.14 * t };
  }
  if (idx >= 36 && idx <= 70) {
    // Bottom dagger arm (vertical ridge from hub to y=-49.8)
    const t = Math.max(0, Math.min(1, (HUB_Y - y) / (HUB_Y - -49.8)));
    return { rx: 0, ry: Math.min(HUB_Y, y), rz: 0.56 * (1 - t) + 0.12 * t };
  }
  // Left arm (horizontal ridge from hub to x=-31.5)
  const t = Math.max(0, Math.min(1, -x / 31.5));
  return { rx: Math.min(0, x), ry: HUB_Y, rz: 0.56 * (1 - t) + 0.14 * t };
}

/**
 * Returns the 2D arm index for each of the 106 contour vertices so every blade
 * has sharp split normals across arm boundaries and between left/right facets.
 */
function armOf(idx: number): number {
  if (idx >= 94 || idx <= 12) return 0; // Top
  if (idx <= 36) return 1; // Right
  if (idx <= 70) return 2; // Bottom
  return 3; // Left
}

function isPositiveSide(x: number, y: number, arm: number): number {
  if (arm === 0 || arm === 2) return x >= 0 ? 1 : -1;
  return y >= HUB_Y ? 1 : -1;
}

/**
 * Builds the exact faceted diamond-ridge dark-gunmetal gothic cross as a clean,
 * non-indexed BufferGeometry with planar [0..1] UVs (zero checkerboard seams).
 */
export function buildFacetedCrossGeometry(): THREE.BufferGeometry {
  const raw = parseCrossContour();
  const n = raw.length; // 106 (CW in Three.js XY)
  if (n < 3) {
    throw new Error(`[crossGeometry] Invalid CROSS_PATH contour (${n} vertices)`);
  }

  const positions: number[] = [];
  const uvs: number[] = [];

  // Bounding box for clean planar UV projection (zero seams)
  const minX = -31.5 * SCALE;
  const maxX = 31.5 * SCALE;
  const minY = -49.8 * SCALE;
  const maxY = 50.0 * SCALE;
  const spanX = maxX - minX;
  const spanY = maxY - minY;

  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    na: [number, number, number],
    nb: [number, number, number],
    nc: [number, number, number],
  ) => {
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    normals.push(na[0], na[1], na[2], nb[0], nb[1], nb[2], nc[0], nc[1], nc[2]);
    // Subtract shiftY (-0.35) so planar UVs map cleanly to [0..1] without clamping dagger tip
    uvs.push(
      (a[0] - minX) / spanX, (a[1] + 0.35 - minY) / spanY,
      (b[0] - minX) / spanX, (b[1] + 0.35 - minY) / spanY,
      (c[0] - minX) / spanX, (c[1] + 0.35 - minY) / spanY,
    );
  };

  const normals: number[] = [];

  const norm3 = (x: number, y: number, z: number): [number, number, number] => {
    const l = Math.hypot(x, y, z);
    if (l < 1e-8) return [0, 0, 1];
    return [x / l, y / l, z / l];
  };

  // Smooth analytical normal for each of the 4 blade halves (zero zebra diagonal banding!)
  const faceNormal = (arm: number, side: number, zSign: number, steepness: number): [number, number, number] => {
    if (arm === 0) return norm3(side * steepness, 0.14 * steepness, zSign * 0.68);      // Top arm
    if (arm === 2) return norm3(side * steepness, -0.10 * steepness, zSign * 0.68);     // Bottom dagger
    if (arm === 1) return norm3(0.14 * steepness, side * steepness, zSign * 0.68);      // Right arm
    return norm3(-0.14 * steepness, side * steepness, zSign * 0.68);                    // Left arm
  };

  const sideWallNormal = (
    ax: number, ay: number,
    bx: number, by: number,
  ): [number, number, number] => {
    const dx = bx - ax;
    const dy = by - ay;
    // Outward 2D perpendicular for CW/CCW segment (dy, -dx) points right of a->b
    return norm3(dy, -dx, 0);
  };

  const rimZ = 0.085;
  const bevelInset = 0.86; // Crisp outer chamfer ring matching mc-e5e40a.webp

  // Because `raw` is CW, iterating backwards (n-1 -> 0) gives CCW outward winding for +Z front
  const getScaled = (i: number) => {
    const idx = ((i % n) + n) % n;
    const [ox, oy] = raw[idx];
    const rp = ridgePointFor(ox, oy, idx);
    // Shift Y so the geometric center sits near y=0
    const shiftY = -0.35;
    const px = ox * SCALE;
    const py = oy * SCALE + shiftY;
    const rx = rp.rx * SCALE;
    const ry = rp.ry * SCALE + shiftY;
    const rz = rp.rz;
    // Chamfer crest sits 13% toward the ridge and lifts sharply to give razor specular edge highlights
    const bx = px + (rx - px) * (1 - bevelInset);
    const by = py + (ry - py) * (1 - bevelInset);
    const bz = rimZ + (rz - rimZ) * 0.42;
    return {
      idx,
      ox,
      oy,
      arm: armOf(idx),
      side: isPositiveSide(ox, oy, armOf(idx)),
      pF: [px, py, rimZ] as [number, number, number],
      pB: [px, py, -rimZ] as [number, number, number],
      bF: [bx, by, bz] as [number, number, number],
      bB: [bx, by, -bz] as [number, number, number],
      rF: [rx, ry, rz] as [number, number, number],
      rB: [rx, ry, -rz] as [number, number, number],
    };
  };

  const hubF: [number, number, number] = [0, HUB_Y * SCALE - 0.35, 0.56];
  const hubB: [number, number, number] = [0, HUB_Y * SCALE - 0.35, -0.56];

  for (let i = 0; i < n; i++) {
    // CCW outer step: a = raw[i+1], b = raw[i]
    const a = getScaled(i + 1);
    const b = getScaled(i);
    const arm = a.arm;
    // Derive side from segment midpoint so apex/tip segments never invert normals
    const side = isPositiveSide((a.ox + b.ox) * 0.5, (a.oy + b.oy) * 0.5, arm);

    // 1. Thick vertical steel side wall (catches blazing crimson rim light!)
    const wn = sideWallNormal(a.pF[0], a.pF[1], b.pF[0], b.pF[1]);
    pushTri(a.pF, a.pB, b.pB, wn, wn, wn);
    pushTri(a.pF, b.pB, b.pF, wn, wn, wn);

    // 2. Front outer chamfer bevel (smooth razor-sharp white/silver specular line!)
    const nBevF = faceNormal(arm, side, 1, 1.38);
    pushTri(a.pF, b.pF, b.bF, nBevF, nBevF, nBevF);
    pushTri(a.pF, b.bF, a.bF, nBevF, nBevF, nBevF);

    // 3. Front diamond ridge facet (zero zebra stripes — pure machined gunmetal plane!)
    const nFaceF = faceNormal(arm, side, 1, 0.56);
    pushTri(a.bF, b.bF, b.rF, nFaceF, nFaceF, nFaceF);
    pushTri(a.bF, b.rF, a.rF, nFaceF, nFaceF, nFaceF);

    // 4. Back outer chamfer bevel (reverse winding for -Z outward normal)
    const nBevB = faceNormal(arm, side, -1, 1.38);
    pushTri(a.pB, b.bB, b.pB, nBevB, nBevB, nBevB);
    pushTri(a.pB, a.bB, b.bB, nBevB, nBevB, nBevB);

    // 5. Back diamond ridge facet
    const nFaceB = faceNormal(arm, side, -1, 0.56);
    pushTri(a.bB, b.rB, b.bB, nFaceB, nFaceB, nFaceB);
    pushTri(a.bB, a.rB, b.rB, nFaceB, nFaceB, nFaceB);

    // Guarantee watertight hub closure on inner waist notch transitions
    if (a.arm !== b.arm) {
      const nHubF: [number, number, number] = [0, 0, 1];
      const nHubB: [number, number, number] = [0, 0, -1];
      pushTri(a.rF, b.rF, hubF, nHubF, nHubF, nHubF);
      pushTri(a.rB, hubB, b.rB, nHubB, nHubB, nHubB);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.center();
  return geo;
}

/**
 * Generates seamless brushed dark-gunmetal albedo, roughness, and micro-scratch
 * bump maps matching the studio-lit gothic steel in mc-e5e40a.webp.
 */
export function createGunmetalCrossMaterial(
  ownedTextures: THREE.Texture[],
): THREE.MeshPhysicalMaterial {
  const size = 512;

  const albedoC = document.createElement('canvas');
  albedoC.width = size;
  albedoC.height = size;
  const actx = albedoC.getContext('2d');

  const roughC = document.createElement('canvas');
  roughC.width = size;
  roughC.height = size;
  const rctx = roughC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bctx = bumpC.getContext('2d');

  if (actx && rctx && bctx) {
    // Rich dark gunmetal base — zero red paint (crimson comes purely from bevel lighting!)
    actx.fillStyle = '#25272d';
    actx.fillRect(0, 0, size, size);

    // Brushed satin steel roughness range (~0.24..0.44 when multiplied by scalar roughness 0.92)
    rctx.fillStyle = '#5c5c5c';
    rctx.fillRect(0, 0, size, size);

    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    // Deterministic pseudo-random generator for reproducible machined scratches
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Subtle tonal micro-variation clouds (never checkerboarded)
    for (let i = 0; i < 160; i++) {
      const cx = rand() * size;
      const cy = rand() * size;
      const rad = 18 + rand() * 58;
      const v = 30 + Math.floor(rand() * 24);
      const grad = actx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      grad.addColorStop(0, `rgba(${v},${v + 2},${v + 6},0.16)`);
      grad.addColorStop(1, `rgba(${v},${v + 2},${v + 6},0)`);
      actx.fillStyle = grad;
      actx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }

    // Fine directional machined grain
    for (let i = 0; i < 950; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 30 + rand() * 220;
      const a = 0.03 + rand() * 0.09;
      actx.strokeStyle = i % 2 === 0 ? `rgba(180,188,204,${a})` : `rgba(8,8,10,${a * 1.4})`;
      actx.lineWidth = 0.6 + rand() * 0.8;
      actx.beginPath();
      actx.moveTo(x, y);
      actx.lineTo(x + (rand() - 0.5) * 14, y + len);
      actx.stroke();

      const rv = 52 + Math.floor(rand() * 56);
      rctx.strokeStyle = `rgb(${rv},${rv},${rv})`;
      rctx.lineWidth = 1;
      rctx.beginPath();
      rctx.moveTo(x, y);
      rctx.lineTo(x + (rand() - 0.5) * 14, y + len);
      rctx.stroke();
    }

    // Crisp random micro-scratches visible in mc-e5e40a.webp macro highlights
    for (let i = 0; i < 110; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const ang = rand() * Math.PI * 2;
      const len = 8 + rand() * 34;
      const a = 0.08 + rand() * 0.16;
      actx.strokeStyle = `rgba(215,220,232,${a})`;
      actx.lineWidth = 0.55;
      actx.beginPath();
      actx.moveTo(x, y);
      actx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      actx.stroke();

      bctx.strokeStyle = `rgba(220,220,220,${a * 1.8})`;
      bctx.lineWidth = 0.7;
      bctx.beginPath();
      bctx.moveTo(x, y);
      bctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      bctx.stroke();
    }
  } else {
    console.warn('[crossGeometry] 2D context unavailable; using scalar gunmetal fallback material.');
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x2d3038),
      metalness: 0.96,
      roughness: 0.30,
      anisotropy: 0.65,
      clearcoat: 0.34,
      clearcoatRoughness: 0.22,
      envMapIntensity: 2.15,
    });
  }

  const albedoTex = new THREE.CanvasTexture(albedoC);
  albedoTex.colorSpace = THREE.SRGBColorSpace;
  albedoTex.wrapS = THREE.ClampToEdgeWrapping;
  albedoTex.wrapT = THREE.ClampToEdgeWrapping;
  ownedTextures.push(albedoTex);

  const roughTex = new THREE.CanvasTexture(roughC);
  roughTex.wrapS = THREE.ClampToEdgeWrapping;
  roughTex.wrapT = THREE.ClampToEdgeWrapping;
  ownedTextures.push(roughTex);

  const bumpTex = new THREE.CanvasTexture(bumpC);
  bumpTex.wrapS = THREE.ClampToEdgeWrapping;
  bumpTex.wrapT = THREE.ClampToEdgeWrapping;
  ownedTextures.push(bumpTex);

  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xd2d6de),
    map: albedoTex,
    roughnessMap: roughTex,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    metalness: 0.96,
    roughness: 0.92,
    anisotropy: 0.65,
    clearcoat: 0.34,
    clearcoatRoughness: 0.22,
    envMapIntensity: 2.15,
  });
}

/**
 * Generates studio PMREM environment: cool silver-white softbox strips on the
 * left/top-front for knife-edge steel highlights, plus deep crimson rim strips
 * on the left-back/right-back/bottom so outer side bevels blaze #de122c.
 */
export function createCrossEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x050204);

  const makeStrip = (w: number, h: number, color: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  };

  // Cool silver-white key strips (front-left & upper bevel sweep)
  makeStrip(14, 1.8, 0xffffff, -5.2, 3.0, 3.2);
  makeStrip(10, 1.1, 0xe8edf5, -2.8, 5.2, 2.0);
  makeStrip(8, 0.9, 0xd8dee8, 2.2, 2.8, 4.4);
  makeStrip(18, 2.4, 0x3b404c, 0, 0.6, 5.5); // subtle dark steel ambient wrap

  // Crimson rim strips positioned strictly at rear/side bevel angles
  makeStrip(12, 3.2, 0xff1e38, 6.2, -0.4, -1.0);
  makeStrip(12, 3.2, 0xde122c, -6.2, -1.2, -1.6);
  makeStrip(14, 2.2, 0xa80a20, 0.0, -5.2, -0.8);
  makeStrip(10, 1.6, 0x6e0614, 4.2, 3.4, -3.2);

  try {
    return pmrem.fromScene(envScene, 0.025);
  } finally {
    envScene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    pmrem.dispose();
  }
}

/**
 * Creates the chunky 3D-extruded glossy crimson metallic "FALSE ✦ SAINT" orbital
 * text ring matching Live SC-46 (p85-live-turn-ring-crop.png).
 * Uses 10 tightly-stacked concentric curved cylinder shells with MeshPhysicalMaterial
 * driven by the scene's studio PMREM environment — zero external font downloads.
 */
export function setOrbitalRingOpacity(group: THREE.Group, opacity: number): void {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const m = obj.material;
      if (m instanceof THREE.MeshPhysicalMaterial || m instanceof THREE.MeshBasicMaterial) {
        m.opacity = opacity;
      }
    }
  });
}

export function setOrbitalRingClipping(group: THREE.Group, planes: THREE.Plane[]): void {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const m = obj.material;
      if (m instanceof THREE.MeshPhysicalMaterial || m instanceof THREE.MeshBasicMaterial) {
        m.clippingPlanes = planes;
      }
    }
  });
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, rx: number, ry: number): void {
  ctx.beginPath();
  ctx.moveTo(cx, cy - ry);
  ctx.quadraticCurveTo(cx + rx * 0.14, cy - ry * 0.14, cx + rx, cy);
  ctx.quadraticCurveTo(cx + rx * 0.14, cy + ry * 0.14, cx, cy + ry);
  ctx.quadraticCurveTo(cx - rx * 0.14, cy + ry * 0.14, cx - rx, cy);
  ctx.quadraticCurveTo(cx - rx * 0.14, cy - ry * 0.14, cx, cy - ry);
  ctx.closePath();
  ctx.fill();
}

export function createOrbitalRing(
  ownedTextures: THREE.Texture[],
  isDisposed: () => boolean,
  onRedraw: () => void,
): { group: THREE.Group; ringMesh: THREE.Mesh } {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 256;

  const paintRing = () => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Solid bold uppercase typography for real 3D metallic extrusion (alphaTest cutout)
    ctx.font = '800 156px "D", "I", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';

    const letters: Array<{ x: number; ch: string }> = [
      { x: 102, ch: 'F' },
      { x: 222, ch: 'A' },
      { x: 342, ch: 'L' },
      { x: 458, ch: 'S' },
      { x: 574, ch: 'E' },
      { x: 816, ch: 'S' },
      { x: 938, ch: 'A' },
      { x: 1034, ch: 'I' },
      { x: 1138, ch: 'N' },
      { x: 1262, ch: 'T' },
      { x: 1474, ch: 'F' },
      { x: 1594, ch: 'A' },
      { x: 1712, ch: 'L' },
      { x: 1824, ch: 'S' },
      { x: 1940, ch: 'E' },
    ];
    for (const item of letters) {
      ctx.fillText(item.ch, item.x, 132);
    }
    // Signature 4-point cross-star spacers between words (matches live orbital ring)
    drawFourPointStar(ctx, 696, 128, 42, 68);
    drawFourPointStar(ctx, 1368, 128, 42, 68);
  };

  paintRing();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  ownedTextures.push(tex);

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready
      .then(() => {
        if (isDisposed()) return;
        paintRing();
        tex.needsUpdate = true;
        onRedraw();
      })
      .catch((err) => {
        console.warn('[crossGeometry] document.fonts.ready rejected:', err);
      });
  }

  const group = new THREE.Group();
  const layers = 10;
  const innerR = 1.375;
  const outerR = 1.448;
  const height = 0.34;
  let outerMesh: THREE.Mesh | null = null;

  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = innerR + (outerR - innerR) * t;
    const geo = new THREE.CylinderGeometry(r, r, height, 96, 1, true);
    // Deep ruby extruded side stack transitioning to high-gloss crimson-chrome outer face
    const col = new THREE.Color().lerpColors(
      new THREE.Color(0x3a020b),
      new THREE.Color(t > 0.88 ? 0xf21636 : 0xa60920),
      Math.pow(t, 0.8),
    );
    const mat = new THREE.MeshPhysicalMaterial({
      color: col,
      emissive: new THREE.Color(t > 0.85 ? 0x6e0414 : 0x240107),
      emissiveIntensity: t > 0.85 ? 0.55 : 0.25,
      map: tex,
      alphaMap: tex,
      alphaTest: 0.42,
      metalness: t > 0.85 ? 0.94 : 0.88,
      roughness: t > 0.85 ? 0.14 : 0.30,
      clearcoat: t > 0.85 ? 0.78 : 0.35,
      clearcoatRoughness: 0.12,
      envMapIntensity: t > 0.85 ? 2.45 : 1.35,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
      depthWrite: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.42;
    group.add(mesh);
    if (i === layers - 1) outerMesh = mesh;
  }

  group.rotation.z = -0.07;
  group.rotation.x = 0.14;
  return { group, ringMesh: outerMesh! };
}
