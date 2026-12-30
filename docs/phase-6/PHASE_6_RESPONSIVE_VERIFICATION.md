# Phase 6 — Responsive Verification Matrix (8 Viewports)

**Important Honesty Note:** The reference recording is **desktop only (`1916×1046`)**. The checks below prove **local responsive stability** across all 8 viewports, NOT live mobile/tablet video parity.

| Viewport | `innerW` | `scrollW` | `overflowX` | Lineup Title Lines | Stage Title Lines | Broken Imgs |
|---|---:|---:|---|---:|---:|---:|
| `1440×900` | `1440` | `1440` | **`false`** | `1` | `2` | `0` |
| `1280×800` | `1280` | `1280` | **`false`** | `1` | `2` | `0` |
| `1024×768` | `1024` | `1024` | **`false`** | `1` | `2` | `0` |
| `820×1180` | `820` | `820` | **`false`** | `1` | `2` | `0` |
| `768×1024` | `768` | `768` | **`false`** | `1` | `2` | `0` |
| `430×932` | `430` | `430` | **`false`** | `1` | `4` | `0` |
| `390×844` | `390` | `390` | **`false`** | `1` | `4` | `0` |
| `375×812` | `375` | `375` | **`false`** | `1` | `4` | `0` |

- `overflowX: false`: **8 / 8 PASS**
- Single-line `"Ten artists, two nights"`: **8 / 8 PASS** *(even `375×812`!)*
- Two-line `#stageTitle`: **5 / 5 desktop/tablet PASS**
- Broken images: **0 / 8 PASS**
