# Phase 8.18 — Lineup Tablet Forensic Report (`761–1023px`)

## Root Cause of the Phase 8.17 `507px` Note
- Pre-existing `src/styles/main.css` inside `@media (max-width: 1023px)` set `#lineup .col-wrap { max-width: 507px; }`, capping artist rows to `475px` while the desktop `.artist-btn` grid (`82px minmax(200px,1fr) 100px 110px 92px; gap: 16px` = `648px` min) stayed active.
- Result: **`+173px` horizontal overflow** (`sw=648 / cw=475` at `834px`; `sw=648 / cw=472` at `1023px`) and 2-line wrapping (`ODILE / VARGA`, `ILSE / BRANDT`, `VOSS B2B / SENN`, `KESSLER / DRAY`) across ALL 8 tablet widths (`761–1023px`).
- Live constrains **only** the heading (`66%`: `506.88px@768`, `550.44px@834`, `675.18px@1023`) and gives artist rows `100%` width (`ov=false`). *(Note: Live itself has a text overlap defect at `768px`/`834px` where `ODILE VARGA` hits `CRYPT` — intentionally NOT reproduced.)*

## Implemented Tablet-Only Fix (`@media (min-width: 761px) and (max-width: 1023px)`)
- `#lineup .col-wrap { max-width: 100%; }`
- `#lineup .col-wrap > div:first-child { max-width: 66%; }`
- `.artist-btn { grid-template-columns: 64px minmax(0, 1fr) 68px 82px 80px; gap: 10px; padding: 12px 0; }`
- `.artist-name { font-size: clamp(32px, 5vw, 48px); white-space: nowrap; }`
- Active `II Pause` check (`768×1024`): `text="II PAUSE"`, width `74.44px` inside **`80px`** track (`fits: true`).

## Verified Results
- `luOv`: `True → False` on ALL 8 tablet widths (`761, 768, 800, 834, 912, 960, 1022, 1023`).
- `luMaxH` (single-line proof): `35.0px@761` → `35.3px@768` → `38.4px@834` → `44.2px@1023`.
- Mobile `390×844` & `360×800` meta row preserved (`luSingle=True`, `luMetaSameRow=True`).
- Score: **`81.30% → 95.25%` (`+13.95 pp`)**.
- Screenshots: `before_live_768_04_lineup.png`, `before_local_768_04_lineup.png`, `after_local_768_04_lineup.png`, `after_local_834_lineup.png`, `after_local_1023_lineup.png`, `after_local_1024_lineup.png`.
