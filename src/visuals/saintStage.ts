import * as THREE from 'three';

export class SaintStage {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private saintGroup: THREE.Group | null = null;
  private keyLight: THREE.DirectionalLight | null = null;
  private rimLight: THREE.PointLight | null = null;
  private backLight: THREE.PointLight | null = null;
  private streakMat: THREE.ShaderMaterial | null = null;
  private grainMat: THREE.ShaderMaterial | null = null;
  private embers: THREE.Points | null = null;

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
      this.disposeSceneResources();
      this.renderer?.dispose();
      this.renderer = null;
      this.scene = null;
      this.camera = null;
      this.saintGroup = null;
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
      renderer.toneMappingExposure = 1.15;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x080002, 0.08);

      const camera = new THREE.PerspectiveCamera(32, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 60);
      camera.position.set(0, 0.18, 7.6);

      // Matte-plaster dramatic chiaroscuro lighting rig
      const ambient = new THREE.AmbientLight(0x160205, 0.78);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xff2c48, 3.0);
      keyLight.position.set(4.2, 2.4, 3.8);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xde122c, 15, 18, 1.45);
      rimLight.position.set(2.3, 1.2, 2.3);
      scene.add(rimLight);

      const backLight = new THREE.PointLight(0xff1434, 14, 18, 1.5);
      backLight.position.set(1.5, 1.6, -2.5);
      scene.add(backLight);

      const coolFill = new THREE.DirectionalLight(0x28060b, 0.9);
      coolFill.position.set(-4.2, -0.4, 2.0);
      scene.add(coolFill);

      const saintGroup = new THREE.Group();
      scene.add(saintGroup);

      // Volumetric crimson wing bloom plane behind the right wing in 3D space
      const streakGeo = new THREE.PlaneGeometry(8.2, 4.8);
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
            float dx = smoothstep(0.0, 0.26, vUv.x) * (1.0 - smoothstep(0.26, 1.0, vUv.x));
            float dy = sin(vUv.y * 3.14159);
            float rays = 0.68 + 0.32 * sin(vUv.y * 15.0 + uTime * 0.7) * cos(vUv.y * 7.0 - uTime * 0.45);
            float glow = dx * pow(dy, 1.65) * rays * (0.30 + uEnergy * 0.42) * uAlpha;
            vec3 col = mix(vec3(0.87, 0.07, 0.17), vec3(1.0, 0.26, 0.36), dx * 0.52);
            gl_FragColor = vec4(col * glow, glow);
          }
        `,
      });
      const streakMesh = new THREE.Mesh(streakGeo, streakMat);
      streakMesh.position.set(1.75, 0.68, -1.35);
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
        size: 0.028,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const embers = new THREE.Points(emberGeo, emberMat);
      scene.add(embers);

      // Subtle fullscreen vignette & fine analog film grain pass
      const grainGeo = new THREE.PlaneGeometry(20, 13);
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
            float dist = length((vUv - vec2(0.5)) * vec2(1.38, 1.15));
            float vig = smoothstep(0.32, 0.92, dist) * (0.60 - uEnergy * 0.14);
            vec3 col = vec3(n) * vec3(1.0, 0.85, 0.85);
            gl_FragColor = vec4(col, clamp(vig * uAlpha + abs(n) * 0.35, 0.0, 0.78));
          }
        `,
      });
      const grainPlane = new THREE.Mesh(grainGeo, grainMat);
      grainPlane.position.z = 2.1;
      grainPlane.renderOrder = 10;
      scene.add(grainPlane);

      const img = new Image();
      img.decoding = 'async';
      img.src = './assets/img/st_front-405d16.webp';
      img.onload = () => {
        if (this.disposed) return;
        this.buildSculptedSaint(img, saintGroup);
        document.documentElement.classList.add('gl-ready');
      };

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.saintGroup = saintGroup;
      this.keyLight = keyLight;
      this.rimLight = rimLight;
      this.backLight = backLight;
      this.streakMat = streakMat;
      this.grainMat = grainMat;
      this.embers = embers;

      this.resize();
    } catch {
      this.initFallback2D();
    }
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

    const tex = new THREE.Texture(img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.ownedTextures.push(tex);

    const frontMat = new THREE.MeshStandardMaterial({
      map: tex,
      bumpMap: bumpTex,
      bumpScale: 0.014,
      transparent: true,
      alphaTest: 0.08,
      metalness: 0.08,
      roughness: 0.64,
      emissive: new THREE.Color(0x3a020a),
      emissiveMap: tex,
      emissiveIntensity: 0.34,
      side: THREE.FrontSide,
    });

    const bustMesh = new THREE.Mesh(geo, frontMat);
    bustMesh.position.set(0, 0, 0);
    bustMesh.name = 'saintRelief';
    parent.add(bustMesh);

    // Subtle darkened depth-shell backing behind the relief for solid sculptural edge thickness
    const backGeo = geo.clone();
    backGeo.translate(0, 0, -0.14);
    const backMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1f0105),
      map: tex,
      transparent: true,
      alphaTest: 0.14,
      roughness: 0.85,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.name = 'saintThicknessBack';
    parent.add(backMesh);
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
      this.camera.position.z = w <= 760 ? 9.2 : 7.5;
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
    const nights2Top = document.getElementById('nights2')?.offsetTop || heroH * 4;
    const fadeStart = nights2Top - h * 0.45;
    const fadeEnd = fadeStart + h * 0.9;

    const alpha = scrollY <= fadeStart ? 1 : Math.max(0, 1 - (scrollY - fadeStart) / Math.max(1, fadeEnd - fadeStart));
    const shiftT = Math.max(0, Math.min(1, (scrollY - heroH * 0.1) / Math.max(1, creedTop - heroH * 0.1 + h * 0.25)));
    const easedShift = shiftT * shiftT * (3 - 2 * shiftT);

    const energy = Math.min(1, this.lightLevel * 0.85 + this.bassLevel * 0.62);
    const breath = this.reducedMotion ? 0 : Math.sin(timeSec * 1.15) * 0.5 + 0.5;

    if (this.renderer && this.scene && this.camera && this.saintGroup) {
      if (alpha <= 0.01) {
        this.saintGroup.visible = false;
        if (this.embers) this.embers.visible = false;
        this.renderer.clear();
        return;
      }
      this.saintGroup.visible = true;
      if (this.embers) {
        this.embers.visible = true;
        this.embers.rotation.y = this.reducedMotion ? 0 : timeSec * 0.028;
      }

      const targetX = easedShift * (isMobile ? 0.55 : 1.72);
      const targetRotY = -easedShift * 0.34 + this.pointerX * 0.12 + (this.reducedMotion ? 0 : Math.sin(timeSec * 0.4) * 0.035);
      const targetRotX = this.pointerY * 0.06 + easedShift * 0.04;

      this.saintGroup.position.x = targetX;
      this.saintGroup.position.y = 0.28 + easedShift * 0.04;
      this.saintGroup.rotation.y = targetRotY;
      this.saintGroup.rotation.x = targetRotX;
      this.saintGroup.scale.setScalar((isMobile ? 0.82 : 0.92) + easedShift * 0.12 + energy * 0.035);

      if (this.keyLight) {
        this.keyLight.intensity = (1.6 + energy * 4.2 + breath * 0.3) * alpha;
      }
      if (this.rimLight) {
        this.rimLight.intensity = (10 + energy * 24) * alpha;
        this.rimLight.position.x = 2.1 + Math.sin(timeSec * 0.75) * 0.45;
      }
      if (this.backLight) {
        this.backLight.intensity = (9 + energy * 20) * alpha;
      }

      const bust = this.saintGroup.getObjectByName('saintRelief') as THREE.Mesh | undefined;
      if (bust && bust.material instanceof THREE.MeshStandardMaterial) {
        bust.material.opacity = alpha;
        bust.material.emissiveIntensity = (0.22 + energy * 0.62 - easedShift * 0.12) * alpha;
      }
      const back = this.saintGroup.getObjectByName('saintThicknessBack') as THREE.Mesh | undefined;
      if (back && back.material instanceof THREE.MeshStandardMaterial) {
        back.material.opacity = alpha;
      }

      if (this.streakMat) {
        this.streakMat.uniforms.uTime.value = timeSec;
        this.streakMat.uniforms.uEnergy.value = energy;
        this.streakMat.uniforms.uAlpha.value = alpha * (1 - easedShift * 0.78);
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
    this.scene = null;
    this.camera = null;
    this.saintGroup = null;
  }
}
