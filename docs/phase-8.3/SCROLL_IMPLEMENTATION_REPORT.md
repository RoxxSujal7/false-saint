# Scroll Choreography Implementation Report (Phase 8.3B)

All continuous scroll-linked mechanics run cleanly inside the **existing single `requestAnimationFrame` `loop()`** inside `src/main.ts` — **zero** new observers, **zero** new `rAF` loops, **zero** external libraries (reusing `cinematic-scroll-websites` principles: single scroll variable, deterministic forward/reverse, sticky chambers, reduced-motion bypass).

| Feature | Files Edited | Verified Forward Value | Verified Reverse Value |
|---|---|---|---|
| **`#creedp.on` body illumination** | `src/styles/main.css`, `src/main.ts` | `false` (`sy=0`) → **`true`** (`rgba(255,255,255,0.863)` mid-fade at `cp=0.85`) | **`false`** (`sy=0`) |
| **`#ttPanel` `--tpy` + `--tt-op` exit scrub** | `src/styles/main.css`, `src/main.ts` | `--tpy: -0.00% / op: 1.00` → **`-1.73% / op: 0.62`** | Resets to `-0.00% / 1.00` |
| **`#spread` image `--pp` parallax** | `src/styles/main.css`, `src/main.ts` | **`--pp: 1.66%`** → **`-1.79%`** (`scale(1.16)`) | Deterministic inverse |
| **`#stage` `--stage-py` + `--stage-dk` scrub** | `src/styles/main.css`, `src/main.ts` | **`+4.00vh / dk: 0.000`** → **`-2.12vh / dk: 0.432`** | Deterministic inverse |
| **`#hallTimeline::after` sliding crimson rail** | `src/styles/main.css`, `src/main.ts` | `--ry: 0px` → **`--ry: 276px, --rh: 229px`** (`NOW`, `activeIdx: 3`) | **`--ry: 0px, --rh: 102px`** (`1884`) |

All five revert cleanly under `prefers-reduced-motion: reduce` (`#creedp` stays `#fff`, `.tt-grid`/`#stageCanvas`/`.stage-base-img` stay `transform: none; opacity: 1`, `.hall-timeline::after` disables transition).
