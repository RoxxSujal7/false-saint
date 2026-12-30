# Phase 8.2 — AM-31 Micro-Motion Report (`htl`, `ndg`, `fsw`)

| Keyframe | Live Spec | Local Target & Adaptation | Verification (`steps/2421`) |
|---|---|---|---|
| **`htl`** | `translate3d(5%,-3%,0) scale(0.94) op: 0.55` → `translate3d(-7%,5%,0) scale(1.1) op: 1`, `12s alternate` (`.htx #ht::before`) | `#hall::before` subtle top-right diagonal crimson radial glow (`z-index: 0`, behind content, `pointer-events: none`) | `htlAnim: "htl"`, `htlDur: "12s"`, visible subtly in `p82-hall-settled.png` |
| **`ndg`** | `translate3d(0→-60px→0)`, `1.3s cubic-bezier(0.45,0,0.25,1) 1` (`#spread .cols.ndg > *`) | One-shot `.ndg` triggered by `rvIo` on `#spread .spread-grid` (`overflow-x: clip` prevents scrollbar); clamped to `-14px` (`ndgMob`) on `<=760px` | `hasNdg: true`, `ndgAnim: "ndg"`, `9/9` viewports `overflowX: false` |
| **`fsw`** | `translateY(0 → -0.1em → 0)` (no active static selector in initial live stylesheet scan) | Subtle ambient float on Hero CTA arrow `.hb-cta span:last-child` (`4.2s ease-in-out infinite`) | `fswAnim: "fsw"`, `fswDur: "4.2s"` |

All three halt cleanly (`animation: none !important`) under `prefers-reduced-motion: reduce` (`rmCheck.htl === "none"`).
