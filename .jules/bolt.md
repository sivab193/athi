## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.
## 2026-06-27 - [Progressive Rendering]
**Learning:** In a vanilla JS app fetching multiple JSON files, waiting for all  requests to finish before rendering blocks UI updates until the slowest request completes. Tying the render function to the individual fetch  allows for progressive rendering.
**Action:** When making multiple independent fetch requests, attach processing logic directly to the promise so that work can begin as soon as each individual request completes, minimizing time-to-render.
## 2026-06-27 - [Progressive Rendering in Vanilla JS]
**Learning:** When fetching multiple independent resources using Promise.all, waiting for all to complete before rendering any of them creates an artificial bottleneck tied to the slowest network request.
**Action:** Chain rendering operations to the individual promises within the Promise.all array (e.g., `fetch().then(render)`). This enables progressive rendering, reducing Time to Interactive and improving perceived performance.
