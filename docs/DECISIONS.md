# Decisions

These decisions were supplied by the user; deployment and live service state
have not been independently verified.

## Responsibilities and environments

- Next.js is the source of truth for UX display; reason: presentation ownership is explicit.
- Sanity is the source of truth for content management; reason: content ownership is explicit.
- Firebase handles backend app data, events, retrieval, and operations; reason: backend ownership is explicit.
- Production is authoritative; reason: it is the user's designated environment.
- Deploy the frontend on Netlify, Studio on Sanity, and functions on Firebase/Google Cloud Functions; reason: these are the user's stated production targets.
- Local clients should target deployed functions; reason: that is the user's intended development integration.
- The WordPress migration is no longer intended for use; reason: the user retired it.

## Safety and workflow

- Keep cross-system, content-model, and rules-update procedures in skills; reason: workflows belong outside concise repository guidance.
- The shipper skill works only on an existing PR, stops after 3 review rounds, and never creates or merges one; reason: the user keeps control of opening and merging.
- Use `openpr` to run available checks and a read-only production-mode frontend smoke test before opening a PR; reason: catch build failures and pages that do not render before review.
- Use `openpr` to open pull requests and `shipper` to handle their reviews; reason: opening a PR is a separate, explicit step.
- Provide focused reviewer, planner, and rules agents; reason: the user requested distinct review, planning, and rules roles.
- Use Google's documented `arguments` queue shape for the analytics fallback; reason: it matches the documented tag snippet.
- Render the translated modal close button separately; reason: its hook stays unconditional without translating the icon button.
- Render localized help buttons separately; reason: the global not-found page must not require a translation provider.
- Render localized search-result labels separately; reason: outside-locale results must not require a translation provider.
- Render the localized search-results message separately; reason: the outside-locale search must not require a translation provider.
- Use English for an empty search locale; reason: the global not-found page has no locale provider.
- Remove the placeholder-image downloader from the repository; reason: its images are already tracked and the user does not need the script.
- Use an optional call for the cookie-modal callback; reason: it preserves optional execution and satisfies lint.
- Never independently edit generated files; reason: their generation source owns their contents.
- Never loosen security rules without tests; reason: access changes must be verified.
- Never commit secrets; reason: committed credentials can be exposed through repository history.
- Plan changes touching more than three files before editing; reason: larger changes need reviewed scope.
- Run tests, lint, and typecheck before saying done; reason: relevant checks validate the change.
- Lint and build must pass; reason: these are the user's definition of done.
- Report unavailable checks explicitly; reason: a missing command is not a passing result.
- Update the roadmap and decisions after each task; reason: project context must stay current.
- Keep procedures in future skills, not `AGENTS.md`; reason: repository guidance should stay concise.

## Open questions

- TODO: locate the deployed Firebase security rules and their source of truth.
- TODO: establish missing test, lint, and typecheck commands where needed.
