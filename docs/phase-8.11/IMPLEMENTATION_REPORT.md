# Phase 8.11 — Implementation Report

## Minimal Surgical Change
- **File Modified:** `src/main.ts` (`lines 1343-1351` inside `boot() -> onVisibilityChange`)
- **Lines Changed:** `+6 / -2` (1 logical call added: `markHallRailDirty();` when `!pageHidden`).

```diff
   const onVisibilityChange = () => {
     pageHidden = document.hidden;
-    if (pageHidden) stopLoop();
-    else startLoop();
+    if (pageHidden) {
+      stopLoop();
+    } else {
+      markHallRailDirty();
+      startLoop();
+    }
   };
```

## Build & Verification
- `npx tsc --noEmit`: exit `0`
- `npm run build` (`vite build`): `3.46s`, output bundle `dist/assets/index-U554Rbtx.js` (`597,776` bytes; gzip `155.74 kB`), `dist/assets/index-Dw55UmH7.css` (`48,047` bytes)
- `git diff --check`: exit `0`
- Post-fix `hall_rail_after_fix.json`: `0 px` drift across `0->2_forward`, `2->0_reverse`, `0->3_jump`.
- Post-fix `p811_regression.json`: `0` console / `0` page / `0` network errors; `6 → 8` canvases; `8/8` fonts; `scrollHeight = 21,161 px`; `stageDwell = 2,615 px`; `0/9` viewport overflows.
