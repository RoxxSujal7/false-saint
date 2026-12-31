# Phase 8.12 — Visual Capture Methodology

## Dual-Lane Setup (Strictly Separated)
- **Primary Lane (Live vs Local Visual Capture):** System Chrome `159.0.8154.113` via Playwright (`--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`), capturing `https://falsesaint.space/` and `http://localhost:4173/`.
  - **Desktop:** `1916 × 1046`, DPR `1`.
  - **Mobile:** `390 × 844`, DPR `2` (`is_mobile=True`, `has_touch=True`).
  - **Wait Gates:** `await document.fonts.ready` (`8/8` fonts), silent `#gq` gate click, matched post-gate elapsed times (`0.9s`, `2.5s`, `5.2–5.5s`), scroll ratio waits (`650–900 ms`).
  - **54 matched PNGs** saved under `docs/phase-8.12/comparisons/` (`live_*` & `local_*`), plus post-fix `after_*` captures, `diff_*` (3× absolute pixel delta), and `overlay_*` (50/50 alpha blend).
- **Supplemental Lane:** `agent-browser 0.45.1` (`CfT 159.0.8154.112`, isolated policy) on `http://localhost:4173/` ONLY — `ab_vitals.json` (`ttfb: 5.0 ms`, `fcp: 304.0 ms`, `lcp: 436 ms`, `cls: 0.0`), `ab_errors.json` (`[]`), `ab_a11y.json` (`axe-core 4.12.1`: `44` passes, `0` non-contrast violations). Never mixed with primary timing or screenshot metrics.

## Phase-Desync & Settlement Quarantine (Per EGM Reviews)
- `desktop_hero_begin` / `desktop_hero_mid`: **Quarantined (`INVALID_PHASE_DESYNC`)** — Live uses a slower horizontal Venetian-blind wipe (~2.5s post-click) whereas Local opens cleanly in `0.72s`. Steady Hero parity is scored strictly on `desktop_hero_complete`.
- `desktop_turn_trans`, `desktop_turn_open_tp56`, `mobile_turn_tp56`, `desktop_footer`: **Quarantined (`CAPTURE_BLOCKED_UNSETTLED_WEBGL`)** — Live rendered blank black WebGL regions after instant jump (`lumLive=5.07` vs `local=16.12` on Turn). Not averaged into composite visual-likeness scores.
- **Cycling Header Badge:** Cycles every `2.6s`, causing incidental mismatches (`pray louder` vs `CINDER HALL` / `† False Saint`). Noted and excluded from structural error attribution.
- **Live `heights.stage = 1046` vs Local `3661`:** Selector probe hit inner sticky element on Live while `scrollHeight` matched within `76 px` (`21,085` vs `21,161`).
