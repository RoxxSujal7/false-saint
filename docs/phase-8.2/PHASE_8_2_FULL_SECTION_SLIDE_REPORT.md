# Phase 8.2 — Full Section Slide & Handoff Report

All **11 section boundaries** evaluated at matching viewport (`1916×1046`) and scroll progress.

| # | Boundary | Original Live Movement | Local Movement (Phase 8.2) | Fix / Status | Transition Coverage |
|---|---|---|---|---|---|
| 1 | **Gate → Hero** | 50/50 split door slide (`translateX ±101%`) + badge `gplt` fade-out | Exact 50/50 split slide + `gplt` `9s` badge flip-plate + Hero `uReveal` `0.55–4.55s` | Upgraded (`gplt` + `svg1` added) | **Verified** |
| 2 | **Hero → Creed** | Continuous WebGL Saint glide into right-side crimson silhouette + sticky `240vh` chamber | Continuous WebGL glide + sticky `240vh` + `.creed-seal.in` stamp slam + deeper `AM-32` procedural `rotY` (`-0.94`) | Improved (`AM-32` procedural; exact mesh blocked) | **Verified (approx. mesh)** |
| 3 | **Creed → Lineup** | Lingering right-side Saint + `28`-band horizontal dissolve + staggered rows | Exact lingering Saint (`both crimson wings framed`) + `28`-band dissolve + row stagger + `blk` active square | Preserved + P8.1 intact | **Verified** |
| 4 | **Lineup → Timetable** | Saint dissolves cleanly before `#nights2`; staggered slot slide-up | Exact Saint alpha dissolve (`dissolveStart/End`) + Timetable slot stagger + chalk oval | Preserved + P8.1 intact | **Verified** |
| 5 | **Timetable → Turn** | Sticky `320vh` dark chamber with horizontal crimson curtain reveal & cross morph | Exact `320vh` (`3347px`) sticky chamber + `--turn-seam` curtain + crimson bevel rims + delayed text (`0.36..0.90`) | Preserved intact | **Verified** |
| 6 | **Turn → Spread** | Curtain closes toward dagger tip; `#spread` enters with `ndg` nudge & `clip-path` image wipes | Curtain closes (`24% → 68%`); `#spread` fires `ndg` horizontal nudge + `.sp-frame` `clip-path` curtain wipes (`1.05s`) + `img` scale settle | **Implemented in P8.2** (`ndg` + `clip-path` wipes) | **Verified** |
| 7 | **Spread → Stage** | `#spread` scrolls away over dark gradient into sticky `#stage` chamber | `#spread` transitions cleanly into `200vh` `#stage` with pinned `.stage-stick` & `hzz` atmospheric haze | **Upgraded in P8.2** (`hzz` added) | **Verified** |
| 8 | **Stage → Hall** | **Physical section curtain slide-over:** sticky `#stage` darkens (`--dk: 0→1`) while `#hall` (`margin-top: -100svh; z-index: 2`) slides UP over it | **Exact physical curtain slide-over:** `#stage` (`200vh`), `.stage-stick::after` darkens `--stage-dk: 0.000 → 0.412 → 0.840`, `#hall` (`margin-top: -100vh; z-index: 2`) slides UP over `#stage`, reversing cleanly (`hallTop: 1046 → 293 → 0 → 1046`) | **Implemented in P8.2** (`p82_stage_hall_slide_strip.jpg`) | **Verified** |
| 9 | **Hall → Tickets** | Opaque `#tickets` enters with 3-card stagger (`0 / 0.12s / 0.24s`) + chalk arc | Exact opaque `#tickets` (`z-index: 2; background: #000`) + 3-card stagger + chalk arc | Preserved + P8.1 intact | **Verified** |
| 10 | **Tickets → FAQ** | Opaque `#faq` scrolls with staggered items + unmasks sticky footer beneath | Exact opaque `#faq` (`z-index: 2; background: #000`) + item stagger + `#foot.vis` trigger | Preserved + P8.1 intact | **Verified** |
| 11 | **FAQ → Footer** | Solid `#faq` lifts off sticky `100svh` `#foot` curtain peel (`0` overlap) | Exact sticky **`100svh` (`1046px`)** `#foot` curtain peel (`faqBottom: -50px`, `0` header overlap) | Restored `100svh` & verified | **Verified** |

- **Section-Transition Coverage:** **`11 / 11` boundaries verified (`100.0%`)** — with `#stage → #hall` physical curtain slide-over explicitly captured in `comparisons/p82_stage_hall_slide_strip.jpg` (PINNED `--stage-dk: 0.000`, MID `--stage-dk: 0.412` / `hallTop: 293`, SETTLED `hallTop: 0`, REVERSE `hallTop: 1046`).
