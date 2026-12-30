# Phase 8.2 — Baseline

## Repository & Git State
- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`)
- **Branch:** `main`
- **Starting `origin/main` HEAD:** `da46cf7572aa25dba93bcf2ca1b3f0f131cbb842` (`docs(phase-8.1): add motion recon, inventory, scorecard, QA, and verbatim combined report`)
- **Pre-edit working tree observation:** `M src/styles/main.css` showed a stale buffer reverting `#foot` from `108px / 100svh` back to `72px / 82svh`. Restored cleanly to `108px / 100svh` (matching committed `a319d14`).
- **Active dev server:** `http://localhost:5173/` (`npx vite --port 5173`, restarted daemon after server restart).

## Protected Baselines
| Property | Protected Baseline | Verified in Phase 8.2 |
|---|---|---|
| Weighted desktop visual likeness | `95.22%` (Phase 8 historical) | Preserved; not artificially altered |
| Motion fidelity mean | `94.61%` (Phase 8.1) | Re-scored using unchanged 7-dim rubric |
| Strict animation coverage | `84.38%` (Phase 8.1 `27/32`) | Expanded to individual keyframes & re-computed honestly |
| WebGL contexts | `5` | `5` WebGL (`gl`, `turn-gl`, `.mark-gl`, `stageCanvas`, `hdc`) + `3` 2D = **`8` total** |
| `#turn` height | `320vh` | Preserved (`3347px` at `1916×1046`) |
| `#creed` height | `240vh` | Preserved (`2510px` at `1916×1046`) |
| Hero reveal | `0.55–4.55s` (`t=0` = gate click) | Preserved |
| Screenshot crop | `y = 48` | Preserved |
| New npm dependencies | `0` | **`0`** (native CSS + `IntersectionObserver` + `sticky` — no GSAP/Lenis) |
