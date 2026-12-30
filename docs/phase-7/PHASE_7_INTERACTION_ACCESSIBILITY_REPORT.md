# Phase 7 — Interaction & Accessibility Report

## 1. Interactive Flow Verification (`http://localhost:5173/`)

| Interaction | Expected | Verified Result | Status |
|---|---|---|---|
| Opening Gate dismiss (`#gq`) | Smooth curtain exit, enters site muted | Entered cleanly; `#snd` `aria-pressed="false"`, `"Sound off"` | PASS |
| Lineup row hover (`Okonek`) | Pure `#fff` text + subtle `translateX(8px)` + dim siblings | `hover: true`, `name: rgb(255,255,255)`, `time: rgb(255,255,255)`, `play: rgb(255,255,255)`, `tx: matrix(1,0,0,1,8,0)` | PASS |
| Timetable `NAVE` guest hover (`Ilse Brandt`) | Pure `#fff` time/name + right-aligned white `▶` | Verified visually in `p7-ok-1440-timetable-hover.png` | PASS |
| Cinder Hall scroll progression | `1884 → 1974 → 1994 → NOW` syncs DOM + 3D camera/occlusion | `frac 0.0→1884`, `0.3→1974`, `0.6→1994`, `0.9→NOW` (`["Nave","Crypt","Courtyard","Entrance"]`) | PASS |
| Cinder Hall `.htag` buttons | Clicking `Entrance` jumps directly to `NOW` view | `afterClickYear: "NOW"`, solid front-gable rendered | PASS |
| Full-screen Menu focus management | Open focuses link inside `#menu`; `Escape` restores focus to `#mnb` | `menuFocusIn: true`, `menuFocusReturn: true` | PASS |
| Accessible `.htag` pills & concept Footer credit | Preserved per design/accessibility guidelines | Preserved in `#hall` and `footer` | PASS |

## 2. Minor UX Observation

- Jumping programmatically via `window.scrollTo` straight from a hovered `[data-cur="Play"]` Lineup row to `#hallScroll` without moving the pointer left the custom red `PLAY` cursor pill visible until the next `pointermove` event (visual only in scripted jump captures; moving the pointer immediately clears it). Recorded honestly for optional future polish (clearing cursor pill on `scroll` listener).

## 3. Accessibility Summary

- **Keyboard:** Menu open moves focus inside `#menu`, `Escape` closes and returns focus to `#mnb`.
- **Contrast & Semantics:** Preserved `.htag` focusable buttons, `aria-pressed` on sound toggle, honest form status message, semantic headings.
- **Reduced Motion:** `reducedMotionQuery.matches` checks remain intact across `tixArc`, `hallWireframe` easing (`ease = reducedMotion ? 1 : 0.1`), and smooth links.
- **Honest Note:** No full automated axe/WAVE audit or screen-reader session was executed in Phase 7.
