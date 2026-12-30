# Phase 5 — Animation & Motion Report

*No GSAP or Lenis installed in `package.json`; conditional skills skipped.*

| Motion Element | Trigger | Behavior | Reversibility | Reduced Motion |
|---|---|---|---|---|
| Hero → Creed Saint shift & darken | Scroll (`easedShift`) | Smooth cubic smoothstep translating right (`0 → 2.18` desktop, `0.82` mobile), rotating `-0.62 rad`, fading front key & `"pray louder"` glow out while preserving crimson backlight | Fully reversible | Idle breath/sway/pointer disabled |
| Creed → Lineup scanline dissolve | Scroll (`lineupTop - 0.72*vh` → `+0.14*vh`) | 28 horizontal scanline bands slice the Saint bust via `1×256` `NearestFilter` `alphaMap`, clearing to `#000` behind all 5 Friday artist rows | Fully reversible | Driven deterministically by scroll |
| Main Stage closed-eyes film | Time + scroll (`uTime`, `uProgress`, `uBass`) | Gentle breathing drift (`zoom = 1.08 + 0.03*sin`), slow 2-stage FBM crimson smoke, subtle bass luminance lift (no strobes) | Fully reversible | `uTime = 0` frozen |
| Emissive `"pray louder"` chest bloom | Bass + scroll | Soft additive neon glow synced to bass level in Hero; vanishes smoothly into Creed | Fully reversible | Calm static glow |
