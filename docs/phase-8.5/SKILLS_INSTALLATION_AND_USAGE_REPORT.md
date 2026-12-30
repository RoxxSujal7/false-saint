# Phase 8.5 — Skills Installation & Usage Report

All three candidate repositories were cloned OUTSIDE False Saint (`C:\Users\sujal\AppData\Local\Temp\`), checked out to their exact pinned SHAs, and inspected before installation.

| Repository | Pinned SHA (Verified) | License | Decision | Global Destination / Count |
|---|---|---|---|---|
| `harshavarma02/zero-jank-scroll-agent-skill` | `6ffc62a844a3d5146d63cdce1a782114c30abed8` | MIT | **INSTALLED** | `C:\Users\sujal\.gemini\config\skills\zero-jank-scroll\` (`7` files incl. `LICENSE`) |
| `cesartevisual/threejs-skills` | `5cfa51613fe0182dcca3a9369eb87ea51c4918a0` | MIT | **INSTALLED (7 selected only)** | `threejs-geometry` (`3`), `threejs-animation` (`2`), `threejs-lighting` (`2`), `threejs-materials` (`2`), `threejs-performance` (`3`), `threejs-shaders` (`2`), `threejs-testing` (`2`) — MIT `LICENSE` preserved in each |
| `gabros20/scroll-animation-skill` | `bc9f0fa815769e4f62b0fc6adc53d3c2d4b53a05` | MIT | **SKIPPED (Not installed)** | Custom-element vanilla pack (`motion-*`, `core/ticker.js`, optional GSAP/Lenis, `OffscreenCanvas` workers) would duplicate/compete with `cinematic-scroll-websites` + `zero-jank-scroll` + False Saint's existing animation loop |

## Unselected `threejs-skills` Explicitly Excluded
`threejs-r3f`, `threejs-webgpu`, `threejs-xr`, `threejs-physics`, `threejs-audio`, and all unrelated/generic renderer skills were NOT installed.

## `zero-jank-scroll` Static Audit Output (`audit-scroll-source.mjs src --json`)
- Scanned `11` source files under `src/`.
- Signals: `intersectionObserverDetected: true`, `reducedMotionDetected: true`.
- Key findings reviewed:
  - `hardcoded-scroll-track` (`main.css:1808` — `#turn: 320vh`): **Intentionally preserved** (matches Live `3347px == 320vh`).
  - `smooth-scroll-css` (`main.css:95`): Verified overridden by `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }` at `main.css:3541`.
  - `layout-property-transition` (`main.css:2409` — `.hall-timeline::after` transitioning `height`): Absolute-positioned `3px` bar (zero sibling reflow; documented as acceptable).
  - `global-scroll-listener` (`main.ts:1153`): Passive cursor-sync listener, cleaned up on `pagehide`.
  - `layout-read` (`main.ts`, `sprayMarks.ts`): Coalesced inside single `rAF` loop / `ResizeObserver`.

## Session Discovery vs Direct Disk Reading
Newly installed skills require a session reload to mount in `<skills>`. All 8 newly installed skills were read directly from disk and applied honestly (no fabricated slash invocations).
