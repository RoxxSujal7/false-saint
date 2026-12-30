# Section-by-Section Difference Register (Phase 8.3)

| Section | Remaining Gap Before P8.3 | Action Taken in P8.3 | Residual Status |
|---|---|---|---|
| Opening Gate | None (`gplt` + `svg1` live) | Preserved | Matched |
| **Hero** | Tomato-orange ACES lighting wash, brighter face, wide wordmark, stark white `pray louder` | **Fixed H1–H5** (`SSIM +10.91 pp` vs MP4, `MAE -16.1%`) | Proprietary 3D wing mesh (`H2`) remains approx. |
| **Creed** | `#creedp` never illuminated bright white after headline | **Added `#creedp.on` scroll scrub (`cp >= 0.72`)** | Proprietary side-profile mesh (`VF-014`) remains approx. |
| Lineup | None (both crimson wings framed, stagger, `blk`, dissolve) | Preserved (`p83-after-lineup.png`) | Matched |
| **Timetable** | `#ttPanel` lacked live `--tpy` exit parallax & opacity fade | **Added continuous `--tpy` (`0%→-2.4%`) + `--tt-op` (`1→0.18`)** | Matched |
| Turn (`320vh`) | None (`crossStage`, bevel rims, seam curtain, delayed text) | Preserved | Matched |
| **Photo Spread** | Images stopped at `scale(1)` without continuous parallax | **Added continuous `--pp` (`-4.5%..+4.5%`) + `scale(1.16)`** | Matched |
| `THE MARK` | None (smoke/cross/ring WebGL) | Preserved | Matched |
| **Main Stage** | Darkened via `--stage-dk` only; lacked vertical parallax `--py` | **Added `--stage-py` (`+4.0vh → -4.5vh`) + `--stage-dk` (`0.88`)** | Matched |
| **Cinder Hall** | Static active border jumped between milestones | **Added sliding `#hallTimeline::after` crimson rail (`--ry`/`--rh`)** | Matched |
| Tickets | None (stagger, chalk arc, hover dim) | Preserved | Matched |
| FAQ | None (stagger, accordion, `100svh` curtain peel) | Preserved | Matched |
| Footer | None (`1046px`, `0` overlap) | Preserved | Matched |
| Menu | None (`clip-path` wipe, `mxs` 3D cross, `mgl/mgl2`) | Preserved | Matched |
