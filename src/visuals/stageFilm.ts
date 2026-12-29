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
    this.reducedMotionQuery.addEventListener('change', this.onReducedMotionBound);
    this.canvas.addEventListener('webglcontextlost', this.onContextLostBound, false);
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
      const wallTex = loader.load('./assets/img/ph_wall3-935094.webp');
      const saintTex = loader.load('./assets/img/st_front-405d16.webp');
      wallTex.colorSpace = THREE.SRGBColorSpace;
      saintTex.colorSpace = THREE.SRGBColorSpace;
      this.ownedTextures.push(wallTex, saintTex);

      const material = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uBass: { value: 0 },
          uAspect: { value: 16 / 9 },
          uWall: { value: wallTex },
          uSaint: { value: saintTex },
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
          uniform sampler2D uWall;
          uniform sampler2D uSaint;
          varying vec2 vUv;

          vec2 coverUv(vec2 uv, float viewAspect, float imgAspect) {
            vec2 s = viewAspect > imgAspect
              ? vec2(1.0, imgAspect / viewAspect)
              : vec2(viewAspect / imgAspect, 1.0);
            return (uv - 0.5) * s + 0.5;
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
            float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
            float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
            float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          float fbm(vec2 p) {
            float v = 0.0;
            float amp = 0.5;
            for (int i = 0; i < 4; i++) {
              v += amp * noise(p);
              p *= 2.03;
              amp *= 0.5;
            }
            return v;
          }

          void main() {
            vec2 imgUv = coverUv(vUv, uAspect, 2400.0 / 1339.0);
            vec2 boxMin = vec2(0.258, 0.232);
            vec2 boxMax = vec2(0.742, 0.736);

            float mx = smoothstep(boxMin.x, boxMin.x + 0.02, imgUv.x) * (1.0 - smoothstep(boxMax.x - 0.02, boxMax.x, imgUv.x));
            float my = smoothstep(boxMin.y, boxMin.y + 0.025, imgUv.y) * (1.0 - smoothstep(boxMax.y - 0.025, boxMax.y, imgUv.y));
            float mask = mx * my;
            if (mask <= 0.002) {
              float topScrim = smoothstep(0.55, 1.0, vUv.y) * 0.7;
              gl_FragColor = vec4(0.0, 0.0, 0.0, topScrim);
              return;
            }

            vec2 sUv = (imgUv - boxMin) / (boxMax - boxMin);
            float t = uTime * 0.09 + uProgress * 0.45;

            // Soft feathered oval vignette so cropped source edges dissolve invisibly into smoke
            float edgeFade = 1.0 - smoothstep(0.28, 0.54, length((sUv - vec2(0.5, 0.52)) * vec2(1.0, 1.15)));

            // Continuous slow cinematic drift between marble face & winged saint film
            float zoom = 1.24 + 0.08 * sin(t * 0.85);
            vec2 wUv = (sUv - 0.5) / zoom + vec2(0.5, 0.58) + vec2(sin(t * 0.35) * 0.035, cos(t * 0.28) * 0.02);
            vec2 stUv = (sUv - 0.5) / (1.04 + 0.06 * cos(t * 0.75)) + vec2(0.5, 0.5);

            // Subtle bass-synced optical chromatic dispersion
            float shift = 0.002 + uBass * 0.009;
            vec3 wallCol = vec3(
              texture2D(uWall, clamp(wUv + vec2(shift, 0.0), 0.04, 0.96)).r,
              texture2D(uWall, clamp(wUv, 0.04, 0.96)).g,
              texture2D(uWall, clamp(wUv - vec2(shift, 0.0), 0.04, 0.96)).b
            );
            vec3 saintCol = texture2D(uSaint, clamp(stUv, 0.04, 0.96)).rgb;

            float blend = clamp(0.5 + 0.5 * sin(uProgress * 3.14159 * 1.2 + uTime * 0.14), 0.0, 1.0);
            vec3 film = mix(wallCol, saintCol * vec3(1.15, 0.28, 0.36), blend * 0.68);

            // Domain-warped organic red smoke across the cinema screen (no scanlines, no bars, no strobes)
            float smoke = fbm(sUv * vec2(2.8, 2.0) + vec2(t * 0.55, -t * 0.32));
            float lum = dot(film, vec3(0.38, 0.44, 0.18)) * edgeFade;
            vec3 crimson = mix(
              vec3(0.16, 0.01, 0.025),
              vec3(0.94, 0.09, 0.18),
              smoothstep(0.06, 0.78, lum + smoke * 0.26)
            );
            crimson *= (0.76 + uBass * 0.38);

            // Very fine subtle LED display pitch
            float led = 0.92 + 0.08 * sin(sUv.x * 260.0) * sin(sUv.y * 150.0);
            float alpha = mask * (0.50 + 0.20 * sin(uProgress * 3.14159) + uBass * 0.10);
            gl_FragColor = vec4(crimson * led, clamp(alpha, 0.0, 0.84));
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
    this.disposeSceneResources();
    this.renderer?.dispose();
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.material = null;
  }
}
