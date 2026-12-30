# Phase 8.4 — Additional Motion & Parity Discovery

Findings discovered by the 41-point live vs local telemetry (`p84_live_telemetry.json` vs `p84_local_telemetry.json`), full-page WebM recordings, and side-by-side contact sheets — beyond the existing `SC-01..SC-43` list:

| New ID | Section | Live Behaviour Discovered | Local State | Action in Phase 8.4 |
|---|---|---|---|---|
| `SC-44` *(mismatch / discovery)* | Main Stage (`#stageTitle`) | Headline `"One film, both nights... No strobes."` is already bright crisp white upon entering `#stage` (`p070` live) | Previously dim grey (`start: 0.0, end: 0.42`) until scrolled deeper | **Fixed** (`start: -0.25, end: 0.05` in `src/main.ts`) |
| `SC-45` *(new visual discovery)* | Footer (`#foot`) | Live `p100` renders the **3D crimson gunmetal Cross + orbital `FALSE SAINT` ring** centered above the full-width `FALSE SAINT` wordmark with a red ambient glow | Local `#foot` renders pure black void between `FALSE` and `SAINT` | **Documented (not built)** — requires reusing existing WebGL context (`crossStage`) or non-WebGL layer without adding a 6th WebGL context; deferred to keep Phase 8.4 scoped |
| `SC-46` *(subtle visual discovery)* | Turn (`#turn` orbital ring) | Live `p040` orbital ring uses **chunky extruded solid crimson 3D letters** with specular bevels | Local uses thinner hollow outlined ring letters | **Documented (not changed)** — out of targeted Phase 8.4 scope |
| `SC-47` *(regression / bug fixed)* | Spread (`#spread` `.sp-frame img`) | Live `--pp` sweeps **`-6.33% → +2.29% → +6.59%`** (increasing on downward scroll) | Local P8.3 swept `+3.33% → -0.48% → -4.32%` (**inverted sign & half range**) | **Fixed** (`-norm * 9.0`, clamped `[-6.6, 6.6]`) |
| `SC-48` *(regression / bug fixed)* | Timetable (`#ttb`/`#ttPanel`) | Live `--tpy` sweeps **`-6.5% → -1.7% → +3.1% → +7.8%`** and fades **`1 → 0.1 → 0`** | Local P8.3 swept `0% → -2.40%` (**inverted sign & 6× smaller**) and stopped at `0.18` | **Fixed** (`ttNorm * 7.8`, `1 - ttExit`) |

## Live Site Bugs Honestly Observed (NOT Copied!)
- **Live mobile horizontal overflow:** `430×932 → 443px`, `390×844 → 403px`, `360×800 → 373px` (`+13px` overflow on all 3 mobile widths). **Local is clean (`overflowX: false` on 9/9 viewports).**
- **Live uncaught page error:** `"Cannot read properties of null (reading 'setTransform')"` (`1` page error during audit). **Local has `0` console errors and `0` page errors.**
- **Total page height delta:** Live `21,085px` vs Local `18,380px` (`-2,705px`, primarily `#hall` `3,401` vs `2,368` and `#lineup` `1,615` vs `1,280`). Documented honestly in section-by-section fidelity report.
