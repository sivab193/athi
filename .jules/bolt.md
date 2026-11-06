## 2026-06-25 - LCP Optimization for Static Sites
**Learning:** For static sites with prominent hero images that act as the LCP element, explicitly adding `fetchpriority="high"` to the `<img>` tag is a crucial optimization because modern browsers don't always naturally prioritize images loaded inside deeply nested or lower-priority containers. Similarly, establishing early connections to external font domains using `preconnect` is essential when using CSS-imported fonts.
**Action:** Always check the LCP image on static hero pages and verify if `fetchpriority="high"` and external resource `preconnect` are implemented.
## 2024-05-20 - Avoid redundant JSON fetches on navigation
**Learning:** The static vanilla JS app architecture fetches multiple JSON files (about, expertise, hero-badges, talks, tips) dynamically using deferred loading. Without caching, this creates redundant network trips when users navigate between the main page and the video page.
**Action:** Use sessionStorage to cache API responses within the session, ensuring fast subsequent navigations while preventing stale data across new visits.
