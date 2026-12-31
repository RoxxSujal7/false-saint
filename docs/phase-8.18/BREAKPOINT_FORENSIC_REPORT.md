# Phase 8.18 — Breakpoint Transition Forensic Report

## Exact Pre-Fix Live vs Local Breakpoint Matrix
| Key | Live docSH | Pre Local docSH | Live luOv/luH | Pre Local luOv/luH | Live spGH | Pre Local spGH | Live tixH | Pre Local tixH | Live faqH | Pre Local faqH |
|---|---:|---:|---|---|---:|---:|---:|---:|---:|---:|
| `b_759` | `21333` | `18134` | `False` / `1577.9` | `False` / `1550.9` | `860.9` | `1827.5` | `1660.0` | `1722.9` | `288.0` | `332.0` |
| `b_760` | `21334` | `18137` | `False` / `1577.9` | `False` / `1550.9` | `862.0` | `1829.8` | `1660.0` | `1722.9` | `288.0` | `332.0` |
| `b_761` | `20190` | `18582` | `False` / `1113.5` | `True` / `1905.3` | `1879.9` | `1219.6` | `1329.9` | `1722.9` | `180.0` | `199.3` |
| `t_768x1024` | `20222` | `18565` | `False` / `1124.7` | `True` / `1905.3` | `1894.3` | `1202.9` | `1330.0` | `1722.9` | `180.0` | `199.3` |
| `t_800x1180` | `22374` | `20177` | `False` / `1159.2` | `True` / `1905.3` | `1960.4` | `1239.1` | `1330.5` | `1722.9` | `180.0` | `199.3` |
| `t_834x1112` | `21581` | `19528` | `False` / `1167.5` | `True` / `1905.3` | `2008.2` | `1277.5` | `1331.0` | `1722.9` | `180.0` | `199.3` |
| `t_912x1368` | `25251` | `22313` | `False` / `1245.0` | `True` / `1905.3` | `2169.3` | `1365.8` | `1341.9` | `1735.6` | `180.0` | `199.3` |
| `t_960x1200` | `23253` | `20568` | `False` / `1255.1` | `True` / `1905.3` | `2267.1` | `1420.0` | `1354.2` | `1750.6` | `180.0` | `199.3` |
| `b_1022` | `17034` | `16257` | `False` / `1218.4` | `True` / `1905.3` | `2390.8` | `1465.5` | `1374.2` | `1776.0` | `180.0` | `199.3` |
| `t_1023x768` | `17037` | `16259` | `False` / `1218.6` | `True` / `1905.3` | `2392.7` | `1466.7` | `1374.5` | `1776.3` | `180.0` | `199.3` |
| `t_1024x768` | `15215` | `16472` | `False` / `1218.8` | `False` / `1598.7` | `1353.2` | `1445.2` | `701.0` | `764.0` | `180.0` | `164.0` |
| `l_1180x820` | `16432` | `17338` | `False` / `1328.2` | `False` / `1605.7` | `1544.4` | `1628.8` | `704.2` | `764.0` | `180.0` | `164.0` |

## Critical Boundaries Verified
1. **`759px → 760px → 761px` (Mobile ↔ Tablet cutover):**
   - Both Live and Local switch identically at `760px → 761px` (`#spread .spread-strip`: `flex → contents`, `#creed`: `170vh → 240vh`, `#tickets .passes`: `1 → 2` columns, `#nights2 .tt-grid`: `1 → 2` columns, `#faq .faq-list`: `1 → 2` columns).
   - Post-fix `760×1024`: `luTrack5 = null` (expected 4-column mobile `.artist-btn` grid; sanitized from `NaN` to RFC 8259 `null`), `spGH = 1811px`, `tixH = 1722.9px`, `faqH = 332px`, `ov = false`.
   - Post-fix `761×1024`: `luTrack5 = 80px`, `luOv = false`, `spGH = 1935.9px`, `tixH = 1135.3px`, `faqH = 164px`, `ttH = 440px`, `ov = false`.
2. **`820px → 821px` (Hero vertical ↔ horizontal wordmark cutover):**
   - Matches `src/visuals/saintStage.ts:875,942` (`w <= 820`) identically.
   - `761–820px` override uses `top: max(9.5%, 76px); bottom: max(10%, 92px); font-size: clamp(112px, 22vw, 184px);`.
3. **`1022px → 1023px → 1024px` (Tablet ↔ Desktop cutover):**
   - Post-fix `1023×768`: `tixColCount = 2` (`1170.9px`), `luTrack5 = 80px`, `ttH = 440px`, `ttTrack1 = 77.7px >= maxTime 72.6px`, `spGap = 56px 14.322px`, `ov = false`.
   - Post-fix `1024×768`: `tixColCount = 3` (`764px`), `luTrack5 = 92px`, `ttH = 635px`, `ttTrack1 = 146px`, `spGap = 96px 22px`, `sp-wall AR = 1.52`, `ov = false`.

## Post-Fix Responsive Matrix (`759–1180px`)
| Viewport | Ov | docSH | luOv | luMaxH | t5 | ttH | ttOv | t1 / maxTime | spGH | smk (rx, ry) | tixH | faqH |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|
| `759x1024` | `False` | `18116` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1808.8px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `760x1024` | `False` | `18118` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1811px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `761x1024` | `False` | `17859` | `False` | `35px` | `80px` | `440px` | `False` | `70 / 54px` | `1935.9px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `768x1024` | `False` | `17878` | `False` | `35.3px` | `80px` | `440px` | `False` | `70 / 54.5px` | `1951.2px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `800x1180` | `False` | `19513` | `False` | `36.8px` | `80px` | `440px` | `False` | `70 / 56.8px` | `1996.6px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `834x1112` | `False` | `18917` | `False` | `38.4px` | `80px` | `440px` | `False` | `70 / 59.2px` | `2071px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `912x1368` | `False` | `21815` | `False` | `41.9px` | `80px` | `440px` | `False` | `70 / 64.7px` | `2241.8px` | `(0.48, 0.355)` | `1143.8px` | `164px` |
| `960x1200` | `False` | `20138` | `False` | `44.2px` | `80px` | `440px` | `False` | `73 / 68.2px` | `2346.8px` | `(0.48, 0.355)` | `1153.8px` | `164px` |
| `1022x768` | `False` | `15909` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.5px` | `2482.5px` | `(0.48, 0.355)` | `1170.7px` | `164px` |
| `1023x768` | `False` | `15912` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.6px` | `2484.6px` | `(0.48, 0.355)` | `1170.9px` | `164px` |
| `1024x768` | `False` | `16467` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 86.3px` | `1428.2px` | `(0.48, 0.355)` | `764px` | `175.8px` |
| `1180x820` | `False` | `17321` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 99.5px` | `1611.8px` | `(0.48, 0.355)` | `764px` | `164px` |
