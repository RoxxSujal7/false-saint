# Phase 8.5 — Footer SC-45 Cross Forensics

## Live Discovery (`p85_forensics_geom_foot_turn.json` & `p85-live-footer-settled.png`)
- **Stacking & Rendering Secret Uncovered:** `document.elementsFromPoint(958, 360)` at the bottom of `https://falsesaint.space/` returned:
  `DIV.fbot` → `FOOTER#foot.sh` (`background: rgba(0, 0, 0, 0)` transparent!) → **`CANVAS#gl`** (`position: fixed; z-index: 0; 1916×1046`).
- **Live Visual Composition:**
  - Dark gunmetal faceted 3D Cross tilted gently (`~-18°`), centered vertically above/between `FALSE` and `SAINT`, with the lower dagger tip visually piercing cleanly into the center gap between `E` and `S`.
  - Chunky extruded crimson metallic `FALSE ✦ SAINT` orbital text ring wrapping around the mid/upper crossbar, angled dynamically (`~+14°` roll tilt).
  - Soft ruby-magenta smoky glow filling the space behind the Cross and around the bottom wordmark.
  - `#foot .fm` wordmark spans edge-to-edge at **`390.864px`** (`h=312.7px`, `top=619.3px`), vs Local P8.4's `310px` (`h=241.8px`, `top=691.7px`).
- **Zero-New-Context Architecture Decision:**
  - Locally, `#gl` (`SaintStage`) sits **100% idle** during `#foot`.
  - Reusing `buildFacetedCrossGeometry()`, `createGunmetalCrossMaterial()`, `createCrossEnvironment()`, and `createOrbitalRing()` directly inside `SaintStage` adds the full `SC-45` Footer Cross + orbital ring + smoky ruby-magenta shader glow with **0 new canvases** and **0 new `WebGLRenderer` instances**.
