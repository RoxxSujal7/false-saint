# Phase 8.16 — Baseline & Preflight Verification

- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Verified Starting `HEAD` == `origin/main`:** `20c44b69bc4445b4d4376fed360e0a80523b9ab6` (exact Phase 8.15 baseline)
- **Previous Recent Commits:**
  - `20c44b6` `docs(phase-8.15): add document geometry forensics and acceptance`
  - `1e88012` `fix(phase-8.15): reconcile verified page-flow geometry`
  - `49e270c` `docs(phase-8.14): add residual fidelity forensics and acceptance`
  - `b70f11e` `fix(phase-8.14): close verified residual visual fidelity gaps`
- **Tracked Working Tree at Start:** Clean; pre-existing untracked files preserved untouched (`docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `p84-smk-*.png`).
- **Local Preview at Start:** `http://localhost:4173/` serving `index-CfYyaElf.js`, `index-XIhV6lhd.css`.
- **Post-Fix Local Build:** `index-Cqv3RqUL.js` (`599.50 kB` / `156.27 kB` gzip), `index-Bd6toCDN.css` (`49.67 kB` / `11.34 kB` gzip), `vite build` `3.03s`, zero JS/TS/GLSL edits.
- **Starting Scorecards:** Desktop Visual Likeness **`95.43%`** (`1049.70 / 11`), Motion Fidelity **`97.85%`**.
- **Protected Architecture:** Three.js `0.172.0`, `5` WebGL2 + `3` 2D = `8` canvases (`6 → 8`), `#foot { overflow: hidden; }`, `#spread` `26 px` pad / `1,864 px` grid width / `96px 22px` gap. No Phase 9 started.
