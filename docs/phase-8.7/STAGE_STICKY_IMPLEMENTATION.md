# Phase 8.7D — Main Stage Sticky Dwell Implementation & Verification

- **Minimal Fix:**
  - `src/styles/main.css`: `#stage { height: 200vh; }` → **`#stage { height: 350vh; }`** (zero DOM wrapper churn, zero arbitrary blank spacers).
  - `src/main.ts` *(post-review polish from `code-reviewer`)*: Shifted `--stage-dk` darkening ramp start from `sp = 0.45` → **`sp = 0.58`** so Stage stays bright and punchy across its `150vh` unobstructed dwell (`sp ∈ [0, 0.60]`) and darkens cleanly `0.000 → 0.920` as `#hall` physically slides over (`sp ∈ [0.60, 1.00]`).
- **Measured Result (`p87_verify_report.json` & `p87_post_review_check.json`):**
  - `#stage` height: **`3,661px`** (exact Live `parentH = 3,661px`, **`0px` delta**!)
  - Effective sticky dwell (`hallTop: 2615 → 0`): **`2,615px`** (**`0px` delta — `100.00%`**!)
  - Total `scrollHeight`: **`21,161px`** vs Live **`21,085px`** (**`+76px` / `99.64%` match!!**)
  - `--stage-dk` post-review ramp: `0.45 → 0.000`, `0.58 → 0.000`, `0.72 → 0.306`, `0.86 → 0.613`, `1.00 → 0.920`.
  - Reverse scroll (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`): `stageDk` restores cleanly `0.920 → 0.893 → 0.000`.
- Evidence: `after/local_stage_start.png`, `after/local_stage_mid.png`, `after/local_stage_hall_takeover.png`.
