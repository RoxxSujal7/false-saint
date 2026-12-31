# Phase 8.16 — Live Image Decode Forensics

Source: `docs/phase-8.16/comparisons/p816_live_image_decode.json`.

**Result: ALL 5 Live Spread photographs decoded cleanly (`decodeStatus = "decoded"`, `complete = true`, `err = 0 / 0`, `imgReqs = 19`) identically across BOTH independent headed System Chrome 159.0.8154.113 desktop sessions AND mobile!**

| Figure | Live Session 1 (`desk_h1`) | Live Session 2 (`desk_h2`) | Live Mobile (`mob_h1`) | Natural Dims | Decode Status | Live Source File |
|---|---|---|---|---:|---|---|
| `f1` (`THE WALL`) | `913.50 × 601.66` (`1.5183`) | `913.50 × 601.66` (`1.5183`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_wall3-935094.webp` |
| `f2` (`THE BOOTH`) | `445.75 × 557.19` (`4/5`) | `445.75 × 557.19` (`4/5`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_booth2-7e37dc.webp` |
| `f3` (`THE FLOOR`) | `445.75 × 557.19` (`4/5`) | `445.75 × 557.19` (`4/5`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_crowd2-580203.webp` |
| `f4` (`THE FRONT ROWS`) | `1225.34 × 689.25` (`16/9`) | `1225.34 × 689.25` (`16/9`) | `288.59 × 375.17` (`1/1.3`) | **`928 × 1152`** | **`decoded`** | `fs_hands2c-7dc9d8.webp` |
| `f5` (`THE RULE`) | `289.83 × 289.83` (`1:1`) | `289.83 × 289.83` (`1:1`) | `221.00 × 221.00` (`1:1`) | **`680 × 680`** | **`decoded`** | `phone3-313b81.webp` |
| `THE MARK` (`<img>` placeholder) | `0 × 0` | `0 × 0` | `0 × 0` | `0 × 0` | `zero_natural_dims` (empty `src`, Live renders via WebGL) | *(none — WebGL canvas)* |

Why Phase 8.15 saw `0 × 0`: Phase 8.15 only called `scrollIntoView` once without progressive traversal or `img.decode()` wait, leaving lazy images unrequested/undecoded at capture time.
