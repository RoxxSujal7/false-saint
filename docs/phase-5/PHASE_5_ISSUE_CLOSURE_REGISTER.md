# Phase 5 — Issue Closure Register

| Issue | Description | Commit(s) | Status | Evidence |
|---|---|---|---|---|
| `FS-001` | Main-stage closed-eyes cracked-stone face projection (`stage_face-085e9b.webp`) | `7df6416`, `7e4bd26` | **`FIXED`** | Original `1584 × 672` `stage_face-085e9b.webp` recovered HTTP 200, stored locally, visually verified, and integrated into 4-mask pipeline (`p5-stage.png`, `p5-stage-mid.png`, `p5-v3-768-stage.png`, `p5-resp-390-stage.png`; `ColorHist` `83.6% → 88.4%`). |
| `FS-004` (Hero/Creed/Lineup presentation) | Hero wing bloom, radial halo, glowing white `"pray louder"` emission, dark Creed profile, Lineup 1-line headline & horizontal scanline dissolve | `3c0700a` | **`PARTIAL / IMPROVED`** | Huge visual leap (`Hero 71→88%`, `Creed 72→83%`, `Lineup 78→92%`). Kept honest because live lacks a separate `st_side` asset (`404`) and Hero retains a faint vertical `streakMesh` edge over the center forehead. |
| New P1 Finding (Phase 6 target) | `#menu.open` remains `opacity: 0; visibility: hidden;` when `#mnb` is clicked | Logged (not modified per scope boundary) | **`OPEN (Phase 6)`** | Verified via Playwright (`menuState: { cls: "open", opacity: "0", vis: "hidden", ariaHidden: "false" }`). |
