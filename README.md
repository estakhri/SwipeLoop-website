# SwipeLoop website

A production-oriented, server-rendered Next.js site for SwipeLoop and its first product, ScamSwipe. It includes the public landing experience, a scalable product configuration, substantive editorial routes, legal/support flows, controlled campaign and deep-link routes, consent-aware analytics, SEO metadata, and deployment safeguards.

## Launch locally

Prerequisites: Node.js 22+ (24 recommended), npm, and [`just`](https://github.com/casey/just).

```bash
just launch
```

That one command installs the locked dependencies and opens the development server at `http://localhost:3000`. To use npm directly, run `npm ci && npm run dev`.

For a production-equivalent container:

```bash
just docker-up
```

Copy `.env.example` to `.env` only when you need to override defaults. Never commit deployed secrets.

## Commands

| Command | Purpose |
| --- | --- |
| `just launch` | Install and start local development |
| `just check` | Lint, type-check, test, and production-build |
| `just docker-up` | Build and run the standalone production image |
| `just docker-down` | Stop the container |
| `npm run dev` | Start without reinstalling |

## Architecture

- `app/` — server-rendered routes, metadata, APIs, sitemap, robots and Android App Links association.
- `components/` — shared accessible UI and interaction components.
- `lib/products.ts` — product-specific copy and theme configuration; add a product without copying the site.
- `lib/articles.ts` — validated structured editorial content and optional CMS adapter.
- `lib/campaigns.ts` — allowlisted campaign and in-app destination configuration.
- `lib/analytics.ts` — typed conversion events; events are discarded without analytics consent.
- `docs/` — environment, editorial, SEO, QA and operations hand-off.

The site has no browser-side secret. `CSRF_SECRET`, support credentials, revalidation credentials and Android signing fingerprints are server-only.

## Deployment

Connect the repository to a platform that supports Next.js standalone output (Vercel or an OCI host). Use protected `staging` and `main` branches. Pull-request deployments must set `DEPLOY_ENV=preview`; that produces page metadata and an `X-Robots-Tag` header that block indexing. Staging uses its own URL, analytics ID, support queue and secrets. Production alone uses `DEPLOY_ENV=production`.

Before launch, complete every owner-supplied value in [the launch readiness guide](./docs/launch-readiness.md). Hosting credentials and a production domain are intentionally not present in this repository.
