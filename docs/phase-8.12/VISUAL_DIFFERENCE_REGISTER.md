# Phase 8.12 — Visual Difference Register

| ID | Section | Category | Live Observation | Local Before Fix | Severity | Root Cause | Status |
|---|---|---|---|---|---|---|---|
| `P812-01` | Creed | Typography | `#creedh`: `84px`, `weight 500`, `lh 0.96`, `ls -0.055em`, `max-width 19.5em` (`1638×403`) | `60.48px`, `weight 700`, `lh 1.06`, `ls -0.02em`, `1432×256` | **CRITICAL** | Stale wrong CSS tokens in `src/styles/main.css` | **FIXED** (`83.92px/500/0.96/-4.62px/1636×403`) |
| `P812-02` | Creed | Typography | `#creedp`: `17px`, `lh 1.45`, `ls -0.012em` (`527×123` at `y=705`) | `28.8px`, `lh 1.38`, `normal` (`527×358` at `y=515`) | **CRITICAL** | Wrong desktop (`28.8px`) & tablet (`24px`) font-size overrides | **FIXED** (`17px/1.45/-0.204px`, `527×123` at `y=705`) |
| `P812-03` | Creed | Layout | `.creed-seal` `180×180` at `(645,677)`; mobile right-aligned | `176×176` at `(601,605)`; mobile left-aligned (`x=16`) | **HIGH** | Gap & missing `justify-self: end` on `<=760px` | **FIXED** (`180×180` at `(645,676)`; mobile right-aligned) |
| `P812-04` | Creed | Lighting | Velvety pitch-black interior w/ razor-thin crimson edge rim | Bright washed-out solid-red forehead blob | **HIGH** | Front-facing `rimLight (z=1.8)` + unattenuated `ambient`/`coolFill` + bright albedo | **FIXED** (rear-tucked `rimLight`, darkened `frontMat.color`, `onBeforeCompile` rim) |
| `P812-05` | Hero | Decoration | Crisp elliptical crimson halftone dot grid strictly behind `"Saint"` | Faint smeared dots inside additive `#gl` `streakMat` | **HIGH** | Wrong stacking layer (`z-index: 1` additive over wordmark) | **FIXED** (CSS `.hero-wordmark-layer::before`, `z-index: 0`) |
| `P812-06` | Hero | Mobile Layout/UI | Edge-to-edge `False`/`Saint`, icon-only header | Smaller `120.9px` wordmark, crowded `"Sound off"`/`"Menu"` text | **MEDIUM** | Mobile wordmark scale & visible header labels | **FIXED** (`clamp(114px,37vw,170px)` + SR-only labels + `44×44` targets) |
| `P812-07` | Hero/Creed | Assets/Geom | Proprietary 3D winged Saint bust mesh (bundled in `app-c98d89.js`) | Procedural 2.5D relief from `st_front-405d16.webp` | **KNOWN CAP** | No standalone `.glb/.gltf/.obj` publicly exposed | **OPEN (By Policy)** |
| `P812-08` | Hero | Mobile CTA | `"Tickets from €48 →"` | `"Get notified →"` (frozen DOM) | **LOW** | Intentional frozen `index.html` copy boundary | **DOCUMENTED** |
| `P812-09` | Footer | Copy/Links | `3` `GO TO` links (`Chiba Creative Lab` credit) | `5` `GO TO` links (`Concept festival recreation`) | **LOW** | Intentional Maintain section boundary | **DOCUMENTED** |
| `P812-10` | Hero | Intro timing | Slower Venetian-blind wipe (~2.5s) | Gate splits cleanly in `0.72s` | **INFO** | Recorded as phase offset; canonical `0.55–4.55s` chest reveal preserved | **DOCUMENTED** |
