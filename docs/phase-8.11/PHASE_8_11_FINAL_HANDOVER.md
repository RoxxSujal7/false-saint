# Phase 8.11 — Final Handover

- **Honest Final Status:** **`COMPLETE`** *(all objectives investigated, Hall rail residual bug reproduced & fixed with `0 px` drift + `APPROVE` code review, paired `n=6` ABBA forensics & stack attribution completed, temporary directories cleaned, honest instrumentation caveats disclosed)*

## 1. Key Scientific Verdict on Phase 8.10
- **Phase 8.10's `-44%` raw `Layout` drop was a frame-count confound:** In `A-vs-A` sham testing on identical `01b6039` code, raw `Layout` varied `+30.3%` (`380..495`) and `frames` varied `+31.5%` (`368..484`). Under paired counterbalanced `ABBA / BAAB / ABBA` testing (`n=6`), **`layoutsPerFrame` is flat** (`1.025 → 1.024`, `p=0.40625` on `B_slow_deliberate`; `1.035 → 1.035`, `p=1.0` on `D_reverse`).
- **Phase 8.10's `UpdateLayoutTree` (`stylesPerFrame`) reduction IS genuinely real and statistically significant:**
  - `B_slow_deliberate`: `2.096 → 1.702` (**`-18.83%`**, `6/6` pairs, exact two-sided Wilcoxon **`p = 0.03125`**)
  - `D_reverse`: `2.025 → 1.715` (**`-15.14%`**, `6/6` pairs, exact two-sided Wilcoxon **`p = 0.03125`**)
  - Diagnostic stack trace (`Pass 2`, `validityGate: "verified_present"`) proved **`Rg` (`updateRevealWords`, `69×`)** and **`On` (Three.js render, `48×`)** mid-frame style flushes were completely eliminated in `B`.
- **Frame pacing (`p50` / `p95` at `144 Hz`):** Identical across both variants (`p50 = 7.0 ms` [`1×`], `p95 = 13.9 ms` [`2×`]) because `mainStyleLayoutPerFrameMs` (`~1.32–1.47 ms`) is already `~20%` of the `6.9444 ms` v-sync budget.

## 2. Residual Bug Reproduced & Closed
- **`src/main.ts` (`onVisibilityChange`, lines `1343-1351`):** Added `markHallRailDirty();` when `!pageHidden`.
- **Before fix (`hall_rail_repro_visibility_event.json`):** `0->2_forward` drifted **`117 px / 118 px`**, `0->3_jump` drifted **`97 px / 98 px`**.
- **After fix (`hall_rail_after_fix.json`):** **`0 px / 0 px`** drift across all 3 cases (`0->2_forward`, `2->0_reverse`, `0->3_jump`).
- **Independent `code-reviewer` (`44e70f12-8f0a-4221-8462-5e0f643027bd`):** **`APPROVE`** (`0` findings).

## 3. Supplemental Checks & Honest Caveats
- **`agent-browser 0.45.1` (`CfT 159.0.8154.112`, isolated policy lane):** `ttfb: 2.1 ms`, `fcp: 148.0 ms`, `lcp: 156 ms`, `cls: 0.0`, `errors: []`, `axe-core 4.12.1` `44` passes / `0` non-contrast violations, `eval "1+1"` blocked by policy.
- **Disclosed caveats:**
  1. Pass 1 omitted `disabled-by-default-devtools.timeline`, so `gpuMsPerFrame` / `RunTask` recorded `0.0` in Pass 1.
  2. Headless Hall rail repro required explicit `document.hidden` + `visibilitychange` dispatch (since headless `bring_to_front()` left `document.hidden === false`).
  3. Unminified bindings for minified symbols `Bt`, `zt`, `Ke`, `he` in Pass 2 were not source-map verified and are reported verbatim without guessing.
  4. Playwright post-fix script had `axe.ran = false` (temp Phase 8.10 `axe-core` dir cleaned earlier); `agent-browser` provided `axe-core 4.12.1` coverage on the gate.
  5. Pre-existing untracked files under `docs/tool-evaluations/` and `docs/phase-8.4/comparisons/` were preserved untouched.

## 4. Carried-Forward Scores & No-Phase-9 Gate
- **Visual Likeness:** `94.97%` (carried forward; regression-checked).
- **Motion Fidelity:** `97.85%` (carried forward; Hall rail bug closed).
- **No Phase 9 started.**
