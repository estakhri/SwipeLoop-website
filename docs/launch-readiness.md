# Launch readiness and acceptance evidence

This file distinguishes repository-complete work from settings that require an owned domain, app signing certificate, analytics property, content service, operational channel or hosting account.

## Environment matrix

| Setting | Local | Preview | Staging | Production |
| --- | --- | --- | --- | --- |
| `DEPLOY_ENV` | `local` | `preview` | `staging` | `production` |
| `NEXT_PUBLIC_SITE_URL` | localhost | protected preview URL | staging domain | canonical HTTPS domain |
| indexing | blocked | blocked by metadata/header/robots | blocked | allowed |
| `NEXT_PUBLIC_GA_ID` | empty | empty or test property | staging property | production property |
| `CSRF_SECRET` | example allowed | unique secret | unique secret | unique 32+ character secret |
| support route | console only | test queue | staging queue | production case queue |
| Android fingerprint | optional | release test key | release test key | verified Play signing fingerprint |
| `HERO_VARIANT` | control | test as needed | controlled QA | `control` or one approved variant |

Never copy analytics IDs, support tokens or secrets between staging and production. Only the canonical production deployment may set `DEPLOY_ENV=production`.

Public URL, store, analytics and experiment values are compiled into static output. Pass them as Docker build arguments (the committed Compose file does this automatically) and also as runtime environment values. Do not promote a staging-built image to production without rebuilding it with production public values.

## Owner-supplied launch settings

1. Set the production domain and enforce HTTPS at the load balancer/CDN. Confirm no origin is reachable over public HTTP.
2. Set the real Google Play listing URL and confirm every supported country resolves. The repository default package name is a configuration placeholder until the listing owner confirms it.
3. Set `ANDROID_PACKAGE_NAME` and every Play signing SHA-256 fingerprint. Verify `/.well-known/assetlinks.json` using Google's Digital Asset Links API.
4. Configure `SUPPORT_WEBHOOK_URL` to an HTTPS case system. The receiver should deduplicate case IDs, send a private confirmation, apply role-based access and retention, and route `kind` values separately.
5. Set a production GA4 measurement ID only after the privacy owner approves the disclosed event fields and retention. Test accepted and denied consent paths.
6. Set `PRODUCTION_URL` as a GitHub repository variable and route failed `Production uptime` workflow notifications to the operational channel.
7. Connect the hosting platform's protected pull-request previews. Require `Quality gates` and reviewer approval before merging to `staging` or `main`.
8. Review legal entity, governing law, support addresses, data processors, actual app SDK behaviour and Google Play Data safety answers. Repository copy is an implementation draft, not legal approval.

## Quality targets

The committed Lighthouse configuration requires representative mobile pages to score at least 90 performance, 95 accessibility, 95 best practices and 95 SEO, with LCP ≤2.5 s, CLS ≤0.1, TBT ≤200 ms and FCP ≤1.8 s under the agreed CI conditions. Run the audits against production-like output after `npm run build`.

Manual accessibility sign-off covers:

- keyboard traversal, visible focus and logical heading/landmark order;
- demo answer state and feedback with a screen reader;
- form validation/status announcements and 200% zoom;
- reduced-motion behavior and supported phone/tablet/desktop widths;
- legal pages, consent choices and deep-link fallback without horizontal scrolling.

Security sign-off covers headers/CSP, `npm audit`, dependency review, form origin/CSRF/rate-limit/honeypot cases, webhook secret handling, invalid destination values and the absence of arbitrary redirect parameters.

## Deep-link and attribution matrix

| Scenario | Expected result |
| --- | --- |
| Android, app installed, verified domain | `/go/{allowed-id}` opens the mapped app category |
| Android, app absent | Browser renders the store/web fallback without looping |
| Desktop or unsupported device | Accessible web fallback and explicit store CTA |
| unknown or retired ID | Permanent safe redirect to `/products/scamswipe` |
| URL-shaped or traversal ID | Rejected; no external redirect occurs |
| campaign QR | Only an HTTPS URL on `NEXT_PUBLIC_SITE_URL`; UTM values survive to the store CTA |

Test installed/uninstalled cases in Chrome, an Android messaging app and each distribution surface in scope. Confirm `campaign_landing_viewed` and `store_cta_clicked` in analytics debug mode only after consent.

## Sign-off evidence folder

Store dated artifacts outside the public site (for example, in the release ticket): preview and production URLs, responsive captures, keyboard/screen-reader notes, Lighthouse output, structured-data validation, crawl/link report, consent/tag audit, GA debug capture, support/deletion test case IDs, redirect tests, asset-link verification, dependency scan and uptime alert test. Do not commit real form submissions, tokens or user data.
