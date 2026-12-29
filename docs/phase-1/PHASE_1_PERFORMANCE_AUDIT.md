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
