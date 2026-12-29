# Phase 3 — Cinder Hall Interaction & Labels Report (`FS-027`)

- **Issue:** `FS-027` — Cinder Hall in-canvas labels, hover precedence, and `manualAreaOverride` recovery
- **Commit:** `51883267210836be68c4bcb894dfd575c123917c`
- **Files Modified:** `src/visuals/hallWireframe.ts`, `src/styles/main.css`, `src/main.ts`
- **Final Status:** **`FIXED`**

## 1. In-Canvas Orthographic Labels (`src/visuals/hallWireframe.ts`)
- Implemented 4 `THREE.Sprite` labels rendered directly inside the orthographic WebGL scene (`depthTest: false`, `depthWrite: false`, `renderOrder: 10`) so labels track camera orbit and responsive resizing with zero HTML overlay drift:
  - Canvas texture resolution: `512 × 128` (`SRGBColorSpace`, `LinearFilter`), subtle drop shadow for legibility, font `700 50px "D", "I", sans-serif`.
  - Redrawn automatically after `document.fonts.ready` (guarded with `this.disposed`).
  - Scale: `(1.92, 0.48, 1)`.
  - Opacity: active area `1.0`, inactive areas `0.56`.
  - Final verified non-overlapping world positions:
    - `NAVE`: `[-1.15, 2.32, 0.55]` (clean dark roof slope left of chimney)
    - `CRYPT`: `[-3.35, -1.05, 1.05]` (clean black space outside leftmost dashed crimson corner)
    - `COURTYARD`: `[0.95, -0.52, 4.05]` (below white courtyard perimeter)
    - `ENTRANCE`: `[4.25, -0.35, -0.35]` (clean black space below-right of threshold step pad)
- All label `CanvasTexture`s tracked in `ownedTextures` and `THREE.Sprite` materials/geometries disposed in `disposeSceneResources()`.

## 2. CSS Hover Precedence (`src/styles/main.css`)
- Changed line 1480 from `.hm-item:hover .hm-year` to `.hm-item:not(.active):hover .hm-year` inside `@media (hover: hover) and (pointer: fine)`.
- Verified active `1884` retains crimson `rgb(222, 18, 44)` (`#de122c`) when hovered.

## 3. Area Selection & `manualAreaOverride` Recovery (`src/main.ts`)
- Added `AREA_TO_MILESTONE` sync map (`nave → 0`, `crypt → 1`, `courtyard → 2`, `entrance → 3`).
- Clicking any `.htag` button synchronizes `.hm-item` timeline state, button `.active` state, and 3D highlight/label opacity.
- Added `releaseManualOverride()` triggered by three deterministic user paths:
  1. Re-clicking the already manually selected `.htag` button (or `.hm-item` row) toggles back to scroll-linked mode.
  2. Scrolling more than `140px` away from `manualOverrideScrollY` automatically unlocks scroll-linked progression.
  3. Leaving `#hallScroll` via `IntersectionObserver` resets any lingering manual override so re-entry starts cleanly.
- Pointer drag orbit on `#hdc` clamped to `Math.max(0.18, Math.min(1.28, ...))` with `touch-action: pan-y` preserved.

## 4. Playwright Functional Verification (`1440 × 900`, `http://localhost:4173/`)

| Check | Result |
|---|---|
| Active `1884` hover color | `rgb(222, 18, 44)` (`hasNotActiveRule: true`) |
| Click `Crypt` | `activeBtn: "crypt"`, `activeYear: "1974"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Click `Courtyard` | `activeBtn: "courtyard"`, `activeYear: "1994"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Click `Entrance` | `activeBtn: "entrance"`, `activeYear: "NOW"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Re-click `Entrance` (toggle off) | Reverts to scroll-linked `activeBtn: "nave"`, `activeYear: "1884"` |
| Lock `Crypt`, scroll `+60px` | Remains locked on `"1974"` (`< 140px` threshold) |
| Scroll forward `+>140px` (`h * 0.72`) | Unlocks automatically to `"NOW"` |
| Scroll back to `#hallScroll` top | Reverses automatically to `"1884"` |
| Pointer drag across `#hdc` | `dragOk: true`, zero errors |

## 5. Visual Evidence
- [p3-m3-hall-nave-final.png](screenshots/p3-m3-hall-nave-final.png)
- [p3-m3-hall-crypt-final.png](screenshots/p3-m3-hall-crypt-final.png)
- [p3-m3-hall-courtyard-final.png](screenshots/p3-m3-hall-courtyard-final.png)
- [p3-m3-hall-entrance-final.png](screenshots/p3-m3-hall-entrance-final.png)
