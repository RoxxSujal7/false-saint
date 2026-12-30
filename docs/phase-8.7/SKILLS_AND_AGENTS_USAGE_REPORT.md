# Phase 8.7 — Skills & Custom Agents Usage Report

Honest accounting separating mounted runtime `<subagents>` / `<skills>` from disk-installed skills (`28` global + `1` builtin `agy-customizations` verified on disk):

## Skills
| Skill Group | On Disk | Status in Phase 8.7 |
|---|---|---|
| `agy-customizations` | Builtin | Read directly in session; confirmed `~/.gemini/config/skills/` discovery |
| `threejs-geometry`, `threejs-materials`, `threejs-performance`, `threejs-testing`, `threejs-animation`, `threejs-lighting`, `threejs-shaders`, `3d-website-builder` | Global | Verified on disk; prior `SKILL.md` reads preserved for r172-safe reuse, draw/tri checks, and AMD D3D11 backend reporting |
| `zero-jank-scroll`, `cinematic-scroll-websites`, `review-animations`, `improve-animations`, `motionsites-web-builder` | Global | Verified on disk; applied sticky dwell (`#stage 350vh`), `isMobTurn` cached resize read, and reversible plateau seam (`improve-animations` read-only) |
| `browser-qa`, `replica-recon`, `replica-diff`, `replica-test`, `e2e-testing`, `web-design-guidelines`, `impeccable`, `production-audit`, `ai-regression-testing`, `karpathy-guidelines`, `gravitas`, `ponytail`, `git-workflow`, `skill-scout`, `agent-self-evaluation` | Global | Verified on disk; excluded from active `<skills>` token budget — applied directly via minimal diffs, Live/Local sweeps, and strict evidence rules |

## Custom Agents
- **`@agency-*` custom agents:** **NOT mounted** in this runtime's `<subagents>` declaration (`0` fabricated invocations).
- **Mounted subagent genuinely invoked:** **`code-reviewer`** (`adc73122-5815-42a3-adc1-ed7c97735905`) — read-only Phase 8.7 diff review returning `0` CRITICAL, `0` HIGH, `1` MEDIUM (`isMobTurn` forced layout read in `rAF` — **FIXED!**), `4` LOW notes (`3` fixed, `1` noted).
