import * as THREE from 'three';
import {
  buildFacetedCrossGeometry,
  createCrossEnvironment,
  createGunmetalCrossMaterial,
  createOrbitalRing,
} from './crossGeometry';

export class CrossStage {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private activeCanvas: HTMLCanvasElement | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private group: THREE.Group | null = null;
  private ringGroup: THREE.Group | null = null;
  private ringMat: THREE.MeshBasicMaterial | null = null;
  private glitchMat: THREE.ShaderMaterial | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private sweepLight: THREE.SpotLight | null = null;
  private rimRight: THREE.PointLight | null = null;
  private rimLeft: THREE.PointLight | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private embers: THREE.Points | null = null;
  private fallbackImg: HTMLImageElement | null = null;
  private ownedTextures: THREE.Texture[] = [];
  private disposed = false;
  private initGen = 0;
  private lastProgress = 0;
  private lastTimeSec = 0;
  private lastBass = 0;
  private dragYaw = 0;
  private dragTargetYaw = 0;
  private isDragging = false;
  private activePointerId: number | null = null;
  private dragStartX = 0;
  private dragBaseYaw = 0;
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onContextLostBound: (e: Event) => void;
  private onContextRestoredBound: () => void;
  private onPointerDownBound: (e: PointerEvent) => void;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerUpBound: (e?: PointerEvent) => void;
  private onWindowBlurBound: () => void;

  constructor(container: HTMLElement) {
    this.container = container;
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    this.onReducedMotionBound = (e: MediaQueryListEvent) => {
      this.reducedMotion = e.matches;
    };
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      console.warn('[CrossStage] WebGL context lost; mounting fallback.');
      this.teardownRenderer(false);
      this.mountFallback();
    };
    this.onContextRestoredBound = () => {
      if (this.disposed) return;
      if (this.fallbackImg) {
        this.fallbackImg.remove();
        this.fallbackImg = null;
      }
      if (!this.renderer) {
        this.teardownRenderer(true);
        this.init();
      }
    };
    this.onPointerDownBound = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this.activePointerId !== null) return;
      this.activePointerId = e.pointerId;
      this.isDragging = true;
      this.dragStartX = e.clientX;
      this.dragBaseYaw = this.dragTargetYaw;
      this.container.style.cursor = 'grabbing';
      try {
        this.container.setPointerCapture?.(e.pointerId);
      } catch {
        // Ignore if element is detached or capture unsupported
      }
    };
    this.onPointerMoveBound = (e: PointerEvent) => {
      if (!this.isDragging || (this.activePointerId !== null && e.pointerId !== this.activePointerId)) return;
      const dx = e.clientX - this.dragStartX;
      this.dragTargetYaw = Math.max(-1.6, Math.min(1.6, this.dragBaseYaw + dx * 0.008));
    };
    this.onPointerUpBound = (e?: PointerEvent) => {
      if (!this.isDragging) return;
      if (e && this.activePointerId !== null && e.pointerId !== this.activePointerId) return;
      if (this.activePointerId !== null) {
        try {
          this.container.releasePointerCapture?.(this.activePointerId);
        } catch {
          // Ignore already-released capture
        }
      }
      this.activePointerId = null;
      this.isDragging = false;
      this.container.style.cursor = 'grab';
    };
    this.onWindowBlurBound = () => this.onPointerUpBound();

    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.container.style.cursor = 'grab';
    this.container.style.touchAction = 'pan-y';
    this.container.addEventListener('pointerdown', this.onPointerDownBound);
    this.container.addEventListener('lostpointercapture', this.onPointerUpBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    window.addEventListener('blur', this.onWindowBlurBound);
    this.init();
  }

  private init(): void {
    const gen = ++this.initGen;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.domElement.className = 'turn-gl';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound, false);
      renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);
      this.activeCanvas = renderer.domElement;
      this.container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.08, 8.8);

      this.scene = scene;
      this.renderer = renderer;
      this.envRT = createCrossEnvironment(renderer);
      scene.environment = this.envRT.texture;

      // Studio lighting rig: crisp cool silver key sweep + blazing crimson bevel rims
      scene.add(new THREE.AmbientLight(0x14080c, 0.45));

      const keyLight = new THREE.DirectionalLight(0xf4f7fc, 3.6);
      keyLight.position.set(-4.2, 3.4, 4.8);
      scene.add(keyLight);

      const sweepLight = new THREE.SpotLight(0xffffff, 22, 24, Math.PI * 0.24, 0.72, 1.4);
      sweepLight.position.set(-3.2, 1.6, 5.2);
      scene.add(sweepLight);

      const rimRight = new THREE.PointLight(0xde122c, 26, 14);
      rimRight.position.set(3.4, -0.4, -0.6);
      scene.add(rimRight);

      const rimLeft = new THREE.PointLight(0xff1c36, 22, 14);
      rimLeft.position.set(-3.6, -1.0, -0.8);
      scene.add(rimLeft);

      const underBounce = new THREE.PointLight(0x9e0a1e, 14, 12);
      underBounce.position.set(0, -3.2, 0.4);
      scene.add(underBounce);

      const group = new THREE.Group();
      scene.add(group);

      const crossGeo = buildFacetedCrossGeometry();
      const crossMat = createGunmetalCrossMaterial(this.ownedTextures);
      const crossMesh = new THREE.Mesh(crossGeo, crossMat);
      crossMesh.scale.setScalar(1.12);
      group.add(crossMesh);

      // Etched hollow crimson-silver "FALSE SAINT" orbital text ring around upper crossbar (verified in f1485-f1545)
      const { group: ringGroup, ringMesh } = createOrbitalRing(
        this.ownedTextures,
        () => this.disposed || this.initGen !== gen,
        () => this.render(this.lastProgress, this.lastTimeSec, this.lastBass),
      );
      ringGroup.scale.setScalar(1.06);
      ringGroup.position.y = 0.24;
      const ringMat = ringMesh.material as THREE.MeshBasicMaterial;
      ringMat.opacity = 0;
      group.add(ringGroup);

      // Horizontal crimson/white slice-glitch burst during Saint -> Cross morph entry (f1440-f1470)
      const glitchMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uBurst: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uBurst;
          varying vec2 vUv;
          float hash(float n) { return fract(sin(n) * 43758.5453123); }
          void main() {
            if (uBurst < 0.01) discard;
            float row = floor(vUv.y * 42.0);
            float r1 = hash(row + floor(uTime * 18.0) * 1.13);
            float r2 = hash(row * 1.7 + 5.1);
            float centerBand = exp(-pow((vUv.y - 0.54) * 3.8, 2.0));
            float slice = step(0.42, r1) * centerBand;
            float widthMask = smoothstep(0.08, 0.30, vUv.x - (r2 - 0.5) * 0.25) * (1.0 - smoothstep(0.70, 0.92, vUv.x - (r2 - 0.5) * 0.25));
            float a = slice * widthMask * uBurst * 0.92;
            vec3 col = mix(vec3(0.95, 0.08, 0.22), vec3(1.0, 0.90, 0.92), step(0.72, r2));
            gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
          }
        `,
      });
      const glitchPlane = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 4.6), glitchMat);
      glitchPlane.position.set(0, 0.22, 1.15);
      glitchPlane.renderOrder = 6;
      scene.add(glitchPlane);

      // Subtle dark-crimson drifting dust motes
      const pCount = 42;
      const pArr = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pArr[i * 3] = (Math.random() - 0.5) * 7.2;
        pArr[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
        pArr[i * 3 + 2] = (Math.random() - 0.5) * 4.2;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xff3b52,
        size: 0.024,
        transparent: true,
        opacity: 0.28,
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
      this.ringMat = ringMat;
      this.glitchMat = glitchMat;
      this.keyLight = keyLight;
      this.sweepLight = sweepLight;
      this.rimRight = rimRight;
      this.rimLeft = rimLeft;
      this.embers = embers;
      this.resize();
    } catch (err) {
      console.warn('[CrossStage] WebGL init failed; mounting fallback.', err);
      this.teardownRenderer(true);
      this.mountFallback();
    }
  }

  private mountFallback(): void {
    if (this.fallbackImg) return;
    const img = document.createElement('img');
    img.src = './assets/img/mc-e5e40a.webp';
    img.alt = '';
    img.className = 'turn-fallback';
    img.onerror = () => console.warn('[CrossStage] Fallback image mc-e5e40a.webp failed to load.');
    this.container.appendChild(img);
    this.fallbackImg = img;
  }

  public resize(): void {
    const w = Math.max(120, this.container.clientWidth || window.innerWidth);
    const h = Math.max(120, this.container.clientHeight || window.innerHeight);
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / Math.max(1, h);
      this.camera.position.z = w < 560 ? 13.4 : w < 760 ? 10.8 : 8.8;
      this.camera.updateProjectionMatrix();
    }
  }

  public render(progress: number, timeSec: number, bass: number): void {
    const p = Math.max(0, Math.min(1, progress));
    this.lastProgress = p;
    this.lastTimeSec = timeSec;
    this.lastBass = bass;
    if (this.fallbackImg) {
      const deg = (p - 0.5) * 42 + this.dragTargetYaw * 35;
      const sc = this.reducedMotion ? 0.96 : 0.92 + bass * 0.06;
      this.fallbackImg.style.transform = `translate(-50%, -50%) rotateY(${deg}deg) scale(${sc})`;
      return;
    }
    if (!this.renderer || !this.scene || !this.camera || !this.group) return;

    const ease = this.reducedMotion ? 1 : 0.1;
    this.dragYaw += (this.dragTargetYaw - this.dragYaw) * ease;

    // Gentle scroll-linked yaw matching stage_cross-b5ca59.webp (-28 deg -> +22 deg) + subtle idle sway + user drag
    const sway = this.reducedMotion ? 0 : Math.sin(timeSec * 0.48) * 0.08;
    this.group.rotation.y = (p - 0.46) * 1.15 + sway + this.dragYaw;
    this.group.rotation.x = Math.sin(p * Math.PI) * 0.08 - 0.04;
    this.group.position.y = -0.18 + (0.38 - p) * 0.22;

    // Orbital "FALSE SAINT" ring fades in cleanly after cross forms (f1485-f1545)
    if (this.ringGroup && this.ringMat) {
      const ringAlpha = Math.max(0, Math.min(1, (p - 0.36) / 0.18));
      this.ringMat.opacity = ringAlpha * 0.88;
      this.ringGroup.rotation.y = this.reducedMotion ? 0.22 : -timeSec * 0.34 - p * 1.4;
    }

    // Horizontal crimson/white slice-glitch burst during Saint -> Cross morph (f1440-f1470)
    if (this.glitchMat) {
      const burst = this.reducedMotion ? 0 : Math.max(0, 1 - Math.abs(p - 0.29) / 0.14);
      this.glitchMat.uniforms.uTime.value = timeSec;
      this.glitchMat.uniforms.uBurst.value = burst * burst;
    }

    // Cool specular light sweeps horizontally across the diamond ridges as the user scrolls
    if (this.sweepLight) {
      const sx = -3.8 + p * 7.6;
      this.sweepLight.position.set(sx, 1.4 + Math.sin(p * Math.PI) * 1.1, 5.2);
      this.sweepLight.intensity = 20 + bass * 14;
    }
    if (this.keyLight) {
      this.keyLight.intensity = 3.4 + bass * 1.4;
    }
    if (this.rimRight) this.rimRight.intensity = 24 + bass * 22;
    if (this.rimLeft) this.rimLeft.intensity = 20 + bass * 18;

    if (this.embers && !this.reducedMotion) {
      this.embers.rotation.y = timeSec * 0.03;
    }

    this.group.scale.setScalar(1 + bass * 0.04);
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

  private teardownRenderer(removeCanvas: boolean): void {
    this.disposeSceneResources();
    if (removeCanvas && this.activeCanvas) {
      this.activeCanvas.removeEventListener('webglcontextlost', this.onContextLostBound);
      this.activeCanvas.removeEventListener('webglcontextrestored', this.onContextRestoredBound);
      this.activeCanvas.remove();
      this.activeCanvas = null;
    }
    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.group = null;
    this.ringGroup = null;
    this.ringMat = null;
    this.glitchMat = null;
    this.keyLight = null;
    this.sweepLight = null;
    this.rimRight = null;
    this.rimLeft = null;
    this.embers = null;
  }

  public dispose(): void {
    this.disposed = true;
    this.initGen++;
    this.onPointerUpBound();
    this.container.style.cursor = '';
    this.container.style.touchAction = '';
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    this.container.removeEventListener('pointerdown', this.onPointerDownBound);
    this.container.removeEventListener('lostpointercapture', this.onPointerUpBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    window.removeEventListener('blur', this.onWindowBlurBound);
    this.teardownRenderer(true);
  }
}
