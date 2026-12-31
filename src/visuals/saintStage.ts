import * as THREE from 'three';

export class SaintStage {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private saintGroup: THREE.Group | null = null;
  private ambientLight: THREE.AmbientLight | null = null;
  private coolFillLight: THREE.DirectionalLight | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private wingWhiteLight: THREE.DirectionalLight | null = null;
  private rimLight: THREE.PointLight | null = null;
  private backLight: THREE.PointLight | null = null;
  private leftShoulderRim: THREE.PointLight | null = null;
  private creedMixUniform = { value: 0 };
  private heroColor = new THREE.Color(0xb896a2);
  private creedColor = new THREE.Color(0x460712);
  private lineupColor = new THREE.Color(0x7c1428);
  private footerCrossGroup: THREE.Group | null = null;
  private footerRingGroup: THREE.Group | null = null;
  private footerGlowMat: THREE.ShaderMaterial | null = null;
  private footerEnvRT: THREE.WebGLRenderTarget | null = null;
  private footerInitState: 'idle' | 'loading' | 'ready' | 'failed' = 'idle';
  private footerInitGen = 0;
  private footerMode = false;
  private haloMat: THREE.ShaderMaterial | null = null;
  private streakMat: THREE.ShaderMaterial | null = null;
  private grainMat: THREE.ShaderMaterial | null = null;
  private embers: THREE.Points | null = null;
  private frontMat: THREE.MeshStandardMaterial | null = null;
  private backMat: THREE.MeshStandardMaterial | null = null;
  private dissolveCanvas: HTMLCanvasElement | null = null;
  private dissolveTex: THREE.CanvasTexture | null = null;
  private lastDissolve = -1;
  private graffitiGlowMesh: THREE.Mesh | null = null;
  private graffitiOverlayMat: THREE.ShaderMaterial | null = null;
  private glitchAccentsMat: THREE.ShaderMaterial | null = null;
  private heroIntroStart: number | null = null;

  private fallbackCtx: CanvasRenderingContext2D | null = null;
  private fallbackImg: HTMLImageElement | null = null;
  private disposed = false;

  private lightLevel = 0;
  private bassLevel = 0;
  private pointerX = 0;
  private pointerY = 0;
  private targetPointerX = 0;
  private targetPointerY = 0;
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private heroEl: HTMLElement | null = null;
  private creedEl: HTMLElement | null = null;
  private lineupEl: HTMLElement | null = null;
  private nights2El: HTMLElement | null = null;
  private cachedHeroH = 0;
  private cachedCreedTop = 0;
  private cachedLineupTop = 0;
  private cachedNights2Top = 0;
  private layoutMetricsValid = false;
  private ownedTextures: THREE.Texture[] = [];
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onResizeBound: () => void;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onContextLostBound: (e: Event) => void;
  private onContextRestoredBound: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    this.onReducedMotionBound = (e: MediaQueryListEvent) => {
      this.reducedMotion = e.matches;
    };
    this.onResizeBound = () => this.resize();
    this.onPointerMoveBound = (e: PointerEvent) => {
      if (this.reducedMotion) return;
      this.targetPointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      this.targetPointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      console.warn('[SaintStage] WebGL context lost; switching to 2D fallback.');
      this.disposeSceneResources();
      this.renderer?.dispose();
      this.renderer = null;
      this.clearSceneRefs();
      this.initFallback2D();
    };
    this.onContextRestoredBound = () => {
      if (this.disposed || this.renderer) return;
      this.fallbackCtx = null;
      this.initWebGL();
    };

    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    this.canvas.addEventListener('webglcontextlost', this.onContextLostBound, false);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);

    this.initWebGL();
  }

  private clearSceneRefs(): void {
    this.scene = null;
    this.camera = null;
    this.saintGroup = null;
    this.ambientLight = null;
    this.coolFillLight = null;
    this.keyLight = null;
    this.wingWhiteLight = null;
    this.rimLight = null;
    this.backLight = null;
    this.leftShoulderRim = null;
    this.creedMixUniform.value = 0;
    this.footerCrossGroup = null;
    this.footerRingGroup = null;
    this.footerGlowMat = null;
    this.footerEnvRT = null;
    this.footerInitGen++;
    this.footerInitState = 'idle';
    this.footerMode = false;
    this.haloMat = null;
    this.streakMat = null;
    this.grainMat = null;
    this.embers = null;
    this.frontMat = null;
    this.backMat = null;
    this.dissolveCanvas = null;
    this.dissolveTex = null;
    this.graffitiGlowMesh = null;
    this.graffitiOverlayMat = null;
    this.glitchAccentsMat = null;
    this.lastDissolve = -1;
  }

  private initWebGL(): void {
    try {
      const renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x060003, 0.055);

      const camera = new THREE.PerspectiveCamera(32, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 60);
      camera.position.set(0, 0.12, 7.95);

      // H1: Dramatic chiaroscuro rig — velvety near-black face shadow + cool magenta-crimson rim (counteracts ACES orange shift)
      const ambient = new THREE.AmbientLight(0x090004, 0.14);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xf01850, 1.25);
      keyLight.position.set(6.0, 2.4, 0.9);
      scene.add(keyLight);

      // Cool magenta-rose edge rim highlighting crown, hair part & right wing
      const wingWhiteLight = new THREE.DirectionalLight(0xff84b0, 1.25);
      wingWhiteLight.position.set(1.5, 5.2, 1.8);
      scene.add(wingWhiteLight);

      const rimLight = new THREE.PointLight(0xf2084d, 16, 18, 1.4);
      rimLight.position.set(2.5, 1.4, 1.8);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0xff0d4e, 26, 18, 1.38);
      backLight.position.set(1.8, 1.9, -2.4);
      scene.add(backLight);

      const coolFill = new THREE.DirectionalLight(0x120007, 0.14);
      coolFill.position.set(-4.2, -0.4, 2.0);
      scene.add(coolFill);

      // Tight short-range rose-white rim light on viewer-left collarbone/shoulder (preserves velvety dark left cheek)
      const leftShoulderRim = new THREE.PointLight(0xff7ca8, 9.5, 3.8, 2.0);
      leftShoulderRim.position.set(-1.55, -1.25, 1.15);
      scene.add(leftShoulderRim);

      // Soft radial halo sits on #hero CSS background (behind white wordmark) so #gl never dims "False Saint"
      const haloMat = null;

      const saintGroup = new THREE.Group();
      scene.add(saintGroup);

      // Elliptical right-wing flare + subtle horizontal wind-shear scanlines (halftone moved strictly behind "Saint" in CSS)
      const streakGeo = new THREE.PlaneGeometry(6.8, 5.2);
      const streakMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uEnergy: { value: 0.25 },
          uAlpha: { value: 1 },
          uReduced: { value: this.reducedMotion ? 1 : 0 },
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
          uniform float uEnergy;
          uniform float uAlpha;
          uniform float uReduced;
          varying vec2 vUv;
          void main() {
            vec2 p = (vUv - vec2(0.5)) * 2.0;
            float r2 = dot(p * vec2(1.0, 1.1), p * vec2(1.0, 1.1));
            float outer = exp(-r2 * 2.6) * smoothstep(1.0, 0.16, length(p));
            float core = exp(-dot((p - vec2(-0.10, 0.12)) * vec2(2.1, 2.7), (p - vec2(-0.10, 0.12)) * vec2(2.1, 2.7)));
            float animT = uReduced > 0.5 ? 0.0 : uTime;
            float scan = 0.90 + 0.10 * sin(p.y * 120.0 + animT * 1.4);
            float shimmer = 0.92 + 0.08 * sin(p.y * 12.0 + animT * 0.55);
            float glow = (outer * 0.42 + core * 0.44) * shimmer * scan * (0.50 + uEnergy * 0.36) * uAlpha;
            vec3 col = mix(vec3(0.92, 0.08, 0.32), vec3(1.0, 0.42, 0.68), clamp(core * 0.72, 0.0, 1.0));
            gl_FragColor = vec4(col * glow, clamp(glow, 0.0, 1.0));
          }
        `,
      });
      const streakMesh = new THREE.Mesh(streakGeo, streakMat);
      streakMesh.position.set(2.45, 0.92, -1.12);
      saintGroup.add(streakMesh);

      // Ultra-restrained analog pixel-block dash accents (matches af-live-04/05/11; off under reduced motion)
      const glitchAccentsMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uAlpha: { value: 1 },
          uReduced: { value: this.reducedMotion ? 1 : 0 },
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
          uniform float uAlpha;
          uniform float uReduced;
          varying vec2 vUv;
          float box(vec2 p, vec2 c, vec2 s) {
            vec2 d = abs(p - c) - s;
            return step(max(d.x, d.y), 0.0);
          }
          void main() {
            if (uReduced > 0.5 || uAlpha <= 0.01) discard;
            float t = uTime;
            // Two subtle slow-drifting crimson dash/square pairs near wing margins
            float cycleA = smoothstep(0.15, 0.35, sin(t * 0.95)) * (1.0 - smoothstep(0.85, 1.0, sin(t * 0.95)));
            float cycleB = smoothstep(0.25, 0.45, sin(t * 0.72 + 2.1));
            vec2 ca = vec2(0.375 + sin(t * 0.3) * 0.018, 0.635 + cos(t * 0.23) * 0.012);
            vec2 cb = vec2(0.648 + cos(t * 0.27) * 0.014, 0.545 + sin(t * 0.21) * 0.015);
            float dashA = box(vUv, ca, vec2(0.014, 0.003)) * 0.55 + box(vUv, ca + vec2(0.018, -0.008), vec2(0.0045, 0.006)) * 0.65;
            float dashB = box(vUv, cb, vec2(0.005, 0.007)) * 0.50;
            float m = (dashA * cycleA + dashB * cycleB) * uAlpha;
            vec3 col = mix(vec3(0.88, 0.06, 0.16), vec3(1.0, 0.92, 0.94), step(0.6, dashA * cycleA));
            gl_FragColor = vec4(col * m, clamp(m, 0.0, 0.75));
          }
        `,
      });
      const glitchPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 6.4), glitchAccentsMat);
      glitchPlane.position.z = 1.85;
      glitchPlane.renderOrder = 8;
      scene.add(glitchPlane);
      this.glitchAccentsMat = glitchAccentsMat;

      // Subtle atmospheric embers drifting in true 3D depth
      const count = 80;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 9.5;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
        positions[i * 3 + 2] = -2.2 + Math.random() * 4.5;
      }
      const emberGeo = new THREE.BufferGeometry();
      emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const emberMat = new THREE.PointsMaterial({
        color: 0xff2846,
        size: 0.026,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const embers = new THREE.Points(emberGeo, emberMat);
      scene.add(embers);

      // Subtle fullscreen vignette & fine analog film grain pass
      const grainGeo = new THREE.PlaneGeometry(22, 14);
      const grainMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uEnergy: { value: 0 },
          uAlpha: { value: 1 },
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
          uniform float uEnergy;
          uniform float uAlpha;
          varying vec2 vUv;
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }
          void main() {
            float n = (hash(vUv * 680.0 + fract(uTime * 11.0)) - 0.5) * 0.055;
            vec3 col = vec3(n > 0.0 ? 1.0 : 0.0);
            gl_FragColor = vec4(col, clamp(abs(n) * 0.14 * uAlpha, 0.0, 0.06));
          }
        `,
      });
      const grainPlane = new THREE.Mesh(grainGeo, grainMat);
      grainPlane.position.z = 2.2;
      grainPlane.renderOrder = 10;
      scene.add(grainPlane);

      const img = new Image();
      img.decoding = 'async';
      img.src = './assets/img/st_front-405d16.webp';
      img.onload = () => {
        if (this.disposed || this.renderer !== renderer) return;
        this.buildSculptedSaint(img, saintGroup);
        document.documentElement.classList.add('gl-ready');
      };
      img.onerror = () => {
        console.warn('[SaintStage] Failed to load st_front-405d16.webp.');
      };

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.saintGroup = saintGroup;
      this.ambientLight = ambient;
      this.coolFillLight = coolFill;
      this.keyLight = keyLight;
      this.wingWhiteLight = wingWhiteLight;
      this.rimLight = rimLight;
      this.backLight = backLight;
      this.leftShoulderRim = leftShoulderRim;
      this.haloMat = haloMat;
      this.streakMat = streakMat;
      this.grainMat = grainMat;
      this.embers = embers;

      // SC-45 Footer Cross is lazily initialized via ensureFooterCross() when #faq/#foot approaches
      this.resize();
    } catch (err) {
      console.warn('[SaintStage] WebGL init failed; switching to 2D fallback.', err);
      this.disposeSceneResources();
      this.renderer?.dispose();
      this.renderer = null;
      this.clearSceneRefs();
      this.initFallback2D();
    }
  }

  /**
   * Updates the 1x256 horizontal scanline dissolve alphaMap used when scrolling
   * from Creed into Lineup so the Saint slices into thin crimson bars matching ref-09-lineup.png.
   */
  private updateDissolveMask(dissolve: number): void {
    const q = Math.round(dissolve * 100) / 100;
    if (q === this.lastDissolve || !this.dissolveCanvas || !this.dissolveTex) return;
    this.lastDissolve = q;

    const ctx = this.dissolveCanvas.getContext('2d');
    if (!ctx) return;
    const h = this.dissolveCanvas.height;
    ctx.clearRect(0, 0, 1, h);

    if (q <= 0.01) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1, h);
    } else if (q >= 0.99) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 1, h);
    } else {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, 1, h);
      // Thin crisp horizontal scanline bands remaining primarily near the upper crown/shoulder zone
      const bands = 28;
      const bandH = h / bands;
      for (let i = 0; i < bands; i++) {
        const yNorm = i / bands; // 0 = top (crown), 1 = bottom (chest)
        const survive = (1 - q) * (1.28 - yNorm * 0.72);
        const phase = ((i * 7) % 11) / 11;
        if (survive > 0.12) {
          const fillH = Math.max(1, bandH * Math.min(1, survive * (0.65 + phase * 0.35)));
          const alpha = Math.max(0, Math.min(1, (survive - 0.10) * 1.4));
          ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
          ctx.fillRect(0, Math.round(i * bandH), 1, Math.round(fillH));
        }
      }
    }
    this.dissolveTex.needsUpdate = true;
  }

  private buildSculptedSaint(img: HTMLImageElement, parent: THREE.Group): void {
    const aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    const segX = 112;
    const segY = 136;
    const planeW = 4.55 * aspect;
    const planeH = 4.55;

    // Pre-blur heightfield so plaster contours sculpt smoothly without noisy luminance spikes
    const cols = segX + 1;
    const rows = segY + 1;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = cols;
    sampleCanvas.height = rows;
    const sctx = sampleCanvas.getContext('2d');
    let pixels: Uint8ClampedArray | null = null;
    if (sctx) {
      sctx.clearRect(0, 0, cols, rows);
      sctx.filter = 'blur(5px)';
      sctx.drawImage(img, 0, 0, cols, rows);
      sctx.filter = 'none';
      pixels = sctx.getImageData(0, 0, cols, rows).data;
    }

    const geo = new THREE.PlaneGeometry(planeW, planeH, segX, segY);
    const pos = geo.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const ix = i % cols;
      const iy = Math.floor(i / cols);
      const px = ix / Math.max(1, cols - 1);
      const py = iy / Math.max(1, rows - 1);

      let depth = 0;
      if (pixels) {
        const pIdx = (iy * cols + ix) * 4;
        const r = pixels[pIdx] / 255;
        const g = pixels[pIdx + 1] / 255;
        const b = pixels[pIdx + 2] / 255;
        const a = pixels[pIdx + 3] / 255;
        const lum = Math.max(r * 0.55, g * 0.6 + b * 0.45);

        // Smooth anatomical plaster bust envelope (head cranium, torso chest, swept-back wings)
        const cx = (px - 0.5) * 2;
        const cy = (py - 0.52) * 2;
        const cranium = Math.exp(-(cx * cx * 4.2 + (cy - 0.02) * (cy - 0.02) * 3.4)) * 0.86;
        const torso = Math.exp(-(cx * cx * 2.4 + (cy - 0.78) * (cy - 0.78) * 4.8)) * 0.68;
        const wingSweep = Math.min(1, Math.abs(cx)) * Math.exp(-(cy + 0.32) * (cy + 0.32) * 2.1) * -0.48;

        depth = a * (0.24 + lum * 0.1 + cranium + torso + wingSweep);
      }
      pos.setZ(i, depth);
    }

    geo.computeVertexNormals();

    // Fine matte plaster grain bump map
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = 256;
    bumpCanvas.height = 256;
    const bctx = bumpCanvas.getContext('2d');
    if (bctx) {
      const id = bctx.createImageData(256, 256);
      for (let i = 0; i < id.data.length; i += 4) {
        const v = 112 + Math.floor(Math.random() * 32);
        id.data[i] = v;
        id.data[i + 1] = v;
        id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      bctx.putImageData(id, 0, 0);
    }
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(4, 5);
    this.ownedTextures.push(bumpTex);

    // Separate bare-chest plaster base texture from "pray louder" white paint overlay (3W-01)
    // Exact white-paint bbox measured on st_front-405d16.webp (900x1088): x 0.358..0.729, y 0.759..0.886
    const texW = img.naturalWidth || 900;
    const texH = img.naturalHeight || 1088;
    const baseCanvas = document.createElement('canvas');
    baseCanvas.width = texW;
    baseCanvas.height = texH;
    const baseCtx = baseCanvas.getContext('2d');

    const grafCanvas = document.createElement('canvas');
    grafCanvas.width = texW;
    grafCanvas.height = texH;
    const grafCtx = grafCanvas.getContext('2d');

    if (baseCtx && grafCtx) {
      baseCtx.drawImage(img, 0, 0, texW, texH);

      const xMin = Math.floor(texW * 0.348);
      const xMax = Math.ceil(texW * 0.734);
      const yMin = Math.floor(texH * 0.748);
      const yMax = Math.ceil(texH * 0.896);

      // ROI-scoped read/write: ~64k px instead of full 979k px (100% bit-identical output)
      const roiX0 = Math.max(0, xMin - 24);
      const roiX1 = Math.min(texW, xMax + 24);
      const roiW = roiX1 - roiX0;
      const roiH = yMax - yMin;

      const srcData = baseCtx.getImageData(roiX0, yMin, roiW, roiH);
      const sd = srcData.data;
      const grafData = grafCtx.createImageData(roiW, roiH);
      const gd = grafData.data;

      const rxMin = xMin - roiX0;
      const rxMax = xMax - roiX0;
      const isPaintMask = new Uint8Array(roiW * roiH);
      for (let ry = 0; ry < roiH; ry++) {
        const rowOff = ry * roiW;
        for (let rx = rxMin; rx < rxMax; rx++) {
          const idx = (rowOff + rx) * 4;
          const r = sd[idx];
          const g = sd[idx + 1];
          const b = sd[idx + 2];
          const a = sd[idx + 3];
          if (a < 40) continue;
          const minGB = Math.min(g, b);
          // Strict white-paint isolation (excludes bright pink/red collarbone highlights!)
          const paintScore = Math.max(0, Math.min(1, (minGB - 138) / 48));
          if (paintScore > 0.08 && r > 175) {
            isPaintMask[rowOff + rx] = 1;
            gd[idx] = 255;
            gd[idx + 1] = Math.min(255, Math.round(230 + paintScore * 25));
            gd[idx + 2] = Math.min(255, Math.round(234 + paintScore * 21));
            gd[idx + 3] = Math.min(255, Math.round(paintScore * 255));
          }
        }
      }

      // Dilate mask by 2px horizontally when inpainting base so no faint pink outline remains on bare chest
      const inpaintMask = new Uint8Array(roiW * roiH);
      for (let ry = 0; ry < roiH; ry++) {
        const rowOff = ry * roiW;
        for (let rx = rxMin; rx < rxMax; rx++) {
          let hit = 0;
          for (let dx = -2; dx <= 2; dx++) {
            const nx = Math.max(0, Math.min(roiW - 1, rx + dx));
            if (isPaintMask[rowOff + nx]) { hit = 1; break; }
          }
          inpaintMask[rowOff + rx] = hit;
        }
      }

      // Smooth horizontal row-interpolation inpainting using nearest clean crimson plaster pixels
      const origCopy = new Uint8ClampedArray(sd);
      const searchLeftMin = Math.max(0, rxMin - 24);
      const searchRightMax = Math.min(roiW, rxMax + 24);
      for (let ry = 0; ry < roiH; ry++) {
        const rowOff = ry * roiW;
        for (let rx = rxMin; rx < rxMax; rx++) {
          const p = rowOff + rx;
          if (!inpaintMask[p]) continue;
          let lx = rx - 1;
          while (lx >= searchLeftMin && inpaintMask[rowOff + lx]) lx--;
          let rx2 = rx + 1;
          while (rx2 < searchRightMax && inpaintMask[rowOff + rx2]) rx2++;
          const li = (rowOff + Math.max(0, lx)) * 4;
          const ri = (rowOff + Math.min(roiW - 1, rx2)) * 4;
          const span = Math.max(1, rx2 - lx);
          const t = Math.max(0, Math.min(1, (rx - lx) / span));
          const oi = p * 4;
          const okL = lx >= 0 && origCopy[li + 3] > 60;
          const okR = rx2 < roiW && origCopy[ri + 3] > 60;
          if (okL && okR) {
            sd[oi] = Math.round(origCopy[li] * (1 - t) + origCopy[ri] * t);
            sd[oi + 1] = Math.round(origCopy[li + 1] * (1 - t) + origCopy[ri + 1] * t);
            sd[oi + 2] = Math.round(origCopy[li + 2] * (1 - t) + origCopy[ri + 2] * t);
          } else if (okL) {
            sd[oi] = origCopy[li]; sd[oi + 1] = origCopy[li + 1]; sd[oi + 2] = origCopy[li + 2];
          } else if (okR) {
            sd[oi] = origCopy[ri]; sd[oi + 1] = origCopy[ri + 1]; sd[oi + 2] = origCopy[ri + 2];
          }
        }
      }

      baseCtx.putImageData(srcData, roiX0, yMin);
      grafCtx.putImageData(grafData, roiX0, yMin);
    }

    // Restrained wing-tip emissive map ONLY (chest graffiti now lives cleanly on its own reveal shader!)
    const emCanvas = document.createElement('canvas');
    emCanvas.width = 512;
    emCanvas.height = 620;
    const ectx = emCanvas.getContext('2d');
    if (ectx) {
      // Only upper 42% can contain wing-tip emission; draw first so semi-transparent pixels keep exact RGB/A
      const emCutH = Math.ceil(emCanvas.height * 0.42);
      ectx.clearRect(0, 0, emCanvas.width, emCanvas.height);
      ectx.drawImage(img, 0, 0, emCanvas.width, emCanvas.height);
      ectx.fillStyle = '#000000';
      ectx.fillRect(0, emCutH, emCanvas.width, emCanvas.height - emCutH);
      const id = ectx.getImageData(0, 0, emCanvas.width, emCutH);
      const d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        const yNorm = Math.floor(i / 4 / emCanvas.width) / emCanvas.height;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const a = d[i + 3];
        if (a > 40 && yNorm < 0.42 && r > 220 && g > 110 && b > 110) {
          const w = Math.min(255, Math.round((Math.min(g, b) - 95) * 1.1));
          d[i] = 255;
          d[i + 1] = Math.round(w * 0.42);
          d[i + 2] = Math.round(w * 0.50);
          d[i + 3] = 255;
        } else {
          d[i] = 0;
          d[i + 1] = 0;
          d[i + 2] = 0;
          d[i + 3] = 255;
        }
      }
      ectx.putImageData(id, 0, 0);
    }
    const emTex = new THREE.CanvasTexture(emCanvas);
    emTex.colorSpace = THREE.SRGBColorSpace;
    this.ownedTextures.push(emTex);

    // 1x256 horizontal scanline dissolve alphaMap for Lineup transition
    const dissolveCanvas = document.createElement('canvas');
    dissolveCanvas.width = 1;
    dissolveCanvas.height = 256;
    const dissolveTex = new THREE.CanvasTexture(dissolveCanvas);
    dissolveTex.wrapS = THREE.ClampToEdgeWrapping;
    dissolveTex.wrapT = THREE.ClampToEdgeWrapping;
    dissolveTex.minFilter = THREE.NearestFilter;
    dissolveTex.magFilter = THREE.NearestFilter;
    this.dissolveCanvas = dissolveCanvas;
    this.dissolveTex = dissolveTex;
    this.ownedTextures.push(dissolveTex);
    this.updateDissolveMask(0);

    const tex = new THREE.CanvasTexture(baseCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.ownedTextures.push(tex);

    const grafTex = new THREE.CanvasTexture(grafCanvas);
    grafTex.colorSpace = THREE.SRGBColorSpace;
    grafTex.needsUpdate = true;
    this.ownedTextures.push(grafTex);

    const frontMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xb896a2),
      map: tex,
      alphaMap: dissolveTex,
      bumpMap: bumpTex,
      bumpScale: 0.018,
      transparent: true,
      alphaTest: 0.08,
      metalness: 0.08,
      roughness: 0.58,
      emissive: new THREE.Color(0xd4003a),
      emissiveMap: emTex,
      emissiveIntensity: 0.24,
      side: THREE.FrontSide,
    });
    const creedMixUniform = this.creedMixUniform;
    frontMat.customProgramCacheKey = () => 'saint-front-rim-v1';
    frontMat.onBeforeCompile = (shader) => {
      shader.uniforms.uCreedMix = creedMixUniform;
      shader.fragmentShader = `uniform float uCreedMix;\n` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        if (uCreedMix > 0.001) {
          vec3 nRim = normalize(normal);
          vec3 vRim = normalize(vViewPosition);
          float ndv = clamp(abs(dot(nRim, vRim)), 0.0, 1.0);
          float rim = pow(max(1.0 - ndv, 1e-4), 4.6);
          // Damp grazing edges near image borders and modulate by untinted map luminance so relief reads cleanly
          float edgeFade = smoothstep(0.03, 0.16, vMapUv.x) * smoothstep(0.97, 0.84, vMapUv.x) * smoothstep(0.02, 0.14, vMapUv.y);
          #ifdef USE_MAP
            vec3 rawTex = texture2D(map, vMapUv).rgb;
            float texLum = dot(rawTex, vec3(0.299, 0.587, 0.114));
          #else
            float texLum = 0.5;
          #endif
          float detailMod = 0.45 + 0.95 * smoothstep(0.05, 0.55, texLum);
          float headWeight = smoothstep(0.08, 0.72, vMapUv.y);
          totalEmissiveRadiance += vec3(0.92, 0.04, 0.16) * (rim * 1.85 * edgeFade * detailMod * (0.45 + 0.55 * headWeight)) * uCreedMix;
        }`,
      );
    };
    this.frontMat = frontMat;

    const bustMesh = new THREE.Mesh(geo, frontMat);
    bustMesh.position.set(0, 0, 0);
    bustMesh.name = 'saintRelief';
    parent.add(bustMesh);

    // Dedicated painted-letter overlay mesh driven by uReveal left-to-right brush mask (3W-01)
    const grafMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
      uniforms: {
        uMap: { value: grafTex },
        uReveal: { value: this.reducedMotion ? 1.0 : 0.0 },
        uOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uReveal;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec4 g = texture2D(uMap, vUv);
          if (g.a < 0.04) discard;
          // UV x spans graffiti bbox 0.352..0.735
          float lead = mix(0.34, 0.75, uReveal);
          float mask = 1.0 - smoothstep(lead - 0.025, lead + 0.008, vUv.x);
          float tip = exp(-pow((vUv.x - lead) * 42.0, 2.0)) * smoothstep(0.01, 0.08, uReveal) * (1.0 - smoothstep(0.94, 1.0, uReveal));
          vec3 col = mix(vec3(0.96, 0.90, 0.94), vec3(1.0, 0.95, 0.98), clamp(tip * 1.4, 0.0, 1.0));
          float a = g.a * mask * uOpacity * 0.90;
          if (a < 0.02) discard;
          gl_FragColor = vec4(col * (0.98 + tip * 0.58), a);
        }
      `,
    });
    const grafGeo = geo.clone();
    grafGeo.translate(0, 0, 0.008);
    const grafMesh = new THREE.Mesh(grafGeo, grafMat);
    grafMesh.name = 'saintGraffitiOverlay';
    grafMesh.renderOrder = 3;
    parent.add(grafMesh);
    this.graffitiOverlayMat = grafMat;

    // Subtle darkened depth-shell backing behind the relief for solid sculptural edge thickness
    const backGeo = geo.clone();
    backGeo.translate(0, 0, -0.14);
    const backMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1b0104),
      map: tex,
      alphaMap: dissolveTex,
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.88,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    this.backMat = backMat;
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.name = 'saintThicknessBack';
    parent.add(backMesh);

    // Soft additive neon horizontal bloom + left-to-right brush reveal over chest "pray louder" graffiti (f0168-f0300)
    const glowMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uOpacity: { value: 0.72 },
        uReveal: { value: this.reducedMotion ? 1.0 : 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform float uReveal;
        varying vec2 vUv;
        void main() {
          vec2 d = (vUv - vec2(0.5)) * vec2(2.0, 2.4);
          float g = exp(-dot(d, d) * 3.4);
          float bar = exp(-pow((vUv.y - 0.5) * 6.0, 2.0)) * exp(-pow((vUv.x - 0.5) * 2.1, 2.0));
          float sweepMask = 1.0 - smoothstep(max(0.0, uReveal - 0.14), uReveal + 0.02, vUv.x);
          float tip = exp(-pow((vUv.x - uReveal) * 14.0, 2.0)) * smoothstep(0.02, 0.12, uReveal) * (1.0 - smoothstep(0.92, 1.0, uReveal));
          float intensity = ((g * 0.48 + bar * 0.58) * sweepMask + tip * 0.58 * bar) * uOpacity;
          vec3 col = mix(vec3(1.0, 0.14, 0.44), vec3(1.0, 0.88, 0.94), clamp(bar * 0.72 + tip * 0.45, 0.0, 1.0));
          gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
        }
      `,
    });
    const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.72), glowMat);
    glowMesh.position.set(0.14, -1.16, 0.82);
    glowMesh.renderOrder = 4;
    parent.add(glowMesh);
    this.graffitiGlowMesh = glowMesh;
  }

  private initFallback2D(): void {
    this.fallbackCtx = this.canvas.getContext('2d');
    const img = new Image();
    img.src = './assets/img/st_front-405d16.webp';
    img.onload = () => {
      document.documentElement.classList.add('gl-ready');
    };
    this.fallbackImg = img;
    this.resize();
  }

  public startHeroIntro(): void {
    if (this.heroIntroStart !== null) return;
    this.heroIntroStart = performance.now() / 1000;
  }

  public setLightLevel(val: number): void {
    this.lightLevel = Math.max(0, Math.min(1, val));
  }

  public setBassLevel(val: number): void {
    this.bassLevel = Math.max(0, Math.min(1, val));
  }

  public invalidateLayout(): void {
    this.layoutMetricsValid = false;
  }

  public refreshLayoutMetrics(): void {
    if (this.layoutMetricsValid) return;
    const h = window.innerHeight || 900;
    this.heroEl = this.heroEl ?? document.getElementById('hero');
    this.creedEl = this.creedEl ?? document.getElementById('creed');
    this.lineupEl = this.lineupEl ?? document.getElementById('lineup');
    this.nights2El = this.nights2El ?? document.getElementById('nights2');
    this.cachedHeroH = this.heroEl?.offsetHeight || h;
    this.cachedCreedTop = this.creedEl?.offsetTop || this.cachedHeroH;
    this.cachedLineupTop = this.lineupEl?.offsetTop || this.cachedHeroH * 3;
    this.cachedNights2Top = this.nights2El?.offsetTop || this.cachedLineupTop + h * 1.4;
    this.layoutMetricsValid = true;
  }

  public resize(): void {
    this.layoutMetricsValid = false;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      this.camera.aspect = w / Math.max(1, h);
      this.camera.position.z = w <= 760 ? 11.4 : w <= 820 ? 10.6 : 7.95;
      this.camera.updateProjectionMatrix();
    } else if (this.fallbackCtx) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      this.fallbackCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  public render(scrollY: number, timeSec: number): void {
    if (this.disposed) return;

    this.pointerX += (this.targetPointerX - this.pointerX) * 0.06;
    this.pointerY += (this.targetPointerY - this.pointerY) * 0.06;

    const h = window.innerHeight || 900;
    const w = window.innerWidth || 1440;
    const isMobile = w <= 760;

    this.refreshLayoutMetrics();
    const heroH = this.cachedHeroH;
    const creedTop = this.cachedCreedTop;
    const lineupTop = this.cachedLineupTop;
    const nights2Top = this.cachedNights2Top;

    // 1. Hero -> Creed transition (smooth continuous glide into crimson-rimmed right-side silhouette matching f0878)
    const shiftT = Math.max(0, Math.min(1, (scrollY - heroH * 0.08) / Math.max(1, creedTop - heroH * 0.08 + h * 0.36)));
    const easedShift = shiftT * shiftT * (3 - 2 * shiftT);

    // 2. Creed -> Lineup lingering dark-red silhouette on right (matches f0990 & p7-ref-390-lineup.png),
    // dissolving cleanly out before Timetable (#nights2)
    const lineupEnter = Math.max(0, Math.min(1, (scrollY - (lineupTop - h * 0.55)) / Math.max(1, h * 0.55)));
    const dissolveStart = nights2Top - h * 1.05;
    const dissolveEnd = nights2Top - h * 0.12;
    const dissolve = Math.max(0, Math.min(1, (scrollY - dissolveStart) / Math.max(1, dissolveEnd - dissolveStart)));
    const alpha = Math.max(0, 1 - Math.max(0, (dissolve - 0.55) / 0.45));

    const energy = Math.min(1, this.lightLevel * 0.85 + this.bassLevel * 0.62);
    const breath = this.reducedMotion ? 0 : Math.sin(timeSec * 1.15) * 0.5 + 0.5;

    if (this.renderer && this.scene && this.camera && this.saintGroup) {
      if (alpha <= 0.01) {
        this.saintGroup.visible = false;
        if (this.embers) this.embers.visible = false;
        if (this.haloMat) this.haloMat.uniforms.uAlpha.value = 0;
        this.renderer.clear();
        return;
      }
      if (this.footerCrossGroup) this.footerCrossGroup.visible = false;
      if (this.footerMode && this.scene) {
        this.scene.environment = null;
        this.keyLight?.color.setHex(0xf01850);
        this.wingWhiteLight?.color.setHex(0xff84b0);
        this.footerMode = false;
      }
      this.saintGroup.visible = true;
      this.updateDissolveMask(dissolve);

      if (this.embers) {
        this.embers.visible = true;
        this.embers.rotation.y = this.reducedMotion ? 0 : timeSec * 0.028;
      }

      // Hero centered (subtle higher/larger Hero-only lift matching live cy=372) -> Creed high-right rim-lit silhouette -> Lineup pulls inward
      const isTabletPortrait = w <= 820 && !isMobile;
      const heroLift = (1 - easedShift) * (isMobile ? 0.22 : isTabletPortrait ? 0.62 : 0.24);
      const heroScaleBoost = (1 - easedShift) * (isMobile ? 0.0 : isTabletPortrait ? -0.10 : 0.07);
      const creedLift = easedShift * (1 - lineupEnter) * (isMobile ? 0.12 : 0.36);
      const targetX = easedShift * (isMobile ? 0.55 : 2.55) - lineupEnter * (isMobile ? 0.0 : 0.42);
      const targetY = (isMobile ? 0.42 : 0.08) + heroLift + creedLift - easedShift * (isMobile ? 0.16 : 0.44) + lineupEnter * (isMobile ? 0.0 : 0.24);
      const targetRotY = -0.05 - easedShift * (isMobile ? 0.48 : 0.62) + lineupEnter * (isMobile ? 0.0 : 0.20) + this.pointerX * 0.08 + (this.reducedMotion ? 0 : Math.sin(timeSec * 0.4) * 0.025);
      const targetRotX = 0.045 + this.pointerY * 0.04 + easedShift * 0.04;

      this.saintGroup.position.x = targetX;
      this.saintGroup.position.y = targetY;
      this.saintGroup.rotation.y = targetRotY;
      this.saintGroup.rotation.x = targetRotX;
      this.saintGroup.scale.setScalar((isMobile ? 0.86 : 1.03) + heroScaleBoost + easedShift * 0.24 - lineupEnter * (isMobile ? 0.0 : 0.24) + energy * 0.03);

      // Dramatic Hero chiaroscuro -> deep velvety black + crimson rim profile in Creed -> subtle red glow behind Lineup
      const creedDark = Math.max(0.06, 1 - easedShift * 0.94);
      const lineupDim = 1 - lineupEnter * 0.36;
      const creedRimFactor = easedShift * (1 - lineupEnter * 0.65) * (isMobile ? 0.15 : 1.0) * alpha;
      this.creedMixUniform.value = creedRimFactor;

      if (this.ambientLight) {
        this.ambientLight.intensity = 0.14 * (0.20 + 0.80 * (1 - easedShift * (1 - lineupEnter * 0.5)));
      }
      if (this.coolFillLight) {
        this.coolFillLight.intensity = 0.14 * (0.15 + 0.85 * (1 - easedShift * (1 - lineupEnter)));
      }
      if (this.keyLight) {
        this.keyLight.intensity = (0.90 + energy * 1.9 + breath * 0.14) * creedDark * lineupDim * alpha;
      }
      if (this.wingWhiteLight) {
        this.wingWhiteLight.intensity = (1.25 + energy * 0.45) * Math.max(0, 1 - easedShift * 1.25) * alpha;
      }
      if (this.leftShoulderRim) {
        this.leftShoulderRim.intensity = (9.5 + energy * 4.0) * Math.max(0, 1 - easedShift * 1.35) * alpha;
      }
      if (this.rimLight) {
        // Tuck rimLight behind forehead during Creed to eliminate flat front red forehead wash
        this.rimLight.position.x = 2.4 + Math.sin(timeSec * 0.75) * 0.38 + easedShift * 1.1;
        this.rimLight.position.z = 1.8 - easedShift * 2.95;
        this.rimLight.intensity = (13.5 + energy * 20) * (0.14 + 0.86 * creedDark) * lineupDim * alpha;
      }
      if (this.backLight) {
        this.backLight.intensity = (24 + easedShift * 14 + energy * 18) * lineupDim * alpha;
      }

      if (this.frontMat) {
        this.frontMat.color.copy(this.heroColor).lerp(this.creedColor, easedShift).lerp(this.lineupColor, lineupEnter * 0.65);
        this.frontMat.opacity = alpha * (1 - lineupEnter * 0.28);
        this.frontMat.emissiveIntensity = (0.24 + energy * 0.22) * Math.max(0, 1 - easedShift * 1.35) * alpha;
      }
      if (this.backMat) {
        this.backMat.opacity = alpha * (1 - lineupEnter * 0.28);
      }

      // Compute true left-to-right "pray louder" stroke reveal starting when Gate exits (3W-01)
      const introElapsed = this.heroIntroStart === null ? 0 : Math.max(0, timeSec - this.heroIntroStart);
      const paintReveal = this.reducedMotion
        ? 1
        : this.heroIntroStart === null
          ? 0
          : Math.min(1, Math.max(0, (introElapsed - 0.55) / 4.0));
      const grafAlpha = Math.max(0, 1 - easedShift * 1.45) * (1 - dissolve) * alpha;

      if (this.graffitiOverlayMat) {
        this.graffitiOverlayMat.uniforms.uReveal.value = paintReveal;
        this.graffitiOverlayMat.uniforms.uOpacity.value = grafAlpha;
      }
      if (this.graffitiGlowMesh && this.graffitiGlowMesh.material instanceof THREE.ShaderMaterial) {
        this.graffitiGlowMesh.material.uniforms.uOpacity.value = (0.36 + energy * 0.18) * grafAlpha;
        this.graffitiGlowMesh.material.uniforms.uReveal.value = paintReveal;
      }

      if (this.haloMat) {
        this.haloMat.uniforms.uAlpha.value = alpha;
        this.haloMat.uniforms.uEnergy.value = energy;
        this.haloMat.uniforms.uCreed.value = easedShift;
      }
      if (this.streakMat) {
        this.streakMat.uniforms.uTime.value = timeSec;
        this.streakMat.uniforms.uEnergy.value = energy;
        this.streakMat.uniforms.uAlpha.value = alpha * (1 - easedShift * 0.88);
        this.streakMat.uniforms.uReduced.value = this.reducedMotion ? 1 : 0;
      }
      if (this.glitchAccentsMat) {
        this.glitchAccentsMat.uniforms.uTime.value = timeSec;
        this.glitchAccentsMat.uniforms.uAlpha.value = alpha * (1 - easedShift * 1.15);
        this.glitchAccentsMat.uniforms.uReduced.value = this.reducedMotion ? 1 : 0;
      }
      if (this.grainMat) {
        this.grainMat.uniforms.uTime.value = timeSec;
        this.grainMat.uniforms.uEnergy.value = energy;
        this.grainMat.uniforms.uAlpha.value = alpha;
      }

      this.renderer.render(this.scene, this.camera);
    } else if (this.fallbackCtx && this.fallbackImg && this.fallbackImg.complete) {
      const ctx = this.fallbackCtx;
      ctx.clearRect(0, 0, w, h);
      if (alpha <= 0.01) return;
      const asp = this.fallbackImg.naturalWidth / Math.max(1, this.fallbackImg.naturalHeight);
      const dh = h * 0.94;
      const dw = dh * asp;
      ctx.globalAlpha = alpha * (0.65 + energy * 0.35);
      ctx.drawImage(this.fallbackImg, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
      ctx.globalAlpha = 1;
    }
  }

  /**
   * Lazily imports crossGeometry + orbitalGlyphData and builds the SC-45 Footer
   * Cross + orbital ring inside the existing #gl WebGL context (zero extra renderers).
   */
  public ensureFooterCross(): void {
    if (this.disposed || !this.renderer || !this.scene || this.footerCrossGroup || this.footerInitState !== 'idle') return;
    const renderer = this.renderer;
    const scene = this.scene;
    const gen = this.footerInitGen;
    this.footerInitState = 'loading';

    void import('./crossGeometry')
      .then((mod) => {
        if (this.disposed || this.footerInitGen !== gen || this.renderer !== renderer || this.scene !== scene || this.footerCrossGroup) {
          return;
        }
        const footerEnvRT = mod.createCrossEnvironment(renderer);
        this.footerEnvRT = footerEnvRT;
        const footerCrossGroup = new THREE.Group();
        footerCrossGroup.visible = false;
        const fCrossMesh = new THREE.Mesh(
          mod.buildFacetedCrossGeometry(),
          mod.createGunmetalCrossMaterial(this.ownedTextures),
        );
        fCrossMesh.scale.setScalar(1.06);
        footerCrossGroup.add(fCrossMesh);

        const { group: footerRingGroup } = mod.createOrbitalRing(
          this.ownedTextures,
          () => this.disposed || this.renderer !== renderer,
          () => { /* live loop redraws automatically */ },
        );
        footerRingGroup.scale.setScalar(0.98);
        footerRingGroup.position.y = 0.72;
        footerRingGroup.rotation.set(0.20, 0, -0.26);
        mod.setOrbitalRingOpacity(footerRingGroup, 0.98);
        footerCrossGroup.add(footerRingGroup);

        // Smoky ruby-magenta ambient glow plane behind Footer Cross (matches Live p85-live-footer-settled.png)
        const footerGlowMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uTime: { value: 0 },
            uAlpha: { value: 0 },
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
            uniform float uAlpha;
            varying vec2 vUv;
            void main() {
              vec2 p = (vUv - vec2(0.5)) * 2.0;
              float radial = exp(-dot(p * vec2(0.85, 1.05), p * vec2(0.85, 1.05)) * 2.3);
              float wisps = 0.78 + 0.22 * sin(p.x * 5.0 + uTime * 0.45) * cos(p.y * 4.0 - uTime * 0.35);
              float glow = radial * wisps * 0.78 * uAlpha;
              vec3 col = mix(vec3(0.55, 0.05, 0.22), vec3(0.95, 0.10, 0.30), radial);
              gl_FragColor = vec4(col * glow, clamp(glow, 0.0, 0.85));
            }
          `,
        });
        const footerGlowPlane = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 6.8), footerGlowMat);
        footerGlowPlane.position.set(0, -0.1, -1.6);
        footerCrossGroup.add(footerGlowPlane);

        scene.add(footerCrossGroup);
        this.footerCrossGroup = footerCrossGroup;
        this.footerRingGroup = footerRingGroup;
        this.footerGlowMat = footerGlowMat;
        this.footerInitState = 'ready';
      })
      .catch((err) => {
        if (this.disposed || this.footerInitGen !== gen || this.renderer !== renderer || this.scene !== scene) {
          return;
        }
        console.warn('[SaintStage] Failed to lazily load footer cross:', err);
        this.footerInitState = 'failed';
      });
  }

  /**
   * SC-45: Renders the crimson gunmetal 3D Cross + orbital ring behind #foot
   * inside the existing #gl WebGL context (ZERO extra renderers or canvases).
   */
  public renderFooterCross(timeSec: number, bass: number, active: boolean): void {
    if (this.disposed || !this.renderer || !this.scene || !this.camera) return;
    if (active && this.footerInitState === 'idle') {
      this.ensureFooterCross();
    }
    if (!this.footerCrossGroup) {
      if (active && (this.saintGroup?.visible || this.embers?.visible || this.footerMode)) {
        if (this.saintGroup) this.saintGroup.visible = false;
        if (this.embers) this.embers.visible = false;
        this.scene.environment = null;
        this.footerMode = false;
        this.renderer.clear();
      }
      return;
    }
    if (!active) {
      if (this.footerCrossGroup.visible) {
        this.footerCrossGroup.visible = false;
        this.scene.environment = null;
        this.footerMode = false;
        this.renderer.clear();
      }
      return;
    }

    if (!this.footerMode) {
      this.scene.environment = this.footerEnvRT?.texture ?? null;
      this.footerMode = true;
    }
    if (this.saintGroup) this.saintGroup.visible = false;
    if (this.embers) this.embers.visible = false;
    this.footerCrossGroup.visible = true;

    const w = window.innerWidth || 1440;
    const isMobile = w <= 760;
    const sway = this.reducedMotion ? 0 : Math.sin(timeSec * 0.42) * 0.10;
    this.footerCrossGroup.position.set(0, isMobile ? -0.44 : -0.04, 0);
    this.footerCrossGroup.rotation.set(0.06, -0.32 + sway + this.pointerX * 0.10, 0);
    this.footerCrossGroup.scale.setScalar((isMobile ? 0.44 : 0.80) + bass * 0.03);

    if (this.footerRingGroup) {
      this.footerRingGroup.rotation.y = this.reducedMotion ? 0.45 : -timeSec * 0.26;
    }
    if (this.footerGlowMat) {
      this.footerGlowMat.uniforms.uTime.value = timeSec;
      this.footerGlowMat.uniforms.uAlpha.value = 1.0;
    }
    if (this.keyLight) {
      this.keyLight.intensity = 2.6 + bass * 1.1;
      this.keyLight.color.setHex(0xf4f7fc);
    }
    if (this.wingWhiteLight) {
      this.wingWhiteLight.intensity = 1.4;
      this.wingWhiteLight.color.setHex(0xe8eef6);
    }
    if (this.ambientLight) this.ambientLight.intensity = 0.14;
    if (this.coolFillLight) this.coolFillLight.intensity = 0.14;
    if (this.rimLight) {
      this.rimLight.position.set(2.5, 1.4, 1.8);
      this.rimLight.intensity = 26 + bass * 18;
    }
    if (this.backLight) this.backLight.intensity = 22 + bass * 14;
    if (this.leftShoulderRim) this.leftShoulderRim.intensity = 0;
    this.creedMixUniform.value = 0;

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
    this.footerEnvRT?.dispose();
    this.footerEnvRT = null;
  }

  public dispose(): void {
    this.disposed = true;
    this.footerInitGen++;
    this.heroEl = null;
    this.creedEl = null;
    this.lineupEl = null;
    this.nights2El = null;
    this.layoutMetricsValid = false;
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLostBound);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestoredBound);
    this.disposeSceneResources();
    this.renderer?.dispose();
    this.renderer = null;
    this.clearSceneRefs();
  }
}
