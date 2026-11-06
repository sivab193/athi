## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2026-06-26 - Decoupling rendering from Promise.all
**Learning:** Using `Promise.all` as a global barrier to wait for multiple independent data sources (like JSON files) before rendering any UI is an anti-pattern. This causes the fastest requests (e.g., above-the-fold content) to wait for the slowest ones, degrading perceived performance.
**Action:** Instead of awaiting a single `Promise.all` array of fetch requests and rendering them sequentially, attach the specific render function directly to each fetch promise via `.then()`. This allows each UI component to paint as soon as its data arrives.
