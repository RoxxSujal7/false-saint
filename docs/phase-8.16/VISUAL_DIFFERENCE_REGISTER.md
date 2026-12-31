# Phase 8.16 — Visual Difference Register

| ID | Section | Category | Finding | Phase 8.16 Status |
|---|---|---|---|---|
| `P816-01` | Spread (`sp-wall`) | Aspect Ratio | `1.44/1` vs Live decoded `1.5183:1` | **FIXED (`1.52/1`, `MAE -1.10`, `SSIM +3.82 pp`)** |
| `P816-02` | Spread (`sp-booth`) | Aspect Ratio | `0.76/1` vs Live decoded `4/5` | **FIXED (`4/5`, `MAE -1.86`, `SSIM +3.42 pp`)** |
| `P816-03` | Spread (`sp-floor`) | AR / Stagger / Crop | `0.76/1`, `mt: 220px`, `50% 50%` vs Live `4/5`, `mt: 62.5%`, `50% 30%` | **FIXED (`MAE -1.42`, `SSIM +3.51 pp`)** |
| `P816-04` | Spread (`sp-hands`) | AR / Crop | `1.7/1`, `50% 50%` vs Live `16/9`, `50% 60%` desk / `50% 42%` mob | **FIXED (`MAE -20.74`, `SSIM +29.61 pp`!)** |
| `P816-05` | Spread (Mobile) | Responsive Layout | Live mobile uses horizontal scroll strip (`1/1.3`); Local keeps vertical 1-col stack | **DOCUMENTED (Intentional; verified unclipped)** |
| `P816-06` | Spread (Captions) | Type | Live `capH = 20.8px` vs Local `17.39px` (`3 × 3.41 = 10.23 px`) | **DOCUMENTED (Minor)** |
| `P816-07` | Footer | GL Quarantine | Live Footer Cross absent in headed Chrome (P8.14) | **QUARANTINED (Retained)** |
| `P816-08` | Hero / Creed | Assets / Geom | Proprietary 3D winged Saint bust mesh unavailable | **OPEN (By Policy)** |
| `P816-09` | Hero / Footer | Copy / Links | Frozen `"Get notified →"` / `5` Footer links | **DOCUMENTED** |
