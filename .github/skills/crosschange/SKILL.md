---
name: crosschange
description: Make a coordinated content change across Sanity, Firebase, and Next.js.
---

# Cross-system changes

1. Trace the existing flow in `docs/ARCHITECTURE.md`; plan the affected files.
2. Update the Sanity schema in `studio/schemaTypes/`. From `studio/`, regenerate
   the schema and types with `npx sanity schema extract` and
   `npx sanity typegen generate`; review the generated changes, never edit
   generated files by hand.
3. Update affected Firebase GROQ queries, repositories, types, and HTTP
   contracts; then update Next.js types and components.
4. Check whether Firebase rules and tests are affected. No rules or emulator
   test setup are tracked here; locate them before proposing access changes.
5. Run relevant tests, lint, typechecks, and builds for all three packages as
   described in `AGENTS.md`; report unavailable checks and failures.

Example: a localized post field can affect `studio/schemaTypes/postType.ts`,
Firebase's `sanity-queries.ts`, and the frontend's post types and rendering.
