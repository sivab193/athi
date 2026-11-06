## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.

## 2026-07-05 - Avoid Promise.all Bottlenecks in Data Fetching
**Learning:** Using `Promise.all` to fetch data for multiple independent UI components creates a bottleneck where the fastest component to render must wait for the slowest data request to finish. For static/progressive sites, this significantly delays the Time to First Meaningful Paint.
**Action:** Always load independent data requirements separately and use `.then().catch()` chains to enable progressive rendering of UI sections as soon as their respective data arrives. Ensure static UI elements are initialized before network calls.
