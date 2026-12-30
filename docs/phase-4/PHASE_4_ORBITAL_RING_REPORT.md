# Phase 4 — Orbital Ring Report (`FS-019`)

## 1. Relocation Fix
- **Removed** the misplaced opaque red cylinder text ring from `#turn` (`CrossStage`). Live reference captures (`ref-05-turn.png`, `ref-08-turn-full.png`, `ref-11-turn-early.png`) show zero orbital text ring in `#turn`.
- **Moved** the orbital ring cleanly into the dedicated `THE MARK` WebGL canvas (`MarkStage` inside `#spread .sp-frame-mark`), matching `ref-12-spread.png`.

## 2. Visual & Typographic Craft (`createOrbitalRing`)
- **Canvas resolution:** `2048 × 256` (`SRGBColorSpace`, `RepeatWrapping`, `anisotropy: 4`).
- **Font synchronization:** Initial draw plus guaranteed redraw inside `document.fonts.ready.then(...)` (guarded by `this.disposed`).
- **Refined etched hollow treatment (replacing Phase 1's solid red block):**
  - Ultra-fine upper/lower crimson band hairlines (`rgba(222,18,44,0.24)`).
  - Subtle dark translucent fill (`rgba(18,4,8,0.22)`).
  - Outer crimson bevel glow stroke (`lineWidth: 6`, `rgba(222,18,44,0.55)`).
  - Inner razor silver-rose etched edge (`lineWidth: 2.2`, vertical gradient `#ffe0e4 → #baaeB6 → #de122c`).
- **Proportions & orbit:** `CylinderGeometry(1.42, 1.42, 0.30, 84, 1, true)`, `opacity: 0.86`, `depthWrite: false`, positioned at `y = 0.42`, tilted `rotation.z = -0.07`, `rotation.x = 0.14`, smooth counter-rotation `-t * 0.32` (frozen at `0.25` under `prefers-reduced-motion: reduce`).
- **Cleanup:** Texture tracked in `ownedTextures` and disposed on `dispose()`; cylinder geometry & material disposed via `scene.traverse`.

## 3. Evidence
- Close-up: [p4-v2-mark-closeup.png](screenshots/p4-v2-mark-closeup.png)
- Spread context: [p4-v2-spread.png](screenshots/p4-v2-spread.png)
- Tablet / Mobile: [p4-resp-768-mark.png](screenshots/p4-resp-768-mark.png), [p4-resp-390-mark.png](screenshots/p4-resp-390-mark.png)
