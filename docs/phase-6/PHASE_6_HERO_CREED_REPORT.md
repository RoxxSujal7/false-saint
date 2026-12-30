# Phase 6 — Hero & Creed Report

## Hero (`src/visuals/saintStage.ts`)
- **Finding:** `wingWhiteLight` (`0xffe6ec`, intensity `2.35`) washed across the Saint's nose bridge and forehead, casting a slightly salmon/peach ridge compared to the reference's deep velvety crimson (`04_hero_settled_10s_f0300.jpg`).
- **Fix:** Softened `wingWhiteLight` to `0xffdce6`, intensity `1.05`, repositioned to `(4.8, 3.4, 1.6)`, and deepened `keyLight` to `0xff1a36` (`2.85`) at `(4.6, 2.0, 3.1)`.
- **Metrics (`p6-hero-after.png` vs `04_hero_settled_10s_f0300.jpg`):** `PixSim 89.1%`, **`SSIM 60.8%`** *(up from `58.9%`)*, `ColorHist 95.9%`, `Layout 51.4% (partly)`.
- **Wordmark micro-glitch (`VF-016`):** Video frames show only brief sporadic letter slices. Intentionally **deferred** to preserve razor readability, zero flicker, and calm typography.

## Creed (`VF-014`)
- **Upstream recheck (HTTP HEAD):**
  - `https://falsesaint.space/assets/img/st_side-1.webp` → **HTTP `404`**
  - `https://falsesaint.space/assets/img/st_back.webp` → **HTTP `404`**
- **Decision:** No fabricated replacement generated. Kept rotated sculpted `st_front-405d16.webp` (`-0.62 rad`) in deep dark-crimson backlight. Score remains honestly at **`83%`** (`Blocked`).
