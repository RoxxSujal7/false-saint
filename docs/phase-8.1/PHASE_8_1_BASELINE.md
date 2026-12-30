# Phase 8.1 — Baseline

## Repository & Git State
- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`)
- **Branch:** `main`
- **Starting HEAD (`origin/main`):** `a6bc412dcbc787817880f877404d3b27743834d7` (`docs(phase-8): add visual closure, production audits, scorecard, and handover`)
- **Prior code commit:** `e7f230e` (`fix(phase-8): sharpen Turn crimson rims, delay text reveal, and frame Lineup wings`)
- **Pre-edit working tree:** Clean (`main == origin/main`)
- **Active dev server:** `http://localhost:5173/` (`npx vite --port 5173`, daemon)

## Protected Prior Baselines (Unchanged)
| Property | Protected Value | Verified in Phase 8.1 |
|---|---|---|
| Weighted desktop visual likeness | `95.22%` (Phase 8 historical score) | Kept separate; not artificially altered |
| Mean animation fidelity (13 groups) | `94.0%` (Phase 7.2 baseline) | Re-scored using unchanged 7-dim rubric |
| WebGL contexts | `5` | `5` WebGL (`gl`, `turn-gl`, `.mark-gl`, `stageCanvas`, `hdc`) + `3` 2D (`slot-spray`, `tixSpray`, `pwc`) = **`8` canvases total** |
| `#turn` height | `320vh` | `3347px` at `1916×1046` (matches live `3347px`) |
| `#creed` height | `240vh` | `2510px` at `1916×1046` (matches live `2510px`) |
| Hero `pray louder` canonical `t=0` | Gate click (`0.55–4.55s`) | Preserved (`saintStage.ts` untouched) |
| MP4 browser-chrome crop | `y = 48` | Applied in `p81_cmp_hero_y48.jpg` (`1916×998`) |
| Turn crimson bevel rims & delayed text | `rimRight 38`, `rimLeft 32`, `0.36..0.90` | Preserved (`crossStage.ts`, `main.ts` untouched) |
| Lineup wing framing | Both crimson wings framed inside right edge | Preserved (confirmed in `p81m-lineup.png`) |
| External dependencies added | `0` | `0` (native CSS + `IntersectionObserver` + `sticky`; no GSAP/Lenis installed) |

## Starting Build & Scope
- `package.json` uses Vite `6.4.6`, TypeScript, Three.js, native Web Audio API, vanilla CSS.
- **No GSAP or Lenis** is installed locally or used by the live reference (`https://falsesaint.space/`).
- Phase 8.1 scope is strictly DOM/CSS scroll-triggered reveals, overlay transitions, sticky footer curtain reveal, active playback indicator blink, reduced-motion parity, and cursor idle breathe — matching the live site's native architecture.
