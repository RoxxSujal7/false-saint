import * as THREE from 'three';

export type HallArea = 'nave' | 'crypt' | 'courtyard' | 'entrance';

export class HallWireframe {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private rootGroup: THREE.Group | null = null;
  private areaMeshes = new Map<HallArea, { fill: THREE.MeshBasicMaterial; edge: THREE.LineBasicMaterial }>();
  private activeAreas = new Set<HallArea>(['nave']);
  private pulse = 0;
  private orbitTarget = 0.62;
  private orbitAngle = 0.62;
  private heightTarget = 6.2;
  private currentHeight = 6.2;
  private isDragging = false;
  private dragStartX = 0;
  private dragBaseAngle = 0;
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
      this.orbitTarget = this.dragBaseAngle + dx * 0.0065;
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
      const camera = new THREE.PerspectiveCamera(32, 1.2, 0.1, 100);

      const root = new THREE.Group();
      scene.add(root);

      const lineMat = (color: number, opacity = 0.72) =>
        new THREE.LineBasicMaterial({ color, transparent: true, opacity });
      const addSegments = (pts: [number, number, number][], mat: THREE.LineBasicMaterial) => {
        const g = new THREE.BufferGeometry();
        const arr = new Float32Array(pts.length * 3);
        pts.forEach(([x, y, z], i) => {
          arr[i * 3] = x;
          arr[i * 3 + 1] = y;
          arr[i * 3 + 2] = z;
        });
        g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
        root.add(new THREE.LineSegments(g, mat));
      };

      const makeAreaVolume = (area: HallArea, w: number, h: number, d: number, x: number, y: number, z: number) => {
        const box = new THREE.BoxGeometry(w, h, d);
        const fill = new THREE.MeshBasicMaterial({
          color: 0xde122c,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(box, fill);
        mesh.position.set(x, y, z);
        root.add(mesh);

        const edge = new THREE.LineBasicMaterial({ color: 0xde122c, transparent: true, opacity: 0.45 });
        const wire = new THREE.LineSegments(new THREE.EdgesGeometry(box), edge);
        wire.position.set(x, y, z);
        root.add(wire);

        this.areaMeshes.set(area, { fill, edge });
      };

      // Refined architectural brickworks proportions
      const L = 6.2;
      const W = 2.8;
      const H = 1.9;
      const peak = 3.1;
      const x0 = -L / 2, x1 = L / 2;
      const z0 = -W / 2, z1 = W / 2;

      // Coherent spatial volumes for Nave, Crypt, Courtyard, Entrance
      makeAreaVolume('nave', L - 0.14, 0.06, W - 0.14, 0, 0.03, 0);
      makeAreaVolume('crypt', L - 1.0, 0.62, W - 0.5, -0.25, -0.42, 0);
      makeAreaVolume('courtyard', 2.8, 0.42, 1.9, 0.45, 0.21, z1 + 0.95);
      makeAreaVolume('entrance', 0.46, 1.28, 1.0, x1 + 0.23, 0.64, 0);

      // Exterior structural shell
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
        lineMat(0xffffff, 0.84),
      );

      // Exterior brickworks buttress piers + internal mezzanine rail
      const detailPts: [number, number, number][] = [];
      for (let i = 0; i <= 6; i++) {
        const bx = x0 + (L / 6) * i;
        detailPts.push([bx, 0, z1 + 0.08], [bx, H, z1 + 0.08]);
        detailPts.push([bx, 0, z0 - 0.08], [bx, H, z0 - 0.08]);
      }
      // Subtle mezzanine balcony along rear wall of Nave
      detailPts.push([x0 + 0.2, 1.05, z0 + 0.55], [x1 - 1.4, 1.05, z0 + 0.55]);
      detailPts.push([x0 + 0.2, 1.05, z0 + 0.55], [x0 + 0.2, 1.05, z0]);
      detailPts.push([x1 - 1.4, 1.05, z0 + 0.55], [x1 - 1.4, 1.05, z0]);
      addSegments(detailPts, lineMat(0xffffff, 0.26));

      // Internal roof trusses
      const trusses: [number, number, number][] = [];
      for (let i = 1; i < 7; i++) {
        const tx = x0 + (L / 7) * i;
        trusses.push([tx, H, z0], [tx, peak, 0], [tx, peak, 0], [tx, H, z1], [tx, H, z0], [tx, H, z1]);
      }
      addSegments(trusses, lineMat(0xffffff, 0.16));

      // Basement Crypt barrel-vault ribs
      const cryptVault: [number, number, number][] = [];
      for (let i = 0; i < 5; i++) {
        const cx = x0 + 0.65 + i * 1.1;
        for (let a = 0; a < 8; a++) {
          const t1 = (a / 8) * Math.PI;
          const t2 = ((a + 1) / 8) * Math.PI;
          cryptVault.push(
            [cx, -0.72 + Math.sin(t1) * 0.52, -Math.cos(t1) * 1.12],
            [cx, -0.72 + Math.sin(t2) * 0.52, -Math.cos(t2) * 1.12],
          );
        }
      }
      addSegments(cryptVault, lineMat(0xde122c, 0.34));

      // Courtyard recessed bench blocks
      for (let b = 0; b < 3; b++) {
        const bBox = new THREE.BoxGeometry(0.45, 0.12, 0.72);
        const bw = new THREE.LineSegments(new THREE.EdgesGeometry(bBox), lineMat(0xffffff, 0.42));
        bw.position.set(-0.35 + b * 0.78, 0.06, z1 + 0.95);
        root.add(bw);
      }

      // Arched industrial windows along front & back walls
      const archPts: [number, number, number][] = [];
      [z1, z0].forEach((zw) => {
        for (let i = 0; i < 6; i++) {
          const cx = x0 + 0.6 + i * 0.96;
          const hw = 0.22;
          const wy0 = 0.35;
          const wy1 = 1.25;
          archPts.push([cx - hw, wy0, zw], [cx + hw, wy0, zw]);
          archPts.push([cx - hw, wy0, zw], [cx - hw, wy1, zw]);
          archPts.push([cx + hw, wy0, zw], [cx + hw, wy1, zw]);
          for (let a = 0; a < 6; a++) {
            const t1 = (a / 6) * Math.PI;
            const t2 = ((a + 1) / 6) * Math.PI;
            archPts.push(
              [cx - Math.cos(t1) * hw, wy1 + Math.sin(t1) * hw * 1.15, zw],
              [cx - Math.cos(t2) * hw, wy1 + Math.sin(t2) * hw * 1.15, zw],
            );
          }
        }
      });
      addSegments(archPts, lineMat(0xffffff, 0.58));

      // Arched entrance double doors
      const entPts: [number, number, number][] = [
        [x1, 0, -0.35], [x1, 0.92, -0.35],
        [x1, 0, 0.35], [x1, 0.92, 0.35],
        [x1, 0, 0], [x1, 1.22, 0],
      ];
      for (let a = 0; a < 8; a++) {
        const t1 = (a / 8) * Math.PI;
        const t2 = ((a + 1) / 8) * Math.PI;
        entPts.push(
          [x1, 0.92 + Math.sin(t1) * 0.32, -Math.cos(t1) * 0.35],
          [x1, 0.92 + Math.sin(t2) * 0.32, -Math.cos(t2) * 0.35],
        );
      }
      addSegments(entPts, lineMat(0xffffff, 0.92));

      // Glowing 3D False Saint cross mounted above the entrance
      const crossShape = new THREE.Shape();
      crossShape.moveTo(0, 0.42);
      crossShape.lineTo(0.08, 0.22);
      crossShape.lineTo(0.24, 0.14);
      crossShape.lineTo(0.08, 0.06);
      crossShape.lineTo(0, -0.4);
      crossShape.lineTo(-0.08, 0.06);
      crossShape.lineTo(-0.24, 0.14);
      crossShape.lineTo(-0.08, 0.22);
      crossShape.closePath();
      const crossGeo = new THREE.ExtrudeGeometry(crossShape, { depth: 0.06, bevelEnabled: false });
      const crossMesh = new THREE.Mesh(crossGeo, new THREE.MeshBasicMaterial({ color: 0xde122c }));
      crossMesh.rotation.y = Math.PI * 0.5;
      crossMesh.position.set(x1 + 0.04, 2.15, 0);
      root.add(crossMesh);

      // Stepped brickworks chimney (fits fully inside viewport frame)
      const chBox = new THREE.BoxGeometry(0.58, 4.5, 0.58);
      const chWire = new THREE.LineSegments(new THREE.EdgesGeometry(chBox), lineMat(0xffffff, 0.88));
      chWire.position.set(-0.6, 2.25, -z1 - 0.52);
      root.add(chWire);

      [1.5, 3.0, 4.46].forEach((cy) => {
        const collar = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.66, 0.06, 0.66));
        const cw = new THREE.LineSegments(collar, lineMat(0xffffff, 0.65));
        cw.position.set(-0.6, cy, -z1 - 0.52);
        root.add(cw);
      });

      // Red dashed visitor route through courtyard to main door
      const routePts: [number, number, number][] = [
        [0.45, 0.06, z1 + 1.55], [0.45, 0.06, z1],
        [0.45, 0.06, z1], [x1 - 0.2, 0.06, 0],
      ];
      const routeGeo = new THREE.BufferGeometry().setFromPoints(routePts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      const routeMat = new THREE.LineDashedMaterial({ color: 0xde122c, dashSize: 0.2, gapSize: 0.14, transparent: true, opacity: 0.88 });
      const routeLine = new THREE.Line(routeGeo, routeMat);
      routeLine.computeLineDistances();
      root.add(routeLine);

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
    if (areas.includes('crypt') && !areas.includes('nave')) {
      this.orbitTarget = 0.88;
      this.heightTarget = 4.2;
    } else if (areas.includes('courtyard') && !areas.includes('nave')) {
      this.orbitTarget = 0.36;
      this.heightTarget = 5.8;
    } else if (areas.includes('entrance') && !areas.includes('nave')) {
      this.orbitTarget = 1.18;
      this.heightTarget = 5.2;
    } else {
      this.orbitTarget = 0.62;
      this.heightTarget = 6.2;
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
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
    }
    this.draw();
  }

  public draw(): void {
    if (!this.renderer || !this.scene || !this.camera || !this.rootGroup) return;

    const ease = this.reducedMotion ? 1 : 0.08;
    this.orbitAngle += (this.orbitTarget - this.orbitAngle) * ease;
    this.currentHeight += (this.heightTarget - this.currentHeight) * ease;

    const radius = this.camera.aspect < 1 ? 15.8 : 13.4;
    this.camera.position.x = Math.sin(this.orbitAngle) * radius;
    this.camera.position.z = Math.cos(this.orbitAngle) * radius;
    this.camera.position.y = this.currentHeight;
    this.camera.lookAt(0, 1.85, 0.1);

    this.areaMeshes.forEach((mats, area) => {
      const active = this.activeAreas.has(area);
      mats.fill.opacity = active ? 0.22 + this.pulse * 0.22 : 0.0;
      mats.edge.opacity = active ? 0.96 : 0.26;
    });

    this.renderer.render(this.scene, this.camera);
  }

  private disposeSceneResources(): void {
    this.scene?.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Line) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    this.areaMeshes.clear();
  }

  public dispose(): void {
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
