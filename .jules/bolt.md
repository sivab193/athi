## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2026-06-29 - Avoid Promise.all() for Initializing Disjoint Data Sources
**Learning:** For static sites using dynamic JSON files to populate above-the-fold content, using `Promise.all()` over multiple disjoint requests unnecessarily delays the initial render (including LCP elements) until the slowest request finishes.
**Action:** Decouple data fetching to resolve independently so priority sections like Hero load immediately without waiting for slower auxiliary endpoints.
