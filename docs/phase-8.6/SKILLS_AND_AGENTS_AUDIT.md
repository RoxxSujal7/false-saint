# Phase 8.6 — Skills & Custom Agents Audit

Honest accounting distinguishing mounted `<skills>` instructions read directly from disk vs unavailable custom agents (zero fabricated invocations).

| Skill / Agent | Source | How Applied in Phase 8.6 |
|---|---|---|
| `threejs-geometry` | Disk (`SKILL.md` read directly) | Merged 24 extruded glyphs into 1 multi-material `BufferGeometry`, analytical cylinder-normal rotation, CCW/CW winding check |
| `threejs-materials` | Disk (`SKILL.md` read directly) | Dual `MeshPhysicalMaterial` (`[frontMat, sideMat]`), `transparent` toggled off at `opacity >= 0.995`, r172-safe APIs |
| `threejs-performance` | Disk (`SKILL.md` read directly) | Draw-call (`6–9/frame`), triangle (`22.9k–45.9k/frame`), and 5-cycle heap leak check (`0.00 MB` drift) |
| `threejs-testing` | Disk (`SKILL.md` read directly) | Explicit WebGL2 backend logging (`SwiftShader` vs `AMD Radeon D3D11`), deterministic `sectionProgress = 0.56` + oblique captures |
| `zero-jank-scroll` | Disk (`SKILL.md` + `audit-scroll-source.mjs`) | Ran live scroll source audit (`12` files, `IO + reduced-motion` verified) |
| `karpathy-guidelines` / `gravitas` | Global rules / workflow discipline | Minimal surgical diffs, no speculative Hero mesh rewrite, honest SwiftShader/AMD/mesh disclosures |
| `@agency-*` custom agents | Not invoked | Zero fabricated subagent calls |
