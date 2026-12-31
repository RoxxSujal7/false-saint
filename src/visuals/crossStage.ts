import * as THREE from 'three';
import {
  buildFacetedCrossGeometry,
  createCrossEnvironment,
  createGunmetalCrossMaterial,
  createOrbitalRing,
  setOrbitalRingClipping,
  setOrbitalRingOpacity,
} from './crossGeometry';

export class CrossStage {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private activeCanvas: HTMLCanvasElement | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private group: THREE.Group | null = null;
  private ringGroup: THREE.Group | null = null;
  private saintPlane: THREE.Mesh | null = null;
  private saintMat: THREE.ShaderMaterial | null = null;
  private crossClipPlane: THREE.Plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 10);
  private glitchPlane: THREE.Mesh | null = null;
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
  private isMobTurn = false;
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
      renderer.localClippingEnabled = true;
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

      const rimRight = new THREE.PointLight(0xff0c26, 38, 16);
      rimRight.position.set(3.2, -0.35, -0.45);
      scene.add(rimRight);

      const rimLeft = new THREE.PointLight(0xff1430, 32, 16);
      rimLeft.position.set(-3.4, -0.85, -0.65);
      scene.add(rimLeft);

      const underBounce = new THREE.PointLight(0x9e0a1e, 14, 12);
      underBounce.position.set(0, -3.2, 0.4);
      scene.add(underBounce);

      const group = new THREE.Group();
      scene.add(group);

      const crossGeo = buildFacetedCrossGeometry();
      const crossMat = createGunmetalCrossMaterial(this.ownedTextures);
      // Turn-only obsidian-gloss scalar tuning (leaves THE MARK & Footer Cross untouched)
      crossMat.color.setHex(0x8c929c);
      crossMat.roughness = crossMat.roughnessMap ? 0.68 : 0.22;
      crossMat.clearcoat = 0.72;
      crossMat.clearcoatRoughness = 0.10;
      crossMat.envMapIntensity = 2.4;
      crossMat.clippingPlanes = [this.crossClipPlane];
      crossMat.clipShadows = false;
      const crossMesh = new THREE.Mesh(crossGeo, crossMat);
      crossMesh.scale.setScalar(1.12);
      group.add(crossMesh);

      // True 3D extruded glossy crimson-chrome "FALSE ✦ SAINT" orbital text ring (SC-46)
      const { group: ringGroup } = createOrbitalRing(
        this.ownedTextures,
        () => this.disposed || this.initGen !== gen,
        () => this.render(this.lastProgress, this.lastTimeSec, this.lastBass),
      );
      ringGroup.scale.setScalar(1.06);
      ringGroup.position.y = 0.80;
      ringGroup.rotation.set(0.14, 0, -0.05);
      setOrbitalRingOpacity(ringGroup, 0);
      setOrbitalRingClipping(ringGroup, [this.crossClipPlane]);
      group.add(ringGroup);

      // Deterministic scroll-driven Saint bust inside #turn aperture (VF-015: f1410 -> f1440 -> f1470 -> f1500)
      const saintTex = new THREE.TextureLoader().load('./assets/img/st_front-405d16.webp');
      saintTex.colorSpace = THREE.SRGBColorSpace;
      saintTex.minFilter = THREE.LinearFilter;
      saintTex.magFilter = THREE.LinearFilter;
      this.ownedTextures.push(saintTex);

      const saintMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: saintTex },
          uSeamY: { value: 2.8 },
          uAlpha: { value: 1.0 },
          uSliceAmp: { value: 1.0 },
          uBass: { value: 0.0 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying float vWorldY;
          void main() {
            vUv = uv;
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldY = wp.y;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uSeamY;
          uniform float uAlpha;
          uniform float uSliceAmp;
          uniform float uBass;
          varying vec2 vUv;
          varying float vWorldY;
          float hash(float n) { return fract(sin(n) * 43758.5453123); }
          void main() {
            if (uAlpha < 0.01) discard;
            float distAbove = vWorldY - uSeamY;
            if (distAbove > 0.14) discard;

            // Deterministic horizontal slice displacement strictly near the morph boundary (f1440-f1470)
            float band = exp(-pow(distAbove / 0.34, 2.0)) * uSliceAmp;
            float row = floor(vWorldY * 14.0);
            float rShift = (hash(row * 1.91 + 3.7) - 0.5) * 0.24 * band;
            float rGate = step(0.28, hash(row * 2.37 + 1.3));
            vec2 sUv = vec2(vUv.x + rShift * rGate, vUv.y);
            if (sUv.x < 0.0 || sUv.x > 1.0) discard;

            vec4 tex = texture2D(uMap, sUv);
            if (tex.a < 0.06) discard;

            // Replace lower chest white graffiti inside #turn with matching crimson plaster tone (no dark ghosted letters)
            float isChestPaint = smoothstep(0.24, 0.42, min(tex.g, tex.b)) * (1.0 - smoothstep(0.24, 0.30, sUv.y)) * step(0.10, sUv.y);
            float rawLum = max(tex.r * 0.65, tex.g * 0.55 + tex.b * 0.45);
            float chestTone = 0.56 + 0.08 * sin(sUv.x * 12.0);
            float lum = mix(rawLum, chestTone, isChestPaint);
            float shadowFace = smoothstep(0.08, 0.72, lum);
            vec3 crimson = mix(vec3(0.04, 0.002, 0.006), vec3(0.86, 0.04, 0.14) * (1.05 + uBass * 0.22), shadowFace);
            // Hot pink-white slice rim glowing right along the descending morph cut
            float edgeGlow = exp(-pow((vWorldY - uSeamY) / 0.16, 2.0)) * uSliceAmp * (0.45 + 0.55 * rGate);
            vec3 col = mix(crimson, vec3(1.0, 0.78, 0.84), clamp(edgeGlow * 0.92, 0.0, 1.0));
            // Soft bottom taper matching #turn horizontal aperture
            float outA = tex.a * uAlpha * (1.0 - smoothstep(-0.02, 0.14, distAbove));
            gl_FragColor = vec4(col, clamp(outA, 0.0, 1.0));
          }
        `,
      });
      const saintPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.35, 5.45), saintMat);
      saintPlane.position.set(0, -0.22, -0.04);
      saintPlane.renderOrder = 2;
      scene.add(saintPlane);

      // Horizontal crimson/white slice-glitch burst riding exact morph seam (f1440-f1470)
      const glitchMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uSeed: { value: 0 },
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
          uniform float uSeed;
          uniform float uBurst;
          varying vec2 vUv;
          float hash(float n) { return fract(sin(n) * 43758.5453123); }
          void main() {
            if (uBurst < 0.01) discard;
            float row = floor(vUv.y * 28.0);
            float r1 = hash(row + uSeed * 1.13);
            float r2 = hash(row * 1.7 + 5.1);
            float centerBand = exp(-pow((vUv.y - 0.5) * 4.2, 2.0));
            float slice = step(0.40, r1) * centerBand;
            float widthMask = smoothstep(0.06, 0.28, vUv.x - (r2 - 0.5) * 0.28) * (1.0 - smoothstep(0.72, 0.94, vUv.x - (r2 - 0.5) * 0.28));
            float a = slice * widthMask * uBurst * 0.95;
            vec3 col = mix(vec3(0.96, 0.06, 0.20), vec3(1.0, 0.88, 0.92), step(0.68, r2));
            gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
          }
        `,
      });
      const glitchPlane = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.65), glitchMat);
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
      this.saintPlane = saintPlane;
      this.saintMat = saintMat;
      this.glitchPlane = glitchPlane;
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
      this.isMobTurn = w < 560;
      this.camera.position.z = this.isMobTurn ? 16.2 : w <= 760 ? 11.4 : 8.8;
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
    this.group.position.y = (this.isMobTurn ? -0.02 : -0.18) + (0.38 - p) * 0.22;

    // Deterministic scroll-driven Saint -> horizontal slice-glitch -> Cross handoff (VF-015: f1410 -> f1440 -> f1470 -> f1500)
    // Morph window: tp in [0.16, 0.50]; seam sweeps downward from +2.55 (crown) to -2.55 (chest base)
    const morphStart = 0.16;
    const morphEnd = 0.50;
    const morphT = Math.max(0, Math.min(1, (p - morphStart) / (morphEnd - morphStart)));
    const seamY = 2.55 - morphT * 5.10;

    // Cross clips strictly ABOVE seamY (constant = -seamY for normal (0, 1, 0))
    this.crossClipPlane.constant = -seamY;
    this.group.visible = p > morphStart - 0.02;

    if (this.saintPlane && this.saintMat) {
      const saintVisible = p < morphEnd + 0.04;
      this.saintPlane.visible = saintVisible;
      const fadeIn = Math.max(0, Math.min(1, (p - 0.06) / 0.10));
      const fadeOut = 1 - Math.max(0, Math.min(1, (p - (morphEnd - 0.04)) / 0.06));
      this.saintMat.uniforms.uSeamY.value = seamY;
      this.saintMat.uniforms.uAlpha.value = fadeIn * fadeOut;
      this.saintMat.uniforms.uSliceAmp.value = this.reducedMotion ? 0.0 : Math.sin(morphT * Math.PI);
      this.saintMat.uniforms.uBass.value = Math.max(0, Math.min(1, bass));
      // Subtle downward poise matching f1410/f1440 framing inside aperture
      this.saintPlane.position.y = -0.22 + (morphT - 0.5) * -0.08;
      this.saintPlane.scale.setScalar(1 + bass * 0.02);
    }

    // Orbital "FALSE ✦ SAINT" extruded ring fades in cleanly after upper crossbar emerges
    if (this.ringGroup) {
      const ringAlpha = Math.max(0, Math.min(1, (p - 0.36) / 0.18));
      this.ringGroup.visible = ringAlpha > 0.02;
      setOrbitalRingOpacity(this.ringGroup, ringAlpha * 0.96);
      this.ringGroup.rotation.y = this.reducedMotion ? 0.22 : -timeSec * 0.34 - p * 1.4;
    }

    // Horizontal crimson/white slice-glitch wave rides deterministically along seamY
    if (this.glitchPlane && this.glitchMat) {
      const burst = this.reducedMotion ? 0 : Math.sin(morphT * Math.PI);
      this.glitchPlane.position.y = seamY;
      this.glitchMat.uniforms.uSeed.value = Math.floor(morphT * 24.0);
      this.glitchMat.uniforms.uBurst.value = burst * burst * 0.92;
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
    this.saintPlane = null;
    this.saintMat = null;
    this.glitchPlane = null;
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
