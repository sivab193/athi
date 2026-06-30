## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2024-06-30 - Unblocking Client-Side Rendering
**Learning:** Client-side rendering in this app was bottlenecked because all JSON requests were grouped in a `Promise.all` block. This meant that above-the-fold content (like hero badges) wouldn't render until the slowest JSON file (like `about.json`) finished downloading.
**Action:** Decouple fetch and render operations. Chain `.then()` directly to individual `fetch` calls so that fast requests can render immediately without waiting for slower requests. Use `Promise.all` to wait for all to finish if needed for post-render DOM operations.
