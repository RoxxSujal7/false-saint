# Phase 3 — Issue Closure Register

| Issue | Description | Milestone / Commit | Status | Evidence Summary |
|---|---|---|---|---|
| `FS-001` | Main-stage mask pipeline and closed-eye stone face projection | M1 — `5df66622edcdc23cdf9be8315d9d1e9efe3205a9` | **`PARTIAL`** | All 4 masks (`hall_m6`, `hall_mask`, `hall_bm6`, `hall_fr6`) sub-pixel aligned (`<= 0.8 px` residual), premultiplied compositing, `12×7` LED seams, white beams, DJ/crowd occlusion, domain-warped smoke, and context restore verified (`p3-m1-stage-v3.png`, `p3-resp-1440-stage.png`, `p3-resp-768-stage.png`, `p3-resp-390-stage.png`). Marked `PARTIAL` strictly because the live `stage_face-085e9b.webp` closed-eyes asset is absent from this local workspace (no external downloads or image generation permitted). |
| `FS-008` | Cinder Hall orthographic architectural reconstruction | M2 — `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` | **`FIXED`** | Replaced `PerspectiveCamera(32)` with `OrthographicCamera` (`frustumHalfHeight = 3.85`, `minHalfWidth = 5.15`), exact `5` arched front windows, white enclosed courtyard wall + 3 benches + walkway, dashed crimson Crypt slab, tall rear chimney (`4.65` units, 2 mortar bands) with clean top headroom, arched entrance double doors + step pad, flush gothic gable cross from `CROSS_PATH` (`p3-m2-hall-1440.png`, `p3-m3-hall-nave-final.png`). |
| `FS-025` | Cinder Hall responsive / tablet layout correction | M2 — `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` | **`FIXED`** | Removed fixed `476px`/`544px` caps on `#hall .hall-hd, #hall .hall-scroll`, set `.hall-visual { height: min(56vh, 460px); }`. Verified `overflowX: false` and crisp full-model framing across all `8/8` viewports (`p3-m2-hall-768.png`, `p3-resp-768-hall.png`, `p3-resp-390-hall.png`). |
| `FS-027` | Cinder Hall in-canvas labels, hover precedence & `manualAreaOverride` recovery | M3 — `51883267210836be68c4bcb894dfd575c123917c` | **`FIXED`** | Crisp non-overlapping `512×128` `CanvasTexture` `THREE.Sprite` labels (`NAVE`, `CRYPT`, `COURTYARD`, `ENTRANCE`) redrawn on `document.fonts.ready` and disposed properly; `.hm-item:not(.active):hover .hm-year` preserves red `#de122c` on active item; `AREA_TO_MILESTONE` sync + 3-path `releaseManualOverride()` (re-click toggle, `>140px` scroll, `IntersectionObserver` exit) verified in Playwright (`p3-m3-hall-*-final.png`). |

## Summary Count
- **`FIXED`:** 3 (`FS-008`, `FS-025`, `FS-027`)
- **`PARTIAL`:** 1 (`FS-001` — blocked solely on missing local `stage_face-085e9b.webp` texture)
- **`BLOCKED`:** 0
