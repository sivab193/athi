## 2026-07-08 - [Incremental Rendering Optimization]
**Learning:** In vanilla JS setups fetching multiple independent JSON files via `Promise.all` and then rendering them together artificially delays the rendering of the faster endpoints.
**Action:** Chain `.then()` onto individual `fetch` promises inside `Promise.all` so components render as soon as their data is available, while still catching errors if any fetch fails.
