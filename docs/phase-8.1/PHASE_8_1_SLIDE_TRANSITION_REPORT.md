# Phase 8.1 — Slide & Overlay Transition Report

## 1. Full-Screen `#menu` Overlay Wipe & Link Stagger
- **Closed state:** `opacity: 0; visibility: hidden; pointer-events: none; clip-path: inset(0 0 100% 0);` with `inert` and `aria-hidden="true"`.
- **Open transition:** `clip-path: inset(0 0 0 0)` over `0.52s cubic-bezier(0.7, 0, 0.15, 1)` + `opacity 0.12s ease`, `visibility 0s linear 0s` (matches live `#menu.op` wipe curve).
- **Close transition:** `clip-path 0.42s cubic-bezier(0.7, 0, 0.15, 1)`, `visibility 0s linear 0.42s`.
- **Link stagger (`.menu-nav a`):** `transform: translateY(32px) → 0`, `opacity: 0 → 1`, delay `calc(0.10s + var(--i, 0) * 55ms)`:
  - Measured in Playwright (`steps/2291`): `["0.1s, 0.1s, 0s", "0.155s, 0.155s, 0s", "0.21s, 0.21s, 0s", "0.265s, 0.265s, 0s", "0.32s, 0.32s, 0s"]`.
  - Active animations mid-open: `menuAnims: ["clip-path", "opacity"]`, `link0Anims: ["opacity", "transform"]`.
  - Settled: `clipPath: "inset(0px)"`, `opacity: "1"`, all 5 links `opacity: "1"`, focus moved to `a[href="#lineup"]`.
  - `Escape` close: `openClass: false`, `mnbLabel: "Menu"`, focus returned cleanly to `#mnb`.

## 2. Sticky Footer Curtain Peel (`#tickets` → `#faq` → `#foot`)
- `#tickets` and `#faq` sit on `position: relative; z-index: 2; background: #000;`.
- `#foot` sits on `position: sticky; bottom: 0; z-index: 0; min-height: 100svh; padding: 108px var(--pad) 24px;`.
- **Visibility gating fix:** Hidden (`visibility: hidden; pointer-events: none;`) everywhere above `#faq` (`sy = 0`, `#creed`, `#lineup`, `#nights2`, `#spread`, `#tickets`). Toggled `.vis` when `faqSecEl.getBoundingClientRect().top < vh + 180`.
- **Bottom scroll check (`p81m-footer-100svh.png`):**
  - `footH: 1046px` (exact match to live `1046px`).
  - `faqBottom: -50px` (completely above viewport; **zero** overlap between FAQ items and the fixed header).
  - `footVisClass: true`, `footVis: "visible"`.

## 3. Opening Gate Split & `#turn` Curtain (Preserved)
- Opening Gate (`#gate`): 50/50 split door slide-out with `transitionend` listener + `820ms` fallback guard.
- `#turn` (`320vh` / `3347px`): horizontal crimson curtain (`--turn-seam: 100% → 14% → 24% → 68%`) remains completely intact.

## 4. `prefers-reduced-motion: reduce`
- Confirmed in Playwright (`steps/2281`): `#menu` opens with `clip-path: none`, `opacity: 1`, `linkDelays: ["0s",...]`; `#foot` reverts to `position: relative; visibility: visible; pointer-events: auto;`.
