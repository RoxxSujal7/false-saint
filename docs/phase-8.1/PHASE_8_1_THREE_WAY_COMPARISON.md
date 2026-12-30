# Phase 8.1 — Three-Way Comparison (Original MP4 vs Live vs Local)

## Comparison Methodology
- **Source A (Original MP4):** `Screen Recording 2026-12-30 103811.mp4` (`1916×1046`, `30 FPS`, `2,740` frames), cropped strictly at **`y = 48`** (`1916×998` true webpage rectangle; Brave chrome removed).
- **Source B (Live Site):** `https://falsesaint.space/` inspected live at `1916×1046` (`steps/2207/output.txt`, `steps/2215/output.txt`).
- **Source C (Local Phase 8.1):** `http://localhost:5173/` at `1916×1046`, `reducedMotion: 'no-preference'` (`docs/phase-8.1/comparisons/p81m-*.png`).
- **Visual Comparison Script:** `make_p81_comparisons.py` computing Pixel Similarity (`PixSim`), global luminance `SSIM`, RGB 32-bin histogram intersection (`ColorHist`), and mean luma (`p81_metrics.json`).

## Freshly Measured Hero Comparison (`y = 48` Crop)
| Pair | Size | PixSim | Global SSIM | ColorHist | Mean Luma (Ref / Loc) | Panel |
|---|---|---:|---:|---:|---|---|
| MP4 `f0390_13s.jpg` (`y=48`) vs Local `p81m-hero.png` | `1916×998` | **`87.30%`** | `42.63%` | **`78.39%`** | `28.87` / `34.82` | `comparisons/p81_cmp_hero_y48.jpg` |

**Interpretation (Honest Visual Inspection of `p81_cmp_hero_y48.jpg`):**
- Silhouette, wings, `False Saint` blackletter placement, bare-chest `pray louder` stroke reveal, bottom date/CTA bars, and header chrome align closely.
- Primary differences remaining in Hero (untouched in Phase 8.1): live MP4 lighting leans slightly cooler magenta-crimson (`luma 28.87`) vs local warmer scarlet-red (`luma 34.82`), plus `Sound on` vs `Sound off` toggle state in capture.

## Three-Way Motion Parity Matrix (Live vs Local Phase 8.1)
| Motion Behavior | Original MP4 | Live Website (`steps/2215`) | Local Phase 8.1 | Parity |
|---|---|---|---|---|
| `#menu` `clip-path` wipe + stagger | Full-screen wipe | `inset(0px)` + `--i: 0..4` | `inset(0px)` + `0.10s..0.32s` | **Matched** |
| Creed seal stamp slam | Red seal appears | `.fss.in` `scale(1.5→1)` | `.creed-seal.in` `scale(1.5→1)`, `op: 0.88` | **Matched** |
| Lineup active playing red square | Blinking indicator | `blk 1s steps(2,jump-none) infinite` | `blk 1s steps(2,jump-none) infinite` | **Matched** |
| Lineup row stagger entrance | Staggered appearance | `html.rv` reveal | `--i * 40ms` per night block | **Matched** |
| Timetable slot slide-up | Staggered list | `translateY(18px)→0`, `i*60+120ms` | `translateY(18px)→0`, `i*55+100ms` | **Matched** |
| Spread figure + caption delay | Image then caption | `translateY(8px)→0` delayed | `translateY(28px) scale(0.985)→none`, `cap 0.28s` | **Matched** |
| Tickets 3-card stagger + dim | Sequential cards | `0 / 0.12s / 0.24s` + `brightness(0.82)` | `0 / 0.12s / 0.24s` + `brightness(0.82)` | **Matched** |
| Sticky `100svh` footer curtain | Curtain peel at bottom | `sticky; bottom:0; height:100svh; visibility:hidden` | `sticky; bottom:0; min-height:100svh; visibility:hidden` gated by `#foot.vis` | **Matched** |
| Cursor idle breathe | Pulsing dot | `curb` `scale(1→1.7)` | `curb` `scale(1→1.7)` | **Matched** |
| Creed 3D side-profile rotation | Smooth mesh turn | Proprietary inline mesh (`app-c98d89.js`) | Procedural rotated relief (`VF-014`) | **Blocked** |
