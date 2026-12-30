# Phase 7.2 — Correction Plan (Minimal Surgical Scope)

| ID | File | Exact Minimal Correction | Risk | Verification |
|---|---|---|---|---|
| `P72-01` | `src/visuals/crossStage.ts` | Mask white chest paint inside `saintMat.fragmentShader` (`sUv.y < 0.28` + `min(g,b) > 0.34`) to pure crimson chest tone matching `f1410/f1440/f1470`; lift `saintPlane` `position.y` slightly (`-0.35 → -0.22`) | Low | Capture matched `tp = 0.24` (`morphT ≈ 0.24`), `0.34`, `0.46`, `0.62`, reverse `0.24` + recompute `y=48` normalized metrics |
| `P72-02` | `src/visuals/saintStage.ts` | Extend `shiftT` denominator smoothly (`creedTop + h * 0.36`) and lift Creed `targetY` offset (`-0.72 → -0.44`) so wings stay framed behind Creed | Low | Capture Hero→Creed sequence (`0.0, 0.35, 0.78, creed 0.45`) & reverse |
| `P72-03` | `src/visuals/saintStage.ts` | Gently lift Saint silhouette (`+lineupEnter * 0.22`) as Lineup enters so wings stay visible behind `ODILE VARGA`/`OKONEK` before `28`-band dissolve sweeps out | Low | Capture `lineup` idle + mid-dissolve + `#nights2` exit & reverse |
