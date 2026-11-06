## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2024-05-18 - TTI blocked by data fetching
**Learning:** Static UI component initialization can be delayed and degrade Time to Interactive (TTI) if event listeners are bound *after* awaiting dynamic content fetches, even if the content isn't strictly necessary for the static UI to function.
**Action:** Always bind static UI event listeners synchronously or before awaiting network requests. Start network requests as early as possible in module evaluation to reduce waterfall.
