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
