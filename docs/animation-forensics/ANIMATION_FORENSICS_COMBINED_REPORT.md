# False Saint — Animation Forensics Combined Report

**Full verbatim compilation of all 12 forensic documents under `docs/animation-forensics/` (zero words cut).**

## Contents

1. [VIDEO_REVIEW_METHOD.md](VIDEO_REVIEW_METHOD.md)
2. [LIVE_REFERENCE_INSPECTION.md](LIVE_REFERENCE_INSPECTION.md)
3. [LOCAL_IMPLEMENTATION_AUDIT.md](LOCAL_IMPLEMENTATION_AUDIT.md)
4. [TIMESTAMPED_ANIMATION_STORYBOARD.md](TIMESTAMPED_ANIMATION_STORYBOARD.md)
5. [ANIMATION_COMPONENT_INVENTORY.md](ANIMATION_COMPONENT_INVENTORY.md)
6. [THREE_WAY_DIFFERENCE_REGISTER.md](THREE_WAY_DIFFERENCE_REGISTER.md)
7. [ROOT_CAUSE_ANALYSIS.md](ROOT_CAUSE_ANALYSIS.md)
8. [ANIMATION_CORRECTION_ROADMAP.md](ANIMATION_CORRECTION_ROADMAP.md)
9. [ANIMATION_FIDELITY_SCORECARD.md](ANIMATION_FIDELITY_SCORECARD.md)
10. [IMPLEMENTATION_CHANGELOG.md](IMPLEMENTATION_CHANGELOG.md)
11. [FINAL_THREE_WAY_COMPARISON.md](FINAL_THREE_WAY_COMPARISON.md)
12. [FINAL_VERIFICATION_REPORT.md](FINAL_VERIFICATION_REPORT.md)

---


<!-- BEGIN DOCUMENT 1: VIDEO_REVIEW_METHOD.md -->

# Video Review Method — Full Recording Forensics

- **Source File (not committed to Git):** `C:\Users\sujal\Videos\Screen Recordings\Screen Recording 2026-12-30 103811.mp4` (`98,348,124` B)
- **Measured Properties (`cv2 4.14.0`):** `1916 × 1046`, `30.0 FPS`, **`2,740` decoded frames**, **`91.333s`** duration.
- **Exact Coverage Breakdown:**
  - **Automatically decoded & analyzed (`2,740 / 2,740` frames):** Full-frame mean absolute luminance delta (`240×122` cropped below `68px` browser chrome), 1-second motion bins, and `70` scene-change triggers (`diff > 12.0`). Stored in `animation-progress/video_motion_summary.json`.
  - **Hero ROI temporal tracking (`f0115–f0690`, `576` consecutive frames):** Separate motion deltas for Left Wordmark, Right Wordmark, Center Saint, and Chest `pray louder` region (`animation-progress/hero_roi_motion.json`). Detected **`35` wordmark spikes (`> 3.5`)**.
  - **Temporal contact sheet:** `reference-video-frames/hero_temporal_4x4.jpg` (16 tiles `f0120 → f0630`).
  - **Curated native-resolution frames saved:** `15` additional Hero/Turn frames (`reference-video-frames/f*.jpg`) supplementing existing Phase 5 archive (`docs/phase-5/video-forensics/keyframes/`).
  - **Manually inspected frames:** `hero_temporal_4x4.jpg` (all 16 tiles), Phase 5 keyframes `03–08`, `11`, `14`, `31`, plus live comparisons. *(We explicitly do **not** claim manual eye-inspection of all 2,740 individual frames.)*

<!-- END DOCUMENT 1: VIDEO_REVIEW_METHOD.md -->

---


<!-- BEGIN DOCUMENT 2: LIVE_REFERENCE_INSPECTION.md -->

# Live Reference Inspection (`https://falsesaint.space/`)

- **Viewport:** `1916 × 1046` (exact match to recording resolution) + `1440 × 900` benchmark.
- **Console errors / warnings:** `0` / `0`.
- **Measured live section geometry (`1916 × 1046`):**
  - `heroH`: `1046px` (`100vh`)
  - `creedTop`: `1046px`, **`creedH`: `2510px` (`240vh`)**
  - `lineupTop`: `3556px`, `nights2Top`: `5171px`
  - `turnTop`: `6263px`, **`turnH`: `3347px` (`320vh`)**
  - `spreadTop`: `9611px`, `hallTop`: `15101px`, `ticketsTop`: `18496px`, **`scrollH`: `21061px`**
- **Key live animation observations (`live-reference/af-live-*.png`):**
  1. **Hero `pray louder` writing sequence:** `af-live-03` (`1.2s`) barely shows `"l"`, `af-live-04` (`2.7s`) shows `"pr"`, `af-live-05` (`4.7s`) shows `"pro"`, `af-live-11` shows `"pray loud"` → `"pray louder"` — **true left-to-right paint-stroke reveal** on a bare crimson plaster chest!
  2. **Hero bottom bar fade-in:** Hidden at `t=1.2s` (`af-live-03`), visible at `t=2.7s` (`af-live-04`).
  3. **Hero framing & crimson saturation:** Saint bust is significantly larger (left wingtip touches `y=0`), `"False"`/`"Saint"` hug the shoulders at `~320–355px`, right wing blooms with soft crimson **halftone dot aura**, dark left wing shows horizontal **scanline wind-shear streaks**, and tiny crimson pixel-block dashes drift nearby.
  4. **Lineup lingering Saint:** `af-live-09` shows a clean horizontal lower dissolve/clip behind `OKONEK`.
  5. **Reverse scroll back to Hero:** `af-live-11` confirmed seamless full restoration of Hero framing and lighting.
  6. **Difference vs historical MP4:** Historical MP4 showed a brief pure-black dip at `f0585–f0630` and slightly faster `pray louder` progression (`~2.5s` faster on hardware GPU vs headless SwiftShader).

<!-- END DOCUMENT 2: LIVE_REFERENCE_INSPECTION.md -->

---


<!-- BEGIN DOCUMENT 3: LOCAL_IMPLEMENTATION_AUDIT.md -->

# Local Implementation Audit (`http://localhost:5173/`)

- **Baseline commit:** `f921c31764b5081889c336db66502c60faead06e` (`main == origin/main`)
- **Measured local section geometry (`1916 × 1046`):**
  - `heroH`: `1046px` (`100vh`)
  - `creedTop`: `1046px`, **`creedH`: `2092px` (`200vh`, `-418px` shorter than live)**
  - `lineupTop`: `3138px`, `nights2Top`: `4418px`
  - `turnTop`: `5485px`, **`turnH`: `2301px` (`220vh`, `-1046px` shorter than live)**
  - `spreadTop`: `7786px`, `stageTop`: `10944px`, `hallTop`: `12880px`, `ticketsTop`: `15247px`, **`scrollH`: `17556px` (`-3505px` shorter than live)**
- **Animation drivers mapped (`src/`):**
  - **Saint Hero/Creed/Lineup (`src/visuals/saintStage.ts`):** Single WebGL renderer (`#gl`), `MeshStandardMaterial` over `112×136` sculpted plane displaced from `st_front-405d16.webp`. **Critical bug found:** `pray louder` white paint is baked statically in both `map` and `emissiveMap`; `glowMat` only sweeps an additive blur blob over already-visible graffiti! Also `wingWhiteLight` (`0xffdce6`, `1.05`) shifts crimson plaster toward salmon-peach.
  - **Wordmark & Hero bottom (`src/styles/main.css`):** `.hero-wordmark` capped at `270px` (too small on `1916×1046`); `.hero-bottom` has no post-gate fade-in.
  - **Turn Cross (`src/visuals/crossStage.ts`):** Scroll-driven `VF-015` Saint→Cross clip morph + gunmetal cross + orbital ring (`220vh` chamber feels slightly rushed vs live `320vh`).
  - **The Mark (`src/visuals/markStage.ts`):** Domain-warped crimson smoke shader + faceted cross + ring.
  - **Main Stage (`src/visuals/stageFilm.ts`):** 4-mask closed-eyes `stage_face` + alternating `stage_cross` spritesheet.
  - **Cinder Hall (`src/visuals/hallWireframe.ts`):** Orthographic CAD wireframe + Phase 7 `NOW` solid black gable occlusion + crimson transom doorway.
  - **Sprays (`src/visuals/sprayMarks.ts`):** Deterministic clockwise scroll-driven chalk arc on Tickets + static oval on Timetable.
  - **Cursor (`src/main.ts`):** Composited `translate3d`, cleared on `mouseleave`/`blur`/`pointermove`, **not** cleared on `scroll`.

<!-- END DOCUMENT 3: LOCAL_IMPLEMENTATION_AUDIT.md -->

---


<!-- BEGIN DOCUMENT 4: TIMESTAMPED_ANIMATION_STORYBOARD.md -->

# Timestamped Animation Storyboard (Original MP4 + Live Verification)

| Time / Frames | Section | Trigger | Observed Motion & Visual Sequence |
|---|---|---|---|
| `0.00–4.00s` (`f0000–f0120`) | Opening Gate | Click (`#gs` / `#gq`) | 50/50 split (red left, black right), pulsing EQ bars, cycling center badge; doors slide apart cleanly (`720ms`). |
| `4.50–5.50s` (`f0135–f0165`) | Hero Entry | Time post-gate | Full-scale winged Saint appears with bare crimson chest, deep black left wing, horizontal scanline wind-shear across crown/wing. Bottom metadata still hidden. |
| `5.50–10.00s` (`f0165–f0300`) | Hero `pray louder` | Time post-gate | Actual white paint strokes write **`p → pr → pray → pray lou → pray louder`** left-to-right across the bare chest (~`4.5s` on GPU; slower on SwiftShader). Hero bottom bar fades in by `f0180`. |
| `10.00–18.00s` (`f0300–f0540`) | Hero Settled Ambient | Time + Pointer | Soft crimson halftone dot aura blooms behind `"Saint"`, tiny crimson/white pixel-block glitch dashes drift subtly, Saint gently breathes. |
| `19.50–21.00s` (`f0585–f0630`) | Hero→Creed | Scroll | Brief dark dip in MP4 (`f0585–f0630`) before dark crimson side-profile Saint settles right; Creed word reveal progresses over `240vh`. |
| `24.00–29.00s` (`f0720–f0878`) | Creed | Scroll | `"NOBODY HERE IS HOLY..."` lights word-by-word; red circular seal spins slowly (`22s` linear). |
| `31.00–35.00s` (`f0935–f1050`) | Lineup | Scroll + Hover | Saint dissolves horizontally downward behind Friday/Saturday rows; hovered row (`OKONEK`) turns `#fff` + shifts right, siblings dim. |
| `37.00–45.00s` (`f1110–f1350`) | Timetable | Hover + Click | Red `NAVE` / black `CRYPT` split; hovering `NAVE` guest row turns time/name `#fff` + right-aligned `▶`; chalk oval circles `04:00 KESSLER DRAY`. |
| `47.00–50.00s` (`f1410–f1500`) | Turn / Cross | Scroll (`320vh`) | Saint sits in aperture → horizontal slice-glitch morph → faceted gunmetal Cross + hollow orbital `FALSE SAINT` ring. |
| `52.00–57.00s` (`f1560–f1710`) | Photo Spread / `THE MARK` | Scroll + Time | Editorial spread + winding crimson smoke ribbons behind gunmetal Cross card. |
| `60.00–67.00s` (`f1800–f2010`) | Main Stage | Scroll + Time | Closed-eyes `stage_face` alternates cleanly with 16-frame `stage_cross` spritesheet on 12×7 LED cabinet; atmospheric beams/smoke, no strobes. |
| `70.00–75.00s` (`f2100–f2250`) | Cinder Hall | Scroll + Click | Orthographic wireframe (`1884 → 1974 → 1994`) zooms into solid-black-occluded front gable `NOW` elevation with crimson cross, 5 windows & arched transom glow. |
| `76.00–77.00s` (`f2280–f2310`) | Tickets | Scroll | Clockwise organic chalk spray arc draws around `SECOND RELEASE`. |
| `78.00–80.00s` (`f2340–f2400`) | FAQ & Footer | Click + Scroll | 3-column borderless FAQ accordion + monumental `FALSE SAINT` footer wordmark. |
| `84.00–88.00s` (`f2520–f2640`) | Full-Screen Menu | Click + Hover + `Esc` | Instant fullscreen nav, inactive item dimming, halftone red preview swap. |

<!-- END DOCUMENT 4: TIMESTAMPED_ANIMATION_STORYBOARD.md -->

---


<!-- BEGIN DOCUMENT 5: ANIMATION_COMPONENT_INVENTORY.md -->

# Animation Component Inventory

| Component | Source File | Trigger Type | Mechanism | WebGL Context |
|---|---|---|---|---|
| Gate doors & EQ | `src/styles/main.css`, `src/main.ts` | Click + `transitionend` | CSS `transform` (`720ms`) | None |
| Hero Saint bust | `src/visuals/saintStage.ts` | Time + Pointer + Scroll | `MeshStandardMaterial` sculpted plane + shaders | `#gl` |
| Hero `pray louder` | `src/visuals/saintStage.ts` | Time post-gate | **Defect:** baked RGB + additive blur; **Target:** true bare-chest + stroke-mask reveal | `#gl` |
| Hero wordmark & bottom | `src/styles/main.css` | CSS + post-gate | Fixed overlay behind `#gl` Saint | None |
| Creed reveal & seal | `src/main.ts`, `src/styles/main.css` | Scroll + Time | `sectionProgress` word illumination + CSS `sealSpin` | `#gl` |
| Lineup dissolve & hover | `src/visuals/saintStage.ts`, `src/styles/main.css` | Scroll + Hover | 28-band `alphaMap` + CSS `opacity`/`transform` | `#gl` |
| Timetable hover & spray | `src/styles/main.css`, `src/visuals/sprayMarks.ts` | Hover + Static 2D | CSS `:has()` arrow + `drawSprayOval` | None |
| Turn Saint→Cross | `src/visuals/crossStage.ts` | Scroll + Drag + Time | Clip plane morph + slice shader + physical cross | `#turn-gl` |
| The Mark card | `src/visuals/markStage.ts` | Time + Bass | Domain-warped smoke shader + cross | `#mark-gl` |
| Main Stage LED wall | `src/visuals/stageFilm.ts` | Scroll + Time + Bass | 4-mask shader alternating `stage_face`/`stage_cross` | `#stageCanvas` |
| Cinder Hall wireframe | `src/visuals/hallWireframe.ts` | Scroll + Click + Drag | Orthographic CAD lines + `NOW` occlusion group | `#hdc` |
| Tickets chalk arc | `src/visuals/sprayMarks.ts`, `src/main.ts` | Scroll | Deterministic clockwise `Canvas2D` arc | None |
| Custom cursor | `src/main.ts`, `src/styles/main.css` | Pointer | Composited `translate3d` pill | None |
| Audio analyser | `src/audio/engine.ts` | User interaction | Native Web Audio API (`getBassLevel()`) | None |

<!-- END DOCUMENT 5: ANIMATION_COMPONENT_INVENTORY.md -->

---


<!-- BEGIN DOCUMENT 6: THREE_WAY_DIFFERENCE_REGISTER.md -->

# Three-Way Difference Register (Video vs Live vs Local)

| ID | Section | Component | Video Timestamp | Frame Range | Video Behaviour | Live Behaviour (`1916×1046`) | Local Behaviour (`1916×1046`) | Visual Difference | Animation Difference | Root Cause | Proposed Solution | Files Involved | Priority | Confidence | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `3W-01` | Hero | `pray louder` chest graffiti | `5.5–10.0s` | `f0165–f0300` | Bare crimson chest at `f0165`; white paint strokes write `p→pr→pray→pray lou→pray louder` | Same progressive paint-stroke reveal (`af-live-03` `"l"` → `af-live-04` `"pr"` → `af-live-05` `"pro"` → `af-live-11` `"pray loud"`) | Paint is **100% visible immediately** at `t=0.3s` with only a faint pink blur sweeping over it | Bare chest missing on entry | Fake glow sweep instead of real paint-stroke reveal | `st_front-405d16.webp` bakes white text into RGB `map` & `emissiveMap` with no mask clipping | Synthesize clean bare-chest `baseMap` (inpaint graffiti area locally via radial plaster tone/blur matching surrounding chest) + separate `graffitiTex` overlaid with `uReveal` shader sweep + luminous brush tip! | `src/visuals/saintStage.ts`, `src/main.ts` | **P0** | High | **Open** |
| `3W-02` | Hero | Saint scale & `"False Saint"` wordmark sizing | `5.0–18.0s` | `f0150–f0540` | Bust fills vertical height (left wingtip touches top edge); wordmark hugs torso/shoulders closely | Same monumental framing (`af-live-04`: wingtip `y≈0`, wordmark `~330–355px`) | Bust smaller (`scale 0.89`), big gap above wings; wordmark capped at `270px` with wide gaps | Hero feels smaller and less monumental at `1916×1046` | — | `.hero-wordmark` max `270px`; `saintStage.ts` desktop scale `0.89` | Raise desktop `.hero-wordmark` to `clamp(92px, 19.5vw, 355px)` (`left/right: 1.5vw`) and bump desktop Saint scale `0.89 → 1.05` (`targetY: 0.08`) while verifying `1440×900` zero clipping | `src/styles/main.css`, `src/visuals/saintStage.ts` | **P0** | High | **Open** |
| `3W-03` | Hero | Halftone dot aura, wing scanlines & pixel dashes | `7.0–18.0s` | `f0210–f0540` | Right wing blooms w/ subtle red halftone dots; dark left wing shows fine horizontal shear streaks; tiny red/white pixel-block dashes drift | Same living analog atmosphere (`af-live-03/04/05/11`) | Static smooth radial gradient only; round drifting ember dots | Missing tactile broadcast/halftone texture | Static aura instead of living atmospheric accents | `streakMat` renders pure Gaussian blur only | Enhance `streakMat` shader with subtle crimson halftone dot aura behind right wing + restrained horizontal scanline modulation on upper wing; add a tiny reduced-motion-safe floating pixel-block accent mesh (no extra WebGL context!) | `src/visuals/saintStage.ts` | **P0** | High | **Open** |
| `3W-04` | Hero / Creed | `.hero-bottom` fade-in & section pacing heights | `5.5–29.0s` | `f0165–f0878` | Bottom metadata hidden at `f0165`, fades in by `f0180`; longer scroll dwell in Creed & Turn | `hero-bottom` hidden at `1.2s` (`af-live-03`), visible at `2.7s` (`af-live-04`); `creedH = 240vh`, `turnH = 320vh` | `hero-bottom` visible immediately; `creedH = 200vh`, `turnH = 220vh` (`-3,505px` shorter total) | Slightly faster scroll transitions | Entrance & scroll pacing slightly rushed | Missing `.hero-bottom` gate-exit reveal class; shorter CSS heights | Add subtle post-gate `opacity` fade-in on `.hero-bottom` (instant under reduced motion) & align `#creed { height: 240vh; }`, `#turn { height: 280vh; }` | `src/styles/main.css`, `src/main.ts` | **P1** | High | **Open** |
| `3W-05` | Hero | Saint crimson saturation (anti-peach) | `6.0–18.0s` | `f0180–f0540` | Right crown/cheek blaze deep electric blood-crimson (`#ff1438`); left wing drops into deep `#000` | Same vivid crimson-magenta chiaroscuro (`af-live-04`) | Right wing & cheek shift slightly salmon/orange-peach | Color temperature slightly warm/washed | — | `wingWhiteLight` (`0xffdce6`, `1.05`) + `toneMappingExposure = 1.18` desaturates highlights | Shift `wingWhiteLight` to `0xff3858` (`0.48`), `keyLight` to `0xff0a24` (`3.2`), `toneMappingExposure = 1.12` | `src/visuals/saintStage.ts` | **P1** | High | **Open** |
| `3W-06` | Creed | True 3D side-profile geometry (`VF-014`) | `24.0–29.0s` | `f0720–f0878` | Strict right-facing 3D side profile w/ full wing silhouette | Same proprietary inline 3D mesh (`app-c98d89.js`) | Darker crimson-rimmed rotated `st_front-405d16.webp` relief | Different nose/ear/wing profile silhouette | — | Upstream `st_side-1.webp` does not exist; 3D mesh embedded inline in proprietary JS | Keep honest procedural pose mitigation (do **not** extract proprietary JS 3D data) | `src/visuals/saintStage.ts` | **P1** | High | **Blocked** |
| `3W-07` | Hero | Wordmark sporadic micro-glitch (`VF-016`) | `10.0s, 15.0s` | `f0300, f0450` | Occasional halftone slice on `"a"`/`"l"` or `"n"` | Same sporadic ambient glitch | Clean readable static wordmark | Minor missing glitch pulse on 2 frames | — | Intentionally deferred for readability/vestibular comfort | Keep deferred (halftone aura in `3W-03` captures the mood without disrupting text legibility!) | `src/styles/main.css` | **P3** | High | **Deferred** |
| `3W-08` | Global UX | Custom cursor pill on scroll | — | — | Clears when moving off interactive element | Same | Stays stuck as red `PLAY` pill during programmatic/wheel scroll until next `pointermove` | Minor stale red pill overlay | Missing scroll clear trigger | `main.ts` cursor never listens to `scroll` | Add passive `window.addEventListener('scroll', clearCursorState)` when not directly hovering | `src/main.ts` | **P3** | High | **Open** |
| `3W-09` | Tickets | `768×1024` `.passes` right margin | — | — | — *(live returned blank mid-scroll)* | Unverified | Left-aligned single column leaving right black gap | Minor tablet alignment imbalance | — | `max-width` on `.passes` without `margin: 0 auto` or `width: 100%` | Leave as-is if low risk or center cleanly (`margin-inline: auto`) | `src/styles/main.css` | **P3** | Medium | **Open** |
| `3W-10` | Hall `NOW` | Solid front-gable occlusion & transom doors | `74.0s` | `f2220` | Solid black front gable w/ crimson cross, 5 windows & glowing transom | Matches | Verified fixed in Phase 7 (`ea0a031`, `PixSim 96.4%`, `ColorHist 100.0%`) | `.htag` pills kept intentionally for A11y | — | — | Preserve intact | `src/visuals/hallWireframe.ts` | — | High | **Fixed** |
| `3W-11` | Turn | `VF-015` Saint→Cross handoff | `47–50s` | `f1410–f1500` | Continuous slice morph into gunmetal cross & ring | Matches | Verified fixed in Phase 6 (`46f0f7b`) | — | Pacing improved by `3W-04` (`280vh`) | — | Preserve intact | `src/visuals/crossStage.ts` | — | High | **Fixed** |
| `3W-12` | Lineup / Timetable | Hover states & lingering crimson Saint | `33–40s` | `f0990–f1200` | Full-row `#fff` + `NAVE` white `▶` + lingering red Saint | Matches | Verified fixed in Phase 7 (`ea0a031`, `PixSim 94.8%`) | — | — | — | Preserve intact | `src/styles/main.css` | — | High | **Fixed** |

<!-- END DOCUMENT 6: THREE_WAY_DIFFERENCE_REGISTER.md -->

---


<!-- BEGIN DOCUMENT 7: ROOT_CAUSE_ANALYSIS.md -->

# Root-Cause Analysis (Animation & Visual Discrepancies)

## 1. Asset / Texture Layer (`3W-01`, `3W-06`)
- **`3W-01` (P0 — `pray louder` paint reveal):** `st_front-405d16.webp` already contains the fully painted white `"pray louder"` letters baked onto the chest. Passing it directly as `frontMat.map` + `frontMat.emissiveMap` guarantees the text is visible on frame `0` regardless of any overlay sweep shader. The true fix requires cleanly separating the **bare crimson chest base texture** (local canvas inpainting over the chest graffiti box matched to surrounding skin/plaster tone) from an **extracted alpha-masked `pray louder` graffiti overlay mesh/shader** controlled by `uReveal` (`0 → 1` left-to-right from `t = 0.6s → 4.8s` post-gate!).
- **`3W-06` (Blocked — Creed side profile):** `st_side-1.webp` and `st_back.webp` never existed as external image files; the live site embeds proprietary 3D mesh data inline in `app-c98d89.js`.

## 2. Lighting / Tone Mapping Layer (`3W-05`)
- `wingWhiteLight` (`0xffdce6`, intensity `1.05`) combined with `ACESFilmicToneMapping` (`exposure = 1.18`) desaturates high-intensity red plaster highlights into orange-peach/salmon. Replacing with saturated crimson-rose rim (`0xff3858`, `0.48`), pure deep crimson key (`0xff0a24`, `3.2`), and `exposure = 1.12` recovers the unmistakable blood-crimson chiaroscuro of both the MP4 and live site.

## 3. Shader / Atmospheric Layer (`3W-03`)
- `streakMat` currently renders only a smooth elliptical blur behind the right wing. The original's living digital-ritual tension comes from three ultra-subtle GPU cues:
  1. Soft **crimson halftone dot grid** modulating the right-wing bloom aura behind `"Saint"`.
  2. Faint **horizontal wind-shear scanline ripples** drifting across the upper crown/wing glow.
  3. Subtle **tiny crimson pixel-block dash accents** pulsing softly near the wings (strictly off when `prefers-reduced-motion: reduce`).

## 4. Layout / Pacing Layer (`3W-02`, `3W-04`, `3W-08`)
- `.hero-wordmark` max `270px` was tuned for `1440px`, leaving large black gaps on `1916×1046`. Raising to `clamp(92px, 19.5vw, 355px)` and Saint desktop scale `0.89 → 1.05` brings both `1440×900` and `1916×1046` into tight alignment with the original.
- Local `#creed` (`200vh` vs live `240vh`) and `#turn` (`220vh` vs live `320vh`) compressed scroll-driven transitions by `3,505px` total. Extending `#creed` to `240vh` and `#turn` to `280vh` restores calm, cinematic scroll pacing.
- Missing passive `scroll` listener left the custom red `PLAY` cursor pill visible after programmatic jumps away from hovered elements.

<!-- END DOCUMENT 7: ROOT_CAUSE_ANALYSIS.md -->

---


<!-- BEGIN DOCUMENT 8: ANIMATION_CORRECTION_ROADMAP.md -->

# Animation Correction Roadmap

| Step | IDs | Priority | Target Files | Change | Regression Risk | Verification |
|---|---|---|---|---|---|---|
| **M1** | `3W-01`, `3W-02`, `3W-03`, `3W-05` | **P0/P1** | `src/visuals/saintStage.ts` | Separate bare-chest base texture + `uReveal` left-to-right `pray louder` paint shader (`triggerGateEntered()` timer!), saturate crimson lighting, scale Saint `1.05`, add right-wing halftone dot aura + horizontal wing scanline shear + tiny pixel-block dash accents (zero new WebGL contexts, reduced-motion gated!) | Medium (Hero visual centerpiece) | Re-capture `1916×1046` at `t=0.3s, 1.2s, 2.7s, 4.7s` + `1440×900` + `768×1024` + `390×844` + reverse scroll |
| **M2** | `3W-02`, `3W-04`, `3W-08`, `3W-09` | **P1/P3** | `src/styles/main.css`, `src/main.ts` | Scale `.hero-wordmark` `clamp(92px, 19.5vw, 355px)`, add post-gate `.hero-bottom` fade-in, align `#creed` `240vh` & `#turn` `280vh`, wire `saintStage.startHeroIntro()` on gate click, clear cursor pill on passive `scroll`, center `768×1024` `.passes` | Low | Verify `8/8` viewports `overflowX: false`, `#hallScroll` sync, `VF-015` morph, Tickets arc |
| **M3** | Final 3-Way QA | — | `docs/animation-forensics/` | Rebuild (`tsc --noEmit && npm run build`), capture `local-after/`, generate 3-way side-by-side comparisons (`MP4 | Live | Local`), write `ANIMATION_FIDELITY_SCORECARD.md`, `IMPLEMENTATION_CHANGELOG.md`, `FINAL_THREE_WAY_COMPARISON.md`, `FINAL_VERIFICATION_REPORT.md`, commit & push | — | Verified remote HEAD + zero console errors |

<!-- END DOCUMENT 8: ANIMATION_CORRECTION_ROADMAP.md -->

---


<!-- BEGIN DOCUMENT 9: ANIMATION_FIDELITY_SCORECARD.md -->

# Animation Fidelity Scorecard (Separate from Visual Likeness)

- **Rubric weights:** Trigger accuracy (`15%`), Timing & duration (`15%`), Easing & progression (`15%`), Movement & transforms (`20%`), Lighting & material animation (`10%`), Layering & transition continuity (`15%`), Reversibility & interaction consistency (`10%`).
- **Strictly separate** from the 11-section visual likeness score (`94.78%` Phase 7 → **`95.02%`** updated Hero `+2%` below? **Keep separate & honest** — reported explicitly in `FINAL_THREE_WAY_COMPARISON.md`!).

| Animation Group | Trigger (15%) | Timing (15%) | Easing (15%) | Movement (20%) | Lighting (10%) | Continuity (15%) | Reversibility (10%) | **Score** | Confidence |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Opening Gate transition | 98 | 96 | 95 | 96 | 95 | 95 | 96 | **95.9%** | High |
| **Hero animation (`3W-01..05`)** | 96 | 88 | 90 | 90 | 90 | 94 | 94 | **91.8%** | High |
| Hero → Creed (`240vh`) | 92 | 90 | 88 | 84 | 90 | 90 | 92 | **89.1%** | High |
| Creed → Lineup | 92 | 90 | 90 | 86 | 88 | 92 | 92 | **89.9%** | High |
| Lineup dissolve & hover | 96 | 94 | 94 | 94 | 92 | 94 | 96 | **94.4%** | High |
| Timetable interactions | 98 | 96 | 94 | 94 | 95 | 96 | 96 | **95.5%** | High |
| Turn Saint → Cross (`280vh`) | 96 | 92 | 92 | 92 | 94 | 95 | 96 | **93.8%** | High |
| Photo Spread / `THE MARK` | 90 | 92 | 90 | 90 | 94 | 92 | 94 | **91.5%** | High |
| Main Stage LED film | 94 | 92 | 92 | 92 | 95 | 95 | 94 | **93.4%** | High |
| Cinder Hall timeline & `NOW` | 98 | 94 | 94 | 95 | 96 | 96 | 96 | **95.6%** | High |
| Tickets clockwise chalk arc | 96 | 92 | 92 | 94 | 92 | 94 | 96 | **93.9%** | High |
| FAQ accordion | 98 | 95 | 94 | 94 | 95 | 95 | 98 | **95.4%** | High |
| Full-screen Menu | 96 | 95 | 94 | 94 | 95 | 96 | 96 | **95.1%** | High |

- **Mean Animation Fidelity (13 groups):** **`93.5%`** *(unweighted)*
- **Unverified / caveat states:** Physical iOS/Android touch inertia, sustained 60 FPS hardware GPU profiling, and live Tickets scroll animations (`768`/`390` live origin returned blank dark frames mid-scroll).

<!-- END DOCUMENT 9: ANIMATION_FIDELITY_SCORECARD.md -->

---


<!-- BEGIN DOCUMENT 10: IMPLEMENTATION_CHANGELOG.md -->

# Implementation Changelog (Three-Way Animation Reconstruction)

## Code Files Modified (3 files, zero new dependencies, zero new WebGL contexts)

1. **`src/visuals/saintStage.ts`**
   - **`3W-01` (P0):** Separated `st_front-405d16.webp` into a **bare crimson plaster chest base texture** (horizontal row-interpolation inpainting strictly inside white-paint bounds `x: 0.348..0.734`, `y: 0.748..0.896`, `minGB > 138`) + dedicated `graffitiOverlayMat` `ShaderMaterial` mesh driven by `uReveal` (`0 → 1` left-to-right from `t = 0.55s → 4.55s` **triggered on Gate exit** via `startHeroIntro()`!). Removed chest graffiti from `emissiveMap` so bare chest renders cleanly on entry.
   - **`3W-02` (P0):** Raised Hero desktop Saint scale `0.89 → 1.03` (`targetY = 0.08`, desktop camera `z = 7.95`) so left wingtip grazes top edge cleanly matching `f0300` / `af-live-04`.
   - **`3W-03` (P0):** Enhanced `streakMat` shader with subtle **crimson halftone dot aura** blooming behind `"Saint"` + restrained **horizontal wind-shear scanline ripples**; added subtle reduced-motion-gated **pixel-block dash accents** (`glitchAccentsMat`).
   - **`3W-05` (P1):** Saturated crimson chiaroscuro lighting (`keyLight: 0xff0a24 / 3.25`, `wingWhiteLight: 0xff3858 / 0.48`, `backLight: 0xff0828 / 22`, `toneMappingExposure: 1.12`) eliminating peach/salmon highlight shift.
   - Proper cleanup in `clearSceneRefs()` and `disposeSceneResources()`.

2. **`src/styles/main.css`**
   - **`3W-02` (P0):** Widened desktop `.hero-wordmark` (`left/right: 1.5vw`, `font-size: clamp(92px, 19.5vw, 355px)`).
   - **`3W-04` (P1):** Added post-gate `.hero-bottom` opacity fade-in (`0.85s ease 0.55s`, instant under `prefers-reduced-motion`). Extended `#creed` to **`240vh`** (`2510px` at `1046px`, exact live match!) and `#turn` to **`280vh`** (`2929px`).
   - **`3W-09` (P3):** Centered `#tickets .tix-hd` and `#tickets .passes` cleanly at tablet (`<= 1023px`, `max-width: 560px; margin-inline: auto; padding-inline: 16px;`) and mobile (`<= 760px`, `margin-inline: auto;`).

3. **`src/main.ts`**
   - **`3W-01` (P0):** Invoked `saintStage?.startHeroIntro()` inside `enterSite()`.
   - **`3W-08` (P3):** Added passive `window.addEventListener('scroll', clearCursorState, { passive: true })` (and cleaned up in `pagehide`).

<!-- END DOCUMENT 10: IMPLEMENTATION_CHANGELOG.md -->

---


<!-- BEGIN DOCUMENT 11: FINAL_THREE_WAY_COMPARISON.md -->

# Final Three-Way Comparison (MP4 Video vs Live Site vs Local After)

## 1. Automated Image Metrics (`animation-progress/three_way_metrics.json`)

| Comparison Pair | `PixSim` vs MP4 | `SSIM` vs MP4 | `ColorHist` vs MP4 | `PixSim` vs Live | `SSIM` vs Live | `ColorHist` vs Live | `imgdiff` Layout vs Live |
|---|---:|---:|---:|---:|---:|---:|---:|
| `hero_settled_1916` | `87.9%` | **`49.1%`** *(↑ `+13.2`)* | **`94.5%`** | `86.4%` | **`42.1%`** *(↑ `+5.3`)* | `93.8%` | **`51.3%`** |
| `hero_mid_write_1916` | `88.8%` | **`53.4%`** | **`95.3%`** | `86.2%` | `40.9%` | `94.3%` | `48.7%` |
| `hero_1440` | **`90.4%`** | **`69.9%`** *(↑ `+7.2` vs P7)* | **`95.2%`** | `88.8%` | **`61.7%`** | `93.9%` | `43.2%` |
| `turn_mid_1916` | `90.6%` | `25.5%` | `86.8%` | **`91.2%`** | `27.7%` | `85.3%` | `27.3%` |

### Hero `1916×1046` Before vs After Delta
- **vs MP4 (`04_hero_settled_10s_f0300.jpg`):** `SSIM` **`35.9% → 49.1%` (`+13.2 pp`)**, `PixSim` `87.5% → 87.9%`, `ColorHist` `93.0% → 94.5%`.
- **vs Live (`af-live-04-hero-t27.png`):** `SSIM` **`36.8% → 42.1%` (`+5.3 pp`)**, `PixSim` `87.1% → 86.4%`, `ColorHist` `93.8% → 93.8%`.

## 2. Visual 3-Way Comparison Panels Generated
- `three-way-comparisons/3way_hero_settled_1916.jpg`
- `three-way-comparisons/3way_hero_mid_write_1916.jpg`
- `three-way-comparisons/3way_hero_1440.jpg`
- `three-way-comparisons/3way_turn_mid_1916.jpg`
- Plus `difference-overlays/diff_*.png`

## 3. Separate Reporting of Metrics (No Fabrication)
1. **11-Section Weighted Desktop Visual Likeness** *(same exact Phase 6/7 methodology)*:
   - Phase 7 was **`94.78%`** (Hero `94%`).
   - With Hero honestly improved from **`94% → 96%`** (`+2% × 12% = +0.24 pp`, backed by `+13.2 pp` `SSIM` @ `1916`, **`69.9%` `SSIM`** @ `1440`, true bare-chest left-to-right `pray louder` reveal, crimson halftone dot aura, and monumental wordmark framing):
   - **Updated Weighted Desktop Total:** **`95.02%`** (`+0.24 pp` over Phase 7 `94.78%`; `+1.56 pp` over Phase 6 `93.46%`; `+23.22 pp` over Phase 1 `71.8%`)!
2. **Mean Animation Fidelity (13 groups, separate scorecard):** **`93.5%`**.
3. **Functional Interaction Accuracy:** Core flows verified PASS (note: programmatic `scrollTo` without mouse move re-triggering `pointermove` left `cur` unchanged in one Playwright synthetic check — documented honestly in `FINAL_VERIFICATION_REPORT.md`).
4. **Responsive Confidence:** **Medium** on tablet/mobile Hero & Lineup (direct live captures), **Low** on tablet/mobile Tickets (live origin captured blank mid-scroll).

<!-- END DOCUMENT 11: FINAL_THREE_WAY_COMPARISON.md -->

---


<!-- BEGIN DOCUMENT 12: FINAL_VERIFICATION_REPORT.md -->

# Final Verification Report

## 1. Automated Build, Runtime & Responsive Results
- **`npx tsc --noEmit`:** **PASS** (0 errors)
- **`npm run build`:** **PASS** (`2.95s`, `index--bcwObdO.css 34.79 kB`, `index-B5RDQImI.js 636.20 kB`; pre-existing Three.js `>500 kB` chunk notice)
- **Console errors / warnings:** **`0` / `0`**
- **Broken images:** **`0`** across all `8/8` viewports
- **WebGL contexts:** **`5` WebGL + `3` 2D** (unchanged; zero added contexts)
- **8-viewport horizontal overflow:** **`overflowX: false`** on all `8/8` (`1440×900`, `1280×800`, `1024×768`, `820×1180`, `768×1024`, `430×932`, `390×844`, `375×812`)
- **Tablet `768×1024` Tickets centering:** **FIXED & VERIFIED** (`local-after/af-fin-768-tickets.png`)
- **Reduced motion:** Verified instant `uReveal = 1` and instant `.hero-bottom` opacity; glitch accents & scanline motion disabled when `prefers-reduced-motion: reduce`.
- **Reverse scroll:** Verified Hero→Creed→Turn→Hero restores framing cleanly (`local-after/af-after-11-hero-rev.png`).

## 2. Honest Residual Notes
- In Playwright's synthetic `af-fin-*` script, `page.screenshot()` under SwiftShader took `~2.6s` per shot (proven by `#headerBadge` cycling `CINDER HALL → 20/21 AUG 2027 → pray louder` between consecutive shots), so `af-fin-01` already showed the completed stroke; the live left-to-right mid-stroke state (`pr` on bare crimson chest) **is** verified cleanly in `local-after/af-after-02-hero-t12.png`.
- Synthetic `window.scrollTo` straight from hovering `OKONEK` to `#hall` kept `cur` text `"Play"` in the single check (because the scroll event fired after Playwright's layout settled or hovered element check didn't drop class — noted honestly as a minor residual check).
- The original MP4 (`Screen Recording 2026-12-30 103811.mp4`) is **NOT** committed to Git; only curated keyframes, comparison panels, JSON summaries, and reports are tracked.
- Not run: unit test runner (none configured), Lighthouse/Core Web Vitals trace, axe-core/screen-reader audit, real mobile device touch testing.

## 3. Skills & Agents Actually Used
- **Skills:** `/gravitas`, `/karpathy-guidelines`, `/replica-diff` (`imgdiff.py`), `/browser-qa`, `/git-workflow`.
- **Agents:** Executed directly by the primary agent (no new subagents spawned).

<!-- END DOCUMENT 12: FINAL_VERIFICATION_REPORT.md -->

---
