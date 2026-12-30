# Repository guidance

## Purpose and map

- Next.js owns UX display: `nextjs-ekadventure/`.
- Sanity owns content management: `studio/`.
- Firebase handles backend application data and events: `firebase/`.
- Read [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md), and
  [decisions](docs/DECISIONS.md) for verified context and open questions.

## Commands

Run commands in the relevant package directory:

| Directory | Install | Development | Checks and build |
| --- | --- | --- | --- |
| `nextjs-ekadventure` | `npm install` | `npm run dev` | `npm run lint`, `npm run build` |
| `studio` | `npm install` | `npm run dev` | `npm run build` |
| `firebase/functions` | `npm install` | `npm run serve` | `npm run lint`, `npm run build` |

No package defines a test script; Studio has no lint script. No package defines
a separate typecheck script; in each directory run
`npx --no-install tsc --noEmit --incremental false`. Report unavailable checks
rather than inventing a passing result. See component guidance for scoped
commands and caveats.

## Boundaries

- Never independently edit generated files; reason: generation owns their contents.
- Never loosen security rules without tests; reason: access must remain verified.
- Never commit secrets; reason: repository history can expose credentials.
- Do not print environment variable values; reason: documentation must not disclose secrets.
- Treat unverified behavior as a TODO; reason: assumptions are not evidence.

## How we work

- Plan changes touching more than three files before editing; reason: review the scope first.
- Run available relevant tests, lint, typechecks, and builds before reporting completion; reason: validate changes.
- Report missing or failing checks explicitly; reason: unavailable checks are not passes.
- Update `docs/ROADMAP.md` and `docs/DECISIONS.md` after each task; reason: keep project context current.
- Put detailed procedures in `.github/skills/`, not in this file; reason: keep guidance concise.
- Open PRs with `openpr` and handle reviews with `shipper`; reason: opening and reviewing are separate steps.

## Definition of done

Lint and build pass. Report unavailable checks and any failures explicitly;
never describe an unrun, unavailable, or failing check as passing.
