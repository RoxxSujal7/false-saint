# Phase 8.4 — Section-by-Section Fidelity Report

Based on fresh matched `1916×1046` Live vs Local captures (`p84_fullpage_strip_a.jpg`, `p84_fullpage_strip_b.jpg`, `p84_all_section_metrics.json`, `p84_verify_report.json`).

| # | Section | Desktop Evidence | Key Parity Wins | Remaining Gaps (Honest) |
|---|---|---|---|---|
| 1 | Opening Gate | `PixSim 97.81%`, `SSIM 92.72%`, `ColorHist 100.0%` | Exact 50/50 split, height `1046/1046`, badge & sound toggle | Tiny typography weight micro-diff (`MAE 5.59`) |
| 2 | Hero | `PixSim 91.23%`, `SSIM 59.91%`, `ColorHist 91.47%`, `MAE 22.36` | Left-shoulder rose-white rim, diagonal ambient glow, tighter halftone, wordmark framing | Procedural 2.5D relief vs live 3D bust (`H2`); `pray louder` box slightly brighter (`51.61` vs `32.15`) |
| 3 | Creed | Height `2510/2510`, `#creedh` `25/25`, `#creedp.on` | Exact sticky height, word illumination, seal slam + spin | Proprietary side-profile mesh (`VF-014`) |
| 4 | Lineup | Live `1615px` vs Local `1280px` | Stagger, 28-band dissolve, active `blk` blink, audio player | `-335px` shorter vertical spacing than Live |
| 5 | Timetable | Height `1068` vs `1092` (`-24px`) | **`--tpy` fixed `-7.8% → +7.8%`, `--tt-op 1 → 0`** | Minor micro-spacing |
| 6 | Turn | Height `3347/3347` (`320vh` exact), `p040` `PixSim 91.07%` | Exact curtain seam, Saint→Cross morph, word reveal | `SC-46`: Live orbital ring letters are thicker extruded crimson 3D |
| 7 | Photo Spread / `THE MARK` | `p045–p050` `PixSim 90.65–90.81%`, `ColorHist 91.3–95.9%` | **`--pp` sign fixed (`-6.6%..+6.6%`), `.smk` 3D back-face FIXED** | `+284px` taller total section height |
| 8 | Main Stage | `p070` `ColorHist 95.73%`, `p075` `PixSim 93.11%` | **`#stageTitle` bright white immediately, `--stage-dk 0.92`, `--stage-py ±4.5vh`** | Minor bullet dot prefix on eyebrow |
| 9 | Cinder Hall | `p080` `PixSim 97.29%`, `p085` `PixSim 97.87%` | Clean wireframe, milestones, sliding crimson rail | Live `3401px` vs Local `2368px` (`-1033px` faster scroll pacing); wireframe lines slightly brighter on Live |
| 10 | Tickets | Height `1090` vs `1221` (`-131px`) | 3-card stagger, spray arc, punch notches, honest concept form | `-131px` shorter vertical spacing |
| 11 | FAQ & Footer | `#foot` `1046/1046`, `#faq` `352` vs `298` | Sticky `100svh` curtain peel, borderless 2-col FAQ, accordion | **`SC-45`: Live Footer renders 3D crimson Cross + orbital ring & red glow above `FALSE SAINT`; Local is plain black** |
| 12 | Menu Overlay | `PixSim 93.60%`, `SSIM 82.32%`, `ColorHist 99.96%` | 5-layer extruded 3D cross, halftone preview, `mgl`/`mgl2`, `Escape` focus return | Minor spacing delta |

*Note on raw dense pixel comparisons:* Because Live (`21,085px`) and Local (`18,380px`) differ in total height, identical `pct` samples (`p025..p035`, `p055..p065`) capture slightly offset scroll phases — raw SSIM at those midpoint percentages should NOT be read as section visual failure.
