import * as THREE from 'three';

export class StageFilm {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.OrthographicCamera | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private ownedTextures: THREE.Texture[] = [];
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onContextLostBound: (e: Event) => void;
  private onContextRestoredBound: () => void;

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
      this.material = null;
    };
    this.onContextRestoredBound = () => {
      if (!this.renderer) this.init();
    };
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.canvas.addEventListener('webglcontextlost', this.onContextLostBound, false);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);
    this.init();
  }

  private init(): void {
    try {
      const renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 1;

      const loader = new THREE.TextureLoader();
      const loadTex = (url: string, isColor: boolean): THREE.Texture => {
        const tex = loader.load(url);
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        this.ownedTextures.push(tex);
        return tex;
      };

      // Exact original cracked-stone closed-eyes face texture (recovered HTTP 200, 1584x672)
      const faceTex = loadTex('./assets/img/stage_face-085e9b.webp', true);
      // Exact original 8x2 16-frame metallic cross spritesheet (2560x896) for alternating LED film
      const crossTex = loadTex('./assets/img/stage_cross-b5ca59.webp', true);

      // Exact original Nave LED screen compositing masks (sub-pixel aligned to hall_base4-fc3708.webp)
      const m6Tex = loadTex('./assets/img/hall_m6-2d3192.webp', false);
      const fr6Tex = loadTex('./assets/img/hall_fr6-4d4f87.webp', true);
      const bm6Tex = loadTex('./assets/img/hall_bm6-d95538.webp', true);
      const maskTex = loadTex('./assets/img/hall_mask-51fe19.webp', false);

      const material = new THREE.ShaderMaterial({
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uBass: { value: 0 },
          uAspect: { value: 2400 / 1339 },
          uReduced: { value: this.reducedMotion ? 1.0 : 0.0 },
          uFace: { value: faceTex },
          uCross: { value: crossTex },
          uM6: { value: m6Tex },
          uFr6: { value: fr6Tex },
          uBm6: { value: bm6Tex },
          uMask: { value: maskTex },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uProgress;
          uniform float uBass;
          uniform float uAspect;
          uniform float uReduced;
          uniform sampler2D uFace;
          uniform sampler2D uCross;
          uniform sampler2D uM6;
          uniform sampler2D uFr6;
          uniform sampler2D uBm6;
          uniform sampler2D uMask;
          varying vec2 vUv;

          vec2 coverUv(vec2 uv, float viewAspect, float imgAspect) {
            vec2 s = viewAspect > imgAspect
              ? vec2(1.0, imgAspect / viewAspect)
              : vec2(viewAspect / imgAspect, 1.0);
            return (uv - 0.5) * s + 0.5;
          }

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float amp = 0.5;
            for (int i = 0; i < 4; i++) {
              v += amp * noise(p);
              p = p * 2.02 + vec2(1.7, 9.2);
              amp *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 imgUv = coverUv(vUv, uAspect, 2400.0 / 1339.0);

            // Sub-pixel aligned LED wall sub-rectangle inside hall_base4-fc3708.webp
            // Fitted against all 4 hanging moving-head fixtures & DJ head (residual <= 0.8px)
            vec2 boxMin = vec2(0.2955, 0.2854);
            vec2 boxMax = vec2(0.7069, 0.7261);

            if (
              imgUv.x < boxMin.x || imgUv.x > boxMax.x ||
              imgUv.y < boxMin.y || imgUv.y > boxMax.y
            ) {
              gl_FragColor = vec4(0.0);
              return;
            }

            vec2 sUv = (imgUv - boxMin) / (boxMax - boxMin);

            // Sample exact original compositing masks
            float m6 = texture2D(uM6, sUv).a;
            float mk = texture2D(uMask, sUv).a;
            float screenMask = clamp(m6 * mk, 0.0, 1.0);
            vec4 fg = texture2D(uFr6, sUv);
            vec3 beams = texture2D(uBm6, sUv).rgb;

            // Slow continuous film progression (no strobes)
            float t = uTime * 0.055 + uProgress * 0.30;

            // Exact original closed-eyes cracked-stone face (stage_face-085e9b.webp, 1584x672).
            // Zoom cleanly inside the symmetric face region so closed eyelids dominate the 1.67 LED wall
            // matching ref-06-stage.png with gentle atmospheric breathing drift.
            float zoom = 1.08 + 0.03 * sin(t * 0.68);
            vec2 faceOffset = vec2(0.008 * sin(t * 0.28), 0.006 * cos(t * 0.22));
            vec2 fUv = coverUv(sUv, 1.67, 1584.0 / 672.0);
            fUv = (fUv - 0.5) / zoom + vec2(0.50, 0.49) + faceOffset;
            vec3 faceSample = texture2D(uFace, clamp(fUv, 0.005, 0.995)).rgb;

            // Subtle 2-stage domain-warped crimson smoke drifting inside deep shadow regions
            vec2 q = vec2(
              fbm(sUv * vec2(2.6, 1.9) + vec2(t * 0.42, -t * 0.24)),
              fbm(sUv * vec2(2.6, 1.9) + vec2(-t * 0.31 + 3.1, t * 0.19 + 1.4))
            );
            float smoke = fbm(sUv * vec2(3.1, 2.2) + q * 0.6 + vec2(t * 0.18, 0.0));

            // Preserve authentic cracked-stone contrast, closed eyelid detail, and gentle bass lift
            float edgeVig = 1.0 - smoothstep(0.42, 0.78, length((sUv - vec2(0.5, 0.50)) * vec2(0.92, 1.04)));
            vec3 faceRgb = faceSample * (0.94 + edgeVig * 0.14) * (0.96 + uBass * 0.22);
            float smokeLift = max(0.0, smoke - 0.44) * 0.24 * (1.0 - faceSample.r * 0.65);
            vec3 faceComp = faceRgb + vec3(0.85, 0.06, 0.12) * smokeLift;

            // Sample 8x2 16-frame rotating gunmetal cross spritesheet (stage_cross-b5ca59.webp)
            float frameF = mod(uTime * 2.2 + uProgress * 12.0, 16.0);
            float fi = floor(frameF);
            float fCol = mod(fi, 8.0);
            float fRow = 1.0 - floor(fi / 8.0); // row 0 is top in WebGL UV space
            // Fit cross cell (320x448) cleanly centered inside the 1.67 LED wall
            float cellAspect = 320.0 / 448.0;
            vec2 cLocal = (sUv - vec2(0.5, 0.49)) * vec2(1.67 / cellAspect, 1.0) * 1.12 + 0.5;
            vec3 crossRaw = vec3(0.0);
            if (cLocal.x >= 0.0 && cLocal.x <= 1.0 && cLocal.y >= 0.0 && cLocal.y <= 1.0) {
              vec2 cUv = vec2((fCol + clamp(cLocal.x, 0.01, 0.99)) / 8.0, (fRow + clamp(cLocal.y, 0.01, 0.99)) / 2.0);
              crossRaw = texture2D(uCross, cUv).rgb;
            }
            // Deep crimson chamber glow behind the silver-gunmetal cross matching f1950
            float cVig = exp(-dot((sUv - vec2(0.5, 0.46)) * vec2(1.5, 1.8), (sUv - vec2(0.5, 0.46)) * vec2(1.5, 1.8)));
            vec3 crossBg = vec3(0.30, 0.015, 0.032) * (0.28 + cVig * 0.92 + smokeLift * 0.9);
            float crossKey = smoothstep(0.008, 0.045, max(crossRaw.r, max(crossRaw.g, crossRaw.b)));
            vec3 crossComp = mix(crossBg, crossRaw * (1.06 + uBass * 0.25), crossKey);

            // Alternating continuous film: ~58% closed-eyes face, ~26% metallic cross,
            // bridged by crisp horizontal block-glitch slices (matches f1920-f2016)
            float cycle = fract(uTime / 14.0 + uProgress * 0.18);
            float mixCross = 0.0;
            if (uReduced < 0.5) {
              float inCross = smoothstep(0.56, 0.61, cycle) * (1.0 - smoothstep(0.84, 0.89, cycle));
              float transEdge = smoothstep(0.53, 0.57, cycle) * (1.0 - smoothstep(0.61, 0.65, cycle))
                              + smoothstep(0.81, 0.85, cycle) * (1.0 - smoothstep(0.89, 0.93, cycle));
              vec2 blockId = floor(sUv * vec2(18.0, 26.0));
              float blockRand = hash(blockId + floor(uTime * 10.0) * 1.37);
              float rowRand = hash(vec2(blockId.y, floor(uTime * 12.0) * 0.91));
              float glitchMask = step(0.45, rowRand * 0.65 + blockRand * 0.35);
              mixCross = clamp(inCross + transEdge * glitchMask * 0.85, 0.0, 1.0);
            }
            vec3 crimson = mix(faceComp, crossComp, mixCross);

            // Subtle physical LED cabinet seams + fine pixel pitch (matching reference wall texture)
            vec2 cab = fract(sUv * vec2(12.0, 7.0));
            float seamX = smoothstep(0.0, 0.018, cab.x) * (1.0 - smoothstep(0.982, 1.0, cab.x));
            float seamY = smoothstep(0.0, 0.024, cab.y) * (1.0 - smoothstep(0.976, 1.0, cab.y));
            float cabinet = mix(0.86, 1.0, seamX * seamY);
            float finePitch = 0.92 + 0.08 * smoothstep(0.15, 0.85, sin(sUv.x * 420.0) * sin(sUv.y * 252.0) * 0.5 + 0.5);
            vec3 screenRgb = crimson * cabinet * finePitch;

            // Composite order (premultiplied alpha): LED screen projection (masked by m6*mk) -> crisp white beams -> foreground lights/DJ/hands (fr6)
            float beamLum = max(beams.r, max(beams.g, beams.b));
            vec3 beamRgb = vec3(beamLum * 0.96, beamLum * 0.94, beamLum * 1.0) * 1.15;
            float beamAlpha = clamp(beamLum * 0.90, 0.0, 1.0);
            float projAlpha = screenMask * 0.96;
            vec3 finalRgb = screenRgb * projAlpha + beamRgb * beamAlpha;
            float finalAlpha = clamp(max(projAlpha, beamAlpha), 0.0, 1.0);

            // Place crisp un-tinted foreground fixtures, cables, DJ silhouette, and hands ON TOP (premultiplied)
            vec3 fgDark = fg.rgb * 0.35;
            finalRgb = finalRgb * (1.0 - fg.a) + fgDark * fg.a;
            finalAlpha = fg.a + finalAlpha * (1.0 - fg.a);

            // Keep outer mask boundary feather clean (no hard rectangle frame, no top black scrim)
            gl_FragColor = vec4(clamp(finalRgb, 0.0, 1.0), clamp(finalAlpha, 0.0, 1.0));
          }
        `,
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
      scene.add(quad);

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.material = material;
      this.resize();
    } catch {
      this.renderer = null;
    }
  }

  public resize(): void {
    const parent = this.canvas.parentElement;
    const w = Math.max(120, parent?.clientWidth || window.innerWidth);
    const h = Math.max(120, parent?.clientHeight || window.innerHeight);
    if (this.renderer) {
      this.renderer.setSize(w, h, false);
      this.canvas.style.width = '100%';
      this.canvas.style.height = '100%';
    }
    if (this.material) {
      this.material.uniforms.uAspect.value = w / Math.max(1, h);
    }
  }

  public render(progress: number, timeSec: number, bass: number): void {
    if (!this.renderer || !this.scene || !this.camera || !this.material) return;
    this.material.uniforms.uTime.value = this.reducedMotion ? 0 : timeSec;
    this.material.uniforms.uProgress.value = Math.max(0, Math.min(1, progress));
    this.material.uniforms.uBass.value = Math.max(0, Math.min(1, bass));
    this.material.uniforms.uReduced.value = this.reducedMotion ? 1.0 : 0.0;
    this.renderer.render(this.scene, this.camera);
  }

  private disposeSceneResources(): void {
    this.scene?.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m.dispose());
      }
    });
    this.ownedTextures.forEach((t) => t.dispose());
    this.ownedTextures = [];
  }

  public dispose(): void {
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLostBound);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestoredBound);
    this.disposeSceneResources();
    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.material = null;
  }
}
