# Phase 8.14 — Visual Difference Register

| ID | Section | Category | Finding | Status |
|---|---|---|---|---|
| `P814-01` | Timetable | Layout/Spacing | `.tt-grid` `gap: 0` / `.room-card` `min-height: 580px` vs Live `4px` / `635px` | **FIXED** (`MAE -3.29`, `SSIM +6.66 pp`, `ttGridH 635 == Live 635`!) |
| `P814-02` | Spread | Layout/Spacing | `#spread` horizontal padding `24px` vs Live `26px` (`spreadGridW 1868` vs `1864`) | **FIXED** (`spreadGridW 1864 == Live 1864`, `MAE -0.62`, `SSIM +0.70 pp`) |
| `P814-03` | Turn | 3D Material | Faceted lighter grey gunmetal vs Live obsidian-black glossy Cross | **FIXED** (isolated Turn-only scalar override; `crop MAE -0.40`, `SSIM +0.55 pp`) |
| `P814-04` | Footer | Real-Browser Capture | Live Cross absent across 3 headed System Chrome contexts (`roiLum 5.22 / 4.38`, `#gl` alive!) | **QUARANTINED** (Local Footer Cross preserved) |
| `P814-05` | Hero/Creed | Assets/Geom | Proprietary 3D winged Saint bust mesh unavailable outside Live bundle | **OPEN (By Policy)** |
| `P814-06` | Hero/Footer | Copy/Links | Frozen `"Get notified →"` / `5` Footer links | **DOCUMENTED** |
