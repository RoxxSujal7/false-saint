# Phase 8.7 — Responsive Visual Parity Report (`9/9` Viewports)

All **9 viewports** freshly verified on local build (`p87_verify_report.json` + post-review `360/390` Turn captures) with Live baseline captures preserved under `comparisons/baseline/`:

| Viewport | `scrollWidth / innerWidth` | `overflowX` | Turn Status | Footer Status | Confidence |
|---|---:|---|---|---|---|
| `1920×1080` | `1920 / 1920` | **`false`** | Preserved desktop | Clean (`ftopBot=194, fmTop=634`) | High |
| `1916×1046` | `1916 / 1916` | **`false`** | Unclipped tip (`SSIM 55.26%`) | Pure white `FALSE SAINT` (`SSIM 54.13%`) | High |
| `1440×900` | `1440 / 1440` | **`false`** | Preserved desktop | Clean (`ftopBot=228, fmTop=563`) | High |
| `1280×720` | `1280 / 1280` | **`false`** | Preserved desktop | Preserved | High |
| `1024×768` | `1024 / 1024` | **`false`** | Clean (`head/cap/cross` side-by-side) | Clean (`ftopBot=260, fmTop=529`) | High |
| `768×1024` | `768 / 768` | **`false`** | Clean | Clean (`ftopBot=271, fmTop=837`) | High |
| `430×932` | `430 / 430` | **`false`** | **Clear (`622px` open center)** | **Clear (`462px` open stage)** | High |
| `390×844` | `390 / 390` | **`false`** | **Clear (`544px` open center)** | **Clear (`360px` open stage)** | High |
| `360×800` | `360 / 360` | **`false`** | **Clear (post-review `z=16.2` verified)** | **Clear (`321px` open stage)** | High |

- **Note:** Live overflows `+13px` on `430/390/360px` mobile — intentionally **not** copied. Physical phone hardware testing was not run.
