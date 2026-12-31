# Phase 8.14 — Residual Fidelity Audit

| Target Area | Prior Status (P8.13) | Investigation Outcome in P8.14 | Action Taken |
|---|---|---|---|
| **Footer Cross** | Quarantined (headless black) | Tested in **3 headed real-browser contexts** (D3D11 desktop, default-flag desktop, D3D11 mobile): `#gl` IS alive (`lost: false`, tiny red glitch square rendered!), yet Cross stayed unrendered (`roiLum 5.22 / 4.38`) | **Kept honestly quarantined; Local Footer Cross untouched** |
| **Hero (`93.60%`)** | Mesh-capped (`Assets: 84`) | Re-checked `st_front-405d16.webp` (`900×1088 RGBA`) & Phase 8.12 halftone/mobile header | **No edit** (no legitimate unused Saint asset exists) |
| **Creed (`91.25%`)** | Mesh-capped (`Assets: 76`) | Re-checked Phase 8.12 typography (`0 px` `#creedp` error) & `onBeforeCompile` rim | **No edit** (proprietary side-profile mesh unavailable) |
| **Turn Cross material** | Gunmetal vs Live obsidian-gloss | Inspected `crop_turn_live.png` vs `crop_turn_p813.png`; isolated scalar overrides inside `crossStage.ts` only | **FIXED** (`0x8c929c`, `roughness 0.68`, `clearcoat 0.72`, `clearcoatRoughness 0.10`, `envMapIntensity 2.4`; `THE MARK` & `#foot` untouched!) |
| **Timetable `-46 px`** | `1046` vs Live `1092` | `p814_geometry_audit.json` exposed `ttGrid.gap: 0` vs Live `4px`, `ttGrid.h: 580` vs Live `635` | **FIXED** (`gap: 4px`, `min-height: 635px`, mobile `0` preserved!) |
| **Spread `+30 px`** | `2923` vs Live `2893` | `p814_geometry_audit.json` exposed `#spread` horizontal padding `24px` vs Live `26px` (`spreadGridW 1868` vs `1864`) | **FIXED** (`padding: 105px 26px 96px`) |
