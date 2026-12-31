# Phase 8.10 — Baseline

- **Project:** False Saint (`c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`)
- **Live reference:** `https://falsesaint.space/`
- **GitHub repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main`
- **Starting `HEAD` == `origin/main`:** `01b6039ee0c2220432498f47c95b1373418603e0`
  - Phase 8.9 code commit: `c490a74`
  - Phase 8.9 docs commit: `01b6039`
- **Three.js version:** `0.172.0` (unchanged)
- **Production dependencies added:** `0`
- **Host / Browser / GPU:**
  - Google Chrome: `159.0.8154.113`
  - Adapters present: `NVIDIA GeForce RTX 3050 Laptop GPU` (`32.0.16.2124`), `AMD Radeon(TM) Graphics` (`31.0.21927.4000`)
  - Active WebGL2 renderer (verified via `WEBGL_debug_renderer_info`): **`ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)`**
  - Local production preview: `http://localhost:4173/` (`npx vite preview --port 4173 --strictPort`, serving `dist/`)
- **Protected invariants:** `5` WebGL2 + `3` 2D = `8` canvases after full scroll; Phase 8.9 lazy dynamic imports, `footerInitGen`, sticky `#foot` fix, and Phase 8.8 a11y fixes intact.
- **Pre-existing untracked folders preserved:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, individual `.smk` PNGs.
