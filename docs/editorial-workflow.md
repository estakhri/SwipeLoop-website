# Editorial and CMS workflow

`lib/articles.ts` defines the structured content contract. Indexable records require a unique slug, SEO title and description, descriptive visual alt text, named author and reviewer, publication/update timestamps, substantive sections, sources, related links, a version, and `status: "published"`. Draft, review, scheduled and unpublished records are never returned to indexable routes.

## Connect a content service

Set `CONTENT_API_URL` to a read-only HTTPS JSON endpoint returning an array that matches `articleSchema`. Put its server-only bearer credential in `CONTENT_API_TOKEN`. If the service is unavailable or returns invalid records, the last reviewed bundled content stays available; a failed publication cannot replace the successful site.

Configure these states and permissions in the chosen content service:

1. Authors create or revise a draft. They cannot set published status.
2. A reviewer completes factual/source, privacy, claims, alt-text, metadata and internal-link checks.
3. An editor schedules or publishes the reviewed version. The CMS records the actor and timestamps.
4. The CMS sends `POST /api/revalidate` with `Authorization: Bearer {REVALIDATION_SECRET}` and a body such as `{"paths":["/topics","/topics/article-slug"],"tag":"articles"}`.
5. Unpublish or rollback restores a previously reviewed version, then sends the same revalidation request. The version field and CMS audit log preserve the history.

The revalidation endpoint accepts only allowlisted topic/campaign path shapes and the `articles` tag. Missing fields, invalid URLs, blank reviewers and unreviewed statuses fail schema validation or remain non-indexable. Configure preview content on a protected staging CMS endpoint; never point production at a draft API.

## Page intent map

| Route | Primary intent | Notes |
| --- | --- | --- |
| `/` | scam-awareness app | Product/conversion overview, not an article |
| `/products/scamswipe` | ScamSwipe overview | Feature and category discovery |
| `/how-it-works` | how ScamSwipe works | Product-learning mechanism |
| `/topics` | scam-awareness guides | Editorial index |
| `/topics/phishing-pressure-tactics` | phishing urgency tactics | One educational query cluster |
| `/topics/fake-job-offer-red-flags` | fake job offer warning signs | One educational query cluster |
| `/topics/shopping-scam-red-flags` | online shopping scam red flags | One educational query cluster |
| `/responsible-use` | app limits and safer verification | Disclaimer/support intent |

Do not create pages that differ only by a region, keyword substitution or duplicated article body. Add localization and `hreflang` only after a complete human-reviewed translation exists at a stable locale route.
