# Phase 8.9 — Skills & Agents Usage Report

| Capability | Status | Usage in Phase 8.9 |
|---|---|---|
| `/agy-customizations` | Installed & Read | Verified customization roots and safety rules |
| `/skill-scout` | Installed & Read | Confirmed no new external skill required |
| `/threejs-performance` (+ `references/profile.md`) | Installed & Read | Guided cold-load vs warm-frame profiling, shader/context attribution, disposal guards |
| `/zero-jank-scroll` | Installed & Read | Guided `IntersectionObserver` preload design, reduced-motion checks, layout-read audit |
| `/karpathy-guidelines` / `/gravitas` | Installed (retained) | Kept changes minimal (`2` production files), strictly evidence-driven |
| `/web-perf`, `/vercel-react-best-practices` | **EXCLUDED** | Cloudflare / React-Next specific; not applicable to Vite vanilla TS |
| `code-reviewer` (subagent) | **MOUNTED & INVOKED** | `1bb3e60f-1234-4b57-b115-9ee1126b3fa9` — caught 1 HIGH, 3 MEDIUM, 2 LOW; delta review returned **`APPROVE`** |
| `@agency-*` specialists | **NOT MOUNTED** | Not invoked (never fabricated) |
