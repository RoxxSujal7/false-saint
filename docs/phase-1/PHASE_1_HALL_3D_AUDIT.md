# Phase 1 — Priority Four: Cinder Hall Architecture Forensic Audit

**Source Files:** `src/visuals/hallWireframe.ts` (339 lines), `src/styles/main.css:1399–1530`, `src/main.ts:436–472, 509–516`, `src/data/festival.ts:249–274`  
**Reference Capture:** `docs/phase-1/screenshots/ref/ref-07-hall.png`  
**Local Capture:** `docs/phase-1/screenshots/local/local-09-hall.png`

---

## 1. Camera & Projection Audit (`hallWireframe.ts:62, 297–306`)

| Property | Live Reference (`ref-07-hall.png`) | Local Implementation (`hallWireframe.ts`) |
|---|---|---|
| Camera projection | **True isometric / orthographic** parallel lines — zero vanishing-point distortion | **`PerspectiveCamera(32, aspect, 0.1, 100)`** (`hallWireframe.ts:62`) — ARIA label in `index.html:256` falsely calls it `"Isometric wireframe diagram"`. |
| Orbit angles | Fixed crisp architectural angle | `orbitAngle` defaults to `0.62`, height `6.2`, radius `13.4` (`15.8` if `aspect < 1`) |
| Damping mechanism | Smooth transitions | **Coupled to rAF side effect:** `setActiveAreas()` only updates `orbitTarget`/`heightTarget` and calls `draw()` once. Damping (`0.08`) only keeps animating because `main.ts:515` calls `setPulse(bass)` **every single animation frame**. |

---

## 2. Architectural Geometry Matrix (`hallWireframe.ts:102–245`)

| Architectural Feature | Live Reference (`ref-07-hall.png`) | Local Recreation (`local-09-hall.png`) | Issue |
|---|---|---|---|
| Building shell (`L×W×H`, gable peak) | Clean crisp white hairline box + gable | `L=6.2, W=2.8, H=1.9, peak=3.1` | Acceptable base envelope, distorted by perspective camera. |
| **Chimney** | Tall clean rectangular brick chimney on **rear roof slope**, cleanly tucked behind roof edge | `0.58 × 4.5 × 0.58` at `(-0.6, 2.25, -z1 - 0.52)` with 3 collars | **Transparent depth collision:** Chimney base overlaps roof truss ridge lines without occlusion (`local-09-hall.png`). |
| **Windows (arch count)** | **5** tall clean arched windows on side wall | **6** arched windows (`for i < 6`, `hallWireframe.ts:169`) | Wrong bay count; back-wall windows show through front wall at nearly equal brightness (`opacity: 0.58`). |
| **Roof trusses** | Subtle clean parallel rafters | 6 diagonal trusses (`opacity: 0.16`) | Acceptable, though obscured by chimney collars and rear windows. |
| **Exterior buttresses & mezzanine** | Clean minimal facade | 7 buttress piers + mezzanine rail (`opacity: 0.26`) | Buttress vertical lines sit off-wall at `z1 + 0.08` creating double-line clutter without solid depth. |
| **Nave highlight** | Subtle hairline highlight + **`NAVE` floating white label** on upper roof | Bright **solid red floor slab** filling entire nave (`opacity: 0.22 + bass * 0.22`) | Heavy distracting red carpet obscures the crypt barrel vaults beneath. |
| **Crypt barrel vaults** | Crisp dashed red vertical drop lines + clean flat translucent red floor slab extending under building + **`CRYPT` label** | Semi-circular 8-segment barrel ribs (`y=-0.72, r=0.52`) + volume box (`y=-0.42, h=0.62`) | Ribs clip right through the Crypt box bottom/side faces; very hard to read beneath the red Nave slab. |
| **Courtyard & benches** | Crisp **solid white perimeter wall** + **3 clean rectangular bench outlines** + **`COURTYARD` label** | Floating faint red volume box (`opacity: 0.26` inactive) + 3 floating box benches (`y=0.06`) | Missing the white enclosed courtyard wall! Benches look suspended above a red rectangle. |
| **Entrance & doors** | Arched double door with **threshold step pad**, crisp hairline **cross centered cleanly in gable** | Arched door + red volume box **sticking outside wall** (`x1 + 0.23, w=0.46`) + tilted chunky extruded red cross (`x1 + 0.04`) | Cross appears squished/skewed at `x1 + 0.04` floating slightly proud of the gable; protruding red `entrance` box lacks architectural threshold step. |
| **Dashed visitor route** | Single clean white diagonal flow line through courtyard | Red `LineDashedMaterial` entering courtyard | `LineDashedMaterial` is okay, though line width is fixed `1px` in WebGL and loses crispness against the bright Nave slab. |
| **Area Labels** | **`NAVE`, `CRYPT`, `COURTYARD` positioned cleanly inside the 3D diagram space** | Detached pill buttons (`.hall-tags`) **below** the canvas (`Nave / Crypt / Courtyard / Entrance`) | Visual departure from architectural blueprint style (`ref-07-hall.png`). |

---

## 3. Milestones, Locations & Interaction Audit

| Location / Milestone | Expected Camera / Highlight | Local Behavior (`main.ts:436–472`, `hallWireframe.ts:255–270`) | Verified Bug |
|---|---|---|---|
| **1884** (`Built to burn`) | `highlight: ['nave']` | `orbitTarget: 0.62, heightTarget: 6.2` | **VERIFIED (`local-09-hall.png`):** Hovering cursor triggers `.hm-item:hover .hm-year { color: #fff; }` (`main.css:1514`), overriding `.hm-item.active .hm-year { color: var(--red); }` (`main.css:1511`)! `1884` renders white instead of red! |
| **1974** (`The last firing`) | `highlight: ['crypt']` | `orbitTarget: 0.88, heightTarget: 4.2` | Works on click; switches camera lower. |
| **1994** (`After hours`) | `highlight: ['courtyard']` | `orbitTarget: 0.36, heightTarget: 5.8` | Works on click. |
| **NOW** (`Same floor, front door`) | `highlight: ['nave', 'crypt', 'courtyard', 'entrance']` | Falls into `else` branch → identical camera as `nave` (`0.62, 6.2`) | No distinct architectural framing for `NOW`. |
| **Area button clicks** (`Nave/Crypt/Courtyard/Entrance`) | Highlights area & syncs context | Sets `manualAreaOverride = true` | **PERMANENT SCROLL KILL (`main.ts:458, 466, 510`):** Clicking ANY area button or milestone ONCE sets `manualAreaOverride = true` forever — scrolling the page **never** updates milestones again for the rest of the session! Also clicking area buttons does **not** update active timeline item. |
| **Tablet/Mobile scroll sync (`<= 1023px`)** | Scroll through history or clean mobile tabs | `.hall-scroll { min-height: auto; }` + `.hall-stick { position: relative; top: 0; }` (`main.css:1951–1963`) | Sticky scroll progression collapses completely on tablet (`820×1180`, `768×1024`) and mobile (`<= 430px`). |
| **Pointer & Touch Handling** | Smooth horizontal orbit while preserving vertical page scroll | `this.canvas.style.touchAction = 'pan-y'` (`hallWireframe.ts:28`) + `pointerdown`/`pointermove`/`pointerup` | **Good:** `pan-y` allows vertical scroll on touch devices. **Bug 1:** No vertical pitch clamp or horizontal angle clamp (`orbitTarget` spins endlessly). **Bug 2:** `pointercancel` not handled (drag can get stuck if touch scroll takes over!). **Bug 3:** `window.pointermove` and `window.pointerup` listeners are anonymous and **never removed in `dispose()`** (listener leak!). **Bug 4:** No keyboard orbit accessibility. |

---

## 4. Typography & Visual Polish
- `.hm-detail p` (`local-09-hall.png`) renders in **monospace `M`** (`16px`) because `body` sets `font-family: 'M'` and `.hm-detail p` never sets `font-family: 'I', sans-serif` — compare with crisp Inter sans-serif body copy in `ref-07-hall.png`!
- `hall-visual` height at `<= 1023px` drops to `360px` with `max-width: 476px` container left-aligned, leaving an awkward ~300px blank black void on the right side of `768px` and `820px` tablets.

---

## 5. Summary Assessment

**Needs Architectural Refinement (not full rewrite):** The Three.js wireframe scaffolding and `touch-action: pan-y` work cleanly. Switching to `OrthographicCamera`, changing window count `6 → 5`, replacing the extruded/box clutter with clean hairline architectural walls + threshold step + in-canvas labels, fixing CSS `:hover` order, fixing `manualAreaOverride`, adding `pointercancel`, and fixing listener cleanup will bring Cinder Hall very close to `ref-07-hall.png`.
