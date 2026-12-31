# Phase 8.15 — Residual Visual Difference Register

| ID | Section | Category | Finding | Phase 8.15 Status |
|---|---|---|---|---|
| `P815-01` | Footer / Whole Page | Layout / Overflow | `#foot` lacked `overflow: hidden;` (Live has `overflow: hidden;`), leaking `+76.38 px` of `.fm` `FS-A-t.woff2` empty descender box → `docSH 21,179` (`+94 px` vs Live) and hiding `"WHERE"` behind `#faq` at `maxScrollY` | **FIXED** (`+1/-0` line in `src/styles/main.css`; `docSH 21,103`, `ftopTop 118.63 px == Live 118 px`, top-band `SSIM 5.83% → 33.64%`!) |
| `P815-02` | Lineup | Layout | `-6.89 px` (`1,607.83` vs `1,614.72`): `lineupHd` margin `42` vs `60` offset by `lineupNights` `+14` | **ACCEPTED / NO EDIT** (offsetting, `<0.45%` height, zero visual regression) |
| `P815-03` | Timetable | Layout | `+8.69 px` outer (`1,101` vs `1,092.31`), `#ttPanel` `635 == Live 634.78` exact | **ACCEPTED / NO EDIT** (`96.70%` retained) |
| `P815-04` | Spread | Layout / AR | `+25.16 px` (`2,918.52` vs `2,893.36`): `1.44/1`, `0.76/1`, `1.7/1` vs Live `~1.52`, `4/5`, `16/9`; `spreadGridW = 1,864` exact | **ACCEPTED / NO EDIT** (Live images decoded `[0,0]`; preserve P8.14 exact width) |
| `P815-05` | Cinder Hall | Layout | `-4.36 px` (`3,397.05` vs `3,401.41`, `0.13%`) | **ACCEPTED / NO EDIT** |
| `P815-06` | Tickets | Layout | `+2.38 px` (`1,223.66` vs `1,221.28`, `tixPasses` `764` vs `763.66`) | **ACCEPTED / NO EDIT** |
| `P815-07` | FAQ | Layout | `-7.52 px` (`290` vs `297.52`): `gap: 4px` vs Live `margin-bottom: 8px` (all 6 rows `52 px` exact) | **ACCEPTED / NO EDIT** |
| `P815-08` | Footer | GL Capture | Live Cross absent across 3 headed Chrome contexts (P8.14) | **QUARANTINED (Retained)** |
| `P815-09` | Hero / Creed | Assets / Geom | Proprietary 3D winged Saint bust mesh unavailable | **OPEN (By Policy)** |
| `P815-10` | Hero / Footer | Copy / Links | Frozen `"Get notified →"` / `5` Footer links | **DOCUMENTED** |
