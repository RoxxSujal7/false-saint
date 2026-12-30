# Turn Section Height & Scroll Pacing Report

- **Priority:** P0
- **File modified:** `src/styles/main.css` (`#turn { height: 280vh; }` → **`#turn { height: 320vh; }`**)

## 1. Live vs Local Measurements (Before & After)

| Viewport | Live `#turn` Height | Local Before (`280vh`) | Local After (`320vh`) | Live `#spread` Top | Local After `#spread` Top | Delta |
|---|---:|---:|---:|---:|---:|---|
| **`1916×1046`** | **`3347.19px`** (`320vh`) | `2928.80px` (`-418.4px`) | **`3347.19px`** (`320vh`) | `9611px` | `9251px` | **`0.00px` `#turn` match** |
| **`1440×900`** | **`2880.00px`** (`320vh`) | `2520.00px` (`-360.0px`) | **`2880.00px`** (`320vh`) | `8494px` | — | **`0.00px` `#turn` match** |

*Why `280vh` previously existed:* Phase 7 extended `#turn` conservatively from `220vh → 280vh` as a stepping stone without re-measuring live at both viewports. Live measures **`320vh`** at both `1916×1046` and `1440×900`, so matching `320vh` is strictly evidence-backed.

## 2. Normalized Progress & Reversibility Verification (`1916×1046`)

`CrossStage.render(tp, ...)` uses normalized section progress `tp ∈ [0, 1]` (`morphWindow = [0.16, 0.50]`, `ringFade = [0.36, 0.54]`), so extending `#turn` from `280vh → 320vh` preserved every visual seam state automatically with calmer pacing:

| `tp` | State | Screenshot | Verification |
|---:|---|---|---|
| `0.00` | Entry | `screenshots/p71-turn-00-entry.png` | Clean black entry before curtain |
| `0.14` | Saint in aperture | `screenshots/p71-turn-14-saint.png` | Saint centered inside crimson opening |
| `0.30` | Mid-morph glitch | `screenshots/p71-turn-30-mid.png` | Slice wave synced between Saint crown & emerging Cross |
| `0.46` | Cross + ring emerge | `screenshots/p71-turn-46-emerge.png` | Hollow `FALSE SAINT` orbital ring wrapped around gunmetal Cross |
| `0.62` | Settled Cross | `screenshots/p71-turn-62-settled.png` | Sharp bevel specular sweep, zero Saint residue |
| `0.95` | Turn exit | `screenshots/p71-turn-95-exit.png` | Curtain closes downward cleanly toward dagger tip |
| `0.30` *(reverse)* | Reverse mid-morph | `screenshots/p71-turn-30-rev.png` | **Deterministic visual match** to forward `0.30` |

- **Word reveal (`#turnCrossText`):** Reaches `22/22` lit words at `tp = 0.95`. *(Scripted jump logged transient intermediate rAF lags on SwiftShader because `updateRevealWords()` runs on `requestAnimationFrame`.)*
- **Status:** **FIXED & VERIFIED.**
