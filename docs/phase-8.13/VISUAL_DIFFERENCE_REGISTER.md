# Phase 8.13 — Visual Difference Register

| ID | Section | Category | Live Observation | Local Before P8.13 | Status |
|---|---|---|---|---|---|
| `P813-01` | Timetable / Shared | Typography/Layout | `.sec-hd-wide`: `918px`, `.lead-copy`: `54px/700/55.08px/-2.43px/#8f8f8f` (3 lines) | `832.32px`, `48.96px/600/50.92px/-1.71px/#7d7d7d` (4-line orphan `"night."`) | **FIXED** (`918×165`, exact 0 px / 0 color match!) |
| `P813-02` | Spread | Layout | `.spread-hd`: `724px` (`723.6px`) | `656px` | **FIXED** (`724px` exact!) |
| `P813-03` | Lineup | Typography/Cascade | `#lineup .sec-title`: `54px/55.08px/-2.43px`; `<=760px`: `33px` | `62px` desktop; specificity bug forced `>=36px` on mobile | **FIXED** (`54px` desktop, `39px` `<=1023px`, `33px` `<=760px`) |
| `P813-04` | Timetable | UI/Tabs | `.day-tab`: `19px/1.36/-0.57px`, `48px` height | `16px/49px` | **FIXED** (`19px/48px` desktop, `16px/44px` mobile `min-height: 44px`) |
| `P813-05` | Timetable | Decoration | Featured oval wraps symmetrically around artist row | `width: calc(100% + 16px); max-width: 100%;` canceled calc | **FIXED** (`calc(100% + 36px)`, `slotSprayW 892px / slotLiW 856px`) |
| `P813-06` | Turn | Typography/Layout | `.turn-left`: `464.4px`, `.turn-head`: `54px/55.08px/-2.43px` | `421.056px`, `53.28px/52.21px` | **FIXED** (`464×165`, exact 3-line balance!) |
| `P813-07` | FAQ | Typography/UI | Inner `<span>` & `<i>+</i>`: `26px/26.52px`, `52px` button | `24px/34.8px`, `i: 24px`, `59px` button | **FIXED** (`26px/26.52px/52px`, exact 0 px match!) |
| `P813-08` | Turn | 3D Material | Thicker obsidian-black Cross w/ silver specular edge & red glass ring | Faceted gunmetal Cross w/ beveled crimson extruded glyphs | **DOCUMENTED** (minor material nuance, Turn kept at `96.95%`) |
| `P813-09` | Hero/Turn | Capture Artifact | Periodic `div.curt` (`z-index: 59`) blind wipes | Clean `0.72s` split gate | **DOCUMENTED** (not copied) |
| `P813-10` | Footer | Capture Artifact | Unrendered headless WebGL Cross (`roiLum 5.09 / 4.38`) | Renders cleanly (`roiLum 24.51 / 12.79`) | **QUARANTINED** |
| `P813-11` | Hero/Creed | Assets/Geom | Proprietary 3D winged Saint bust mesh | 2.5D relief from `st_front-405d16.webp` | **OPEN (By Policy)** |
| `P813-12` | Hero/Footer | Copy/Links | Mobile CTA `"Tickets from €48 →"`; Footer `3` links | Frozen `"Get notified →"`; Footer `5` links | **DOCUMENTED** |
