# Design system

Shared tokens are in `app/globals.css`. The neutral ink/paper palette is paired with a lime action accent; mint, coral and violet are supporting semantic accents. Components use system fonts to avoid render-blocking font requests and unexpected layout shifts.

- `Header`, `Footer`, `Logo`: global navigation and brand shell.
- `StoreLink`: store CTA with placement/campaign attribution.
- `DemoCard`: semantic, keyboard/touch accessible practice interaction with live feedback and a `noscript` answer.
- `Callout`, `.info-card`, `.benefit-card`, `.tag`: reusable editorial/product surfaces.
- `SecureForm`: shared support/deletion interaction; server routes own validation and security.
- `AnalyticsProvider`: consent entry point and production-only analytics loader.

Product-specific palette and copy live in `lib/products.ts`; shared component code must not branch on a product name. Breakpoints are 900 px and 620 px, with fluid type between. Every control requires a visible `:focus-visible` state, every decorative mark is hidden from assistive technology, and meaningful visuals require alt text. Motion is disabled under `prefers-reduced-motion`.
