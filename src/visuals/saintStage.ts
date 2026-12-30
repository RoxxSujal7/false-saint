import * as THREE from 'three';

export class SaintStage {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private saintGroup: THREE.Group | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private wingWhiteLight: THREE.DirectionalLight | null = null;
  private rimLight: THREE.PointLight | null = null;
  private backLight: THREE.PointLight | null = null;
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
    this.keyLight = null;
    this.wingWhiteLight = null;
    this.rimLight = null;
    this.backLight = null;
    this.haloMat = null;
    this.streakMat = null;
    this.grainMat = null;
    this.embers = null;
    this.frontMat = null;
    this.backMat = null;
    this.dissolveCanvas = null;
    this.dissolveTex = null;
    this.graffitiGlowMesh = null;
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
      renderer.toneMappingExposure = 1.18;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x080002, 0.06);

      const camera = new THREE.PerspectiveCamera(32, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 60);
      camera.position.set(0, 0.16, 8.1);

      // Dramatic chiaroscuro rig: crimson plaster key + cool white-pink right-wing specular bloom
      const ambient = new THREE.AmbientLight(0x160206, 0.55);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xff1a36, 2.85);
      keyLight.position.set(4.6, 2.0, 3.1);
      scene.add(keyLight);

      // Restrained upper-right pink-white wing rim (softened so nose bridge stays velvety crimson, not peach)
      const wingWhiteLight = new THREE.DirectionalLight(0xffdce6, 1.05);
      wingWhiteLight.position.set(4.8, 3.4, 1.6);
      scene.add(wingWhiteLight);

      const rimLight = new THREE.PointLight(0xde122c, 16, 18, 1.4);
      rimLight.position.set(2.4, 1.4, 2.2);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0xff1434, 18, 18, 1.45);
      backLight.position.set(1.6, 1.8, -2.5);
      scene.add(backLight);

      const coolFill = new THREE.DirectionalLight(0x28060b, 0.65);
      coolFill.position.set(-4.2, -0.4, 2.0);
      scene.add(coolFill);

      // Soft radial halo sits on #hero CSS background (behind white wordmark) so #gl never dims "False Saint"
      const haloMat = null;

      const saintGroup = new THREE.Group();
      scene.add(saintGroup);

      // Pure elliptical upper-right wing flare (zero horizontal/vertical box edge over forehead)
      const streakGeo = new THREE.PlaneGeometry(5.6, 4.4);
      const streakMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uEnergy: { value: 0.25 },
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
          void main() {
            vec2 p = (vUv - vec2(0.5)) * 2.0;
            float r2 = dot(p * vec2(1.05, 1.15), p * vec2(1.05, 1.15));
            float outer = exp(-r2 * 2.8) * smoothstep(1.0, 0.2, length(p));
            float core = exp(-dot((p - vec2(-0.08, 0.14)) * vec2(2.2, 2.8), (p - vec2(-0.08, 0.14)) * vec2(2.2, 2.8)));
            float shimmer = 0.88 + 0.12 * sin(p.y * 10.0 + uTime * 0.55);
            float glow = (outer * 0.36 + core * 0.52) * shimmer * (0.48 + uEnergy * 0.45) * uAlpha;
            vec3 col = mix(vec3(0.92, 0.08, 0.20), vec3(1.0, 0.68, 0.78), clamp(core * 0.92, 0.0, 1.0));
            gl_FragColor = vec4(col * glow, clamp(glow, 0.0, 1.0));
          }
        `,
      });
      const streakMesh = new THREE.Mesh(streakGeo, streakMat);
      streakMesh.position.set(2.55, 1.08, -1.12);
      saintGroup.add(streakMesh);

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
      this.keyLight = keyLight;
      this.wingWhiteLight = wingWhiteLight;
      this.rimLight = rimLight;
      this.backLight = backLight;
      this.haloMat = haloMat;
      this.streakMat = streakMat;
      this.grainMat = grainMat;
      this.embers = embers;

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

    // Extract emissive white-graffiti ("pray louder") & bright wing-tip mask straight from st_front-405d16.webp
    // so neon white graffiti blazes bright white instead of turning dull red under red directional light!
    const emCanvas = document.createElement('canvas');
    emCanvas.width = 512;
    emCanvas.height = 620;
    const ectx = emCanvas.getContext('2d');
    if (ectx) {
      ectx.drawImage(img, 0, 0, emCanvas.width, emCanvas.height);
      const id = ectx.getImageData(0, 0, emCanvas.width, emCanvas.height);
      const d = id.data;
      for (let i = 0; i < d.length; i += 4) {
        const yNorm = Math.floor(i / 4 / emCanvas.width) / emCanvas.height;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const a = d[i + 3];
        // White graffiti lives on chest (y > 0.68) with high green+blue; pink-white wing highlight at y < 0.36
        const whiteScore = Math.min(g, b);
        if (a > 40 && yNorm > 0.68 && whiteScore > 118) {
          const boost = Math.min(255, Math.round((whiteScore - 90) * 1.9));
          d[i] = 255;
          d[i + 1] = boost;
          d[i + 2] = boost;
          d[i + 3] = 255;
        } else if (a > 40 && yNorm < 0.42 && r > 220 && g > 105 && b > 105) {
          const w = Math.min(255, Math.round((Math.min(g, b) - 95) * 1.5));
          d[i] = 255;
          d[i + 1] = Math.round(w * 0.85);
          d[i + 2] = Math.round(w * 0.88);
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

    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.ownedTextures.push(tex);

    const frontMat = new THREE.MeshStandardMaterial({
      map: tex,
      alphaMap: dissolveTex,
      bumpMap: bumpTex,
      bumpScale: 0.014,
      transparent: true,
      alphaTest: 0.08,
      metalness: 0.08,
      roughness: 0.62,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: emTex,
      emissiveIntensity: 1.45,
      side: THREE.FrontSide,
    });
    this.frontMat = frontMat;

    const bustMesh = new THREE.Mesh(geo, frontMat);
    bustMesh.position.set(0, 0, 0);
    bustMesh.name = 'saintRelief';
    parent.add(bustMesh);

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
          float intensity = ((g * 0.45 + bar * 0.55) * sweepMask + tip * 0.55 * bar) * uOpacity;
          vec3 col = mix(vec3(1.0, 0.25, 0.36), vec3(1.0, 0.94, 0.96), clamp(bar * 0.72 + tip * 0.45, 0.0, 1.0));
          gl_FragColor = vec4(col * intensity, clamp(intensity, 0.0, 1.0));
        }
      `,
    });
    const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 0.78), glowMat);
    glowMesh.position.set(0.18, -1.28, 0.82);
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

  public setLightLevel(val: number): void {
    this.lightLevel = Math.max(0, Math.min(1, val));
  }

  public setBassLevel(val: number): void {
    this.bassLevel = Math.max(0, Math.min(1, val));
  }

  public resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
      this.camera.aspect = w / Math.max(1, h);
      this.camera.position.z = w <= 760 ? 11.4 : w <= 820 ? 10.6 : 8.1;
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

    const heroH = document.getElementById('hero')?.offsetHeight || h;
    const creedTop = document.getElementById('creed')?.offsetTop || heroH;
    const lineupTop = document.getElementById('lineup')?.offsetTop || heroH * 3;
    const nights2Top = document.getElementById('nights2')?.offsetTop || lineupTop + h * 1.4;

    // 1. Hero -> Creed transition (dark crimson-rimmed profile tucked into lower-right corner behind Creed copy)
    const shiftT = Math.max(0, Math.min(1, (scrollY - heroH * 0.08) / Math.max(1, creedTop - heroH * 0.08 + h * 0.18)));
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
      this.saintGroup.visible = true;
      this.updateDissolveMask(dissolve);

      if (this.embers) {
        this.embers.visible = true;
        this.embers.rotation.y = this.reducedMotion ? 0 : timeSec * 0.028;
      }

      // Hero centered -> Creed tucked lower-right in deep dark crimson side-oriented pose (matches f0840 & p7-ref-1440-creed.png)
      const targetX = easedShift * (isMobile ? 0.55 : 2.75);
      const targetY = (isMobile ? 0.42 : 0.22) - easedShift * (isMobile ? 0.20 : 0.78);
      const targetRotY = -easedShift * 0.84 + this.pointerX * 0.08 + (this.reducedMotion ? 0 : Math.sin(timeSec * 0.4) * 0.025);
      const targetRotX = this.pointerY * 0.04 + easedShift * 0.06;

      this.saintGroup.position.x = targetX;
      this.saintGroup.position.y = targetY;
      this.saintGroup.rotation.y = targetRotY;
      this.saintGroup.rotation.x = targetRotX;
      this.saintGroup.scale.setScalar((isMobile ? 0.86 : 0.89) + easedShift * 0.28 + energy * 0.03);

      // Dramatic Hero illumination -> deep velvety black + crimson rim profile in Creed -> subtle red glow behind Lineup
      const creedDark = Math.max(0.03, 1 - easedShift * 0.96);
      const lineupDim = 1 - lineupEnter * 0.36;
      if (this.keyLight) {
        this.keyLight.intensity = (1.95 + energy * 3.4 + breath * 0.22) * creedDark * lineupDim * alpha;
      }
      if (this.wingWhiteLight) {
        this.wingWhiteLight.intensity = (1.05 + energy * 0.95) * Math.max(0, 1 - easedShift * 1.25) * alpha;
      }
      if (this.rimLight) {
        this.rimLight.intensity = (12 + energy * 20) * (0.24 + 0.76 * creedDark) * lineupDim * alpha;
        this.rimLight.position.x = 2.2 + Math.sin(timeSec * 0.75) * 0.38;
      }
      if (this.backLight) {
        // Vivid crimson rim backlight carves jaw, neck, and wings against pure #000 in Creed & Lineup
        this.backLight.intensity = (18 + easedShift * 10 + energy * 18) * lineupDim * alpha;
      }

      if (this.frontMat) {
        this.frontMat.opacity = alpha * (1 - lineupEnter * 0.28);
        // Hot-white "pray louder" graffiti blazes in Hero and vanishes smoothly behind Creed copy
        this.frontMat.emissiveIntensity = (1.55 + energy * 0.65) * Math.max(0, 1 - easedShift * 1.35) * alpha;
      }
      if (this.backMat) {
        this.backMat.opacity = alpha * (1 - lineupEnter * 0.28);
      }
      if (this.graffitiGlowMesh && this.graffitiGlowMesh.material instanceof THREE.ShaderMaterial) {
        const reveal = this.reducedMotion ? 1 : Math.min(1, Math.max(0, (timeSec - 0.4) / 2.2));
        this.graffitiGlowMesh.material.uniforms.uOpacity.value = (0.68 + energy * 0.28) * Math.max(0, 1 - easedShift * 1.25) * (1 - dissolve);
        this.graffitiGlowMesh.material.uniforms.uReveal.value = reveal;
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
  }

  public dispose(): void {
    this.disposed = true;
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
