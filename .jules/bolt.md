## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2026-06-25 - Progressive Rendering & Promise.all vs Independent Chains
**Learning:** When a UI consists of independent widget-like components fetching their own static JSON endpoints, using `Promise.all()` to orchestrate the fetch creates an artificial dependency. It forces the fastest component to wait for the slowest one before rendering, negatively impacting Time to First Meaningful Paint (FMP). Independent `.then().catch()` chains are preferable for progressive rendering.
**Action:** Avoid `Promise.all()` for fetching independent UI sections' data unless atomic data consistency is strictly required. Prioritize progressive rendering.
