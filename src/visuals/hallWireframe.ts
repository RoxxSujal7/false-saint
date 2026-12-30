import * as THREE from 'three';
import { CROSS_PATH } from '../data/festival';

export type HallArea = 'nave' | 'crypt' | 'courtyard' | 'entrance';

function buildCrossContourPoints(scale: number): [number, number][] {
  const pts: [number, number][] = [];
  const re = /([ML])\s*(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(CROSS_PATH)) !== null) {
    // Flip Y from SVG (down+) to Three.js (up+)
    pts.push([parseFloat(m[2]) * scale, -parseFloat(m[3]) * scale]);
  }
  return pts;
}

export class HallWireframe {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.OrthographicCamera | null = null;
  private rootGroup: THREE.Group | null = null;
  private areaMeshes = new Map<HallArea, { fill: THREE.MeshBasicMaterial; edge: THREE.LineBasicMaterial | THREE.LineDashedMaterial }>();
  private areaLabels = new Map<HallArea, THREE.SpriteMaterial>();
  private windowGlowMat: THREE.MeshBasicMaterial | null = null;
  private doorGlowMat: THREE.MeshBasicMaterial | null = null;
  private doorSpillMat: THREE.MeshBasicMaterial | null = null;
  private nowHiddenGroup: THREE.Group | null = null;
  private nowOcclusionGroup: THREE.Group | null = null;
  private areaLabelSprites = new Map<HallArea, THREE.Sprite>();
  private ownedTextures: THREE.Texture[] = [];
  private activeAreas = new Set<HallArea>(['nave']);
  private pulse = 0;
  private orbitTarget = 0.64;
  private orbitAngle = 0.64;
  private heightTarget = 5.4;
  private currentHeight = 5.4;
  private zoomTarget = 1.0;
  private currentZoom = 1.0;
  private lookXTarget = 0.15;
  private currentLookX = 0.15;
  private lookYTarget = 1.72;
  private currentLookY = 1.72;
  private frustumHalfHeight = 3.85;
  private isDragging = false;
  private dragStartX = 0;
  private dragBaseAngle = 0;
  private disposed = false;
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onContextLostBound: (e: Event) => void;
  private onPointerDownBound: (e: PointerEvent) => void;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerUpBound: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    this.onReducedMotionBound = (e: MediaQueryListEvent) => {
      this.reducedMotion = e.matches;
    };
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      this.disposeSceneResources();
      this.renderer?.dispose();
      this.renderer = null;
      this.scene = null;
      this.camera = null;
      this.rootGroup = null;
    };
    this.onPointerDownBound = (e: PointerEvent) => {
      this.isDragging = true;
      this.dragStartX = e.clientX;
      this.dragBaseAngle = this.orbitTarget;
      this.canvas.style.cursor = 'grabbing';
    };
    this.onPointerMoveBound = (e: PointerEvent) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.dragStartX;
      this.orbitTarget = Math.max(0.18, Math.min(1.28, this.dragBaseAngle + dx * 0.0065));
    };
    this.onPointerUpBound = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      this.canvas.style.cursor = 'grab';
    };
    this.canvas.style.touchAction = 'pan-y';
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.canvas.addEventListener('webglcontextlost', this.onContextLostBound, false);
    this.init();
    this.bindPointerOrbit();
  }

  private bindPointerOrbit(): void {
    this.canvas.style.cursor = 'grab';
    this.canvas.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
  }

  private init(): void {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-5, 5, 3.85, -3.85, 0.1, 80);

      const root = new THREE.Group();
      scene.add(root);

      const nowHiddenGroup = new THREE.Group();
      root.add(nowHiddenGroup);
      this.nowHiddenGroup = nowHiddenGroup;

      const nowOcclusionGroup = new THREE.Group();
      nowOcclusionGroup.visible = false;
      root.add(nowOcclusionGroup);
      this.nowOcclusionGroup = nowOcclusionGroup;

      const lineMat = (color: number, opacity = 0.82) =>
        new THREE.LineBasicMaterial({ color, transparent: true, opacity });

      const addSegments = (pts: [number, number, number][], mat: THREE.LineBasicMaterial, target: THREE.Group = root) => {
        const g = new THREE.BufferGeometry();
        const arr = new Float32Array(pts.length * 3);
        pts.forEach(([x, y, z], i) => {
          arr[i * 3] = x;
          arr[i * 3 + 1] = y;
          arr[i * 3 + 2] = z;
        });
        g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
        target.add(new THREE.LineSegments(g, mat));
      };

      const addDashedSegments = (
        pts: [number, number, number][],
        mat: THREE.LineDashedMaterial,
        target: THREE.Group = root,
      ) => {
        const g = new THREE.BufferGeometry();
        const arr = new Float32Array(pts.length * 3);
        pts.forEach(([x, y, z], i) => {
          arr[i * 3] = x;
          arr[i * 3 + 1] = y;
          arr[i * 3 + 2] = z;
        });
        g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
        const seg = new THREE.LineSegments(g, mat);
        seg.computeLineDistances();
        target.add(seg);
      };

      // Clean architectural brickworks proportions matching reference isometric diagram
      const L = 6.2;
      const W = 2.8;
      const H = 1.9;
      const peak = 3.1;
      const x0 = -L / 2;
      const x1 = L / 2;
      const z0 = -W / 2;
      const z1 = W / 2;

      // 1. Exterior structural shell (crisp parallel white hairlines)
      addSegments(
        [
          [x0, 0, z0], [x1, 0, z0], [x1, 0, z0], [x1, 0, z1],
          [x1, 0, z1], [x0, 0, z1], [x0, 0, z1], [x0, 0, z0],
          [x0, 0, z0], [x0, H, z0], [x1, 0, z0], [x1, H, z0],
          [x1, 0, z1], [x1, H, z1], [x0, 0, z1], [x0, H, z1],
          [x0, H, z0], [x1, H, z0], [x0, H, z1], [x1, H, z1],
          [x0, H, z0], [x0, peak, 0], [x0, peak, 0], [x0, H, z1],
          [x1, H, z0], [x1, peak, 0], [x1, peak, 0], [x1, H, z1],
          [x0, peak, 0], [x1, peak, 0],
        ],
        lineMat(0xffffff, 0.90),
      );

      // 2. Subtle internal roof trusses (hidden in solid front-gable NOW elevation)
      const trusses: [number, number, number][] = [];
      for (let i = 1; i < 7; i++) {
        const tx = x0 + (L / 7) * i;
        trusses.push([tx, H, z0], [tx, peak, 0], [tx, peak, 0], [tx, H, z1], [tx, H, z0], [tx, H, z1]);
      }
      addSegments(trusses, lineMat(0xffffff, 0.16), nowHiddenGroup);

      // Solid black occlusion shell shown ONLY in NOW front-gable mode (hides back walls/lines like f2220)
      const occMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.FrontSide });
      const gableShape = new THREE.Shape();
      gableShape.moveTo(-W / 2 + 0.02, 0.01);
      gableShape.lineTo(W / 2 - 0.02, 0.01);
      gableShape.lineTo(W / 2 - 0.02, H - 0.01);
      gableShape.lineTo(0, peak - 0.02);
      gableShape.lineTo(-W / 2 + 0.02, H - 0.01);
      gableShape.closePath();
      const occGeo = new THREE.ExtrudeGeometry(gableShape, { depth: L - 0.04, bevelEnabled: false });
      occGeo.rotateY(Math.PI * 0.5);
      occGeo.translate(-(L - 0.04) * 0.5, 0, 0);
      nowOcclusionGroup.add(new THREE.Mesh(occGeo, occMat));

      // Solid filled crimson gothic cross on front gable in NOW mode (matches f2220)
      const crossPtsFill = buildCrossContourPoints(0.0105);
      if (crossPtsFill.length > 2) {
        const cs = new THREE.Shape();
        cs.moveTo(crossPtsFill[0][0], crossPtsFill[0][1]);
        for (let i = 1; i < crossPtsFill.length; i++) cs.lineTo(crossPtsFill[i][0], crossPtsFill[i][1]);
        cs.closePath();
        const solidCross = new THREE.Mesh(
          new THREE.ShapeGeometry(cs),
          new THREE.MeshBasicMaterial({ color: 0xde122c, side: THREE.DoubleSide }),
        );
        solidCross.rotation.y = Math.PI * 0.5;
        solidCross.position.set(x1 + 0.03, 2.02, 0);
        nowOcclusionGroup.add(solidCross);
      }

      // 3. Nave highlight plane (subtle crimson floor outline + wash when active)
      const naveFloorGeo = new THREE.PlaneGeometry(L - 0.12, W - 0.12);
      const naveFill = new THREE.MeshBasicMaterial({
        color: 0xde122c,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const naveFloor = new THREE.Mesh(naveFloorGeo, naveFill);
      naveFloor.rotation.x = -Math.PI * 0.5;
      naveFloor.position.set(0, 0.02, 0);
      nowHiddenGroup.add(naveFloor);
      const naveEdge = new THREE.LineBasicMaterial({ color: 0xde122c, transparent: true, opacity: 0.72 });
      const naveWire = new THREE.LineSegments(new THREE.EdgesGeometry(naveFloorGeo), naveEdge);
      naveWire.rotation.x = -Math.PI * 0.5;
      naveWire.position.set(0, 0.025, 0);
      nowHiddenGroup.add(naveWire);
      this.areaMeshes.set('nave', { fill: naveFill, edge: naveEdge });

      // 4. Crypt basement volume: dashed crimson drop lines + flat translucent floor slab
      const cX0 = x0;
      const cX1 = 1.4;
      const cY = -0.76;
      const cZ0 = z0 + 0.15;
      const cZ1 = z1 - 0.15;
      const cryptEdge = new THREE.LineDashedMaterial({
        color: 0xde122c,
        dashSize: 0.14,
        gapSize: 0.10,
        transparent: true,
        opacity: 0.85,
      });
      addDashedSegments(
        [
          [cX0, 0, cZ0], [cX0, cY, cZ0],
          [cX0, 0, cZ1], [cX0, cY, cZ1],
          [cX1, 0, cZ0], [cX1, cY, cZ0],
          [cX1, 0, cZ1], [cX1, cY, cZ1],
          [cX0, cY, cZ0], [cX1, cY, cZ0],
          [cX1, cY, cZ0], [cX1, cY, cZ1],
          [cX1, cY, cZ1], [cX0, cY, cZ1],
          [cX0, cY, cZ1], [cX0, cY, cZ0],
        ],
        cryptEdge,
        nowHiddenGroup,
      );
      const cryptSlabGeo = new THREE.PlaneGeometry(cX1 - cX0, cZ1 - cZ0);
      const cryptFill = new THREE.MeshBasicMaterial({
        color: 0xde122c,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const cryptSlab = new THREE.Mesh(cryptSlabGeo, cryptFill);
      cryptSlab.rotation.x = -Math.PI * 0.5;
      cryptSlab.position.set((cX0 + cX1) * 0.5, cY, (cZ0 + cZ1) * 0.5);
      nowHiddenGroup.add(cryptSlab);
      this.areaMeshes.set('crypt', { fill: cryptFill, edge: cryptEdge });

      // 5. Exactly FIVE (5) arched industrial windows along the front wall (matching live reference)
      const archPts: [number, number, number][] = [];
      const windowGlowMat = new THREE.MeshBasicMaterial({
        color: 0xde122c,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      this.windowGlowMat = windowGlowMat;
      const winCount = 5;
      const winSpan = L - 1.1;
      for (let i = 0; i < winCount; i++) {
        const cx = x0 + 0.55 + (winSpan / (winCount - 1)) * i;
        const hw = 0.24;
        const wy0 = 0.34;
        const wy1 = 1.24;
        archPts.push([cx - hw, wy0, z1], [cx + hw, wy0, z1]);
        archPts.push([cx - hw, wy0, z1], [cx - hw, wy1, z1]);
        archPts.push([cx + hw, wy0, z1], [cx + hw, wy1, z1]);
        const winShape = new THREE.Shape();
        winShape.moveTo(-hw, wy0);
        winShape.lineTo(hw, wy0);
        winShape.lineTo(hw, wy1);
        for (let a = 0; a < 8; a++) {
          const t1 = (a / 8) * Math.PI;
          const t2 = ((a + 1) / 8) * Math.PI;
          archPts.push(
            [cx - Math.cos(t1) * hw, wy1 + Math.sin(t1) * hw * 1.18, z1],
            [cx - Math.cos(t2) * hw, wy1 + Math.sin(t2) * hw * 1.18, z1],
          );
          winShape.lineTo(Math.cos(t2) * hw, wy1 + Math.sin(t2) * hw * 1.18);
        }
        winShape.closePath();
        const winMesh = new THREE.Mesh(new THREE.ShapeGeometry(winShape), windowGlowMat);
        winMesh.position.set(cx, 0, z1 + 0.01);
        root.add(winMesh);
      }
      addSegments(archPts, lineMat(0xffffff, 0.88));

      // 6. Enclosed white courtyard perimeter wall + 3 rectangular bench blocks + walkway line
      const cyX0 = -0.35;
      const cyX1 = 2.25;
      const cyZ1 = z1 + 1.85;
      const cyH = 0.46;
      addSegments(
        [
          // Bottom perimeter
          [cyX0, 0, z1], [cyX0, 0, cyZ1],
          [cyX0, 0, cyZ1], [cyX1, 0, cyZ1],
          [cyX1, 0, cyZ1], [cyX1, 0, z1],
          // Top perimeter rail
          [cyX0, cyH, z1], [cyX0, cyH, cyZ1],
          [cyX0, cyH, cyZ1], [cyX1, cyH, cyZ1],
          [cyX1, cyH, cyZ1], [cyX1, cyH, z1],
          // Vertical corner posts
          [cyX0, 0, z1], [cyX0, cyH, z1],
          [cyX0, 0, cyZ1], [cyX0, cyH, cyZ1],
          [cyX1, 0, cyZ1], [cyX1, cyH, cyZ1],
          [cyX1, 0, z1], [cyX1, cyH, z1],
        ],
        lineMat(0xffffff, 0.86),
        nowHiddenGroup,
      );
      // Courtyard highlight floor slab
      const cyFloorGeo = new THREE.PlaneGeometry(cyX1 - cyX0 - 0.08, cyZ1 - z1 - 0.08);
      const cyFill = new THREE.MeshBasicMaterial({
        color: 0xde122c,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const cyFloor = new THREE.Mesh(cyFloorGeo, cyFill);
      cyFloor.rotation.x = -Math.PI * 0.5;
      cyFloor.position.set((cyX0 + cyX1) * 0.5, 0.015, (z1 + cyZ1) * 0.5);
      nowHiddenGroup.add(cyFloor);
      const cyEdge = new THREE.LineBasicMaterial({ color: 0xde122c, transparent: true, opacity: 0.28 });
      const cyWire = new THREE.LineSegments(new THREE.EdgesGeometry(cyFloorGeo), cyEdge);
      cyWire.rotation.x = -Math.PI * 0.5;
      cyWire.position.set((cyX0 + cyX1) * 0.5, 0.02, (z1 + cyZ1) * 0.5);
      nowHiddenGroup.add(cyWire);
      this.areaMeshes.set('courtyard', { fill: cyFill, edge: cyEdge });

      // Three clean courtyard benches
      for (let b = 0; b < 3; b++) {
        const bBox = new THREE.BoxGeometry(0.46, 0.11, 0.72);
        const bw = new THREE.LineSegments(new THREE.EdgesGeometry(bBox), lineMat(0xffffff, 0.78));
        bw.position.set(cyX0 + 0.62 + b * 0.68, 0.055, z1 + 0.92);
        nowHiddenGroup.add(bw);
      }

      // Clean white diagonal walkway line entering courtyard from front wall
      addSegments(
        [
          [0.95, 0.03, z1 + 1.85], [0.95, 0.03, z1],
          [0.95, 0.03, z1], [x1, 0.03, 0],
        ],
        lineMat(0xffffff, 0.72),
        nowHiddenGroup,
      );

      // 7. Arched entrance double doors + crisp threshold step pad
      const entPts: [number, number, number][] = [
        [x1, 0, -0.35], [x1, 0.90, -0.35],
        [x1, 0, 0.35], [x1, 0.90, 0.35],
        [x1, 0, 0], [x1, 1.24, 0],
      ];
      for (let a = 0; a < 10; a++) {
        const t1 = (a / 10) * Math.PI;
        const t2 = ((a + 1) / 10) * Math.PI;
        entPts.push(
          [x1, 0.90 + Math.sin(t1) * 0.34, -Math.cos(t1) * 0.35],
          [x1, 0.90 + Math.sin(t2) * 0.34, -Math.cos(t2) * 0.35],
        );
      }
      addSegments(entPts, lineMat(0xffffff, 0.92));

      // Threshold step pad at main entrance
      const stepBox = new THREE.BoxGeometry(0.36, 0.10, 0.96);
      const stepFill = new THREE.MeshBasicMaterial({
        color: 0xde122c,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      });
      const stepMesh = new THREE.Mesh(stepBox, stepFill);
      stepMesh.position.set(x1 + 0.18, 0.05, 0);
      root.add(stepMesh);
      const stepEdge = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
      const stepWire = new THREE.LineSegments(new THREE.EdgesGeometry(stepBox), stepEdge);
      stepWire.position.set(x1 + 0.18, 0.05, 0);
      root.add(stepWire);
      this.areaMeshes.set('entrance', { fill: stepFill, edge: stepEdge });

      // Subtle black inner door panels + glowing crimson arched transom matching f2220 ("NOW")
      const transomShape = new THREE.Shape();
      transomShape.moveTo(-0.35, 0.90);
      transomShape.lineTo(0.35, 0.90);
      for (let a = 1; a <= 10; a++) {
        const t = (a / 10) * Math.PI;
        transomShape.lineTo(Math.cos(t) * 0.35, 0.90 + Math.sin(t) * 0.34);
      }
      transomShape.closePath();
      const doorGlowMat = new THREE.MeshBasicMaterial({
        color: 0x7c0b1e,
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      this.doorGlowMat = doorGlowMat;
      const doorGlowMesh = new THREE.Mesh(new THREE.ShapeGeometry(transomShape), doorGlowMat);
      doorGlowMesh.rotation.y = Math.PI * 0.5;
      doorGlowMesh.position.set(x1 + 0.015, 0, 0);
      root.add(doorGlowMesh);

      const seamGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.03, 0.90),
        doorGlowMat,
      );
      seamGlow.rotation.y = Math.PI * 0.5;
      seamGlow.position.set(x1 + 0.014, 0.45, 0);
      root.add(seamGlow);

      const spillC = document.createElement('canvas');
      spillC.width = 128;
      spillC.height = 128;
      const spCtx = spillC.getContext('2d');
      if (spCtx) {
        const g = spCtx.createRadialGradient(64, 64, 4, 64, 64, 62);
        g.addColorStop(0, 'rgba(222,18,44,0.85)');
        g.addColorStop(0.45, 'rgba(180,10,32,0.32)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        spCtx.fillStyle = g;
        spCtx.fillRect(0, 0, 128, 128);
      }
      const spillTex = new THREE.CanvasTexture(spillC);
      spillTex.colorSpace = THREE.SRGBColorSpace;
      this.ownedTextures.push(spillTex);
      const doorSpillMat = new THREE.MeshBasicMaterial({
        map: spillTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      this.doorSpillMat = doorSpillMat;
      const spillMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), doorSpillMat);
      spillMesh.rotation.x = -Math.PI * 0.5;
      spillMesh.position.set(x1 + 0.85, 0.02, 0);
      root.add(spillMesh);

      // 8. Flush gothic hairline False Saint cross centered in right gable (reuses CROSS_PATH)
      const crossPts = buildCrossContourPoints(0.0085);
      const crossSegs: [number, number, number][] = [];
      for (let i = 0; i < crossPts.length; i++) {
        const [cz0, cy0] = crossPts[i];
        const [cz1, cy1] = crossPts[(i + 1) % crossPts.length];
        crossSegs.push([x1 + 0.02, 2.02 + cy0, cz0], [x1 + 0.02, 2.02 + cy1, cz1]);
      }
      addSegments(crossSegs, lineMat(0xde122c, 0.95));

      // 9. Clean tall rear brickworks chimney (rear roof slope, clear silhouette)
      const chH = 4.65;
      const chW = 0.56;
      const chX = -0.55;
      const chZ = -z1 - 0.36;
      const chBox = new THREE.BoxGeometry(chW, chH, chW);
      const chWire = new THREE.LineSegments(new THREE.EdgesGeometry(chBox), lineMat(0xffffff, 0.88));
      chWire.position.set(chX, chH * 0.5, chZ);
      nowHiddenGroup.add(chWire);

      // Two clean masonry horizontal joints
      [1.8, 3.25].forEach((cy) => {
        const collar = new THREE.EdgesGeometry(new THREE.BoxGeometry(chW + 0.02, 0.02, chW + 0.02));
        const cw = new THREE.LineSegments(collar, lineMat(0xffffff, 0.45));
        cw.position.set(chX, cy, chZ);
        nowHiddenGroup.add(cw);
      });

      // 10. Crisp in-canvas orthographic area labels (zero drift on orbit/resize)
      const labelSpecs: Array<{ area: HallArea; text: string; pos: [number, number, number] }> = [
        { area: 'nave', text: 'NAVE', pos: [-1.15, 2.32, 0.55] },
        { area: 'crypt', text: 'CRYPT', pos: [-3.35, -1.05, 1.05] },
        { area: 'courtyard', text: 'COURTYARD', pos: [0.95, -0.52, 4.05] },
        { area: 'entrance', text: 'ENTRANCE', pos: [4.25, -0.35, -0.35] },
      ];

      const paintLabelCanvas = (canvas: HTMLCanvasElement, text: string) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.font = '700 50px "D", "I", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#000000';
        ctx.fillText(text, canvas.width * 0.5 + 2, canvas.height * 0.5 + 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(text, canvas.width * 0.5, canvas.height * 0.5);
      };

      const labelCanvases: Array<{ canvas: HTMLCanvasElement; text: string; tex: THREE.CanvasTexture }> = [];
      for (const spec of labelSpecs) {
        const lc = document.createElement('canvas');
        lc.width = 512;
        lc.height = 128;
        paintLabelCanvas(lc, spec.text);
        const tex = new THREE.CanvasTexture(lc);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        this.ownedTextures.push(tex);
        labelCanvases.push({ canvas: lc, text: spec.text, tex });

        const mat = new THREE.SpriteMaterial({
          map: tex,
          transparent: true,
          opacity: spec.area === 'nave' ? 1.0 : 0.62,
          depthTest: false,
          depthWrite: false,
        });
        const sprite = new THREE.Sprite(mat);
        sprite.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        sprite.scale.set(1.92, 0.48, 1);
        sprite.renderOrder = 10;
        root.add(sprite);
        this.areaLabels.set(spec.area, mat);
        this.areaLabelSprites.set(spec.area, sprite);
      }

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          if (this.disposed) return;
          for (const item of labelCanvases) {
            paintLabelCanvas(item.canvas, item.text);
            item.tex.needsUpdate = true;
          }
          this.draw();
        });
      }

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.rootGroup = root;
      this.resize();
      this.draw();
    } catch {
      this.renderer = null;
    }
  }

  public setActiveAreas(areas: HallArea[]): void {
    this.activeAreas = new Set(areas);
    if (areas.includes('entrance')) {
      // Dramatic solid front-gable close-up for NOW & Entrance (matches 31_hall_now_front_74s_f2220.jpg)
      this.orbitTarget = 1.18;
      this.heightTarget = 2.95;
      this.zoomTarget = 1.84;
      this.lookXTarget = 1.55;
      this.lookYTarget = 1.38;
    } else if (areas.includes('crypt') && !areas.includes('nave')) {
      this.orbitTarget = 0.88;
      this.heightTarget = 4.2;
      this.zoomTarget = 1.0;
      this.lookXTarget = 0.15;
      this.lookYTarget = 1.72;
    } else if (areas.includes('courtyard') && !areas.includes('nave')) {
      this.orbitTarget = 0.36;
      this.heightTarget = 5.8;
      this.zoomTarget = 1.0;
      this.lookXTarget = 0.15;
      this.lookYTarget = 1.72;
    } else {
      this.orbitTarget = 0.62;
      this.heightTarget = 6.2;
      this.zoomTarget = 1.0;
      this.lookXTarget = 0.15;
      this.lookYTarget = 1.72;
    }
    this.draw();
  }

  public setPulse(p: number): void {
    this.pulse = Math.max(0, Math.min(1, p));
    this.draw();
  }

  public resize(): void {
    const parent = this.canvas.parentElement;
    const w = Math.max(120, Math.min(parent?.clientWidth || 640, window.innerWidth));
    const h = Math.max(200, parent?.clientHeight || 520);
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      const aspect = w / Math.max(1, h);
      const minHalfWidth = 5.15;
      const halfH = Math.max(this.frustumHalfHeight, minHalfWidth / Math.max(0.5, aspect));
      this.camera.left = -halfH * aspect;
      this.camera.right = halfH * aspect;
      this.camera.top = halfH;
      this.camera.bottom = -halfH;
      this.camera.updateProjectionMatrix();
    }
    this.draw();
  }

  public draw(): void {
    if (!this.renderer || !this.scene || !this.camera || !this.rootGroup) return;

    const ease = this.reducedMotion ? 1 : 0.1;
    this.orbitAngle += (this.orbitTarget - this.orbitAngle) * ease;
    this.currentHeight += (this.heightTarget - this.currentHeight) * ease;
    this.currentZoom += (this.zoomTarget - this.currentZoom) * ease;
    this.currentLookX += (this.lookXTarget - this.currentLookX) * ease;
    this.currentLookY += (this.lookYTarget - this.currentLookY) * ease;

    const entActive = this.activeAreas.has('entrance');
    if (this.nowHiddenGroup) this.nowHiddenGroup.visible = !entActive;
    if (this.nowOcclusionGroup) this.nowOcclusionGroup.visible = entActive;

    const radius = 14.0;
    this.camera.position.x = Math.sin(this.orbitAngle) * radius;
    this.camera.position.z = Math.cos(this.orbitAngle) * radius;
    this.camera.position.y = this.currentHeight;
    this.camera.zoom = this.currentZoom;
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(this.currentLookX, this.currentLookY, 0.25);

    this.areaMeshes.forEach((mats, area) => {
      const active = this.activeAreas.has(area);
      mats.fill.opacity = active ? 0.14 + this.pulse * 0.14 : 0.0;
      if (area === 'entrance') {
        mats.edge.color.setHex(active ? 0xffffff : 0xffffff);
        mats.edge.opacity = active ? 0.92 : 0.85;
      } else {
        mats.edge.opacity = active ? 0.92 : 0.28;
      }
    });

    if (this.windowGlowMat) {
      this.windowGlowMat.opacity = entActive ? 0.64 + this.pulse * 0.14 : 0.0;
    }
    if (this.doorGlowMat) {
      this.doorGlowMat.opacity = entActive ? 0.54 + this.pulse * 0.18 : 0.0;
    }
    if (this.doorSpillMat) {
      this.doorSpillMat.opacity = entActive ? 0.45 + this.pulse * 0.20 : 0.0;
    }

    this.areaLabels.forEach((mat, area) => {
      const active = this.activeAreas.has(area);
      mat.opacity = entActive ? (area === 'entrance' ? 1.0 : 0.0) : active ? 1.0 : 0.56;
    });
    const entSprite = this.areaLabelSprites.get('entrance');
    if (entSprite) {
      if (entActive) entSprite.position.set(3.55, -0.32, 0.0);
      else entSprite.position.set(4.25, -0.35, -0.35);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private disposeSceneResources(): void {
    this.scene?.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Line || obj instanceof THREE.Sprite) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    this.ownedTextures.forEach((t) => t.dispose());
    this.ownedTextures = [];
    this.areaMeshes.clear();
    this.areaLabels.clear();
    this.areaLabelSprites.clear();
    this.windowGlowMat = null;
    this.doorGlowMat = null;
    this.doorSpillMat = null;
    this.nowHiddenGroup = null;
    this.nowOcclusionGroup = null;
  }

  public dispose(): void {
    this.disposed = true;
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLostBound);
    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    this.disposeSceneResources();
    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.rootGroup = null;
  }
}
