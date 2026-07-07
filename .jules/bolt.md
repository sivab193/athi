## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2026-07-07 - Font Loading Optimization
**Learning:** Consolidating multiple Google Fonts CSS requests into a single URL by chaining `family=` parameters reduces the number of render-blocking HTTP requests and improves First Contentful Paint (FCP).
**Action:** Always check if multiple Google Font tags can be combined.
