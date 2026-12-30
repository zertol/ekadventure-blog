# Roadmap

Items below are observations and next steps, not claims about live service
configuration. Priorities and owners are TODO for the user.

## Security and access

- Review [API authentication](../firebase/functions/src/core/middleware/auth-middleware.ts):
  an allowlisted origin or presence of a Stripe-signature header bypasses the
  API-key check, and request headers are logged. Verify authorization and remove
  sensitive logging with tests.
- Validate [comment creation](../firebase/functions/src/controllers/comments/index.ts)
  and moderation: the request's `approved` and `isAuthor` fields reach the
  Sanity mutation without visible server-side overrides.
- TODO: locate the live Firestore and Storage rules and determine how they are
  managed. No tracked rules file or rules declaration was found; their deployed
  strictness is unknown.

## Correctness and contracts

- TODO: verify Google tag event delivery and consent timing in a running
  environment; the analytics fallback now follows Google's documented queue
  format, but live behavior has not been verified.
- Review [Sanity queries](../firebase/functions/src/cms/sanity/sanity-queries.ts):
  query values are substituted into GROQ strings, search's offset is not used
  by its template, and search and post detail lack the published-status filter
  used by post lists. Confirm intended visibility and pagination with tests.
- Reconcile [generated Studio types](../studio/sanity.types.ts) with current
  [post schema](../studio/schemaTypes/postType.ts). Do not manually edit
  generated files. The user says the WordPress migration is no longer intended
  for use; its relevance to any regeneration is TODO.
- Review duplicated Next.js proxy handling and the [shared request helper](../nextjs-ekadventure/src/utils/api/handle-api-request.ts),
  which parses JSON without checking `response.ok`.
- Review hardcoded endpoint and service configuration; TODO: identify which
  values should vary between environments before changing them.

## Validation and documentation

- TODO: locate Firebase rules and an emulator test setup before using the
  rules-update workflow; neither is tracked in this repository.
- The close button, help buttons, and search UI now isolate locale hooks from
  outside-locale rendering. Next.js lint passes with warnings remaining.
- The unused placeholder-image downloader was removed from the repository at
  the user's request; the tracked placeholder images remain in place.
- The cookie-modal callback now uses an optional call, preserving its optional
  behavior while addressing the lint error.
- Add focused tests for changed behavior: no tracked conventional test files or
  package test scripts were found.
- TODO: agree on test, lint, and typecheck commands where package scripts are
  absent. Review the remaining Next.js lint warnings individually.
- The Studio TypeScript check passes with the retired WordPress `migrations`
  folder excluded from its compiler scope.
- The `openpr` and shipper skills have not been run against a real PR. Shipper's
  test step has no package test script to run yet.
- Install the GitHub CLI or confirm it is available to the agent: `gh` was not
  found on the shell's PATH, and `openpr` uses `gh pr create`.
- TODO: decide where checks run before a PR opens. `openpr` runs none, and no CI
  workflow is tracked.
- Review the public `Cache-Control` header set by the
  [function response handler](../firebase/functions/src/core/handler/create-api-handler.ts):
  it also applies to error responses and write operations.
- Review the function URL and author contact details hardcoded in the
  [Studio reply action](../studio/actions/commentReplyAction.ts).
- The `serve:watch` script uses `&`, which does not run commands in parallel on
  Windows.
