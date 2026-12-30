# Phase 8.2 — AM-28 Atmospheric Haze Report (`hzz`)

## Forensic Discovery
Live extraction (`steps/2389`, `steps/2393`) revealed that **`hzz`** is **NOT** located inside `#hall` — it belongs to **`.hallin .hz` inside `#stage` (Main Stage)**!

```css
.hallin .hz {
  position: absolute;
  left: 8%; right: 8%; top: 38%; height: 46%;
  background: radial-gradient(at 50% 60%, rgba(222, 18, 44, 0.3), rgba(222, 18, 44, 0) 62%);
  mix-blend-mode: screen;
  pointer-events: none;
  animation: 11s ease-in-out infinite alternate hzz;
}
```

## Implementation Decision
- Added `<i class="stage-hz" aria-hidden="true"></i>` inside `#stage .stage-stick` (`index.html`).
- Styled with exact live radial gradient, `mix-blend-mode: screen`, `z-index: 2`, and `animation: hzz 11s ease-in-out infinite alternate` (`src/styles/main.css`).
- Preserves crisp contrast on the alternating closed-eyes `stage_face` ↔ `stage_cross` LED wall without washing out black brick trusses.
- `#hall` received the separate live `htl` drifting diagonal ambient glow (`#hall::before`), avoiding duplicate haze layers.

## Verification
- `stagePinned.hzzAnim: "hzz"`, `hzzDur: "11s"` (`steps/2421`).
- `rmCheck.hzz: "none"` under `prefers-reduced-motion: reduce`.
- Visual check: `comparisons/p82-stage-pinned.png`.
