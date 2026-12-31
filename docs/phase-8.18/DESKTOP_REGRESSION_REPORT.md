# Phase 8.18 — Desktop Regression Report (5 Controls)

Zero desktop rules modified (`src/styles/main.css` edits sit strictly inside `@media (min-width: 761px) and (max-width: 820px)` and `@media (min-width: 761px) and (max-width: 1023px)`).

| Viewport | Ov | docSH | spGW | sp-wall AR | sp-floor mt | sp-hands crop | tixCols | ttGap | footOv |
|---|---:|---:|---:|---:|---:|---|---:|---|---|
| `1920x1080` | `False` | `21497` | `1853` | `1.52` | `279.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1916x1046` | `False` | `21051` | `1849` | `1.52` | `278.594px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1440x900` | `False` | `18707` | `1373` | `1.52` | `204.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1280x720` | `False` | `16147` | `1213` | `1.52` | `179.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1024x768` | `False` | `16467` | `957` | `1.52` | `139.219px` | `50% 60%` | `3` | `4px` | `hidden` |

- Note: `spGW=1849px` at `1916×1046` in headed Windows Chrome reflects the `15px` classic scrollbar (`1916 - 15 - 52 = 1849`), NOT a CSS regression.
- All protected invariants (`sp-wall=1.52`, `sp-floor mt=62.5%`, `sp-hands 50% 60%`, `tixCols=3`, `ttGap=4px`, `#foot overflow: hidden`, `#creed 240vh`, `#turn 320vh`, `#stage 350vh`) verified intact.
