# FALSE SAINT — Phase 1 Executive Forensic Audit

**Audit Date:** 2026-12-29  
**Target Repository:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`  
**Live Reference:** `https://falsesaint.space/`  
**Execution Mode:** Strictly Read-Only (zero production source, CSS, config, dependency, or asset files modified)  
**Git Status:** Not a Git repository (`fatal: not a git repository (or any of the parent directories): .git`)  
**TypeScript Check:** `npx tsc --noEmit` → `TSC_EXIT=0` (0 type errors)  
**Runtime Console Check:** Live reference (`0 errors, 0 warnings`); local `dist/` (`0 errors, 0 warnings`)

---

## 1. Executive Verdict

**VERDICT: NOT PRODUCTION-READY / SIGNIFICANT 3D, VISUAL, AND MOTION FIDELITY DEFECTS.**

Although the imported CraftAnything build compiles cleanly (`tsc --noEmit` exits `0`) and loads without runtime console errors, independent forensic inspection of the source code and side-by-side Chromium captures against `https://falsesaint.space/` proves that prior completion reports (`docs/PHASE_3_*.md`, `docs/PHASE_4_*.md`) overstated fidelity and masked major defects across all four 3D centrepieces, motion triggers, typography, and responsive layouts.

### Key Verified Findings at a Glance

| Domain | Status | Core Finding |
|---|---|---|
| **1. Saint 3D (`saintStage.ts`)** | **FAIL (P0/P1)** | Front-facing displaced 2D `PlaneGeometry` capped at `-0.34 rad` (~`19.5°`). Cannot show the live site's true side-profile / back-head rotation (`ref-04-creed.png`, `ref-10-timetable.png`). Lacks directional white/crimson wing bloom streak, crushes `"pray louder"` chest paint to dark red, clips left wing tip, and traps the hero wordmark over the Saint's face on mobile (`390×844`, `375×812`). |
| **2. Turn Cross & Mark Cross (`crossStage.ts`)** | **FAIL (P0/P1)** | **Wrong cross in the wrong section.** Live `https://falsesaint.space/` places the orbiting `"FALSE SAINT"` text-ring cross inside `THE MARK` card (`#spread`, `400×500` canvas) and renders a dark gunmetal/chrome horizontal-glitch Saint→Cross morph in `#turn`. Local puts a uniformly red-lacquered 16-point straight-line extrusion with **self-intersecting bevels** (`bevelSize 0.095 > half-waist 0.0576`) and **checkerboard UV tiling seams** inside `#turn`, plus an abrupt bottom 32% cutoff. `data-cur="Turn"` promises drag interaction that does not exist. |
| **3. Main-Stage Film (`stageFilm.ts`)** | **FAIL (P0)** | All four real compositing assets (`hall_m6-2d3192.webp`, `hall_bm6-d95538.webp`, `hall_fr6-4d4f87.webp`, `hall_mask-51fe19.webp`) sit **unused** in `public/assets/img/`. Missing live asset `stage_face-085e9b.webp` (cracked-stone closed-eyes face) and `stage_cross-b5ca59.webp`. Current shader smears a translucent red rectangle directly on top of the DJ, hanging lights, cables, and laser beams, with a hard horizontal forehead clamp artifact. |
| **4. Cinder Hall (`hallWireframe.ts`)** | **FAIL (P1)** | Uses `PerspectiveCamera(32)` instead of true orthographic/isometric projection (`ref-07-hall.png`). Uses 6 windows per side instead of 5, misses white courtyard perimeter wall, overlaps chimney transparently through roof ridge, places labels in detached pill buttons below canvas, permanently breaks scroll-linked milestones after a single click (`manualAreaOverride = true`), and lets `:hover` override `.hm-item.active` color (turning `1884` white). |
| **5. Animation & Motion (`main.ts`, `main.css`)** | **BLOCK (P0/P1)** | `updateRevealWords()` uses `getBoundingClientRect().top` on sticky-pinned `#turnCrossText`, leaving it **frozen at `12/22` lit words across 0%–100% of `#turn`**. Stuck `"ENTER"` custom cursor pill floats across every section after dismissing `#gate`. Duplicate `ResizeObserver` + `window.resize` listeners; uncleaned `setInterval` timers; ~60Hz `innerHTML` thrashing of all 10 lineup buttons during playback; missing `@media (hover: hover)` gating on most hovers. |
| **6. Audio Engine (`audio/engine.ts`)** | **PARTIAL (P2)** | Pure procedural Web Audio API synthesis (no external tracks). Uses jittery `window.setTimeout` step scheduling instead of lookahead `AudioContext.currentTime`. `getBassLevel()` leaks fake `syntheticBeat` energy even when sound is off or suspended, causing the hero counter to flash `019` at rest on tablet/mobile. |
| **7. Responsive & PWA** | **FAIL (P1)** | Direct text collisions at **`768×1024`** (`Hold to raise the light` overlaps `Tickets from €48`) and **`375×812`** (`Hold to raise the light` overlaps `20/21 Aug 2027`). Mobile hero wordmark covers the Saint's face (`z-index: -2` stacking context trap). `site.webmanifest` references 3 missing PNG icons (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). White vertical scrollbar gutter visible during `gate-lock`. |
| **8. Performance & WebGL Lifecycle** | **FAIL (P1/P2)** | GPU texture leaks in `saintStage.dispose()`, `crossStage.dispose()` (+ leaked `envScene` meshes/materials), and `stageFilm.dispose()`. Listener leaks in `hallWireframe` and `crossStage`/`stageFilm`. Two concurrent `requestAnimationFrame` loops during playback. Unnecessary unconditional rendering of all four canvases every frame. |

---

## 2. Historical Report Contradictions

Existing documents in `docs/PHASE_3_*.md` and `docs/PHASE_4_*.md` are tier-6 context only and contain claims contradicted by direct source/browser evidence:

| Historical Claim | Source / Browser Reality |
|---|---|
| `PHASE_4_ASSET_RECOVERY_INVENTORY.md`: claims all live-site image assets were recovered locally. | **FALSE.** Live network requests on `https://falsesaint.space/` also fetch `stage_face-085e9b.webp` and `stage_cross-b5ca59.webp`, both absent from `public/assets/img/`. |
| `PHASE_4_ASSET_RECOVERY_INVENTORY.md`: says `hall_bm6`/`hall_fr6` skipped to "avoid double-beam misalignment / double DJ silhouette". | **Misleading.** Those exact masks (`hall_m6`, `hall_bm6`, `hall_fr6`, `hall_mask`) are fetched and actively used by the live site (`ref-06-stage.png`) to place the projection cleanly *behind* the DJ, fixtures, cables, and laser beams. |
| `PHASE_3_3D_VISUAL_GAP_AUDIT.md`: calls `crossStage.ts` bevels "heavy machined steel under club lighting". | **FALSE.** Visual render (`local-06-turn.png`) shows bright red plastic-tinted flat extrusion with checkerboard UV seams, bloated self-intersecting bevels, and an orbiting ring that actually belongs inside `THE MARK` card. |
| `PHASE_4_FINAL_VERIFICATION.md`: says "zero-overflow fixes preserved intact" & "visually verified in Chromium". | **Incomplete.** Horizontal overflow is indeed `false` across all 8 viewports, *but* vertical collisions occur at `768×1024` and `375×812`, `"ENTER"` cursor sticks across the entire site, and `turnCrossText` is frozen at `12/22` words. |

---

## 3. Capabilities & Verification Transparency

### Mandatory Skills Read & Applied
All 8 mandatory skills were verified present on disk and read before auditing:
- `/codebase-onboarding`
- `/replica-recon`
- `/improve-animations` (read-only audit posture + `AUDIT.md`)
- `/review-animations` (Part 1 `Before | After | Why` table + Part 2 tiered `Block` verdict)
- `/browser-qa`
- `/impeccable`
- `/e2e-testing`
- `/andrej-karpathy-skills`

### Agents Invoked / Unavailable
- `browser` subagent (`d400e879-4bb3-4170-941e-9ff270419a20`): **BLOCKED** — Chrome DevTools remote debugging port unavailable (`DevToolsActivePort` not found). Live and local Chromium verification was executed directly via `roxx-engineering_playwright` MCP instead.
- `@agency-codebase-onboarding-engineer`, `@agency-codebase-archaeologist`, `@agency-3d-scene-developer`, `@agency-technical-artist`, `@agency-evidence-collector`: **Not present** in the runtime subagent inventory (excluded from context / listed as skills only).
- `@code-explorer`, `@code-architect`, `@architect`, `@code-reviewer`: **Not spawned** — the entire codebase comprises only 9 compact source/style files, all read line-by-line directly by the primary agent.

---

## 4. Report Index

1. [PHASE_1_EXECUTIVE_AUDIT.md](./PHASE_1_EXECUTIVE_AUDIT.md) — Executive verdict & report index
2. [PHASE_1_REPOSITORY_ARCHITECTURE.md](./PHASE_1_REPOSITORY_ARCHITECTURE.md) — Stack, entry points, module graph, assets & CSS architecture
3. [PHASE_1_SAINT_3D_AUDIT.md](./PHASE_1_SAINT_3D_AUDIT.md) — Winged Saint geometry, lighting, camera & mobile stacking defects
4. [PHASE_1_CROSS_3D_AUDIT.md](./PHASE_1_CROSS_3D_AUDIT.md) — Turn vs. The Mark cross, UV seams, bevel math & `#4a2a2e` reveal freeze
5. [PHASE_1_STAGE_SHADER_AUDIT.md](./PHASE_1_STAGE_SHADER_AUDIT.md) — Stage shader, unused mask layers & missing `stage_face` asset
6. [PHASE_1_HALL_3D_AUDIT.md](./PHASE_1_HALL_3D_AUDIT.md) — Perspective vs. orthographic, proportions, milestones & pointer leaks
7. [PHASE_1_ANIMATION_AUDIT.md](./PHASE_1_ANIMATION_AUDIT.md) — Full motion inventory, `/improve-animations` & `/review-animations` audit
8. [PHASE_1_AUDIO_AUDIT.md](./PHASE_1_AUDIO_AUDIT.md) — Web Audio synthesis, analyser, `syntheticBeat` leak & transport jitter
9. [PHASE_1_PERFORMANCE_AUDIT.md](./PHASE_1_PERFORMANCE_AUDIT.md) — WebGL disposal, texture/listener leaks, rAF loops & thrashing
10. [PHASE_1_BROWSER_VISUAL_AUDIT.md](./PHASE_1_BROWSER_VISUAL_AUDIT.md) — Live vs. local screenshots, interaction tests & 8-viewport responsive matrix
11. [PHASE_1_ISSUE_REGISTER.md](./PHASE_1_ISSUE_REGISTER.md) — Prioritized P0–P3 register with full 11-field entries
12. [PHASE_1_NEXT_PHASE_ROADMAP.md](./PHASE_1_NEXT_PHASE_ROADMAP.md) — Dependency-aware Phase 2+ surgical vs. reconstruction roadmap

---

# Phase 1 — Repository Architecture & Module Map

## 1. Technology Stack & Tooling

| Layer | Technology | Evidence |
|---|---|---|
| Language | TypeScript `5.7.3` (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) | `package.json`, `tsconfig.json` |
| Bundler | Vite `6.1.0` (`base: './'`, `outDir: 'dist'`, `assetsInlineLimit: 4096`) | `package.json`, `vite.config.ts` |
| 3D / WebGL | Three.js `0.172.0` (`@types/three` `0.172.0`) | `package.json` |
| Audio | Native Web Audio API (procedural synthesis; zero audio files) | `src/audio/engine.ts` |
| Styling | Vanilla CSS (2,259 lines, no preprocessor, no Tailwind) | `src/styles/main.css` |
| Framework | Vanilla DOM / TypeScript (no React, Vue, Svelte, GSAP, or Lenis) | `index.html`, `src/main.ts` |
| Testing / Lint | **None configured** (no Vitest, Jest, Playwright config, ESLint, or Prettier) | `package.json` |
| Version Control | **Not initialized** (`fatal: not a git repository`) | `git status` |
| Build Scripts | `build`: `tsc --noEmit && vite build`; `preview`: `vite preview --port 4173` | `package.json` |
| Type Check | `npx tsc --noEmit` → `TSC_EXIT=0` | Direct execution |

---

## 2. Directory & Asset Inventory

```text
app/
├── index.html                    # 461 lines — Single-page markup, 10 sections + gate + header + menu + footer + player
├── package.json                  # Dependencies & build scripts
├── tsconfig.json                 # Strict ES2020 TypeScript config
├── vite.config.ts                # Relative base './' build config
├── README.md                     # Static build instructions & concept disclaimer
├── dist/                         # Pre-existing production build output
├── docs/                         # Historical Phase 3 & Phase 4 CraftAnything reports (tier-6 context)
├── public/
│   ├── favicon.svg               # 9,045 B — Cross mark SVG (contains C2PA manifest metadata)
│   ├── site.webmanifest          # 622 B — BROKEN: references missing icon-192.png, icon-512.png, icon-maskable-512.png
│   └── assets/
│       ├── fonts/                # 8 .woff2 files (all 8 loaded & verified in Chromium)
│       └── img/                  # 21 image files (16 used, 5 UNUSED)
└── src/
    ├── main.ts                   # 735 lines — App bootstrap, DOM rendering, scroll loop, cursor, form, event bindings
    ├── data/festival.ts          # 318 lines — CROSS_PATH, ARTISTS (10), TIMETABLE, HALL_MILESTONES (4), FAQ_ITEMS (6), MENU_LINKS (5)
    ├── audio/engine.ts           # 413 lines — FalseSaintAudioEngine (procedural Web Audio synth + AnalyserNode)
    ├── styles/main.css           # 2,259 lines — Font faces, tokens, layout, animations, responsive media queries
    └── visuals/
        ├── saintStage.ts         # 475 lines — Three.js displaced-plane Saint relief + streaks + embers + grain
        ├── crossStage.ts         # 302 lines — Three.js extruded cross + cylinder text ring + PMREM
        ├── stageFilm.ts          # 196 lines — Three.js GLSL shader blending ph_wall3 + st_front
        ├── hallWireframe.ts      # 339 lines — Three.js wireframe Cinder Hall with pointer orbit
        └── sprayMarks.ts         # 86 lines  — Canvas 2D chalky spray ovals + rotating SVG seal
```

### Unused & Missing Assets (Verified)

**Unused local files sitting in `public/assets/img/`:**
- `hall_base4-7e7593.webp` (106,714 B) — smaller duplicate of `hall_base4-fc3708.webp`
- `hall_bm6-d95538.webp` (9,216 B) — **Critical real beam overlay mask (unused)**
- `hall_fr6-4d4f87.webp` (34,798 B) — **Critical real foreground DJ/truss/lights cutout (unused)**
- `hall_m6-2d3192.webp` (35,588 B) — **Critical real LED screen silhouette mask (unused)**
- `hall_mask-51fe19.webp` (7,992 B) — **Critical real bottom crowd/DJ occlusion mask (unused)**

**Missing assets referenced by live `https://falsesaint.space/` public network requests:**
- `stage_face-085e9b.webp` — cracked-stone closed-eyes face projected onto the Main Stage LED wall (`ref-06-stage.png`)
- `stage_cross-b5ca59.webp` — stage cross visual layer

**Missing assets referenced locally by `public/site.webmanifest`:**
- `icon-192.png`
- `icon-512.png`
- `icon-maskable-512.png`

---

## 3. Runtime Architecture & Module Interaction

```mermaid
flowchart TD
    HTML["index.html"] --> Main["src/main.ts (boot)"]
    Main --> CSS["src/styles/main.css"]
    Main --> Data["src/data/festival.ts"]
    Main --> Audio["src/audio/engine.ts (FalseSaintAudioEngine)"]
    Main --> Saint["src/visuals/saintStage.ts (#gl)"]
    Main --> Cross["src/visuals/crossStage.ts (.turn-gl in #turnStage)"]
    Main --> Stage["src/visuals/stageFilm.ts (#stageCanvas)"]
    Main --> Hall["src/visuals/hallWireframe.ts (#hdc)"]
    Main --> Spray["src/visuals/sprayMarks.ts (#tixSpray, .slot-spray, #creedSeal)"]
    Audio -- "subscribe() every rAF while playing" --> Main
    Main -- "single global rAF loop()" --> Saint
    Main -- "sectionProgress(#turn), t, bass" --> Cross
    Main -- "sectionProgress(#stage), t, bass" --> Stage
    Main -- "sectionProgress(#hallScroll) + setPulse(bass)" --> Hall
    Main -- "updateRevealWords()" --> DOM["Sticky & non-sticky .reveal-words nodes"]
```

### Key Architectural Observations & Defects

1. **Duplicate Resizing Strategy (`main.ts` + 4 visual classes):** Each visual class attaches its own `window.addEventListener('resize', ...)` *and* `main.ts` creates a `ResizeObserver` observing `.hall-visual, .turn-bg, .stage-stick` that calls `.resize()` on all four stages including `saintStage` (not even observed!).
2. **Absolute Font Paths vs. Relative Vite Base (`main.css:9,15,21,27,33,39,45,51`):** `vite.config.ts` sets `base: './'` and `index.html` preloads `./assets/fonts/...`, but `@font-face` rules in `main.css` use root-relative `/assets/fonts/...`. Under any subpath hosting, fonts would fail to load despite working on `localhost:4173/`.
3. **Duplicate CSS Rule Definition (`main.css:182–207` vs. `main.css:890–899`):** `.sec-label` is defined twice, silently overriding `color: var(--meta-dim)` with `color: var(--meta)`.
4. **Live Reference Structural Mismatch:**
   - Live total scroll height: **`18,193px`** vs. local **`15,738px`** (`-2,455px`).
   - Live `#stage`: `height: 900px` with **two** canvases (`#wallc`, `#wallc2`) vs. local `1,665px` (`185vh`) with one canvas.
   - Live `#turn`: `height: 2,880px` (`320vh`) rendered inside fixed `#gl`, while `THE MARK` card in `#spread` has its own dedicated **`400×500`** WebGL canvas (`ref-12-spread.png`). Local reverses/conflates these.
   - Live `#foot`: fixed `900px` reveal curtain underneath `<main>`. Local places `#foot` (`702px`) in normal document flow below `#faq`.
   - Live `#hero`: has **no** `"Hold to raise the light"` button (`ref-02-hero.png`). Local adds one on top of `"pray louder"`.
5. **Stacking Context Trap (`main.css:300–316`, `main.css:727–745`):** `#gl` sits at `z-index: 0` outside `<main>`, while `<main>` creates a stacking context at `z-index: 2`. `.hero-wordmark` inside `#hero` uses `z-index: -2`, intending to tuck behind the Saint, yet stays trapped **above** `#gl` inside `<main>`! This places `"False Saint"` directly over the Saint's face on mobile (`local-resp-390-hero.png`).
6. **Hardcoded Document-Level Listeners & Uncleaned Intervals:** `mountCyclingBadge()` starts 2 `setInterval` timers (2600ms) and `startCountdown()` starts 1 (1000ms) with zero cleanup. `main.ts` starts `requestAnimationFrame(loop)` with zero `cancelAnimationFrame` on `pagehide`.

---

# Phase 1 — Priority One: Winged Saint 3D Forensic Audit

**Source File:** `src/visuals/saintStage.ts` (475 lines)  
**Canvas:** `<canvas id="gl">` (fixed full-viewport, `z-index: 0`)  
**Source Texture:** `public/assets/img/st_front-405d16.webp` (86,308 B; `960×1200` fallback `img` in `index.html:99`)  
**Reference Captures:** `docs/phase-1/screenshots/ref/ref-02-hero.png`, `ref-04-creed.png`, `ref-09-lineup.png`, `ref-10-timetable.png`  
**Local Captures:** `docs/phase-1/screenshots/local/local-02-hero.png`, `local-03-creed.png`, `local-04-lineup.png`, `local-05-timetable.png`, `local-resp-768-hero.png`, `local-resp-390-hero.png`, `local-resp-375-hero.png`

---

## 1. Geometry & Topology Audit (`saintStage.ts:216–329`)

| Property | Measured / Source Value | Verification |
|---|---|---|
| Construction method | Single displaced `THREE.PlaneGeometry(4.55 * aspect, 4.55, 112, 136)` + cloned flat-offset backing plane (`z = -0.14`) | VERIFIED (`saintStage.ts:221, 241, 314`) |
| Grid resolution | `113 × 137 = 15,481` vertices per shell (`30,962` total) | VERIFIED |
| Triangle count | `112 × 136 × 2 = 30,464` tris front + `30,464` tris back = **`60,928` triangles** | VERIFIED |
| Side / edge stitching | **NONE** — open gap between `saintRelief` and `saintThicknessBack` at oblique angles | VERIFIED (`saintStage.ts:313–326`) |
| Heightfield source | 2D canvas `ctx.filter = 'blur(5px)'` draw of `st_front-405d16.webp`, plus analytical Gaussian `cranium + torso + wingSweep` | VERIFIED (`saintStage.ts:235, 260–266`) |
| Surface normals | Recomputed via `geo.computeVertexNormals()` after Z displacement | VERIFIED (`saintStage.ts:270`) |
| Wing & feather geometry | **No discrete wing or feather meshes.** Flat silhouette cutout with alpha-tested edges (`alphaTest: 0.08` front, `0.14` back) | VERIFIED (`saintStage.ts:300, 320`) |
| Back & side profile geometry | **Completely absent.** No ear, profile jaw, skull back, or swept rear wing volume exists in the mesh. | VERIFIED (`local-03-creed.png` vs `ref-04-creed.png`) |

### Critical Geometry Comparison vs. Live Reference
- **Live `ref-04-creed.png`:** Rotating into Creed turns the Saint into a **true 90° side profile facing right** — sculpted ear, chin, nose bridge, lips, rounded shoulder, and swept back wing silhouette.
- **Live `ref-10-timetable.png`:** Further down in Timetable, the Saint turns further to show the **rear/top of its wings and skull**.
- **Local `local-03-creed.png`:** Because the geometry is a front-facing 2D photo plane, rotation is artificially capped at `-easedShift * 0.34` rad (`≈ -19.5°`). Even at max scroll it remains a front-facing bust staring directly through the Creed headline!
- **Note on baked image artifacts:** `st_front-405d16.webp` itself exhibits a sharp center scalp seam and faceted polygons on the inner wing ridges, which are carried straight into the mesh texture.

---

## 2. Materials & Texture Audit (`saintStage.ts:272–326`)

| Property | Value | Defect / Impact |
|---|---|---|
| Base material | `MeshStandardMaterial` (`roughness: 0.64`, `metalness: 0.08`) | Accepts dynamic lights *on top of* an image (`st_front-405d16.webp`) that **already has baked red key light and pitch-black left shadow**. Double-lighting crushes the shadow wing and muddies the midtones. |
| `"pray louder"` chest paint | Same `map` texture, **no emissive mask** | **VERIFIED (`local-02-hero.png` vs `ref-02-hero.png`):** On the live hero, `"pray louder"` glows hot white/pink with horizontal bloom streak. Locally, directional red lighting + `emissive: 0x3a020a` crushes the white spray paint into dim murky crimson! |
| `bumpMap` | `256×256` random uniform noise (`112 + Math.floor(Math.random() * 32)`) repeated `4×5` | **Not a plaster bump/normal map.** Generates uniform pixel grit rather than sculpted plaster crevices/pores. |
| `alphaTest` + `transparent` | `alphaTest: 0.08` (front), `0.14` (back) + `opacity = alpha` | During fadeout, hard alpha-cutoff silhouettes stay visible while opacity drops; backing shell uses `DoubleSide` with a different `alphaTest`, producing fringe mismatch. |
| `emissiveMap` | Full `tex` tinted `0x3a020a` (`emissiveIntensity: 0.22–0.84`) | Makes unlit shadow cavities glow uniformly red instead of holding true chiaroscuro blacks. |

---

## 3. Lighting, Post-Processing & Atmospheric Effects (`saintStage.ts:64–191`)

| Element | Implementation | Defect vs. Live Reference |
|---|---|---|
| Ambient light | `AmbientLight(0x160205, 0.78)` | Mild dark red fill. |
| Key / Rim / Back lights | `DirectionalLight(0xff2c48, 3.0)`, `PointLight(0xde122c, 15)`, `PointLight(0xff1434, 14)`, cool fill `DirectionalLight(0x28060b, 0.9)` | **No white specular highlight peak.** Live `ref-02-hero.png` blows the right wing edge to bright hot pink-white. Local right wing stays flat saturated brick red. |
| Shadow mapping | **Disabled** (`renderer.shadowMap.enabled` never set) | Zero self-shadowing across nose/brow/wings. |
| Volumetric wing bloom (`streakMesh`) | Flat `PlaneGeometry(8.2, 4.8)` at `(1.75, 0.68, -1.35)` with vertical `sin`/`cos` alpha gradient | **Visibly missing / ineffective** in `local-02-hero.png`. Live `ref-02-hero.png` shows strong **horizontal motion-streak bloom** radiating off BOTH the right wing AND `"pray louder"`, over a rich deep burgundy-black background haze. |
| Embers (`THREE.Points`) | `80` square points (`AdditiveBlending`, `opacity: 0.38`) | Opacity never multiplies by `alpha` during fadeout — snaps off abruptly when `alpha <= 0.01` (`saintStage.ts:392`). |
| Film grain / vignette (`grainPlane`) | World-space `PlaneGeometry(20, 13)` at `z = 2.1`, `renderOrder = 10`, `hash(vUv * 680.0 + fract(uTime * 11.0))` | World-space quad rather than screen-space post-pass; on narrow/tall mobile ratios or during camera changes, world plane covers inconsistently; black `NormalBlending` vignette dims the Saint rather than lifting subtle burgundy film grain haze. |
| Lineup dissolve | Simple global opacity fade starting at `nights2Top - h * 0.45` | **VERIFIED (`local-04-lineup.png` vs `ref-09-lineup.png`):** Live site slices the Saint into horizontal red scanline strips behind the Lineup header so artist rows sit on crisp `#000`. Local keeps the full bright red Saint face behind `CRYPT`/`NAVE`/`BPM`/`▶ PLAY`. |

---

## 4. Camera, Framing & Stacking Defects

- **Camera:** `PerspectiveCamera(32, aspect, 0.1, 60)` at `(0, 0.18, 7.5)` desktop / `z = 9.2` mobile (`<= 760px`).
- **VERIFIED Framing Defect (Desktop `1440×900`, `local-02-hero.png`):** Left wing tip is **clipped off the top viewport edge** (`saintGroup.position.y = 0.28`, `scale = 0.92`, `planeH = 4.55`). In `ref-02-hero.png`, the entire left wing sits cleanly inside the header clearance.
- **VERIFIED Framing Defect (Mobile `390×844` / `375×812`):** Both upper wing tips clip off left/right edges at `z = 9.2`.
- **VERIFIED Stacking Context Bug (All Viewports, worst on Mobile `local-resp-390-hero.png`):** `.hero-wordmark` has `z-index: -2` inside `<section id="hero">` inside `<main>` (`z-index: 2`), while `#gl` sits at `z-index: 0` outside `<main>`. CSS traps `.hero-wordmark` **ABOVE** `#gl`. On desktop this is masked slightly by spacing (though `"False Saint"` still sits wide apart instead of tucking behind the wings like `ref-02-hero.png`). On mobile it renders giant white `"False / Saint"` **straight across the Saint's eyes and nose**.
- **VERIFIED Unmatched Control:** `index.html:102–107` adds `"000 Hold to raise the light"` directly over the hero bottom center. The live site (`ref-02-hero.png`) has **no such button**, and at `768×1024` and `375×812` this button **directly collides with hero metadata**.

---

## 5. Summary Assessment

**Needs Architectural Reconstruction (not mere tuning):** A displaced 2D front photo plane (`st_front-405d16.webp`) physically cannot produce the live site's true side profile (`ref-04-creed.png`) or back-wing rotation (`ref-10-timetable.png`). Phase 2 must either: (a) source/create a true sculpted 3D winged bust (`.glb`/`.gltf`) with clean albedo separated from baked directional lighting, or (b) honestly document a multi-angle / procedural silhouette-and-profile reconstruction strategy that eliminates the baked-red double-lighting and restores clean hero framing, hot-white `"pray louder"` emission, horizontal wing streaks, lineup scanline dissolve, and wordmark layering.

---

# Phase 1 — Priority Two: Turn & Mark Metallic Cross 3D Forensic Audit

**Source Files:** `src/visuals/crossStage.ts` (302 lines), `src/styles/main.css:1224–1310`, `src/main.ts:69–91, 502–504`, `src/data/festival.ts:46–47`  
**Reference Captures:** `docs/phase-1/screenshots/ref/ref-05-turn.png`, `ref-08-turn-full.png`, `ref-11-turn-early.png`, `ref-12-spread.png`  
**Local Captures:** `docs/phase-1/screenshots/local/local-06-turn.png`, `local-07-spread.png`

---

## 1. Critical Architectural Misplacement Discovery

Comparison against `https://falsesaint.space/` exposes a **major structural mix-up**:

| Section | Live Reference (`https://falsesaint.space/`) | Local CraftAnything Recreation |
|---|---|---|
| **`#turn` (`320vh`, 2,880px live)** | Fixed `#gl` transitions/glitches the Saint bust horizontally into a **razor-sharp dark gunmetal/chrome beveled cross** with crisp white left-edge highlights and crimson base bounce (`ref-05-turn.png`, `ref-08-turn-full.png`). **NO orbiting text ring here.** | Separate `.turn-gl` canvas inside `.turn-bg { inset: 0 0 32% 0; }` with a flat-faced red plastic extrusion and an orbiting `"FALSE SAINT ·"` cylinder ring. Hard horizontal cutoff leaves bottom 32% pure `#000`. |
| **`THE MARK` card inside `#spread`** | Dedicated **`400×500` WebGL canvas** rendering the dark brushed steel cross with red edge rim light, red wispy smoke swirls, and the **orbiting transparent metallic `"FALSE SAINT"` 3D text ring** (`ref-12-spread.png`). | **Static flat image** (`<img src="./assets/img/mc-e5e40a.webp">`). Zero 3D motion, zero smoke, zero orbiting ring! |

---

## 2. Geometry & Bevel Math Audit (`crossStage.ts:127–150`)

- **Coarse 16-point polygon:** `crossStage.ts:130–136` approximates the cross with 16 straight-line segments. By contrast, `CROSS_PATH` in `src/data/festival.ts:46–47` defines **~110 curved contour points** with subtle concave gothic waist arcs!
- **Missing diamond center ridge:** Real reference `mc-e5e40a.webp` (and `ref-12-spread.png`) has a **4-way faceted pyramid/diamond center ridge** running down each arm spine to crisp knife-edges. `ExtrudeGeometry` creates a **completely flat front & back slab**, destroying specular light play!
- **PROVEN Self-Intersecting Bevel Defect (`crossStage.ts:143–149`):**
  - Shape scale `s = 0.036`.
  - Inner waist vertex X-coordinate: `1.6 * 0.036 = 0.0576` units from center axis.
  - Configured `bevelSize = 0.095` units (`65%` **LARGER** than the half-waist `0.0576`!).
  - Result: Bevels mathematically cross over each other across the narrow waist and blade tips, producing bloated/pinched inner corners.

---

## 3. Material, UV & Environment Audit (`crossStage.ts:42–125, 152–162`)

| Property | Implementation | Verified Defect |
|---|---|---|
| Base color / Albedo | `color: 0xc41129` + crimson-to-black diagonal gradient canvas (`metalTex`) | **WRONG MATERIAL.** Live reference (`mc-e5e40a.webp`, `ref-05-turn.png`, `ref-12-spread.png`) is **dark brushed gunmetal/chrome steel** with crimson *reflection only on side bevels*. Local renders **bright red lacquered plastic**. |
| **UV Tiling Checkerboard Seam** | `ExtrudeGeometry` outputs raw world-unit UVs; `metalTex` uses non-seamless `createLinearGradient(0,0,512,512)` with `RepeatWrapping` | **VERIFIED (`local-06-turn.png`):** Visible **red-to-black rectangular checkerboard seams** cut straight down the middle of the front cross face! |
| Roughness / Anisotropy | `MeshStandardMaterial`, `roughness: 0.28` × `roughnessMap` (`42..110 / 255 = 0.16..0.43`) | Effective roughness drops to **`0.046–0.12`** (mirror-glossy), not brushed satin steel. `MeshStandardMaterial` does **not** support true anisotropic highlights (requires `MeshPhysicalMaterial` with `anisotropy`). |
| PMREM Environment | 4 flat `MeshBasicMaterial` strip planes baked via `pmrem.fromScene(envScene, 0.035)` | Environment never rotates smoothly relative to scroll/pointer; **`envScene` geometries and materials are never disposed** after `fromScene()` (minor GPU leak). |
| Orbiting text ring | `CylinderGeometry(1.78, 1.78, 0.44, 72, 1, true)` using `rctx.font = '700 138px "D", "I", sans-serif'` | (1) Drawn **immediately at construction** before confirming `document.fonts.ready` — risks baking fallback sans-serif permanently. (2) Solid bright red/white opaque letters cutting flatly across the cross, unlike the delicate translucent etched metallic ring in `ref-12-spread.png`. (3) Placed in the **wrong section** (`#turn` instead of `THE MARK`). |
| Interaction mismatch | `index.html:165` sets `data-cur="Turn"` on `#turnStage` | Custom cursor advertises **"TURN"**, yet `crossStage.ts` registers **zero pointer/drag handlers**. |

---

## 4. `#4a2a2e` Heading Word-Reveal Synchronization Defect

**Verified Runtime Proof (`#turnCrossText`):**

`main.css:937–942` correctly matches the unlit crimson-grey hex **`#4a2a2e`** and lit **`#fff`**. **However**, `updateRevealWords()` (`src/main.ts:69–91`) computes progress purely from `el.getBoundingClientRect().top` relative to `vh * 1.0 → vh * 0.42`. Because `.turn-stick` is `position: sticky; top: 0;` inside a `1,980px` (`220vh`) container, `#turnCrossText` remains pinned at `rTop = 620px` across the **entire sticky scroll distance**:

| `#turn` Scroll Fraction | `scrollY` | `#turnCrossText` `rTop` | Lit Words / Total |
|---|---|---|---|
| `0.00` | `5115px` | `620px` | **`12 / 22` (frozen)** |
| `0.25` | `5385px` | `620px` | **`12 / 22` (frozen)** |
| `0.50` | `5655px` | `620px` | **`12 / 22` (frozen)** |
| `0.75` | `5925px` | `620px` | **`12 / 22` (frozen)** |
| `1.00` | `6195px` | `620px` | **`12 / 22` (frozen)** |

**Compare with live reference:**
- `ref-11-turn-early.png` (`6100px`): `0` words lit (all `#4a2a2e`).
- `ref-05-turn.png` (`6800px`): `3` words lit (`The cross hangs`), remaining `#4a2a2e`.
- `ref-08-turn-full.png` (`7600px`): `22 / 22` words lit `#fff`.

### Additional `#turn` Typography Discrepancies
- `.turn-cap` uses monospace `M` locally (`local-06-turn.png`) instead of clean Inter `I` sans-serif (`ref-05-turn.png`).
- `.turn-bg { inset: 0 0 32% 0; }` clips the cross backdrop abruptly at 68% viewport height with zero animated wipe/glitch transition.
- `#turn` height is `220vh` (`1,980px`) locally vs. `320vh` (`2,880px`) live.

---

## 5. Summary Assessment

**Needs Targeted Reconstruction:**
1. Move the orbiting `"FALSE SAINT"` metallic cross ring into a dedicated `400×500` WebGL canvas inside `THE MARK` card (`#spread`) with wispy red smoke swirls and gunmetal/chrome shading.
2. Replace `ExtrudeGeometry` flat slab with a **custom faceted diamond-ridge buffer geometry** following the full ~110-point curved `CROSS_PATH` contour, fixing self-intersecting bevels and eliminating the diagonal gradient UV checkerboard seam.
3. Switch material to dark gunmetal/chrome `MeshPhysicalMaterial` (`metalness: 1.0`, `roughness: 0.22–0.32`, `anisotropy: 0.6`, brushed micro-scratch roughness/normal maps) with subtle crimson side-bevel rim bounce.
4. Synchronize `#turnCrossText` word illumination to `sectionProgress(turnSec)` (not sticky `r.top`).
5. Implement actual drag-to-turn interaction or remove the misleading `data-cur="Turn"` label.

---

# Phase 1 — Priority Three: Main-Stage Film & GLSL Shader Audit

**Source File:** `src/visuals/stageFilm.ts` (196 lines)  
**Canvas:** `<canvas id="stageCanvas">` overlaying `<img class="stage-base-img" src="./assets/img/hall_base4-fc3708.webp">`  
**Reference Capture:** `docs/phase-1/screenshots/ref/ref-06-stage.png`  
**Local Capture:** `docs/phase-1/screenshots/local/local-08-stage.png`

---

## 1. Original Footage vs. Procedural Reconstruction

**Verified via live public DOM & network inspection (`https://falsesaint.space/`):**
- Live site `<video>` element count: **`0`**.
- Live site uses **two stacked canvases** (`#wallc` and `#wallc2`, both `744×446` CSS) plus the real compositing layers below.
- **No external `.mp4` / `.webm` video footage exists.** Both the live site and local recreation use procedural canvas/WebGL rendering over static photography.

---

## 2. Critical Asset & Compositing Failure (ROOT CAUSE)

The local repository **already contains** the exact four original masking/compositing assets from `https://falsesaint.space/`, yet `src/visuals/stageFilm.ts` **ignores all four of them**:

| Asset File | Size | Purpose Verified Visually | Used Locally? |
|---|---|---|---|
| `hall_base4-fc3708.webp` | 353,574 B | Base Nave photograph (brick walls, truss, crowd, empty red LED screen) | Yes (`index.html:238`) |
| `hall_m6-2d3192.webp` | 35,588 B | Exact LED screen mask **excluding** the 4 hanging lights, cables, truss corners, DJ silhouette, and raised hands | **NO (UNUSED)** |
| `hall_fr6-4d4f87.webp` | 34,798 B | Exact foreground alpha cutout of hanging moving-head lights, cables, DJ booth, and raised hands | **NO (UNUSED)** |
| `hall_bm6-d95538.webp` | 9,216 B | Exact additive white moving-head light beams rising from behind the DJ | **NO (UNUSED)** |
| `hall_mask-51fe19.webp` | 7,992 B | Bottom horizon occlusion mask of crowd hands and DJ booth silhouette | **NO (UNUSED)** |

### Missing Live Source Texture (Verified from Live Network Requests)
- **`stage_face-085e9b.webp`** — Present on live `https://falsesaint.space/` (HTTP 200), **missing from local `public/assets/img/`**. This is the hyper-detailed **cracked-stone closed-eyes Saint face** shown on the massive LED wall in `ref-06-stage.png`.
- **`stage_cross-b5ca59.webp`** — Present on live `https://falsesaint.space/` (HTTP 200), **missing from local `public/assets/img/`**.

---

## 3. GLSL Shader Inspection (`src/visuals/stageFilm.ts:47–150`)

| Uniform / Stage | Current Code | Defect |
|---|---|---|
| Hardcoded screen rectangle | `boxMin = vec2(0.258, 0.232); boxMax = vec2(0.742, 0.736);` | Naive rectangular overlay with `smoothstep` feather (`0.02`). **Paints translucent red film straight across the hanging moving-head fixtures, cables, truss shadow, DJ silhouette, and both white beams** (`local-08-stage.png`). |
| Top scrim outside mask | `if (mask <= 0.002) { float topScrim = smoothstep(0.55, 1.0, vUv.y) * 0.7; gl_FragColor = vec4(0.0,0.0,0.0,topScrim); return; }` | Darkens upper brick truss ceiling unnaturally in black instead of letting the real photo show through. |
| Source image inputs | `uWall` (`ph_wall3-935094.webp` — marble face photo that **already includes black truss bars, DJ booth, and beams**) + `uSaint` (`st_front-405d16.webp`) | **WRONG INPUTS.** `ph_wall3` contains a baked dark bar right above the marble forehead. When `zoom`/`pan` shifts `wUv`, `clamp(wUv, 0.04, 0.96)` drags that dark horizontal bar across the face — directly visible as the **sharp horizontal forehead cutoff line in `local-08-stage.png`!** |
| Blending & contrast | `mix(wallCol, saintCol * vec3(1.15, 0.28, 0.36), blend * 0.68)` + `alpha` capped at `0.50–0.84` | Semi-transparent muddy red wash (`local-08-stage.png`) versus punchy deep-black-to-electric-crimson cracked-stone contrast (`ref-06-stage.png`). |
| Smoke (`fbm`) | 4-octave value noise `fbm(sUv * vec2(2.8, 2.0) + vec2(t * 0.55, -t * 0.32))` added linearly to `lum` | Linearly washes out shadows instead of creating deep black negative space around eyelids/brows; **not true domain warping** (never feeds `fbm()` output back into coordinates of a second `fbm()`!). |
| Chromatic dispersion | `shift = 0.002 + uBass * 0.009` horizontal R/B offset | Artificial RGB split on bass; absent in live calm cinema projection. |
| LED pitch grid | `0.92 + 0.08 * sin(sUv.x * 260.0) * sin(sUv.y * 150.0)` | Weak sinusoidal moiré ripple instead of crisp square **physical LED module seams & dark vertical/horizontal cabinet bezels** clearly visible across the face in `ref-06-stage.png`. |
| Speed / Time progression | `t = uTime * 0.09 + uProgress * 0.45` | Also note `#stage` height is `185vh` (`1,665px`) locally vs. **`100vh` (`900px`)** on the live site! |
| Aspect ratio / scaling | `coverUv(vUv, uAspect, 2400.0 / 1339.0)` | Correctly matches `.stage-base-img` `object-fit: cover` math at desktop `1425×900`, **but** can drift slightly on ultra-narrow mobile viewports when `stageCanvas` and `stage-base-img` round subpixel bounds differently. |
| Fallback & WebGL context loss | `webglcontextlost` sets `this.renderer = null`, no visual fallback, listener not removed | Leaves empty base photo with red blank screen on context loss; `wallTex` and `saintTex` leak in `dispose()`. |

---

## 4. Visual Comparison Summary (`ref-06-stage.png` vs `local-08-stage.png`)

| Criterion | Live Reference (`ref-06-stage.png`) | Local Recreation (`local-08-stage.png`) |
|---|---|---|
| Projected subject | Hyper-detailed cracked-stone closed-eyes Saint face (`stage_face`) | Blurry marble face (`ph_wall3`) blended with winged bust (`st_front`) |
| Forehead artifact | None — clean full-screen framing | **Hard horizontal band/cutoff above eyes** |
| Occlusion behind DJ & lights | **Perfect** — fixtures, cables, DJ, hands, beams all sit cleanly *in front* | **Broken** — red film washes over lights, DJ, cables, and beams |
| Contrast & blacks | Pitch-black eye sockets, deep crimson stone cracks | Low-contrast milky pink-red overlay |
| LED panel seams | Distinct physical cabinet grid lines | Faint sinusoidal moiré shimmer |
| Section height | `900px` (`100vh`) | `1,665px` (`185vh`) |

---

## 5. Summary Assessment

**Needs Pipeline Reconstruction (straightforward & high-impact):** The hardest masking work (`hall_m6`, `hall_fr6`, `hall_bm6`, `hall_mask`) is **already sitting in `public/assets/img/`**. Replacing the naive rectangle overlay with a proper multi-layer shader pass using the existing masks + obtaining/authoring clean un-occluded projection textures (without baked DJ/bars) + crisp cabinet-seam LED grid + true domain-warped smoke will dramatically close the visual gap.

---

# Phase 1 — Priority Four: Cinder Hall Architecture Forensic Audit

**Source Files:** `src/visuals/hallWireframe.ts` (339 lines), `src/styles/main.css:1399–1530`, `src/main.ts:436–472, 509–516`, `src/data/festival.ts:249–274`  
**Reference Capture:** `docs/phase-1/screenshots/ref/ref-07-hall.png`  
**Local Capture:** `docs/phase-1/screenshots/local/local-09-hall.png`

---

## 1. Camera & Projection Audit (`hallWireframe.ts:62, 297–306`)

| Property | Live Reference (`ref-07-hall.png`) | Local Implementation (`hallWireframe.ts`) |
|---|---|---|
| Camera projection | **True isometric / orthographic** parallel lines — zero vanishing-point distortion | **`PerspectiveCamera(32, aspect, 0.1, 100)`** (`hallWireframe.ts:62`) — ARIA label in `index.html:256` falsely calls it `"Isometric wireframe diagram"`. |
| Orbit angles | Fixed crisp architectural angle | `orbitAngle` defaults to `0.62`, height `6.2`, radius `13.4` (`15.8` if `aspect < 1`) |
| Damping mechanism | Smooth transitions | **Coupled to rAF side effect:** `setActiveAreas()` only updates `orbitTarget`/`heightTarget` and calls `draw()` once. Damping (`0.08`) only keeps animating because `main.ts:515` calls `setPulse(bass)` **every single animation frame**. |

---

## 2. Architectural Geometry Matrix (`hallWireframe.ts:102–245`)

| Architectural Feature | Live Reference (`ref-07-hall.png`) | Local Recreation (`local-09-hall.png`) | Issue |
|---|---|---|---|
| Building shell (`L×W×H`, gable peak) | Clean crisp white hairline box + gable | `L=6.2, W=2.8, H=1.9, peak=3.1` | Acceptable base envelope, distorted by perspective camera. |
| **Chimney** | Tall clean rectangular brick chimney on **rear roof slope**, cleanly tucked behind roof edge | `0.58 × 4.5 × 0.58` at `(-0.6, 2.25, -z1 - 0.52)` with 3 collars | **Transparent depth collision:** Chimney base overlaps roof truss ridge lines without occlusion (`local-09-hall.png`). |
| **Windows (arch count)** | **5** tall clean arched windows on side wall | **6** arched windows (`for i < 6`, `hallWireframe.ts:169`) | Wrong bay count; back-wall windows show through front wall at nearly equal brightness (`opacity: 0.58`). |
| **Roof trusses** | Subtle clean parallel rafters | 6 diagonal trusses (`opacity: 0.16`) | Acceptable, though obscured by chimney collars and rear windows. |
| **Exterior buttresses & mezzanine** | Clean minimal facade | 7 buttress piers + mezzanine rail (`opacity: 0.26`) | Buttress vertical lines sit off-wall at `z1 + 0.08` creating double-line clutter without solid depth. |
| **Nave highlight** | Subtle hairline highlight + **`NAVE` floating white label** on upper roof | Bright **solid red floor slab** filling entire nave (`opacity: 0.22 + bass * 0.22`) | Heavy distracting red carpet obscures the crypt barrel vaults beneath. |
| **Crypt barrel vaults** | Crisp dashed red vertical drop lines + clean flat translucent red floor slab extending under building + **`CRYPT` label** | Semi-circular 8-segment barrel ribs (`y=-0.72, r=0.52`) + volume box (`y=-0.42, h=0.62`) | Ribs clip right through the Crypt box bottom/side faces; very hard to read beneath the red Nave slab. |
| **Courtyard & benches** | Crisp **solid white perimeter wall** + **3 clean rectangular bench outlines** + **`COURTYARD` label** | Floating faint red volume box (`opacity: 0.26` inactive) + 3 floating box benches (`y=0.06`) | Missing the white enclosed courtyard wall! Benches look suspended above a red rectangle. |
| **Entrance & doors** | Arched double door with **threshold step pad**, crisp hairline **cross centered cleanly in gable** | Arched door + red volume box **sticking outside wall** (`x1 + 0.23, w=0.46`) + tilted chunky extruded red cross (`x1 + 0.04`) | Cross appears squished/skewed at `x1 + 0.04` floating slightly proud of the gable; protruding red `entrance` box lacks architectural threshold step. |
| **Dashed visitor route** | Single clean white diagonal flow line through courtyard | Red `LineDashedMaterial` entering courtyard | `LineDashedMaterial` is okay, though line width is fixed `1px` in WebGL and loses crispness against the bright Nave slab. |
| **Area Labels** | **`NAVE`, `CRYPT`, `COURTYARD` positioned cleanly inside the 3D diagram space** | Detached pill buttons (`.hall-tags`) **below** the canvas (`Nave / Crypt / Courtyard / Entrance`) | Visual departure from architectural blueprint style (`ref-07-hall.png`). |

---

## 3. Milestones, Locations & Interaction Audit

| Location / Milestone | Expected Camera / Highlight | Local Behavior (`main.ts:436–472`, `hallWireframe.ts:255–270`) | Verified Bug |
|---|---|---|---|
| **1884** (`Built to burn`) | `highlight: ['nave']` | `orbitTarget: 0.62, heightTarget: 6.2` | **VERIFIED (`local-09-hall.png`):** Hovering cursor triggers `.hm-item:hover .hm-year { color: #fff; }` (`main.css:1514`), overriding `.hm-item.active .hm-year { color: var(--red); }` (`main.css:1511`)! `1884` renders white instead of red! |
| **1974** (`The last firing`) | `highlight: ['crypt']` | `orbitTarget: 0.88, heightTarget: 4.2` | Works on click; switches camera lower. |
| **1994** (`After hours`) | `highlight: ['courtyard']` | `orbitTarget: 0.36, heightTarget: 5.8` | Works on click. |
| **NOW** (`Same floor, front door`) | `highlight: ['nave', 'crypt', 'courtyard', 'entrance']` | Falls into `else` branch → identical camera as `nave` (`0.62, 6.2`) | No distinct architectural framing for `NOW`. |
| **Area button clicks** (`Nave/Crypt/Courtyard/Entrance`) | Highlights area & syncs context | Sets `manualAreaOverride = true` | **PERMANENT SCROLL KILL (`main.ts:458, 466, 510`):** Clicking ANY area button or milestone ONCE sets `manualAreaOverride = true` forever — scrolling the page **never** updates milestones again for the rest of the session! Also clicking area buttons does **not** update active timeline item. |
| **Tablet/Mobile scroll sync (`<= 1023px`)** | Scroll through history or clean mobile tabs | `.hall-scroll { min-height: auto; }` + `.hall-stick { position: relative; top: 0; }` (`main.css:1951–1963`) | Sticky scroll progression collapses completely on tablet (`820×1180`, `768×1024`) and mobile (`<= 430px`). |
| **Pointer & Touch Handling** | Smooth horizontal orbit while preserving vertical page scroll | `this.canvas.style.touchAction = 'pan-y'` (`hallWireframe.ts:28`) + `pointerdown`/`pointermove`/`pointerup` | **Good:** `pan-y` allows vertical scroll on touch devices. **Bug 1:** No vertical pitch clamp or horizontal angle clamp (`orbitTarget` spins endlessly). **Bug 2:** `pointercancel` not handled (drag can get stuck if touch scroll takes over!). **Bug 3:** `window.pointermove` and `window.pointerup` listeners are anonymous and **never removed in `dispose()`** (listener leak!). **Bug 4:** No keyboard orbit accessibility. |

---

## 4. Typography & Visual Polish
- `.hm-detail p` (`local-09-hall.png`) renders in **monospace `M`** (`16px`) because `body` sets `font-family: 'M'` and `.hm-detail p` never sets `font-family: 'I', sans-serif` — compare with crisp Inter sans-serif body copy in `ref-07-hall.png`!
- `hall-visual` height at `<= 1023px` drops to `360px` with `max-width: 476px` container left-aligned, leaving an awkward ~300px blank black void on the right side of `768px` and `820px` tablets.

---

## 5. Summary Assessment

**Needs Architectural Refinement (not full rewrite):** The Three.js wireframe scaffolding and `touch-action: pan-y` work cleanly. Switching to `OrthographicCamera`, changing window count `6 → 5`, replacing the extruded/box clutter with clean hairline architectural walls + threshold step + in-canvas labels, fixing CSS `:hover` order, fixing `manualAreaOverride`, adding `pointercancel`, and fixing listener cleanup will bring Cinder Hall very close to `ref-07-hall.png`.

---

# Phase 1 — Complete Animation & Motion Forensic Audit

**Methodologies Applied:** `/improve-animations` (read-only audit against `AUDIT.md` 8 categories) + `/review-animations` (`Before | After | Why` findings table + tiered `Block` verdict)  
**Motion Stack:** Vanilla CSS transitions & `@keyframes` + Three.js render loop (`requestAnimationFrame`) + `window.setInterval` + native `scrollIntoView({ behavior: 'smooth' })`. Zero GSAP / Framer Motion / Lenis / WAAPI.  
**CSS Easing Tokens (`src/styles/main.css:70–73`):** `--e: cubic-bezier(0.2, 0.7, 0.2, 1)`, `--d1: 0.16s`, `--d2: 0.32s`, `--d3: 0.6s` (note: `--d1`, `--d2`, `--d3` are **dead unused tokens** — never referenced anywhere in `main.css`!).

---

## 1. Complete Animation Inventory (All 10 Site Areas)

| Section / Element | Source | Trigger | Start → End | Duration / Easing | Scroll / Cleanup / Failure |
|---|---|---|---|---|---|
| **Entry Gate** (`#gate`) | `main.css:382–485`, `main.ts:340–353` | Click `#gs`/`#gq` | Halves `translateX(±101%)` (desktop) / `translateY(±101%)` (mobile), badge `opacity 1→0` | `0.72s cubic-bezier(0.76,0,0.24,1)` + `680ms` timeout | **BUG:** `setTimeout(680ms)` cuts off `.gate-half` **40ms BEFORE** its `720ms` transform completes! Also leaves **stuck `"ENTER"` custom cursor pill** (`#cur.big`) across the entire site until mouse moves! |
| **Entry EQ Bars** (`.gate-eq b`) | `main.css:445–456, 487–490` | Ambient | `scaleY(0.55) ↔ scaleY(1.1)` | `0.9s infinite ease-in-out` | Continuous GPU `transform`, paused under `prefers-reduced-motion`. Stays animated even while off-screen until `display: none`. |
| **Cycling Badge** (`#gateBadge`, `#headerBadge`) | `main.ts:20–39`, `main.css:322–380` | `setInterval(2600ms)` | Hard `opacity`/`visibility` flip across 4 items | Instant (no opacity transition!) | **BUG:** Two `setInterval` timers are **never cleared** on `pagehide`. Badge `background` fades `0.25s ease` while inner text snaps instantly — jarring crossfade. |
| **Custom Cursor** (`#cur`) | `main.css:235–290`, `main.ts:524–557` | `pointermove` + `1200ms` idle | `10×10px` square → `auto×32px` label pill; idle `scale(1↔1.7)` | `width/height/padding 0.16s var(--e)`; idle `2.4s ease-in-out` | **HIGH BUG 1:** Animates **layout properties** (`width`, `height`, `padding`) + `left`/`top` on every `pointermove` instead of `transform: translate3d()`. **HIGH BUG 2:** Label never clears when hovered element becomes `display: none` (`#gate`), causing stuck `"ENTER"` pill (`local-02` through `local-11`). |
| **Full-Screen Menu** (`#menu`) | `main.css:577–660`, `main.ts:363–392` | Click `#mnb` / `Esc` | `opacity 0→1`, `visibility`, icon bars rotate `±45°`, links `translateX(8px)` | `0.32s var(--e)`; icon `top/transform 0.25s` | **BUG:** `.mnb-icon b` animates layout property `top` instead of `transform: translateY()`. Menu preview image swaps `src` abruptly with no crossfade despite CSS `transition: opacity 0.25s ease`. |
| **Hero Saint & Embers** (`saintStage.ts`) | `saintStage.ts:357–436` | `rAF` + scroll + `pointermove` | Shift `x: 0→1.72`, `rotY: 0→-0.34`, embers `rotY`, light intensity | Continuous damped `0.06` lerp | **BUG:** No lineup horizontal scanline dissolve. `embers` snap off at `alpha <= 0.01`. Uses `pointermove` without checking coarse pointer. |
| **Hero Hold-to-Raise** (`#holdLight`) | `main.ts:474–499`, `main.css:747–778` | `pointerdown`/`keyup` | `holdLevel` ramps `+0.65/s`, decays `-0.42/s` | Asymmetric ramp/decay (good concept) | **BUG:** Counter flashes `019` at rest from fake `syntheticBeat` energy; **button does not exist on live reference** and collides with hero metadata at `768×1024` & `375×812`. |
| **Word-by-Word Reveals** (`.reveal-words .rw`) | `main.css:930–942`, `main.ts:69–91` | Global `rAF` loop | `color: var(--dim)` / `#4a2a2e` → `#fff` | `0.16s linear` | **P0 BUG:** Measures `getBoundingClientRect().top` inside sticky parents! `#turnCrossText` stays **frozen at `12/22` lit words** across the entire `#turn` scroll range. |
| **Creed Seal** (`.seal-spin`) | `main.css:876–883` | Ambient | `rotate(0deg → 360deg)` | `22s linear infinite` | Clean GPU transform; honors `prefers-reduced-motion`. |
| **Lineup Hover & Player** (`#nights`, `#plr`) | `main.css:281–283, 1004–1065, 1814–1896`, `main.ts:396–434` | Hover / click artist | Sibling rows `opacity: 0.34`; `#plr` `translateY(105% → 0)` | `0.2s ease` / `0.3s var(--e)` | **HIGH BUG:** `audio.subscribe()` triggers at ~60Hz during playback, rewriting `innerHTML` of all 10 artist buttons + redrawing waveform every frame! |
| **Timetable Switching & Spray** (`#nights2`) | `main.ts:138–186, 420–434` | Click day tab | Instant DOM rebuild (`innerHTML = ''`) + `rAF` `drawSprayOval()` | None on panel swap | Abrupt content pop on tab switch; misses brief fade/crossfade transition. |
| **Turn Cross** (`#turn`, `crossStage.ts`) | `crossStage.ts:261–286` | `sectionProgress(#turn)` | `rotY: -0.35→0.65 * 1.45π`, `ring.rotY`, bass `scale: 1 + bass*0.065` | Continuous rAF | Wrong section placement for orbiting ring; no drag-to-turn despite `data-cur="Turn"`; missing horizontal Saint→Cross glitch wipe. |
| **Spread Photos** (`#spread`) | `main.css:1343–1348` | `:hover` | `img transform: scale(1.03)` | `0.6s var(--e)` | **Ungated `:hover`** (fires sticky hover on mobile tap); `0.6s` is slow for a simple hover zoom; no scroll parallax. |
| **Stage Film** (`stageFilm.ts`) | `stageFilm.ts:165–171` | `rAF` + `sectionProgress(#stage)` | Continuous `uTime`, `uProgress`, `uBass` shader | Continuous WebGL | Smooth shader, but wrong textures & missing occlusion masks (`hall_fr6`, `hall_m6`, `hall_bm6`). |
| **Cinder Hall** (`hallWireframe.ts`, `.hm-detail`) | `hallWireframe.ts:290–320`, `main.css:1503–1530` | Scroll / click area or milestone | `orbitAngle` & `currentHeight` lerp `0.08`; `.hm-detail` `max-height: 0→180px` | Continuous lerp / `0.35s var(--e)` | **BUG 1:** `.hm-detail` animates layout property **`max-height`** instead of `grid-template-rows: 0fr→1fr` (which FAQ already does right!). **BUG 2:** `manualAreaOverride` kills scroll sync permanently. |
| **Tickets & Countdown** (`#tickets`) | `main.ts:265–278` | `setInterval(1000ms)` | Text tick `DD HH MM SS` | None | Uncleaned `setInterval`; `.pass { overflow: hidden }` clips spray ring drips; ~5h28m timezone mismatch vs. live. |
| **FAQ Accordion** (`#faq`) | `main.css:1716–1733` | Click `.faq-q` | `grid-template-rows: 0fr→1fr`; icon `rotate(45deg)` | `0.28s var(--e)` / `0.25s var(--e)` | Good modern CSS accordion pattern; still slightly under-smoothed on fast toggles (acceptable). |
| **Anchor Navigation** | `main.ts:283–295` | Click `[data-go]` | `scrollIntoView({ behavior: 'smooth' })` | Browser default | **BUG:** Ignores `prefers-reduced-motion: reduce` in JS (CSS only sets `html { scroll-behavior: auto }`, which `scrollIntoView({ behavior: 'smooth' })` overrides!). |

---

## 2. `/review-animations` — Required Output

### Part 1 — Findings Table

| Before | After | Why |
| --- | --- | --- |
| `#cur { transition: width 0.16s, height 0.16s, padding 0.16s; }` + `left`/`top` on `pointermove` (`main.css:248–260`, `main.ts:529–530`) | Drive position via `transform: translate3d(x, y, 0)` only; use fixed-size pill or `scaleX`/opacity fade; clear label on click/DOM-hide (`#gate`) | Animating `left`/`top`/`width`/`height`/`padding` triggers layout + paint on every pointer frame; hidden `#gate` leaves stuck `"ENTER"` pill globally. |
| `updateRevealWords()` reads `el.getBoundingClientRect().top` for `#turnCrossText` (`main.ts:69–91`) | Compute progress from `sectionProgress(document.getElementById('turn'))` (same for `#creedh` and `#stageTitle` inside sticky containers) | Sticky elements have constant `getBoundingClientRect().top`, freezing `#turnCrossText` at `12/22` words across 0%–100% of `#turn`. |
| `.gate-half { transition: transform 0.72s }` with `setTimeout(..., 680)` (`main.css:407`, `main.ts:346–350`) | Use `transitionend` event (with `760ms` safety fallback) | Hardcoded `680ms` hides `#gate` via `display: none` 40ms before the `720ms` slide completes, causing a visible clip pop. |
| `.hm-detail { max-height: 0; transition: max-height 0.35s var(--e), opacity 0.28s ease; }` (`main.css:1517–1525`) | `display: grid; grid-template-rows: 0fr;` → `.hm-item.active .hm-detail { grid-template-rows: 1fr; }` (matching `.faq-a`) | `max-height` triggers continuous layout recalculation and uses an arbitrary `180px` cap that eases unevenly if copy length changes. |
| `.mnb-icon b { transition: transform 0.25s, top 0.25s; }` (`main.css:565–572`) | Animate `transform: translateY(±3.5px) rotate(±45deg)` only | Animating `top` forces layout/paint; `translateY` runs purely on the GPU compositor. |
| `.sp-fig:hover .sp-frame img { transform: scale(1.03); transition: transform 0.6s var(--e); }` (`main.css:1343–1348`) | Wrap in `@media (hover: hover) and (pointer: fine)` and tighten to `0.28s cubic-bezier(0.23, 1, 0.32, 1)` | Ungated `:hover` triggers sticky zoom on touch taps; `600ms` feels sluggish for a subtle card hover. |
| `scrollIntoView({ behavior: 'smooth' })` (`main.ts:292`) | `scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })` | Explicit JS `behavior: 'smooth'` bypasses CSS `html { scroll-behavior: auto }` under `prefers-reduced-motion: reduce`. |
| `.reveal-words .rw { transition: color 0.16s linear; }` & dead `--d1`/`--d2`/`--d3` tokens (`main.css:70–73, 932`) | Remove unused tokens; use shared motion tokens with `cubic-bezier(0.23, 1, 0.32, 1)` where UI-facing; add subtle `opacity` fade under `prefers-reduced-motion` | Keeps reduced motion gentler rather than abruptly flipping `.reveal-words` to static `#fff`, and removes dead token drift. |
| `audio.subscribe()` rewrites `playLabel.innerHTML` for all 10 artist buttons at ~60Hz (`main.ts:408–418`) | Diff only on `artistId`/`playing` state change; update progress canvas independently | Eliminates ~600 DOM `innerHTML` mutations per second during audio preview playback. |
| `.hm-item:hover .hm-year { color: #fff; }` after `.hm-item.active .hm-year { color: var(--red); }` (`main.css:1511–1516`) | Gate hover to `@media (hover: hover) and (pointer: fine)` and scope `:not(.active):hover` | Currently hovering the active milestone overwrites its signature `#de122c` red year with `#fff` (verified in `local-09-hall.png`). |

### Part 2 — Verdict

1. **Feel-breaking regressions**
   - `#turnCrossText` is **frozen at `12/22` lit words** across the full sticky scroll (`main.ts:69–91`).
   - Stuck `"ENTER"` custom cursor pill floats over the entire page after clicking `#gq`/`#gs` (`main.ts:536–547`).
   - Entry gate `setTimeout(680)` clips the `720ms` door animation short by `40ms`.
2. **Performance**
   - `#cur` animates `left`, `top`, `width`, `height`, `padding` on every `pointermove`.
   - `audio.subscribe()` causes ~60Hz `innerHTML` DOM thrashing across all 10 lineup rows during playback.
   - `.hm-detail` animates `max-height`; `.mnb-icon b` animates `top`.
   - Duplicate `requestAnimationFrame` loops + uncleaned `setInterval` timers.
3. **Interruptibility & timing**
   - Cycling badge swaps items instantly with no crossfade while its background color transitions `250ms`.
   - Dead unused CSS tokens `--d1`/`--d2`/`--d3`.
4. **Origin, physicality & cohesion**
   - Timetable tab switches pop instantly without a brief `opacity` transition.
   - Menu preview image swaps `src` abruptly with zero fade despite CSS rule.
5. **Accessibility**
   - Only 2 of 10+ hover states are gated behind `@media (hover: hover) and (pointer: fine)`.
   - `scrollIntoView({ behavior: 'smooth' })` ignores `prefers-reduced-motion`.
   - Visual classes cache `prefers-reduced-motion` once at boot and ignore live OS setting changes.

**DECISION: `BLOCK`** — Feel-breaking sticky scroll freeze, stuck `"ENTER"` cursor pill, 40ms gate clip, ~60Hz `innerHTML` thrashing, off-GPU cursor/icon/accordion animations, and bypassed `prefers-reduced-motion` JS scroll behavior must be resolved in Phase 2+.

---

## 3. Missed Opportunities (Additive, `/improve-animations` Category 8)

1. **Lineup scanline dissolve transition:** Match live `ref-09-lineup.png` horizontal scanline strips as the Saint exits behind the Lineup header.
2. **Timetable day switch:** Brief `160ms` `opacity` fade when switching Friday ↔ Saturday cards (currently teleports).
3. **Menu preview crossfade:** Double-buffered image fade on link hover instead of instant `src` swap.
4. **Cycling badge vertical tick:** Subtle `180ms` vertical `translateY` + `opacity` crossfade matching a brutalist club signage board.

---

# Phase 1 — Web Audio API & Reactive Lighting Forensic Audit

**Source File:** `src/audio/engine.ts` (413 lines)  
**Consumers:** `src/main.ts` (`loop()`, `audio.subscribe()`, `drawWaveform()`)  
**Audio Assets:** **NONE** — 100% live procedural synthesis via Web Audio API (`OscillatorNode`, `BiquadFilterNode`, `AudioBufferSourceNode` white noise). Zero external `.mp3`/`.wav`/`.ogg` files or `MediaElementAudioSourceNode`.

---

## 1. Signal Graph Trace

```text
[Kick Oscillator] ──────────────────────────┐
[Sub / Acid Osc → Lowpass BiquadFilter] ────┼──► masterGain ──► AnalyserNode (fftSize: 256) ──► ctx.destination
[Noise Buffer → Highpass BiquadFilter] ─────┤      (0.0001..0.72)    (smoothing: 0.78)
[Chord Sawtooth Oscs → Lowpass Filter] ─────┤
[Hall Drone (3 Oscs: 41.2, 41.55, 82.41 Hz)─┘
  → Lowpass (140Hz, Q=2.4) → droneGain]
```

| Stage | Config (`src/audio/engine.ts`) | Forensic Assessment |
|---|---|---|
| `AudioContext` creation | Lazy on first user gesture (`ensureContext()`, lines 63–118) | **GOOD:** Respects browser autoplay policy; never auto-creates on page load. |
| Resume on suspended | `if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});` | **GOOD** — prevents unhandled promise rejections; **subtle race:** `triggerStep()` returns early while `ctx.state !== 'running'`, so the first beat after clicking may drop silently. |
| `AnalyserNode` | `fftSize = 256` (`128` bins), `smoothingTimeConstant = 0.78` | At `48kHz`, each bin spans `187.5 Hz`! Summing bins `0..7` (`getBassLevel()`, lines 255–260) covers **`0 Hz → 1,500 Hz`** — NOT just sub-bass (`20–120 Hz`)! Vocals, snare body, and acid mid-bass heavily bleed into "bass energy". |
| Silent mode handling | `setSoundEnabled(false)` ramps `masterGain` to `0.0001` over `0.25s` | **BUG (`engine.ts:261–263, 297`):** `droneOscs` keep oscillating continuously at zero gain consuming CPU, and `syntheticBeat` still fires on every kick even when muted! |
| Resume ramp safety | `togglePlayPause()` lines 187–189 | **BUG:** Calls `linearRampToValueAtTime()` **without** `cancelScheduledValues(now)` first (unlike `setSoundEnabled()` and `playArtist()`), risking abrupt gain jumps on rapid toggle. |
| Step transport clock | `this.stepTimer = window.setTimeout(runStep, stepMs)` (`engine.ts:276`) | **HIGH TIMING BUG:** JavaScript `setTimeout` is subject to main-thread jank and background-tab throttling (often `10–100ms+` jitter at `146–150 BPM`). Should use lookahead scheduling with `ctx.currentTime`. |
| Waveform synchronization | `getWaveform()` (`engine.ts:231–249`) hashes `artist.id`, `pattern`, and `hatPattern` into 92–96 static bars | **Note:** Waveform shape is deterministic from the sequencer pattern (honest procedural representation). **Progress sync:** Driven by wall-clock `performance.now()` inside a second `rAF` loop (`engine.ts:280–289`), NOT `ctx.currentTime`. |
| Preview loop wrap | `if (this.elapsedSec >= 28) this.elapsedSec = 0;` (`engine.ts:283–285`) | Wraps visual progress bar at 28s, **does NOT reset `stepIndex`**, causing musical phase drift relative to the visual playhead after loop 1. |
| `seek(ratio)` | Updates `elapsedSec` and `stepIndex` (`engine.ts:199–206`) | Works cleanly on click; does not re-anchor `lastTickMs`, though `tick` handles delta safely. |
| Resource cleanup (`dispose()`) | Stops `droneOscs`, closes `AudioContext`, clears `listeners` (`engine.ts:219–229`) | **Clean** — though transient per-step oscillators rely solely on `.stop()` GC (normal in Web Audio). Does not explicitly disconnect `masterGain`/`analyser` before `close()`. |

---

## 2. CRITICAL BUG: `syntheticBeat` Fake Bass Leak (`src/audio/engine.ts:261–263, 297`)

```ts
public getBassLevel(): number {
  if (this.analyser && this.freqData && this.soundEnabled && this.ctx?.state === 'running') {
    ...
    return Math.min(1, Math.max(this.bassEnergy, this.syntheticBeat * 0.5)); // <-- mixes fake impulse!
  }
  this.syntheticBeat *= 0.9;
  return this.syntheticBeat * 0.4; // <-- emits fake bass even when muted or suspended!
}
```

**Verified Impact:**
1. **Saint lighting does NOT reflect purely real analyser bass energy** — `Math.max(this.bassEnergy, this.syntheticBeat * 0.5)` blends in a hardcoded kick trigger impulse (`1.0`).
2. When sound is **off** or **AudioContext is suspended**, `getBassLevel()` still returns up to `0.4` from decaying `syntheticBeat`.
3. Directly observed in `local-resp-768-hero.png`, `local-resp-390-hero.png`, and `local-resp-375-hero.png`: the Hero counter displays **`019`** even with no button held and after closing the player!

---

## 3. Summary Assessment

- **Honesty / Transparency:** `README.md` accurately discloses that audio is synthesized live via Web Audio API and never fakes external recordings.
- **Technical Verdict:** **Needs Targeted Fixes** (higher `fftSize: 1024/2048` for genuine sub-bass bins `< 140 Hz`, remove `syntheticBeat` fallback leak, replace `setTimeout` transport with Web Audio lookahead clock, add `cancelScheduledValues` in `togglePlayPause()`, reset `stepIndex` on 28s loop wrap, suspend `AudioContext` when muted instead of keeping 3 oscillators burning CPU, and stop emitting `subscribe()` at 60Hz).

---

# Phase 1 — Performance & WebGL Resource Lifecycle Audit

**Targets:** `saintStage.ts`, `crossStage.ts`, `stageFilm.ts`, `hallWireframe.ts`, `sprayMarks.ts`, `main.ts`, `audio/engine.ts`  
**Method:** Static forensic code inspection + live Chromium canvas & DOM profiling via Playwright MCP.

---

## 1. WebGL Contexts, Pixel Ratio & Draw Call Budget

Simultaneous active WebGL contexts on page load: **`4`** (`#gl`, `.turn-gl`, `#stageCanvas`, `#hdc`).

| Canvas / Module | Renderer Options | Pixel Ratio Cap | Geometry / Resource Load | Viewport Culling? |
|---|---|---|---|---|
| `#gl` (`saintStage.ts`) | `alpha: false, antialias: true, powerPreference: 'high-performance'` | `Math.min(dpr, 2)` | `60,928` tris (`saintRelief` + `saintThicknessBack`) + `80` points + `streakMesh` (2 tris) + `grainPlane` (2 tris) | Partial (`saintGroup.visible = alpha > 0.01`, **still runs `renderer.render()` every rAF** even at bottom of page!) |
| `.turn-gl` (`crossStage.ts`) | `alpha: true, antialias: true, powerPreference: 'high-performance'` | `Math.min(dpr, 2)` | Extruded cross (`bevelSegments: 4`) + 72-seg cylinder + 50 points + `PMREMGenerator` RT | **NONE** — renders continuously at 60fps even when `#turn` is 10,000px off-screen! |
| `#stageCanvas` (`stageFilm.ts`) | `alpha: true, antialias: true` | `Math.min(dpr, 2)` | Fullscreen quad (`2` tris), 4-octave value-noise `fbm` per pixel across `1425×900` (`1.28M px` × `dpr²`) | **NONE** — runs heavy fragment shader continuously every frame even when off-screen! |
| `#hdc` (`hallWireframe.ts`) | `alpha: true, antialias: true` | `Math.min(dpr, 2)` | Low-poly wireframe lines + 4 translucent boxes + small extruded cross | **NONE** — `main.ts:515` calls `hallWireframe.setPulse(bass)` → `this.draw()` unconditionally **every single frame!** |

**Combined Idle Waste:** Scrolling at `y = 0` (Hero) or `y = 14,900` (Footer) still executes **4 separate `WebGLRenderer.render()` passes + 1 full-screen `fbm` fragment shader** on every single `requestAnimationFrame` (~240 WebGL passes/sec at 60Hz!).

*(Note: Chromium mobile/tablet GPUs typically cap live WebGL contexts around 8–16; 4 concurrent contexts is safe but wasteful for off-screen sections — consider `IntersectionObserver` pausing off-screen renders.)*

---

## 2. Verified Memory, GPU Texture & Event Listener Leaks

| File | Location | Leak Type | Evidence |
|---|---|---|---|
| `src/visuals/saintStage.ts` | `dispose()` (lines 458–474) | **GPU Texture Leak** | Disposes `obj.geometry` and `obj.material`, **never disposes** `tex` (`st_front`), `bumpTex` (`256×256` noise), or `emissiveMap`. |
| `src/visuals/saintStage.ts` | `onContextLostBound` (lines 40–44) | **Renderer/Context Leak** | Sets `this.renderer = null` without disposing the old renderer/textures or handling `webglcontextrestored`. |
| `src/visuals/crossStage.ts` | `dispose()` (lines 288–301) | **GPU Texture Leak** | Never disposes `metalTex` (`512×512`), `roughTex` (`512×512`), or `ringTex` (`2048×256`). |
| `src/visuals/crossStage.ts` | `init()` (lines 45–63) | **Immediate GPU Leak** | `envScene` contains 4 `PlaneGeometry` + 4 `MeshBasicMaterial` objects that are **never disposed** after `pmrem.fromScene(envScene)`. |
| `src/visuals/crossStage.ts` | `init()` (line 33) | **Event Listener Leak** | Anonymous `webglcontextlost` listener is never removed on `dispose()`. |
| `src/visuals/stageFilm.ts` | `dispose()` (lines 185–195) | **GPU Texture Leak** | Never disposes `wallTex` (`ph_wall3`) or `saintTex` (`st_front`). |
| `src/visuals/stageFilm.ts` | `constructor` (line 17) | **Event Listener Leak** | Anonymous `webglcontextlost` listener is never removed; no `fallback` when context lost. |
| `src/visuals/hallWireframe.ts` | `bindPointerOrbit()` (lines 44–53) | **Window Listener Leak** | `window.addEventListener('pointermove', ...)` and `window.addEventListener('pointerup', ...)` are anonymous and **never removed in `dispose()`**. |
| `src/visuals/hallWireframe.ts` | `constructor` (line 29) | **Event Listener Leak** | Anonymous `webglcontextlost` listener is never removed. |
| `src/main.ts` | `mountCyclingBadge()` (line 33) | **Timer Leak** | Two `window.setInterval(..., 2600)` handles discarded, never cleared on `pagehide`. |
| `src/main.ts` | `startCountdown()` (line 277) | **Timer Leak** | `window.setInterval(..., 1000)` handle discarded, never cleared on `pagehide`. |
| `src/main.ts` | `boot()` (lines 498–522) | **rAF Loop Leak** | Main `requestAnimationFrame(loop)` ID never stored or cancelled on `pagehide`. |
| `src/main.ts` | `boot()` (lines 322–335) | **Duplicate Resize Handlers** | `ResizeObserver` triggers `.resize()` on all 4 stages **plus** each stage already has its own `window.resize` listener **plus** `main.ts:319` adds another `window.resize` for `paintSprays()`. |
| `src/main.ts` | `boot()` (lines 408–418) | **DOM Thrashing** | `audio.subscribe()` fires inside `audio/engine.ts` `tick()` rAF (~60Hz) and rewrites `playLabel.innerHTML` for **all 10 artist buttons** + `drawWaveform()` canvas every single frame during playback! |

---

## 3. Texture & Font Footprint

- **Total `public/assets/img/`:** 21 files (~1.2 MB total). Largest asset: `hall_base4-fc3708.webp` (353,574 B, `2400×1339`).
- **5 unused image files** shipped unnecessarily into `dist/assets/img/` (`hall_base4-7e7593.webp` 106 KB + the 4 unused mask files totaling ~87 KB, though those 4 masks **should be used** in Phase 2!).
- **Total `public/assets/fonts/`:** 8 `.woff2` files (~117 KB total — well-optimized subsetted fonts!).
- **Runtime Canvas Texture Sizes:**
  - `crossStage.ts`: `ringTex` `2048×256` (~2 MB RGBA GPU memory), `metalTex` `512×512` (~1 MB), `roughTex` `512×512` (~1 MB).
  - `saintStage.ts`: `bumpTex` `256×256` (~0.25 MB), `sampleCanvas` `113×137` (transient — GC'd properly after `buildSculptedSaint`).
- **Missing Texture Mipmap / Anisotropy Tuning:** Only `ringTex` sets `anisotropy = 4`; `saintStage` `tex` uses default mipmaps/linear filtering.

---

## 4. Layout / Reflow Hotspots per Frame

1. **`main.ts` `loop()` calls `updateRevealWords()` and `sectionProgress()` on every rAF** → queries `getBoundingClientRect()` and `offsetHeight` on `#turn`, `#stage`, `#hallScroll`, and **all 6 `.reveal-words` elements** at 60Hz even when the user is **not scrolling**!
2. **`#cur` pointer handler** updates `style.left` / `style.top` on every `pointermove` and CSS transitions `width` / `height` / `padding`.
3. **`.hm-detail`** animates `max-height` on milestone changes.
4. **`.mnb-icon b`** animates `top` on menu toggle.

---

## 5. Summary Assessment

On a desktop GPU (`1440×900`), the site runs smoothly enough because triangle counts are modest (`~61k` tris) and assets are compact. However, the **4 always-on WebGL render loops, full-screen `fbm` fragment shader running off-screen, per-frame `getBoundingClientRect()` layout reads, ~60Hz `innerHTML` thrashing during playback, GPU texture leaks, and listener/timer leaks** create avoidable battery drain, mobile thermal throttling, and SPA-unmount memory leaks.

---

# Phase 1 — Live Reference Browser, Visual & Responsive Audit

**Live Reference:** `https://falsesaint.space/` (`roxx-engineering_playwright` Chromium, `1440×900`)  
**Local Build Audited:** `http://localhost:4173/` (`npx vite preview --port 4173 --strictPort`)  
**Console / Network Status:**
- Live reference: **`0 errors, 0 warnings`**, 33 GET requests (all HTTP `200`).
- Local preview: **`0 errors, 0 warnings`**, 20+ static requests (all loaded locally).

---

## 1. Side-by-Side State Matrix (All 19 Requested States)

| # | State | Live Reference Capture | Local Capture | Fidelity Verdict & Key Difference |
|---|---|---|---|---|
| 1 | Entry overlay | `ref/01-gate.png` | `local/local-01-gate.png` | **MINOR GAP:** Layout/colors/typography match closely. Local shows a **white vertical scrollbar gutter** on the right even with `body.gate-lock`! |
| 2 | Enter with sound | UNTESTED (no audio playback capture) | UNTESTED (sound click only verified via artist play) | Marked `UNVERIFIED` for audible output quality in headless browser. |
| 3 | Enter silent | Verified (`#gq` clicked → `#hero`) | Verified (`#gq` clicked → `#hero`, `gate.hidden=true`, `display:none`) | Gate dismisses, **but** local leaves **stuck `"ENTER"` red cursor pill** across the entire page (`local-02`–`local-11`). |
| 4 | Hero | `ref/02-hero.png` | `local/local-02-hero.png` | **FAIL (P0/P1):** Live has NO Hold button, hot-white `"pray louder"`, horizontal crimson/white wing streak, full unclipped left wing, overlapping wings over wordmark, burgundy atmospheric haze. Local clips left wing tip, crushes `"pray louder"` dark red, adds unrequested Hold button, separates wordmark wide, flat `#000` background. |
| 5 | Saint lighting interaction | Not present on live hero (`#hero` has 0 buttons) | Counter flashed **`019`** passively on mobile/tablet after closing player | **FAIL (P1):** Fabricated Hold button collides with metadata at `768×1024` & `375×812`; counter leaks fake `syntheticBeat` energy. |
| 6 | Full-screen navigation | `ref/03-menu.png` | Code-verified (`#mnb`), screenshot skipped in pass | Structure matches (nav links + halftone preview + footer meta). Live preview renders sharper red dot-matrix grid on black. |
| 7 | Lineup | `ref/09-lineup.png` | `local/local-04-lineup.png` | **FAIL (P1):** Live dissolves Saint into horizontal red scanlines above artist rows; `"Ten artists, two nights"` is 1 line. Local keeps bright full red Saint face behind `CRYPT`/`NAVE`/`BPM`/`▶ PLAY` and wraps heading to 2 lines. |
| 8 | Artist selection / player | Observed structure | Verified via JS (`Odile Varga`, `112 BPM`, `sndPressed=true`, `pwc 831×40`, close works) | Functional! **Performance bug:** ~60Hz `innerHTML` rewrite of all 10 buttons while playing. |
| 9 | Timetable Friday | `ref/10-timetable.png` | `local/local-05-timetable.png` | **MINOR GAP:** Solid match on colors/cards/thumbs. Live spray oval excludes `LIVE` label cleanly to the right and frames `04:00 KESSLER DRAY` tightly; local encloses `LIVE` inside oval and clips `04:00` edge slightly. |
| 10 | Timetable Saturday | Observed day tab | Verified via JS (`Room 31` rendered, `aria-selected=true`) | Functional; swaps abruptly without transition. |
| 11 | Turn cross | `ref/11-turn-early.png`, `ref/05-turn.png`, `ref/08-turn-full.png` | `local/local-06-turn.png` | **FAIL (P0):** Live morphs Saint horizontally into dark gunmetal/chrome cross (no ring). Local shows flat red plastic extrusion with **checkerboard UV seams**, wrong orbiting ring, abrupt 68% bottom cutoff, monospace `.turn-cap`, and **frozen `12/22` word reveal**. |
| 12 | Photography spread | `ref/12-spread.png` | `local/local-07-spread.png` | **FAIL (P0):** Live `THE MARK` card is a live **`400×500` WebGL canvas** with gunmetal cross, red smoke swirls, and orbiting metallic `"FALSE SAINT"` text ring! Local is a static `mc-e5e40a.webp` image. |
| 13 | Main-stage film | `ref/06-stage.png` | `local/local-08-stage.png` | **FAIL (P0):** Live shows cracked-stone closed-eyes Saint (`stage_face`) **behind** lights/cables/DJ/hands/beams with physical LED seams (`#wallc`, `#wallc2`). Local smears semi-transparent red shader *over* lights/DJ/beams with horizontal forehead clamp artifact. |
| 14 | Cinder Hall | `ref/07-hall.png` | `local/local-09-hall.png` | **FAIL (P1):** Live is true orthographic isometric with 5 windows, white courtyard wall, clean chimney behind roof, in-canvas labels (`NAVE`, `CRYPT`, `COURTYARD`), Inter copy. Local is perspective, 6 windows, missing courtyard wall, colliding chimney, detached red pills, monospace copy, white hovered `1884`. |
| 15 | Venue selection | Area labels in live diagram | Local area buttons (`Nave/Crypt/Courtyard/Entrance`) | Works on click, **permanently disables scroll-sync milestones** (`manualAreaOverride = true`). |
| 16 | Historical timeline | `1884` red active bar + stacked `1974/1994/NOW` | Same layout, **but** `:hover` overrides active `1884` red → white | Verified in `local-09-hall.png`. |
| 17 | Tickets | `ref/13-tickets.png` | `local/local-10-tickets.png` | **MAJOR GAP (P2):** Local halftone numbers `01/02/03` visually faint/nearly invisible (`opacity: 0.14`); spray ring sparse & clipped inside `.pass { overflow: hidden }`; countdown off by ~5h28m (`61D 18H` vs `61D 12H`); invalid email validation verified working (`"Enter a valid email address."`). |
| 18 | FAQ | `ref/15-faq.png` | Verified accordion open/close (`aria-expanded=true`) | Live places red `+` on **left** with no divider borders; local puts `+` on **right** with hairline dividers. |
| 19 | Footer | `ref/14-footer.png` | `local/local-11-faq-foot.png` | Live is a `900px` fixed curtain reveal (`"Design and build: Chiba Creative Lab"`, `"18 and over"`). Local is normal-flow `702px` (`"False Saint — Concept festival recreation"`, `"18+"`). |

---

## 2. Independent `/impeccable` Design Critique

- **Strongest preserved craft:** The brutalist underground typography stack (all 8 original `.woff2` fonts loaded cleanly), split red/black entry gate, dual Nave/Crypt color block timetable, and three-pass perforated ticket cards preserve strong brand DNA.
- **Most severe craft failures:**
  1. **Stuck `"ENTER"` cursor pill** visually vandalizes every single section capture (`local-02`–`local-11`).
  2. **Baked-lighting / missing-mask compositing** destroys photographic realism in Hero (muddy red `"pray louder"`) and Main Stage (red wash covering crisp white beams and DJ silhouette).
  3. **Checkerboard UV seam on the red extruded cross** immediately reads as broken 3D prototyping rather than award-level steel craft.
  4. **Monospace body copy leakage:** Because `body` sets `font-family: 'M'` (Azeret Mono), `.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, and `.fc p` accidentally inherit wide monospace instead of crisp Inter (`I`) sans-serif.

---

## 3. 8-Viewport Responsive Audit Matrix (Local Build — Measured in Chromium)

| Viewport | Class | `scrollW` | Horizontal Overflow | `#gl` Canvas | `#hdc` Canvas | `#stageCanvas` | `.turn-bg` Height | Verified Layout / Framing Findings |
|---|---|---|---|---|---|---|---|---|
| `1440×900` | Desktop | `1425` | No | `1440×900` | `750×520` | `1425×900` | `612px` | Left wing tip clipped; stuck `"ENTER"` pill; white scrollbar gutter visible. |
| `1280×800` | Desktop | `1265` | No | `1280×800` | `666×496` | `1265×800` | `544px` | Clean scaling; same 3D & cursor defects. |
| `1024×768` | Desktop | `1009` | No | `1024×768` | `531×476` | `1009×768` | `522px` | Right at `@media (max-width: 1023px)` breakpoint edge. |
| `820×1180` | Tablet | `805` | No | `820×1180` | `444×360` | — | `802px` | **FAIL:** `.hall-scroll` collapses to `min-height: 0px`, `.hall-stick` becomes `position: relative` (scroll sync dead). `max-width: 476px` leaves ~330px empty right gutter. |
| `768×1024` | Tablet | `753` | No | `768×1024` | `444×360` | — | — | **FAIL (P1) (`local-resp-768-hero.png`):** `"019 Hold to raise the light"` **directly collides** on top of `"Tickets from €48"`! Both wing tips clipped at edges. |
| `430×932` | Mobile | `415` | No | `430×932` | `383×360` | `415×932` | — | Hold button clears `.hero-bottom` by `19px` (`776` vs `795`). Wordmark stacking trap persists. |
| `390×844` | Mobile | `375` | No | `390×844` | `343×360` | — | — | **FAIL (P1) (`local-resp-390-hero.png`):** Stacked `"False / Saint"` wordmark renders **right on top of the Saint's eyes & nose** (`z-index: -2` stacking context trap). Both wing tips cropped. Hold button clears by `19px` (`688` vs `707`). |
| `375×812` | Mobile | `360` | No | `375×812` | `328×360` | — | — | **FAIL (P1) (`local-resp-375-hero.png`):** **`20px` direct vertical collision** — `Hold to raise the light` (`bottom: 656px`) slices straight through `"20/21 Aug 2027"` (`top: 636px`)! Wordmark covers face. |

*(Screenshot evidence saved under `docs/phase-1/screenshots/ref/` and `docs/phase-1/screenshots/local/`.)*

---

# Phase 1 — Prioritized Issue Register (P0–P3)

Every finding follows the 11-field forensic contract and strict evidence tags: `VERIFIED`, `OBSERVED`, `INFERRED`, `UNVERIFIED`, `BLOCKED`.

---

## P0 — Critical Project / Rendering Failures

### FS-001 — Main-Stage Film Ignores All 4 Real Masks & Missing `stage_face` Texture (`VERIFIED`)
1. **Issue ID:** FS-001
2. **Component:** Main Stage (`StageFilm`)
3. **Source:** `src/visuals/stageFilm.ts:34–140`
4. **Repro:** Scroll to `#stage` (`~9800px` locally, `10758px` live).
5. **Expected:** Cracked-stone closed-eyes Saint (`stage_face`) projected cleanly **behind** hanging moving-head lights, cables, DJ silhouette, raised hands, and crisp white laser beams, with dark LED cabinet seams (`ref-06-stage.png`).
6. **Actual:** Semi-transparent red shader rectangle painted directly **on top of** lights, cables, DJ, and white beams, with a sharp horizontal cutoff artifact across the marble forehead (`local-08-stage.png`).
7. **Root Cause:** `hall_m6-2d3192.webp`, `hall_bm6-d95538.webp`, `hall_fr6-4d4f87.webp`, and `hall_mask-51fe19.webp` exist locally but are **unused**; shader instead draws a hardcoded `boxMin/boxMax` rectangle using `ph_wall3` (which contains a baked black top bar dragged down by UV zoom/clamp) and misses live texture `stage_face-085e9b.webp`.
8. **Severity:** **P0**
9. **Evidence:** `local-08-stage.png` vs `ref-06-stage.png`; live HTTP request list (`stage_face-085e9b.webp`, `stage_cross-b5ca59.webp`, `hall_m6`, `hall_bm6`, `hall_fr6`); asset audit showing 4 unused mask files.
10. **Proposed Direction:** Composite behind `hall_m6` / `hall_fr6` with `hall_bm6` additive beam pass, author/obtain clean un-occluded projection media, add crisp physical LED cabinet grid seams, and match live `#stage` `100vh` geometry.
11. **Verification:** Hanging lights, cables, DJ silhouette, raised hands, and white beams show 100% un-tinted clarity above the animated red film with zero horizontal forehead seam.

### FS-002 — Wrong 3D Cross in Wrong Section + Checkerboard UV Seam + Self-Intersecting Bevels (`VERIFIED`)
1. **Issue ID:** FS-002
2. **Component:** Turn Cross & The Mark Cross (`CrossStage`)
3. **Source:** `src/visuals/crossStage.ts:90–196`, `index.html:165, 198`, `src/styles/main.css:1234–1240`
4. **Repro:** Scroll to `#turn` (`5600px`) and `#spread` (`7300px`).
5. **Expected:** `#turn` renders a horizontal Saint→Cross glitch morph of dark gunmetal/chrome steel (no orbiting ring); `THE MARK` card in `#spread` renders a `400×500` animated 3D gunmetal cross with wispy red smoke and orbiting translucent `"FALSE SAINT"` ring (`ref-05-turn.png`, `ref-12-spread.png`).
6. **Actual:** `#turn` renders a bright red plastic-looking 16-point straight-line extrusion with visible **red-to-black checkerboard seams** across the front face, an abrupt 68% bottom black cutoff, and an opaque red cylinder text ring. `THE MARK` card is a static `<img>` (`local-06-turn.png`, `local-07-spread.png`).
7. **Root Cause:** (a) Non-seamless diagonal gradient `metalTex` with `RepeatWrapping` mapped onto world-unit `ExtrudeGeometry` UVs; (b) `bevelSize` (`0.095`) exceeds half-waist width (`1.6 * 0.036 = 0.0576`), self-intersecting; (c) flat slab lacks faceted diamond center ridge; (d) cross ring misplaced from `#spread` into `#turn`.
8. **Severity:** **P0**
9. **Evidence:** `local-06-turn.png`, `local-07-spread.png` vs `ref-05-turn.png`, `ref-08-turn-full.png`, `ref-12-spread.png`; `crossStage.ts:98–149`.
10. **Proposed Direction:** Build custom faceted diamond-ridge `BufferGeometry` from the ~110-point `CROSS_PATH`, apply brushed gunmetal `MeshPhysicalMaterial` (`anisotropy`, clean UVs, zero checkerboard), restore orbiting translucent ring inside a dedicated `THE MARK` canvas, and rebuild `#turn` Saint→Cross transition.
11. **Verification:** Zero UV seams; true silver/gunmetal specular ridge with crimson side bounce; animated `THE MARK` canvas with orbiting ring and smoke; clean `#turn` transition.

### FS-003 — `#turnCrossText` Word Reveal Frozen at `12/22` Across Entire `#turn` Scroll (`VERIFIED`)
1. **Issue ID:** FS-003
2. **Component:** Typography Reveal (`updateRevealWords`)
3. **Source:** `src/main.ts:69–91`
4. **Repro:** Scroll from `y=5115` (`0%`) to `y=6195` (`100%`) of `#turn`.
5. **Expected:** Words illuminate smoothly from `0/22` (`#4a2a2e`) to `22/22` (`#fff`) synced to `#turn` scroll (`ref-11-turn-early.png` → `ref-05-turn.png` → `ref-08-turn-full.png`).
6. **Actual:** Frozen at **`12/22`** lit words at fractions `0, 0.25, 0.5, 0.75, 1.0`.
7. **Root Cause:** `updateRevealWords()` reads `el.getBoundingClientRect().top` which stays pinned at `620px` inside `position: sticky` `.turn-stick`. Same architectural flaw affects sticky `#creedh` / `#stageTitle`.
8. **Severity:** **P0**
9. **Evidence:** Automated Playwright evaluation across all 5 scroll fractions (`rTop: 620, lit: 12, total: 22` every step).
10. **Proposed Direction:** Drive sticky-container word reveals from parent wrapper `sectionProgress(wrapperEl)` instead of child `getBoundingClientRect().top`.
11. **Verification:** `lit` progresses monotonically `0 → ~5 → ~11 → ~17 → 22` across `frac 0.0 → 1.0` of `#turn`.

### FS-004 — Winged Saint 2D Relief Cannot Reproduce Side Profile, Back View, or Hero Bloom (`VERIFIED`)
1. **Issue ID:** FS-004
2. **Component:** Winged Saint (`SaintStage`)
3. **Source:** `src/visuals/saintStage.ts:216–329, 357–436`
4. **Repro:** Compare Hero (`y=0`), Creed (`y=1700`), Lineup (`y=2750`), Timetable (`y=4080`).
5. **Expected:** True 90° side profile in Creed (`ref-04-creed.png`), rear/top wings in Timetable (`ref-10-timetable.png`), horizontal scanline dissolve in Lineup (`ref-09-lineup.png`), hot-white glowing `"pray louder"`, horizontal wing bloom streak, full unclipped left wing (`ref-02-hero.png`).
6. **Actual:** Front-only displaced plane capped at `-19.5°`, un-stitched flat back plane (`z = -0.14`), double-lit red-crushed `"pray louder"`, clipped left wing tip, bright face bleeding behind Lineup rows.
7. **Root Cause:** Single raster photo (`st_front-405d16.webp`) containing baked directional lighting & pitch-black shadow projected onto `PlaneGeometry(112, 136)`.
8. **Severity:** **P0**
9. **Evidence:** `local-02-hero.png`, `local-03-creed.png`, `local-04-lineup.png` vs `ref-02-hero.png`, `ref-04-creed.png`, `ref-09-lineup.png`, `ref-10-timetable.png`.
10. **Proposed Direction:** True sculpted 3D bust geometry (or multi-angle turntable) with separated clean albedo + emissive `"pray louder"` mask + horizontal streak shader + camera pullback + Lineup horizontal scanline dissolve.
11. **Verification:** Unclipped wings at `1440×900`, hot-white `"pray louder"`, horizontal bloom streak, genuine profile rotation in Creed, clean `#000` behind Lineup text.

---

## P1 — Major Visual / Functional Failures

### FS-005 — Stuck `"ENTER"` Custom Cursor Pill Across Entire Page (`VERIFIED`)
1. **Issue ID:** FS-005 | **Component:** Custom Cursor (`#cur`) | **Source:** `src/main.ts:524–557`
2. **Repro:** Click `#gq` ("Enter in silence") without moving mouse afterward; scroll through page.
3. **Expected:** Cursor resets immediately to `10×10px` square on gate dismissal.
4. **Actual:** Red `"ENTER"` pill stays frozen across every section (`local-02`–`local-11`).
5. **Root Cause:** `#cur` only clears `.big`/`textContent` inside `pointermove`; dismissing `#gate` sets `display: none` under pointer with zero reset hook.
6. **Severity:** **P1** | **Evidence:** Visible in `local-02-hero.png` through `local-11-faq-foot.png`.
7. **Direction:** Clear `.big` / `textContent` and `dataset.gh` on `enterSite()` / `menu` toggle / `blur`; animate via `transform: translate3d()`.
8. **Verification:** Clicking `#gq` resets cursor to `10×10px` square immediately.

### FS-006 — Hero Text Collisions at `768×1024` & `375×812` + Unrequested Hold Button (`VERIFIED`)
1. **Issue ID:** FS-006 | **Component:** Hero Layout | **Source:** `index.html:102–107`, `src/styles/main.css:747–778, 2059–2061, 2240–2248`
2. **Repro:** Open local app at `768×1024` and `375×812`.
3. **Expected:** Zero overlapping controls; live hero has no `"Hold to raise the light"` button (`ref-02-hero.png`).
4. **Actual:** At `768×1024`, `"019 Hold to raise the light"` directly overlaps `"Tickets from €48"`. At `375×812`, `holdRect.bottom (656)` overlaps `.hero-bottom.top (636)` by `20px`.
5. **Root Cause:** Fixed `bottom: 26px` / `bottom: 156px` positioning ignores `.hero-bottom` wrapping height at `768px` and `<= 380px`.
6. **Severity:** **P1** | **Evidence:** `local-resp-768-hero.png`, `local-resp-375-hero.png`, Playwright bounding-rect logs.
7. **Direction:** Remove unrequested Hold button to match live reference, or place it in normal flex flow above `.hero-bottom` with guaranteed vertical gap.
8. **Verification:** Zero bounding-box overlap across all 8 viewports (`1440×900` → `375×812`).

### FS-007 — Mobile Hero Wordmark Traps Above Saint's Face (`VERIFIED`)
1. **Issue ID:** FS-007 | **Component:** Hero Stacking Context | **Source:** `src/styles/main.css:300–316, 727–745, 2049–2058`
2. **Repro:** Load hero at `390×844` or `375×812`.
3. **Expected:** `"False Saint"` wordmark sits **behind** the Saint's wings (`ref-02-hero.png`).
4. **Actual:** Giant white stacked `"False / Saint"` renders directly **over** the Saint's eyes and nose.
5. **Root Cause:** `<main>` has `z-index: 2`, creating a stacking context above `#gl` (`z-index: 0`). Child `.hero-wordmark { z-index: -2 }` cannot paint behind `#gl`.
6. **Severity:** **P1** | **Evidence:** `local-resp-390-hero.png`, `local-resp-375-hero.png`.
7. **Direction:** Move `.hero-wordmark` outside `<main>` (behind `#gl` at `z-index: -1`) or remove `z-index` from `<main>` and assign stacking on individual sections.
8. **Verification:** Saint wings and head visually occlude the wordmark at desktop, tablet, and mobile.

### FS-008 — Cinder Hall Projection, Geometry, Labels, Hover Override & Scroll Kill (`VERIFIED`)
1. **Issue ID:** FS-008 | **Component:** Cinder Hall (`HallWireframe`) | **Source:** `src/visuals/hallWireframe.ts`, `src/main.ts:436–472, 510`, `src/styles/main.css:1511–1516, 1951–1963`
2. **Repro:** Scroll to `#hall`, hover `1884`, click any area button then keep scrolling.
3. **Expected:** True orthographic isometric wireframe, 5 windows, white courtyard wall, clean rear chimney, in-canvas `NAVE`/`CRYPT`/`COURTYARD` labels, `1884` stays red `#de122c`, scroll keeps advancing milestones (`ref-07-hall.png`).
4. **Actual:** Perspective camera distortion, 6 windows, missing courtyard wall, transparent chimney overlapping ridge, detached pill buttons, hovering active `1884` turns it white (`:hover` overrides `.active`), clicking once sets `manualAreaOverride = true` permanently killing scroll sync, tablet collapses sticky layout (`min-height: 0px`).
5. **Severity:** **P1** | **Evidence:** `local-09-hall.png` vs `ref-07-hall.png`; `hallWireframe.ts:62, 169`; `main.ts:458, 466, 510`; `main.css:1511–1516`.
6. **Direction:** Switch to `OrthographicCamera`, refine architectural CAD geometry (5 arches, courtyard wall, threshold step, gable cross, rear chimney), move labels into canvas projection, scope `:not(.active):hover`, allow scroll to resume on section re-entry/threshold, handle `pointercancel`.
7. **Verification:** Parallel isometric lines match `ref-07-hall.png`; `1884` stays `#de122c` on hover; scroll sync recovers cleanly.

### FS-009 — ~60Hz `innerHTML` DOM Thrashing During Audio Playback (`VERIFIED`)
1. **Issue ID:** FS-009 | **Component:** Lineup / Audio Sync | **Source:** `src/main.ts:408–418`, `src/audio/engine.ts:280–289`
2. **Repro:** Click any artist row to start preview playback.
3. **Expected:** Only update button DOM when `artistId` or `playing` toggles; only redraw waveform progress bar per frame.
4. **Actual:** `audio.subscribe()` fires every `rAF`, rewriting `playLabel.innerHTML` for all 10 artist buttons (~600 DOM mutations/sec).
5. **Severity:** **P1** | **Evidence:** Direct code inspection (`main.ts:396–434`, `engine.ts:286`).
6. **Direction:** Split state subscription (`onTrackChange`) from lightweight progress tick (`onProgress`).
7. **Verification:** Zero `innerHTML` writes per frame during continuous playback in DevTools Performance panel.

---

## P2 — Significant Fidelity, Performance & Lifecycle Issues

| ID | Tag | Component & Location | Issue Summary | Direction |
|---|---|---|---|---|
| **FS-010** | `VERIFIED` | `audio/engine.ts:255–263, 297` | `getBassLevel()` mixes fake `syntheticBeat` impulse even when sound is off/suspended (`019` counter leak); `fftSize: 256` sums `0–1500Hz` as "bass". | Remove `syntheticBeat` leak; increase `fftSize` to `1024/2048` and isolate `< 140Hz`. |
| **FS-011** | `VERIFIED` | `audio/engine.ts:187–189, 276, 283–285` | `setTimeout` step clock jitters; `togglePlayPause()` omits `cancelScheduledValues()`; 28s wrap doesn't reset `stepIndex`; drone oscillators run silently when muted. | Use `ctx.currentTime` lookahead scheduler; cancel scheduled values; suspend context when muted. |
| **FS-012** | `VERIFIED` | `saintStage.ts`, `crossStage.ts`, `stageFilm.ts`, `hallWireframe.ts` | GPU texture leaks on `dispose()` (`tex`, `bumpTex`, `metalTex`, `roughTex`, `ringTex`, `wallTex`, `saintTex`, `envScene`), anonymous listener leaks (`pointermove`, `pointerup`, `webglcontextlost`). | Track and dispose every texture/envScene mesh and bind removable listener references. |
| **FS-013** | `VERIFIED` | `main.ts:33, 277, 319–335, 498–522` | Uncleaned `setInterval` timers (3), uncancelled main `rAF` ID, duplicate `ResizeObserver` + `window.resize`, all 4 WebGL scenes render every frame even when off-screen. | Clear timers/rAF on `pagehide`; unify resizing; gate off-screen renders with `IntersectionObserver`. |
| **FS-014** | `VERIFIED` | `main.css:248–260, 565–572, 1517–1525` | Off-GPU animations: `#cur` animates `width/height/padding/left/top`; `.mnb-icon b` animates `top`; `.hm-detail` animates `max-height`. | Migrate to `transform` / `grid-template-rows: 0fr→1fr`. |
| **FS-015** | `VERIFIED` | `main.css` (global) | Monospace font `'M'` bleeds into prose body copy (`.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, `.fc p`) instead of Inter `'I'` (`ref-05`, `ref-07`, `ref-13`). | Set `font-family: 'I', sans-serif` explicitly on prose blocks. |
| **FS-016** | `VERIFIED` | `main.css:1546, 1581–1588`, `main.ts:267` | `.pass { overflow: hidden }` clips spray ring; `.halftone-num` faint (`opacity: 0.14`); countdown ~5h28m off from live timezone; `site.webmanifest` references 3 missing PNG icons. | Allow spray overflow, boost halftone contrast, confirm target timezone (`UTC` vs `CET`), generate/remove missing manifest PNGs. |
| **FS-017** | `VERIFIED` | `main.css:9–51` | `@font-face` uses absolute `/assets/fonts/...` conflicting with Vite `base: './'`. | Use relative `url('/assets/fonts/...')` → `url('./assets/fonts/...')` or import from `src/assets`. |
| **FS-018** | `VERIFIED` | `main.css:407`, `main.ts:346–350` | Gate `setTimeout(680ms)` hides `#gate` 40ms before `.gate-half` `720ms` transform completes. | Use `transitionend` with `760ms` safety fallback. |
| **FS-019** | `VERIFIED` | `crossStage.ts:171`, `index.html:165` | `ringTex` drawn before `document.fonts.ready`; `data-cur="Turn"` promises drag interaction that doesn't exist. | Await `document.fonts.ready` before baking canvas text; implement drag-to-turn or remove label. |
| **FS-020** | `VERIFIED` | `main.ts:292`, `main.css` | `scrollIntoView({ behavior: 'smooth' })` ignores `prefers-reduced-motion`; most `:hover` rules ungated for touch; cached `reducedMotion` ignores live OS changes. | Respect reduced-motion media query dynamically; wrap `:hover` rules in `@media (hover: hover) and (pointer: fine)`. |

---

## P3 — Minor Refinements

| ID | Tag | Component & Location | Issue Summary | Direction |
|---|---|---|---|---|
| **FS-021** | `VERIFIED` | `main.css:70–73, 182–207, 890–899` | Dead tokens `--d1`/`--d2`/`--d3`; duplicate `.sec-label` definition. | Clean dead tokens and deduplicate `.sec-label`. |
| **FS-022** | `OBSERVED` | `index.html:139, 344–395` | `"Ten artists, two nights"` wraps onto 2 lines; FAQ `+` icon on right w/ dividers (live: left, borderless); Footer credit/copy differences & normal flow vs. fixed curtain. | Align copy/layout details to live reference (`ref-09`, `ref-14`, `ref-15`). |
| **FS-023** | `VERIFIED` | `main.css:93–103` | White vertical scrollbar gutter visible during `body.gate-lock` (`local-01-gate.png`). | Lock `html` overflow when `gate-lock` is active (or use dark `scrollbar-color`). |
| **FS-024** | `VERIFIED` | `main.ts:138–186, 384–391` | Timetable tab swap and menu preview image `src` swap pop abruptly without crossfade. | Add brief `160ms` opacity fade / double-buffered preview `<img>`. |
| **FS-025** | `VERIFIED` | `main.css:1951–1963` | Tablet `768–820px` containers capped at `476px` left-aligned, leaving ~300px empty right gutter. | Expand container max-width responsively on tablet breakpoints. |
| **FS-026** | `VERIFIED` | `main.ts:182` | Friday/Saturday spray oval wraps `LIVE` label inside the oval and clips `04:00` edge slightly. | Position `.slot-spray` around time + artist name only, leaving `LIVE` outside (`ref-10-timetable.png`). |
| **FS-027** | `VERIFIED` | `hallWireframe.ts:44–53` | Missing `pointercancel` listener and orbit angle clamping. | Add `pointercancel` handler + soft pitch/yaw bounds. |
| **FS-028** | `UNVERIFIED` | Repo root | No Git repository initialized; no test runner / linter / CI configured. | Initialize Git baseline & add Playwright visual regression smoke suite in Phase 2+. |

---

# Phase 1 — Dependency-Aware Next-Phase Engineering Roadmap

**Guiding Principle (`/andrej-karpathy-skills`):** Surgical fixes where existing foundations work cleanly; targeted reconstruction **only** where source + live browser evidence proves the current architecture cannot achieve authentic fidelity.

---

## Replacement vs. Surgical Fix Assessment

| Centrepiece / System | Strategy | Justification |
|---|---|---|
| **Main-Stage Film (`stageFilm.ts`)** | **Pipeline Reconstruction** | Existing 4 real mask assets (`hall_m6`, `hall_bm6`, `hall_fr6`, `hall_mask`) are already local! Replace naive rect overlay with layered masked shader + clean projection face texture + crisp LED cabinet grid seams. |
| **Cross 3D (`crossStage.ts` + `THE MARK`)** | **Targeted Reconstruction** | Flat `ExtrudeGeometry` with self-intersecting bevels and checkerboard UVs cannot look like gunmetal faceted steel (`mc-e5e40a.webp`). Rebuild diamond-ridge `BufferGeometry`, split `#turn` cross transition vs. `THE MARK` orbiting-ring canvas. |
| **Saint 3D (`saintStage.ts`)** | **Architectural Reconstruction** | Front-only displaced 2D photo plane (`-19.5°` max) **physically cannot** show the live side profile (`ref-04-creed.png`) or rear view (`ref-10-timetable.png`). Needs true 3D winged bust geometry or clean multi-angle turntable + separated `"pray louder"` emission + horizontal streak bloom + Lineup scanline dissolve. |
| **Cinder Hall (`hallWireframe.ts`)** | **Surgical Refinement** | Wireframe engine and `touch-action: pan-y` work cleanly. Swap to `OrthographicCamera`, refine architectural bays (5 arches, courtyard wall, rear chimney, threshold step, in-canvas labels), fix hover override & `manualAreaOverride` & listener cleanup. |
| **Motion, Audio, Performance & Responsive** | **Surgical Fixes** | Small, targeted diffs across `main.ts`, `main.css`, `audio/engine.ts`, and `site.webmanifest`. |

---

## Dependency-Aware Phase Plan

```mermaid
flowchart LR
    P2["Phase 2: Hygiene, Git Baseline, Core Fixes & Perf"] --> P3["Phase 3: Main-Stage Mask Pipeline & Hall Orthographic"]
    P2 --> P4["Phase 4: Cross Geometry & Split (#turn vs. The Mark)"]
    P3 --> P5["Phase 5: Saint 3D Reconstruction & Lineup Dissolve"]
    P4 --> P5
    P5 --> P6["Phase 6: Visual Polish, Responsive & E2E Regression"]
```

### Phase 2 — Baseline Hygiene, Motion Blockers, Audio & Responsive Safety (Highest Leverage / Lowest Risk)
**Fixes:** `FS-003`, `FS-005`, `FS-006`, `FS-007`, `FS-009`, `FS-010`, `FS-011`, `FS-012`, `FS-013`, `FS-014`, `FS-017`, `FS-018`, `FS-020`, `FS-021`, `FS-023`, `FS-028`
- Initialize Git baseline (with user approval) before modifying production code.
- Fix `#turnCrossText` (and `#creedh` / `#stageTitle`) sticky word-reveal progress using `sectionProgress()`.
- Fix stuck `"ENTER"` cursor pill + migrate `#cur` to `transform: translate3d()`.
- Fix mobile hero wordmark stacking context (`z-index` outside `<main>`).
- Remove unrequested Hold button (or reflow cleanly to eliminate `768×1024` & `375×812` collisions).
- Split `audio.subscribe()` into track-change vs. progress callbacks (kill ~60Hz `innerHTML` thrashing).
- Remove `syntheticBeat` leak; upgrade `AnalyserNode` `fftSize`; lookahead `ctx.currentTime` clock.
- Fix all GPU texture leaks, `envScene` leak, listener/timer leaks, duplicate resize handlers, and `IntersectionObserver` off-screen WebGL pausing.
- Fix `@font-face` relative URLs, gate `transitionend`, dynamic `prefers-reduced-motion`, hover gating, `grid-template-rows` on `.hm-detail`, and `transform` on `.mnb-icon`.
- **Gate:** `tsc --noEmit` green, zero stuck cursor, `turnCrossText` steps `0→22/22`, zero collisions across all 8 viewports, zero memory/texture leaks on `pagehide`.

### Phase 3 — Main-Stage Mask Pipeline & Cinder Hall Orthographic Precision
**Fixes:** `FS-001`, `FS-008`, `FS-025`, `FS-027`
- Re-architect `stageFilm.ts` to composite cleanly using `hall_m6-2d3192.webp` (screen mask), `hall_fr6-4d4f87.webp` (foreground fixtures/DJ/hands cutout), `hall_bm6-d95538.webp` (white beams), and `hall_mask-51fe19.webp` (crowd silhouette).
- Source/author a clean un-occluded closed-eyes stone face projection (no baked top bar/DJ/beams) — confirm licensing/original authoring rather than scraping private assets.
- Add crisp LED cabinet seam grid + true domain-warped crimson smoke; align `#stage` to `100vh`.
- Switch `hallWireframe.ts` to `OrthographicCamera`; update windows `6 → 5`, add white courtyard perimeter wall, tuck chimney cleanly behind roof slope, add threshold step & clean gable cross, move `NAVE`/`CRYPT`/`COURTYARD` labels into canvas projection.
- Fix `hm-item:not(.active):hover`, `manualAreaOverride` recovery, `pointercancel`, tablet `max-width` gutters.
- **Gate:** Side-by-side Chromium captures match `ref-06-stage.png` (un-occluded beams/DJ/lights) and `ref-07-hall.png` (crisp parallel isometric lines).

### Phase 4 — Faceted Gunmetal Cross Geometry & Section Split (`#turn` vs. `THE MARK`)
**Fixes:** `FS-002`, `FS-019`
- Build custom faceted diamond-ridge `BufferGeometry` directly from the ~110-point `CROSS_PATH` (zero self-intersecting bevels, planar/cylindrical UVs with zero checkerboard seams).
- Upgrade material to dark gunmetal/chrome `MeshPhysicalMaterial` (`metalness: 1.0`, `anisotropy`, brushed micro-scratch roughness/normal maps, subtle crimson side-bevel rim bounce).
- Move the animated cross + orbiting translucent `"FALSE SAINT"` text ring (baked after `document.fonts.ready`) + wispy red smoke into a dedicated `400×500` canvas inside `THE MARK` card (`#spread`).
- Re-engineer `#turn` (`320vh`) with clean horizontal cross transition matching `ref-05-turn.png` / `ref-08-turn-full.png`, plus either real drag-to-turn or remove `data-cur="Turn"`.
- **Gate:** Zero UV seam artifacts; `THE MARK` card animated smoothly; `#turn` cross renders gunmetal steel (not red plastic) synced to `0→22/22` word reveal.

### Phase 5 — Winged Saint 3D Reconstruction & Lineup Dissolve
**Fixes:** `FS-004`
- Decide asset path with stakeholder: (A) commissioned/authored clean `.glb` winged plaster saint bust (preferred for true 360° profile/back rotation), OR (B) documented clean multi-angle depth/silhouette reconstruction if external 3D asset production is out of scope.
- Separate neutral plaster albedo from directional lighting (eliminate baked-red double-lighting).
- Add dedicated emissive mask so `"pray louder"` burns hot white with horizontal crimson/white wing bloom streak over rich burgundy-black analog film grain.
- Reframe camera so left wing tip clears top viewport at `1440×900` and wings frame cleanly behind wordmark across mobile/tablet/desktop.
- Implement horizontal red scanline dissolve as the Saint transitions behind the Lineup header (`ref-09-lineup.png`).
- **Gate:** Unclipped Saint framing across all 8 viewports; hot-white `"pray louder"`; true side profile in Creed; high-contrast `#000` behind Lineup rows.

### Phase 6 — Editorial Typography Polish, PWA & Automated E2E Regression
**Fixes:** `FS-015`, `FS-016`, `FS-022`, `FS-024`, `FS-026`
- Apply explicit `font-family: 'I', sans-serif` on prose copy blocks (`.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, `.fc p`).
- Unclip `.pass` spray ring, boost `.halftone-num` visibility, align timetable spray oval outside `LIVE`, verify Release 02 countdown timezone, add missing `site.webmanifest` PNG icons (or remove broken entries).
- Align Lineup heading (`1` line desktop), FAQ `+` placement/borders, Footer reveal style, timetable/menu preview crossfades.
- Add Playwright E2E + visual regression suite covering all 19 interaction states and all 8 viewports (`1440×900` → `375×812`).
- **Gate:** 100% green build + type-check + Playwright E2E suite + side-by-side Chromium sign-off.
