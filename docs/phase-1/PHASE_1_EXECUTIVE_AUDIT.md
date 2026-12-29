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
