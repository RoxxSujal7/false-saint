# Phase 8.12 — Creed Forensic Report (`89.10% → 91.25%`)

Prior phases assumed Creed's `89.10%` score was primarily "mesh-capped". Direct live computed-CSS inspection (`p812_hero_creed_dom.json`) proved **four massive, non-mesh, 100%-fixable bugs** were actually dragging Creed down:

## 1. Typography & Layout Parity Table (Exact Verified Pixels)

| Element / Property | Live (`1916×1046`) | Local Before | Local After | Match Error |
|---|---|---|---|---:|
| `#creedh` `font-size` | `84px` | `60.48px` (`-28%`) | **`83.92px`** | **`-0.08 px`** |
| `#creedh` `font-weight` | `500` | `700` | **`500`** | **`0`** |
| `#creedh` `line-height` | `80.64px` (`0.96`) | `64.11px` (`1.06`) | **`80.56px` (`0.96`)** | **`-0.08 px`** |
| `#creedh` `letter-spacing` | `-4.62px` (`-0.055em`) | `-1.21px` (`-0.02em`) | **`-4.62px` (`-0.055em`)** | **`0.00 px`** |
| `#creedh` box (`w × h`) | `1638 × 403` | `1432 × 256` | **`1636 × 403`** | **`-2 px / 0 px`** |
| `#creedp` `font-size` | `17px` | `28.8px` (`+69%`) | **`17px`** | **`0 px`** |
| `#creedp` `line-height` | `24.65px` (`1.45`) | `39.74px` (`1.38`) | **`24.65px` (`1.45`)** | **`0 px`** |
| `#creedp` `letter-spacing` | `-0.204px` (`-0.012em`) | `normal` | **`-0.204px` (`-0.012em`)** | **`0 px`** |
| `#creedp` box (`x,y,w,h`) | `(32, 705, 527, 123)` | `(26, 515, 527, 358)` | **`(32, 705, 527, 123)`** | **`0 px` on all 4!** |
| `#creedSeal` box (`x,y,w,h`) | `(645, 677, 180, 180)` | `(601, 605, 176, 176)` | **`(645, 676, 180, 180)`** | **`1 px` vertical!** |
| Tablet `<=1023px` `#creedp` | `17px` | `24px` (inversion!) | **`17px`** | **`0 px`** |
| Mobile `<=760px` seal align | Right-aligned | Left-aligned (`x=16`) | **Right-aligned (`120×120`)** | **MATCH** |

## 2. Creed Saint Lighting Root Cause & Fix
- **Why Local had a washed-out solid-red forehead blob:** During Creed (`easedShift = 1`), `rimLight` sat at `(2.4, 1.4, 1.8)` directly in front of the shifted relief forehead while `ambient` (`0.14`) and `coolFill` (`0.14`) never dimmed and `frontMat.color` stayed bright (`0xb896a2`).
- **Fix (`src/visuals/saintStage.ts`):** Dimmed `ambientLight` / `coolFillLight`, tucked `rimLight.position.z` behind the relief (`1.8 → -1.15`), lerped `frontMat.color` toward velvety crimson-black (`0x460712`), lifted slightly (`+0.36`, gated by `1 - lineupEnter`), gentled `targetRotY` (`-0.89 → -0.62`), and added a safe `onBeforeCompile` crimson Fresnel rim (`vMapUv`, `pow(max(1.0 - ndv, 1e-4), 4.6)`, untinted `rawTex` luminance modulation, attenuated `0.15×` on mobile so white copy remains crisp).

## 3. Measured Gains
- `desktop_creed_mid_type_left` ROI: **`MAE 50.04 → 45.23`**, **`SSIM 24.47% → 33.55% (+9.08 pp)`**
- `mobile_creed_mid`: **`MAE 36.20 → 23.14 (-36.1%)`**, **`SSIM 52.67% → 65.73% (+13.06 pp)`**
- `desktop_creed_exit`: **`MAE 34.13 → 29.28`**, **`SSIM 36.71% → 38.22%`**
- **Remaining honest cap:** Proprietary side-profile 3D Saint mesh (`Assets: 76%`).
