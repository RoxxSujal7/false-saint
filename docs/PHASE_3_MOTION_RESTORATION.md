# Phase 3 — Motion Restoration

| Interaction / Animation | Trigger | Behaviour & Easing | Preserved State |
|---|---|---|---|
| Entry gate transition | Click Sound / Silence | Dual curtain slide (`translateX`/`translateY ±101%`, `0.72s cubic-bezier(0.76,0,0.24,1)`), then `display: none` | Verified |
| Header badge cycling | `2.6s` interval | Crisp instant swap cycling `False Saint`, `Cinder Hall`, `20/21 Aug 2027`, `pray louder` sticker | Verified |
| Full-screen menu + halftone preview | Click Menu / Escape | Opacity/visibility transition (`0.32s var(--e)`), red halftone preview updates on hover/focus | Verified |
| Saint scroll shift & lighting | Scroll + Hold + Bass | Smooth 3D framing Hero → right side over Creed/Lineup; hold ramps `000`–`100` (`0.65/s`), decays (`0.42/s`); real Web Audio analyser modulation | Verified |
| Word-by-word reveals | Scroll progress | Progressive `#3d3d3d` → `#fff` (`#4a2a2e` → `#fff` on Turn cross heading) lit by viewport progress (`r.top < 0.42 * vh`) | Verified |
| Artist preview & waveform player | Click artist row / controls | Synthesized Web Audio preview at exact BPM, live waveform scrub canvas (`#pwc`), prev/next/pause/close | Verified |
| Timetable day tabs & spray oval | Click Friday / Saturday | Instant room swap with procedural chalk spray-paint oval highlighting live set | Verified |
| Turn metallic cross | Scroll progress + time | Continuous yaw/pitch choreography driven by scroll progress + subtle idle sway + orbiting `FALSE SAINT` ring | Verified |
| Main-stage film | Time + scroll + bass | Continuous slow GLSL cross-dissolve, smoke currents, and gentle chromatic split (no strobes) | Verified |
| Cinder Hall camera | Scroll / milestone / pill / drag | Eased orbit angle & elevation (`0.08` lerp), horizontal pointer drag with `touch-action: pan-y` | Verified |
| Ticket countdown & form | `1s` interval / submit | Live countdown to `2027-03-01T12:00:00Z`, client validation, honest concept notice | Verified |
| FAQ accordion | Click question | Grid-row height transition (`0.28s var(--e)`) with `+` rotating `45deg` | Verified |
| Reduced motion | `prefers-reduced-motion: reduce` | Stops ambient spins, particle drift, equalizer bounce, and instant-eases camera | Implemented |
