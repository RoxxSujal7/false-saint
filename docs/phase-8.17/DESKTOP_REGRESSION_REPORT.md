# Phase 8.17 — Desktop Regression Report (`5` Desktop + `1` Tablet Viewports)

All 6 non-mobile viewports verified **0.00 px regression** vs Phase 8.16 (`p817_after_verification.json`, `after_desktop_1916_spread_top.png`, `after_desktop_1916_spread_mid.png`):

| Viewport | `docSH` | `spreadGrid` | `.spread-strip` | `sp-floor` `mt` | `ttGridH` | `ov` | `hid` |
|---|---:|---|---|---:|---:|:---:|:---:|
| `1920 × 1080` | `21,515` | `1,868 × 2,428.47` | `contents` | `281.562px` | `635` | `F` | `F` |
| `1916 × 1046` | **`21,069`** | **`1,864 × 2,423.77`** | **`contents`** | **`280.938px`** | **`635`** | `F` | `F` |
| `1440 × 900` | `18,720` | `1,388 × 1,969.98` | `contents` | `206.562px` | `635` | `F` | `F` |
| `1280 × 720` | `16,164` | `1,228 × 1,750.84` | `contents` | `181.562px` | `635` | `F` | `F` |
| `1024 × 768` | `16,472` | `972 × 1,445.19` | `contents` | `141.562px` | `635` | `F` | `F` |
| `768 × 1024` | `18,565` | `736 × 1,202.88` | `contents` | `104.688px` | `635` | `F` | `F` |

Desktop Visual Likeness preserved intact at **`95.49%`**.
