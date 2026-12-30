# Phase 8.2 — AM-29 Original 3D, Glitch & Shimmer Motion Report

Every one of the 7 `AM-29` animations extracted from `https://falsesaint.space/` (`steps/2389`) is now **implemented on its exact reference equivalent and verified in Playwright** (`steps/2421` + post-fix re-test).

| Keyframe | Live Target | Local Target | Exact Spec Implemented | Browser Verification |
|---|---|---|---|---|
| **`mxs`** | `#menu .mxa` | `#menu .mxr > .mxa` (5 extruded `CROSS_PATH` mask layers, `translateZ(-16px..0)`) | `rotateY(-34deg → 34deg)`, `7s ease-in-out infinite alternate`, `preserve-3d` + hover `--mr` tilt | `mxaChildren: 5`, `mxsAnim: "mxs"`, `mxsDur: "7s"`, `fcMask` valid, **rendered visibly in `p82-menu-cross-3d.png`** |
| **`svg1`** | `.hmb .k3 .sv` | `.cycle-item.ci-hall` (`"Cinder Hall"` in Gate & Header badges) | Metallic silver gradient (`260% 100%`), `background-clip: text`, `5.2s cubic-bezier(0.5,0,0.3,1) infinite` | `svg1Anim: "svg1"`, `svg1Dur: "5.2s"` |
| **`mgl`** | `#menu .mph img.on` | `#menuPreviewImg.gl1` (alternates on link hover/focus swap) | Multi-step `clip-path` + `translateX(-7%..6%)`, `0.34s steps(1) 1 both` | `imgCls: "gl1"`, `imgAnim: "mgl"` |
| **`mgl2`** | `#menu .mph img.on` | `#menuPreviewImg.gl2` (alternates on link hover/focus swap) | Sharp `clip-path: inset(30% 0 34%)` + `translateX(-3%)`, `0.22s steps(1) 1 both` | `imgCls: "gl2"`, `imgAnim: "mgl2"` |
| **`smsh`** | `.smk:hover .f1 .smh` | `#phoneSticker:hover .f1 .smh` | Diagonal white specular sheen sweep, `1.1s ease-in-out 1` | `smshAnim: "smsh"` |
| **`smsa`** | `.smk.drawn .f1 .smh` | `#phoneSticker.drawn .f1 .smh` | Periodic ambient sheen (`78%..100%`), `5.2s ease-in-out infinite` | `smsaAnim: "smsa"` |
| **`gplt`** | `.gx-gs .gsp .logo .gpl` | `#gateBadge .cycle-badge` (inside `perspective: 520px`) | `translateZ(-22px) rotateX(0→90→0deg)`, `9s cubic-bezier(0.3,1.2,0.5,1) infinite` | `gpltAnim: "gplt"`, `gpltDur: "9s"` |

## Bug Caught & Fixed During Visual QA
Initial `#mxa` inline HTML string nested double quotes inside `style="... mask-image: url(\"...\");"`, causing `getComputedStyle(fc).maskImage` to collapse to `url("")`. Switched to safe DOM API assignment (`layer.style.setProperty('mask-image', maskUrl)`), immediately producing the razor-sharp rotating metallic silver cross seen in `comparisons/p82-menu-cross-3d.png`.
