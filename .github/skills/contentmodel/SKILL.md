---
name: contentmodel
description: Add or change a Sanity content type and its end-to-end consumers.
---

# Content model changes

1. Inspect `studio/schemaTypes/` and its registry; preserve existing
   localization and references unless the change requires otherwise.
2. Update the schema and registry as needed. From `studio/`, run
   `npx sanity schema extract` followed by `npx sanity typegen generate`.
   Review generated output; do not edit it manually.
3. Trace affected Firebase GROQ projections, repositories, and types, then
   update the corresponding Next.js types and display. For example, a post
   field may affect `studio/schemaTypes/postType.ts` and Firebase's
   `sanity-queries.ts`.
4. Check affected rules and tests; locate missing rules or test setup rather
   than assuming they exist. Run available relevant checks from `AGENTS.md`
   and report unavailable checks.
