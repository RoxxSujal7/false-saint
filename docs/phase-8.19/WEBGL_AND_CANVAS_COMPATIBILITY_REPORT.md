# Phase 8.19 — WebGL2 & Canvas Compatibility Report

| Property | Chrome `159` | Firefox `155` |
|---|---|---|
| `webgl2` | `True` | `True` |
| `renderer` | `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` | `ANGLE (AMD, Radeon R9 200 Series Direct3D11 vs_5_0 ps_5_0), or similar` |
| `version` | `WebGL 2.0 (OpenGL ES 3.0 Chromium)` | `WebGL 2.0` |
| `shadingLang` | `WebGL GLSL ES 3.00 (OpenGL ES GLSL ES 3.0 Chromium)` | `WebGL GLSL ES 3.00` |
| `maxTexSize` | `16384` | `16384` |
| `maxVertexUniforms` | `4096` | `4096` |
| `maxFragUniforms` | `1024` | `1024` |
| Lazy canvases | `6 → 8` (`gl, slot-spray, turn-gl, mark-gl, stageCanvas, hdc, tixSpray, pwc`) | `6 → 8` (identical IDs) |

- Safe throwaway `16×16` probe used — zero mutations to application canvases.
- Zero shader compilation errors, zero shader warnings, zero WebGL context loss in either engine.
- Live Footer Cross headless/automated WebGL limitation remains quarantined (Local Cross works in both Chrome & Firefox).
