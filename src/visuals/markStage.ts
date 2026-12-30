import * as THREE from 'three';
import {
  buildFacetedCrossGeometry,
  createCrossEnvironment,
  createGunmetalCrossMaterial,
  createOrbitalRing,
} from './crossGeometry';

/**
 * Dedicated WebGL stage for the `THE MARK` card inside `#spread` (FS-019).
 * Renders the faceted dark-gunmetal cross, delicate etched metallic orbital
 * "FALSE SAINT" ring, and animated winding crimson smoke ribbons matching ref-12-spread.png.
 */
export class MarkStage {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private activeCanvas: HTMLCanvasElement | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private crossGroup: THREE.Group | null = null;
  private ringGroup: THREE.Group | null = null;
  private smokeMat: THREE.ShaderMaterial | null = null;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private ownedTextures: THREE.Texture[] = [];
  private disposed = false;
  private initGen = 0;
  private lastTimeSec = 0;
  private lastBass = 0;
  private reducedMotionQuery: MediaQueryList;
  private reducedMotion: boolean;
  private onReducedMotionBound: (e: MediaQueryListEvent) => void;
  private onContextLostBound: (e: Event) => void;
  private onContextRestoredBound: () => void;

  constructor(container: HTMLElement) {
    this.container = container;
    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.reducedMotionQuery.matches;
    this.onReducedMotionBound = (e: MediaQueryListEvent) => {
      this.reducedMotion = e.matches;
    };
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      console.warn('[MarkStage] WebGL context lost; revealing fallback image.');
      this.initGen++;
      this.teardownRenderer(false);
      if (this.activeCanvas) this.activeCanvas.style.display = 'none';
      this.container.classList.remove('mark-gl-active');
    };
    this.onContextRestoredBound = () => {
      if (!this.renderer && !this.disposed) {
        this.teardownRenderer(true);
        this.init();
      }
    };
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.init();
  }

  private init(): void {
    const gen = ++this.initGen;
    try {
      const renderer = new THREE.WebGLRenderer({
        alpha: false,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.28;
      renderer.setClearColor(0x060103, 1);
      renderer.domElement.className = 'mark-gl';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      renderer.domElement.addEventListener('webglcontextlost', this.onContextLostBound, false);
      renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestoredBound, false);
      this.activeCanvas = renderer.domElement;
      this.renderer = renderer;
      this.container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      this.scene = scene;
      const camera = new THREE.PerspectiveCamera(34, 4 / 5, 0.1, 50);
      camera.position.set(0, 0.08, 6.8);

      this.envRT = createCrossEnvironment(renderer);
      scene.environment = this.envRT.texture;

      // Full-bleed domain-warped crimson smoke ribbon backdrop (ref-12-spread.png)
      const smokeMat = new THREE.ShaderMaterial({
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uTime: { value: 0 },
          uBass: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.999, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uBass;
          varying vec2 vUv;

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
              p = p * 2.03 + vec2(1.7, 9.2);
              amp *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 p = (vUv - 0.5) * vec2(2.1, 2.6);
            float t = uTime * 0.14;

            // Two-stage domain warp creates sinuous wispy crimson ribbons behind the cross
            vec2 q = vec2(
              fbm(p * 1.15 + vec2(t * 0.45, -t * 0.25)),
              fbm(p * 1.15 + vec2(-t * 0.30 + 3.7, t * 0.35 + 1.9))
            );
            float n = fbm(p * 1.35 + q * 1.45 + vec2(t * 0.12, -t * 0.10));

            // Sharp sinuous glowing smoke crests (matching the looping rose-crimson tendrils in ref-12-spread.png)
            float ridge = 1.0 - abs(n * 2.0 - 1.0);
            float tendril = pow(clamp(ridge, 0.0, 1.0), 4.2);

            float vig = 1.0 - smoothstep(0.28, 1.45, length((vUv - 0.5) * vec2(1.75, 1.45)));
            vec3 bg = vec3(0.022, 0.002, 0.006);
            vec3 haze = vec3(0.18, 0.018, 0.040) * pow(n, 1.65) * (0.45 + vig * 0.65);
            vec3 ribbon = vec3(0.68, 0.22, 0.25) * tendril * (0.34 + uBass * 0.16) * (0.38 + vig * 0.60);

            vec3 col = bg + haze + ribbon;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      });
      const smokeQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), smokeMat);
      smokeQuad.frustumCulled = false;
      smokeQuad.renderOrder = -10;
      scene.add(smokeQuad);

      // Lighting tailored to match 19_spread_wall_52s_f1560.jpg (bright brushed silver-gunmetal face + crisp red bevel outline)
      scene.add(new THREE.AmbientLight(0x1f0a10, 0.65));

      const key = new THREE.DirectionalLight(0xf6f8fc, 4.4);
      key.position.set(-3.2, 3.4, 4.6);
      scene.add(key);

      const frontFill = new THREE.DirectionalLight(0xd6dce8, 2.1);
      frontFill.position.set(1.6, 1.2, 4.8);
      scene.add(frontFill);

      const rimL = new THREE.PointLight(0xff1e38, 24, 12);
      rimL.position.set(-3.0, -0.6, -0.6);
      scene.add(rimL);

      const rimR = new THREE.PointLight(0xde122c, 28, 12);
      rimR.position.set(3.1, -0.4, -0.5);
      scene.add(rimR);

      const crossGroup = new THREE.Group();
      scene.add(crossGroup);

      const crossGeo = buildFacetedCrossGeometry();
      const crossMat = createGunmetalCrossMaterial(this.ownedTextures);
      crossMat.envMapIntensity = 2.65;
      crossMat.color.setHex(0xe2e6ee);
      const crossMesh = new THREE.Mesh(crossGeo, crossMat);
      crossMesh.scale.setScalar(0.86);
      crossGroup.add(crossMesh);

      const { group: ringGroup } = createOrbitalRing(
        this.ownedTextures,
        () => this.disposed || this.initGen !== gen,
        () => this.render(this.lastTimeSec, this.lastBass),
      );
      ringGroup.scale.setScalar(0.92);
      ringGroup.position.y = 0.62;
      ringGroup.rotation.set(0.16, 0, -0.10);
      crossGroup.add(ringGroup);

      this.camera = camera;
      this.crossGroup = crossGroup;
      this.ringGroup = ringGroup;
      this.smokeMat = smokeMat;
      this.container.classList.add('mark-gl-active');
      this.resize();
      this.render(this.lastTimeSec, this.lastBass);
    } catch (err) {
      console.warn('[MarkStage] WebGL init failed; revealing fallback image.', err);
      this.teardownRenderer(true);
      this.container.classList.remove('mark-gl-active');
    }
  }

  public resize(): void {
    const w = Math.max(120, this.container.clientWidth || 400);
    const h = Math.max(120, this.container.clientHeight || 500);
    if (this.renderer && this.camera) {
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / Math.max(1, h);
      this.camera.updateProjectionMatrix();
    }
  }

  public render(timeSec: number, bass: number): void {
    this.lastTimeSec = timeSec;
    this.lastBass = bass;
    if (!this.renderer || !this.scene || !this.camera || !this.crossGroup || !this.ringGroup) return;

    const t = this.reducedMotion ? 0 : timeSec;
    if (this.smokeMat) {
      this.smokeMat.uniforms.uTime.value = t;
      this.smokeMat.uniforms.uBass.value = Math.max(0, Math.min(1, bass));
    }

    this.crossGroup.rotation.y = this.reducedMotion ? -0.32 : Math.sin(t * 0.36) * 0.28 - 0.24;
    this.crossGroup.rotation.x = 0.06;
    this.ringGroup.rotation.y = this.reducedMotion ? 0.25 : -t * 0.32;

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
    this.crossGroup = null;
    this.ringGroup = null;
    this.smokeMat = null;
  }

  public dispose(): void {
    this.disposed = true;
    this.initGen++;
    this.reducedMotionQuery.removeEventListener('change', this.onReducedMotionBound);
    this.teardownRenderer(true);
    this.container.classList.remove('mark-gl-active');
  }
}
