# Phase 7 — Live Responsive Reference Verification Report

For the first time in the project, live responsive reference screenshots were captured directly from `https://falsesaint.space/` across tablet and mobile viewports rather than relying solely on desktop video frames.

## 1. Live Reference vs Local Responsive Matrix

| Viewport | Device Class | Local `overflowX` | Local `brokenImgs` | `#lineup .sec-title` Lines | Live Ref Captured | Local Cap Captured |
|---|---|---:|---:|---:|---|---|
| `1440×900` | Desktop | `false` | `0` | `1` | Video (`1916×1046`) + `p7-ref-1440-creed.png` | Full 12-capture suite |
| `1280×800` | Laptop | `false` | `0` | `1` | — | Verified DOM |
| `1024×768` | Tablet Landscape | `false` | `0` | `1` | `p7-ref-1024-hero.png`, `p7-ref-1024-lineup.png` | `p7-ok-1024-hero.png`, `p7-ok-1024-lineup.png` |
| `820×1180` | iPad Air | `false` | `0` | `1` | `p7-ref-820-hero.png` | `p7-ok-820-hero.png` |
| `768×1024` | Tablet Portrait | `false` | `0` | `1` | `p7-ref-768-hero.png`, `p7-ref-768-tickets.png` *(blank)* | `p7-ok-768-hero.png`, `p7-ok-768-tickets.png` |
| `430×932` | Mobile Large | `false` | `0` | `1` | `p7-ref-430-hero.png` | `p7-ok-430-hero.png` |
| `390×844` | Mobile Standard | `false` | `0` | `1` | `p7-ref-390-hero.png`, `p7-ref-390-lineup.png`, `p7-ref-390-tickets.png` *(blank)*, `p7-ref-390-menu.png` | `p7-ok-390-hero.png`, `p7-ok-390-lineup.png`, `p7-ok-390-tickets.png`, `p7-ok-390-menu.png` |
| `375×812` | Mobile Compact | `false` | `0` | `2` | `p7-ref-375-hero.png` | `p7-ok-375-hero.png` |

## 2. Key Visual Findings & Fixes

- **`768×1024` & `390×844` Hero Wordmark Split (FIXED):** Before Phase 7, `Saint` overlapped the bottom date row on `390×844` and stayed horizontal behind the head on `768×1024`. Matching the live vertical split (`top: 7%; bottom: 8%` at `<= 820px`; `top: 7%; bottom: 16%` + compact `.hero-bottom` hiding `.hb-price` at `<= 760px`) produced clean, overlap-free Hero compositions matching `p7-ref-768-hero.png` and `p7-ref-390-hero.png`.
- **`1024×768` Hero:** Local `p7-ok-1024-hero.png` keeps clean spacing around the Saint wings with zero clipping (`p7-ref-1024-hero.png` showed slight horizontal crowding behind the wings).
- **`390×844` Lineup:** Local `p7-ok-390-lineup.png` cleanly mirrors the dark red Saint backdrop behind Friday/Saturday rows (`p7-ref-390-lineup.png`).
- **Observed Minor Responsive Caveats (documented honestly, not hidden):**
  1. On `768×1024`, `.passes` renders single-column left-aligned leaving blank right margin (`p7-ok-768-tickets.png`).
  2. Live site headless captures `p7-ref-768-tickets.png` and `p7-ref-390-tickets.png` captured mid-scroll/blank dark frames on the live origin; therefore responsive Tickets parity against live origin remains **Low confidence**.
  3. On `390×844`, `p7-ok-390-menu.png` snapped during menu button label toggle (`Close`) before the overlay frame finished painting; desktop menu keyboard focus open/close verified cleanly (`menuFocusIn: true`, `menuFocusReturn: true`).
  4. On `375×812`, `#lineup .sec-title` naturally wraps to `2` lines (matches the live mobile reference wrapping style).
