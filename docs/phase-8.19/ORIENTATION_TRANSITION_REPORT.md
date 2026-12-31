# Phase 8.19 — Orientation & Resize Transition Report

## 13 Isolated Orientation Scenarios (`scrollY = 0` enforced)
| Scenario | Viewport | Ov | scrollY | docSH | hwm | clrTop | clrBot | luOv | strip | tixCols |
|---|---|---:|---:|---:|---|---:|---:|---:|---|---:|
| `sm_mob_port` | `360×800` | `False` | `0` | `15272` | `column` | `2px` | `49.7px` | `False` | `flex` | `1` |
| `std_mob_port` | `390×844` | `False` | `0` | `15657` | `column` | `2px` | `55.6px` | `False` | `flex` | `1` |
| `lg_mob_port` | `430×932` | `False` | `0` | `16540` | `column` | `2px` | `67.5px` | `False` | `flex` | `1` |
| `mob_land` | `844×390` | `False` | `0` | `11855` | `row` | `169.2px` | `170.7px` | `False` | `contents` | `2` |
| `lg_mob_land` | `932×430` | `False` | `0` | `12471` | `row` | `162px` | `163.8px` | `False` | `contents` | `2` |
| `tab_port_768` | `768×1024` | `False` | `0` | `17878` | `column` | `25.3px` | `29.2px` | `False` | `contents` | `2` |
| `tab_port_834` | `834×1112` | `False` | `0` | `18917` | `row` | `416px` | `417.5px` | `False` | `contents` | `2` |
| `tab_port_912` | `912×1368` | `False` | `0` | `21815` | `row` | `537.6px` | `539.4px` | `False` | `contents` | `2` |
| `tab_land_1024` | `1024×768` | `False` | `0` | `16467` | `row` | `228.5px` | `230.6px` | `False` | `contents` | `3` |
| `tab_land_1180` | `1180×820` | `False` | `0` | `17321` | `row` | `241.8px` | `238.3px` | `False` | `contents` | `3` |
| `short_desk_1280x620` | `1280×620` | `False` | `0` | `14917` | `row` | `133.6px` | `125.8px` | `False` | `contents` | `3` |
| `std_desk_1440` | `1440×900` | `False` | `0` | `18707` | `row` | `260.6px` | `245.8px` | `False` | `contents` | `3` |
| `full_desk_1916` | `1916×1046` | `False` | `0` | `21051` | `row` | `302.5px` | `287.7px` | `False` | `contents` | `3` |

## Live Stateful Resize & Rotation Checks
- **Mobile Portrait (`390×844`) → Landscape (`844×390`) → Portrait (`390×844`):** `exactRestore = True` (exact `docSH` & `stripDisp` restored!).
- **Spread Strip Scrolled (`scrollLeft = 301`) → Tablet (`768×1024`) → Mobile (`390×844`):** `tabDisp = 'contents'`, `backMob = {disp: 'flex', ov: false}`.
- **Stateful Controls Surviving Resize:** `{'menuStillOpenNoOv': True, 'lineupStillActive': True, 'tab2StillSelected': 'true', 'faqStillExpanded': 'true'}` — ALL PASS!
