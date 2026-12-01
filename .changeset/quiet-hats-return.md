---
"apollo-client-devtools": patch
---

Fix an issue where the devtools would disconnect from the client after in-app navigation using `history.pushState`/`replaceState`, or after navigating back to a page restored from the back/forward cache.
