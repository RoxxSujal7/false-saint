# Phase 8.18 — FAQ & Footer Tablet Audit (`768×1024@1x`)

- Pre-fix FAQ: `.faq-cols { max-width: 476px; }` squeezed the 2-col FAQ to `198px 198px` (`faqH=199.3px`).
- Tablet-only fix (`761–1023px`): full-width `#faq .faq-cols { max-width: 100%; padding: 0 16px; gap: 14px; }`, `#faq .faq-head, #faq .faq-list { grid-column: 1 / -1; }`, 2-col `.faq-list` (`faqH=164.0px` vs Live `180.0px`).
- Footer preserves `#foot { overflow: hidden; }` (`100svh`), crisp `WHERE / WHEN / HOUSE RULES / GO TO` columns, unclipped obsidian Cross & orbital ring, and `FALSE SAINT` wordmark.
- Live Footer Cross WebGL remains quarantined.
- Score: **`94.45% → 95.90%` (`+1.45 pp`)**.
