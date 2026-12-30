# Phase 8.4 — SC-01 to SC-43 Revalidation

Revalidated against fresh `41`-point live & local telemetry (`p84_live_telemetry.json`, `p84_local_telemetry.json`, `p84_verify_report.json`), dense screenshots, and post-edit checks.

| Range / IDs | Revalidation Result | Notes / Phase 8.4 Action |
|---|---|---|
| `SC-01..SC-04` | **PASS** | Gate click dismissal (`#gq`), cycling badge, `svg1`, sound eq toggle verified. |
| `SC-05..SC-07` | **PASS (Refined)** | Hero `uReveal` (`0.55–4.55s`), `streakMat` tightened behind `S`/`a`, `fsw` verified. |
| `SC-08` | **PASS** | Continuous Hero→Creed glide preserved seamlessly with `(1 - easedShift)` Hero lift. |
| `SC-09..SC-12` | **PASS** | `#creedh` (`0→25/25`), `#creedp.on` (`p=0.125`), `#creedSeal` slam & `22s` spin verified. |
| `SC-13..SC-15` | **PASS** | Lineup stagger, 28-band dissolve, active `blk` blink intact. |
| `SC-16` | **PASS** | Timetable slot stagger intact. |
| **`SC-17..SC-18`** | **FAIL → FIXED** | `#ttPanel --tpy` was `-2.40%` (wrong sign & 6× small) vs Live **`-7.8% → +7.8%`**, `--tt-op` stopped at `0.18` vs **`0.00`**. Fixed & re-verified (`-3.08% → +7.80%`, `1.00 → 0.00`). |
| `SC-19..SC-21` | **PASS** | `#turn 320vh`, curtain seam (`100→14→68%`), Saint→Cross morph, `#turnCrossText` lit words verified. |
| `SC-22..SC-23` | **PASS** | Spread nudge & `clip-path` wipes intact. |
| **`SC-24`** | **FAIL → FIXED** | `#spread img --pp` sign was inverted (`+norm*4.5`) vs Live **`-norm*9.0` (`±6.6%`)**. Fixed & re-verified (`-6.60% → -0.06% → +5.20%`). |
| `SC-25` | **PASS** | Spread caption fade intact. |
| **`SC-26..SC-27`** | **REGRESSION → FIXED** | Dirty working-tree `src/styles/main.css` restored `filter: drop-shadow` on `.smk .smr`, breaking Chromium `preserve-3d` backface culling (`p84-smk-dirty-back.png`). Targeted fix restored `NO PHONES / CINDER HALL / 20/21 AUG` (`p84-smk-fixed-back.png`). |
| `SC-28..SC-30` | **PASS** | `THE MARK`, `stageFilm`, `.stage-hz` haze verified. |
| **`SC-31..SC-32`** | **TUNED → PASS** | `--stage-py` tuned `+4.50vh → -4.50vh`, `--stage-dk` cap `0.88 → 0.92` to match Live exactly. |
| `SC-33..SC-34` | **PASS** | `#hall::before` glow & `hallWireframe` milestones verified. |
| `SC-35` | **PASS (Note)** | `#hallTimeline::after` sliding rail moves `0 → 412 → 284 → 276px` during accordion transition (mirrors Live's `0 → 196 → 283 → 261px` collapse/expand behavior). |
| `SC-36..SC-38` | **PASS** | Tickets 3-card stagger, `tixSpray` chalk arc, FAQ stagger/accordion verified. |
| `SC-39` | **PASS** | Sticky `100svh` `#foot` curtain peel gated by `#foot.vis` verified forward & reverse. |
| `SC-40..SC-42` | **PASS** | `#menu.open` wipe, `Escape` focus return (`focusId: "mnb"`), `#mxa` 3D cross, `mgl`/`mgl2` glitch verified. |
| `SC-43` | **PASS** | `#cur` cursor breathe + passive scroll sync verified. |

**Discovery summary:** Not claiming `43/43` exhaustive — see `ADDITIONAL_MOTION_DISCOVERY.md` for `SC-44` (fixed `#stageTitle`), `SC-45` (Footer 3D cross preview, deferred), and `SC-46` (chunky Turn orbital ring letters, deferred).
