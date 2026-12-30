# Phase 8.6 — Responsive Visual Parity Report (`9/9` Viewports)

All **9 viewports** verified live via Playwright (`p86_verify_report.json`):

| Viewport | `scrollWidth` | `innerWidth` | `overflowX` | Capture Notes |
|---|---:|---:|---|---|
| `1920×1080` | `1920` | `1920` | **`false`** | Clean |
| `1916×1046` | `1916` | `1916` | **`false`** | Hero, Turn (`tp=0.56` + oblique), Spread, `THE MARK`, `.smk`, Footer |
| `1440×900` | `1440` | `1440` | **`false`** | `p86-local-1440x900-footer.png` clean |
| `1280×720` | `1280` | `1280` | **`false`** | Clean |
| `1024×768` | `1024` | `1024` | **`false`** | Clean |
| **`768×1024`** *(Tablet)* | `768` | `768` | **`false`** | **Post-polish Footer verified (`p86-local-768x1024-footer.png`)!** Turn verified (`p86-local-768x1024-turn.png`). Zero clipping, crisp 3D extruded ring! |
| `430×932` | `430` | `430` | **`false`** | Clean *(Live overflows `+13px` — NOT copied)* |
| **`390×844`** *(Mobile)* | `390` | `390` | **`false`** | Footer (`p86-local-390x844-footer.png`) & Turn (`p86-local-390x844-turn.png`) verified; minor vertical text overlap over Cross on compact height logged honestly. |
| `360×800` | `360` | `360` | **`false`** | Clean *(Live overflows `+13px` — NOT copied)* |

- **Post-polish `768×1024` Footer gap from Phase 8.5:** **CLOSED.**
- **Physical mobile hardware testing:** Not run (desktop emulation only — disclosed honestly).
