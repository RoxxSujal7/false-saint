# Phase 7 — Regression & Build Verification Report

## 1. Automated Checks Executed

| Check | Exact Command / Tool | Outcome |
|---|---|---|
| TypeScript strict check | `npx tsc --noEmit` | **PASS** (exit `0`, zero errors) |
| Production build | `npm run build` (`vite v6.4.6`) | **PASS** (`dist/assets/index-Dsebrv57.css 34.57 kB`, `dist/assets/index-CLMuuQFQ.js 629.99 kB`, `5.44s`; pre-existing Three.js `>500 kB` chunk notice) |
| Runtime console errors / warnings | Playwright (`http://localhost:5173/`, `1440×900`) | **PASS** (`0` errors, `0` warnings) |
| Broken images | Playwright DOM audit | **PASS** (`0` broken images across all 8 viewports) |
| Fonts loaded | `document.fonts` | **PASS** (`8 / 8`) |
| WebGL contexts | Canvas inventory (`#gl`, `#turn-gl`, `#mark-gl`, `#stageCanvas`, `#hdc`) | **PASS** (`5` WebGL + `3` 2D utility canvases; `0` added contexts) |
| 8-viewport responsive matrix | `1440×900` → `375×812` | **PASS** (`overflowX: false` on all `8/8`) |
| Menu keyboard focus management | Open `#mnb` → `Escape` | **PASS** (`menuFocusIn: true`, `menuFocusReturn: true`) |
| Audio default state | Post-gate `#snd` | **PASS** (`aria-pressed="false"`, `"Sound off"`) |
| Cinder Hall scroll sync | `#hallScroll` `0.0 → 0.3 → 0.6 → 0.9` | **PASS** (`1884 → 1974 → 1994 → NOW`) |
| Cinder Hall area click | `.htag[data-area="entrance"]` | **PASS** (`activeYear: "NOW"`, solid front gable rendered) |
| Lineup hover state | `.artist-btn` (`Okonek`) | **PASS** (`rgb(255,255,255)`, `translateX(8px)`, `time`/`play` `#fff`) |
| Timetable `NAVE` hover | `.room-nave .slot-guest-btn` (`Ilse Brandt`) | **PASS** (`#fff` + right-aligned `▶`) |

## 2. Preserved Phase 1–6 Features

- `stage_face-085e9b.webp` 4-mask shader + alternating `stage_cross-b5ca59.webp` LED film (`p7-ok-1440-stage-cross.png`).
- `VF-015` Saint→Cross morph handoff + faceted gunmetal cross + hollow orbital ring (`p7-ok-1440-turn.png`).
- Tickets clockwise scroll-driven chalk spray arc (`p7-ok-1440-tickets.png`).
- `THE MARK` photo spread & crimson sheen (`p7-ok-1440-spread.png`).
- 3-column borderless FAQ & honest concept Footer credit (`p7-ok-1440-faq.png`, `p7-ok-1440-footer.png`).

## 3. Checks Not Run

- Automated unit test runner (none configured in repo).
- Full Lighthouse / Core Web Vitals audit.
- Automated axe-core / screen-reader testing.
- Real physical iOS/Android device touch testing.
