import * as THREE from 'three';

export class CrossStage {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private group: THREE.Group | null = null;
  private ringGroup: THREE.Group | null = null;
  private rimLight: THREE.PointLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private embers: THREE.Points | null = null;
  private fallbackImg: HTMLImageElement | null = null;
  private ownedTextures: THREE.Texture[] = [];
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onContextLostBound: (e: Event) => void;

  constructor(container: HTMLElement) {
    this.container = container;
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
      this.mountFallback();
    };
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.init();
  }

  private init(): void {
    try {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.24;
      renderer.domElement.className = 'turn-gl';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound, false);
      this.container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0.12, 7.6);

      // Machined-steel studio PMREM environment: cool silver key strips + crimson bounce
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x060103);

      const makeStrip = (w: number, h: number, color: number, x: number, y: number, z: number) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        envScene.add(m);
      };
      makeStrip(16, 1.2, 0xf2f4f8, -4.5, 3.2, 2.2);
      makeStrip(12, 2.2, 0xde122c, 4.8, -0.8, 2.8);
      makeStrip(10, 1.0, 0xffd2d8, -1.5, 5.2, -2.5);
      makeStrip(14, 1.5, 0x700614, 0, -4.5, 2.0);

      this.envRT = pmrem.fromScene(envScene, 0.035);
      scene.environment = this.envRT.texture;
      envScene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      pmrem.dispose();

      // Lighting rig emphasizing machined bevel facets
      scene.add(new THREE.AmbientLight(0x1b0306, 0.72));

      const keyLight = new THREE.DirectionalLight(0xff425c, 3.4);
      keyLight.position.set(3.8, 4.4, 5.0);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xde122c, 16, 18);
      rimLight.position.set(-2.8, 0.8, 3.0);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0xff1e3c, 12, 16);
      backLight.position.set(0.4, -1.6, -2.5);
      scene.add(backLight);

      const coolEdge = new THREE.DirectionalLight(0xeef2f7, 4.8);
      coolEdge.position.set(-4.6, 2.8, 3.0);
      scene.add(coolEdge);

      const group = new THREE.Group();
      scene.add(group);

      // Anisotropic brushed-steel albedo + dedicated roughness map
      const brushedCanvas = document.createElement('canvas');
      brushedCanvas.width = 512;
      brushedCanvas.height = 512;
      const bctx = brushedCanvas.getContext('2d');
      const roughCanvas = document.createElement('canvas');
      roughCanvas.width = 512;
      roughCanvas.height = 512;
      const rghCtx = roughCanvas.getContext('2d');
      if (bctx && rghCtx) {
        const bg = bctx.createLinearGradient(0, 0, 512, 512);
        bg.addColorStop(0, '#4f050f');
        bg.addColorStop(0.5, '#c21027');
        bg.addColorStop(1, '#260207');
        bctx.fillStyle = bg;
        bctx.fillRect(0, 0, 512, 512);

        rghCtx.fillStyle = '#383838';
        rghCtx.fillRect(0, 0, 512, 512);

        for (let i = 0; i < 900; i++) {
          const x = Math.random() * 512;
          const a = 0.04 + Math.random() * 0.14;
          bctx.fillStyle = i % 2 === 0 ? `rgba(255,140,152,${a})` : `rgba(0,0,0,${a * 1.6})`;
          bctx.fillRect(x, 0, 1 + Math.random() * 1.5, 512);

          const rv = 42 + Math.floor(Math.random() * 68);
          rghCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
          rghCtx.fillRect(x, 0, 1 + Math.random() * 2, 512);
        }
      }
      const metalTex = new THREE.CanvasTexture(brushedCanvas);
      metalTex.colorSpace = THREE.SRGBColorSpace;
      metalTex.wrapS = THREE.RepeatWrapping;
      metalTex.wrapT = THREE.RepeatWrapping;
      this.ownedTextures.push(metalTex);

      const roughTex = new THREE.CanvasTexture(roughCanvas);
      roughTex.wrapS = THREE.RepeatWrapping;
      roughTex.wrapT = THREE.RepeatWrapping;
      this.ownedTextures.push(roughTex);

      // Exact False Saint sharp diamond-flare cross profile
      const shape = new THREE.Shape();
      const s = 0.036;
      const pts: [number, number][] = [
        [0, 50], [8.2, 31.6], [1.6, 19.9], [13.1, 26.7], [31.5, 18.6],
        [13.1, 10.5], [1.6, 17.3], [9.8, 4.0], [0, -49.8], [-9.8, 4.0],
        [-1.6, 17.3], [-13.1, 10.5], [-31.5, 18.6], [-13.1, 26.7], [-1.6, 19.9],
        [-8.2, 31.6],
      ];
      shape.moveTo(pts[0][0] * s, pts[0][1] * s);
      for (let i = 1; i < pts.length; i++) {
        shape.lineTo(pts[i][0] * s, pts[i][1] * s);
      }
      shape.closePath();

      const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.36,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.095,
        bevelThickness: 0.19,
      });
      extrudeGeo.center();

      const crossMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0xc41129),
        map: metalTex,
        roughnessMap: roughTex,
        metalness: 0.94,
        roughness: 0.28,
        envMapIntensity: 1.75,
        emissive: new THREE.Color(0x210206),
        emissiveIntensity: 0.55,
      });

      const crossMesh = new THREE.Mesh(extrudeGeo, crossMat);
      crossMesh.scale.set(1.18, 1.18, 1.18);
      group.add(crossMesh);

      // Orbiting 3D cylinder text ring ("FALSE SAINT")
      const ringCanvas = document.createElement('canvas');
      ringCanvas.width = 2048;
      ringCanvas.height = 256;
      const rctx = ringCanvas.getContext('2d');
      if (rctx) {
        rctx.clearRect(0, 0, 2048, 256);
        rctx.font = '700 138px "D", "I", sans-serif';
        rctx.textAlign = 'center';
        rctx.textBaseline = 'middle';
        const grad = rctx.createLinearGradient(0, 36, 0, 214);
        grad.addColorStop(0, '#ffe0e4');
        grad.addColorStop(0.42, '#de122c');
        grad.addColorStop(1, '#580610');
        rctx.fillStyle = grad;
        rctx.fillText('FALSE  SAINT  ·  FALSE  SAINT  ·', 1024, 128);
      }
      const ringTex = new THREE.CanvasTexture(ringCanvas);
      ringTex.colorSpace = THREE.SRGBColorSpace;
      ringTex.wrapS = THREE.RepeatWrapping;
      ringTex.anisotropy = 4;
      this.ownedTextures.push(ringTex);

      const ringGeo = new THREE.CylinderGeometry(1.78, 1.78, 0.44, 72, 1, true);
      const ringMat = new THREE.MeshBasicMaterial({
        map: ringTex,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ringGroup = new THREE.Group();
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.y = 0.62;
      ringGroup.rotation.z = -0.11;
      ringGroup.rotation.x = 0.14;
      ringGroup.add(ringMesh);
      group.add(ringGroup);

      // Subtle drifting dust motes
      const pCount = 50;
      const pArr = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pArr[i * 3] = (Math.random() - 0.5) * 6.5;
        pArr[i * 3 + 1] = (Math.random() - 0.5) * 5.0;
        pArr[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xff425c,
        size: 0.028,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const embers = new THREE.Points(pGeo, pMat);
      scene.add(embers);

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.group = group;
      this.ringGroup = ringGroup;
      this.rimLight = rimLight;
      this.keyLight = keyLight;
      this.embers = embers;

      this.resize();
    } catch {
      this.mountFallback();
    }
  }

  private mountFallback(): void {
    if (this.fallbackImg) return;
    const img = document.createElement('img');
    img.src = './assets/img/mc-e5e40a.webp';
    img.alt = '';
    img.className = 'turn-fallback';
    this.container.appendChild(img);
    this.fallbackImg = img;
  }

  public resize(): void {
    const w = Math.max(120, this.container.clientWidth || window.innerWidth);
    const h = Math.max(120, this.container.clientHeight || window.innerHeight);
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / Math.max(1, h);
      this.camera.position.z = w < 760 ? 9.6 : 7.4;
      this.camera.updateProjectionMatrix();
    }
  }

  public render(progress: number, timeSec: number, bass: number): void {
    const p = Math.max(0, Math.min(1, progress));
    if (this.fallbackImg) {
      const deg = (p - 0.5) * 42;
      this.fallbackImg.style.transform = `translate(-50%, -50%) rotateY(${deg}deg) scale(${0.92 + bass * 0.08})`;
      return;
    }
    if (!this.renderer || !this.scene || !this.camera || !this.group || !this.ringGroup) return;

    const sway = this.reducedMotion ? 0 : Math.sin(timeSec * 0.55) * 0.1;
    this.group.rotation.y = (p - 0.35) * Math.PI * 1.45 + sway;
    this.group.rotation.x = Math.sin(p * Math.PI) * 0.12;
    this.ringGroup.rotation.y = this.reducedMotion ? p * Math.PI : -timeSec * 0.34 - p * 1.5;

    if (this.embers && !this.reducedMotion) {
      this.embers.rotation.y = timeSec * 0.04;
    }

    const pulse = 1 + bass * 0.065;
    this.group.scale.setScalar(pulse);
    if (this.rimLight) this.rimLight.intensity = 14 + bass * 20;
    if (this.keyLight) this.keyLight.intensity = 3.2 + bass * 2.4;

    this.renderer.render(this.scene, this.camera);
  }

  private disposeSceneResources(): void {
    this.scene?.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    this.ownedTextures.forEach((t) => t.dispose());
    this.ownedTextures = [];
    this.envRT?.dispose();
    this.envRT = null;
  }

  public dispose(): void {
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    this.renderer?.domElement.removeEventListener('webglcontextlost', this.onContextLostBound);
    this.disposeSceneResources();
    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
  }
}
