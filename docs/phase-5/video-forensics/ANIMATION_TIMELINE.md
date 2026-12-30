# Animation Timeline — Verified Motion Drivers

| Element | Trigger Type | Reference Timing / Frames | Direction & Characteristics |
|---|---|---|---|
| Gate split doors | Click (`#gs` / `#gq`) | `f0130–f0139` (`~0.72s`) | Left slides `-101%`, right slides `+101%`; badge fades out. |
| Hero `"pray louder"` graffiti | Time / entry | `f0168–f0300` (`~4.4s` slow draw in recording) | Smooth left-to-right brush reveal over chest graffiti with subtle white bloom. |
| Hero wordmark glitch slice | Periodic / ambient | `f0288`, `f0312`, `f0336`, `f0408`, `f0456`, `f0528` | Brief horizontal micro-slice chromatic jitter on individual letters & crown. |
| Creed word reveal | Scroll-driven | `f0675–f0885` | Progressive `#3d3d3d → #fff` word illumination synced to sticky `#creed`. |
| Creed Saint entrance | Scroll-driven | `f0720–f0780` | Bottom-right Saint rises through horizontal scanline curtain reveal. |
| Creed red seal | Time-driven | Continuous | Slow steady clockwise rotation (`~22s/rev`). |
| Lineup hover focus | Interaction | `f0984`, `f0990`, `f1050` | Hovered row snaps `#fff` + bright metadata; sibling rows dim (`~0.25–0.30`). |
| Turn horizontal curtain | Scroll-driven | `f1410–f1545` | Dark crimson aperture opens vertically across center (`clip-path: inset(...)`) with crimson edge glow line. |
| Turn Saint → Cross morph | Scroll-driven | `f1435–f1485` | Horizontal slice-displacement glitch rips Saint bust upward into faceted metallic Cross. |
| Turn orbital text ring | Scroll + time | `f1485–f1545` | Hollow etched `FALSE SAINT` ring fades in tilted around upper crossbar and slowly orbits. |
| Main Stage LED alternation | Time-driven | `f1800–f2016` (`~4–5s` face / `~2.5s` cross) | Slow breathing stone face alternates with rotating metallic cross spritesheet (`stage_cross-b5ca59.webp`) via horizontal block-glitch band transition (`f2016`). |
| Cinder Hall timeline & camera | Scroll-driven + drag | `f2085–f2250` | Wireframe draws in, orbits smoothly through `1884` → `1974` (Crypt dashed) → `1994` (red courtyard/floor plane) → `NOW` (3/4 front-gable close-up w/ red windows & glowing doorway). |
| Tickets spray arc | Scroll-driven | `f2280–f2295` | White chalk-spray oval over `SECOND RELEASE` draws smoothly clockwise around the title. |
| Menu overlay open & hover | Interaction | `f2490–f2640` | Crisp wipe/fade open; hovering keeps active `#fff` + red square `→` badge, dims inactive `#555`, swaps bold red halftone preview. |
| Audio-reactive glow/bass | Audio (`AudioContext`) | Continuous when unmuted | Drives equalizer bars, subtle Saint/Cross lighting pulse, and Hall accent opacity. |
