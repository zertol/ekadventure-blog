# Ekadventure

A bilingual (English and French) travel and adventure blog with a shop.

| Folder | What it is | Owns | Hosted on |
| --- | --- | --- | --- |
| [`nextjs-ekadventure/`](nextjs-ekadventure/) | Next.js App Router frontend (TypeScript, Tailwind CSS, next-intl) | UX display | Netlify |
| [`studio/`](studio/) | Sanity Studio | Content management | Sanity |
| [`firebase/functions/`](firebase/functions/) | HTTP Cloud Functions (TypeScript) | Backend data, events, and operations | Firebase / Google Cloud |

## How it fits together

The frontend does not query Sanity directly for content. It calls the Firebase
functions, which read and write Sanity and Firestore and talk to Stripe, Resend,
YouTube, and Cloudflare R2. Images load from their CDNs.

```text
Visitor -> Next.js -> Firebase functions -> Sanity, Firestore, Stripe, Resend, YouTube, R2
Author  -> Sanity Studio -> Sanity
                         -> Firebase functions (reply to a comment)
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full map and data flow.

> [!WARNING]
> Function URLs are written in the code and point to the deployed functions, and
> Studio uses the `production` dataset. Comments, emails, checkouts, and content
> edits made while running locally can affect real data.

## Repository layout

```text
nextjs-ekadventure/src/
  app/[locale]/        localized pages and API routes
  api/controllers/     calls to the Firebase functions
  components/          UI components
  i18n/                locales, localized paths, and messages
  domain/ store/ types/ utils/
studio/
  schemaTypes/         content types
  actions/             document actions
  migrations/          retired WordPress import (not in use)
firebase/functions/src/
  controllers/         HTTP endpoints, exported from index.ts
  services/            business logic
  cms/                 Sanity (GROQ) and Firestore repositories
  core/                authorization and response handling
docs/                  architecture, roadmap, decisions
.github/               Copilot instructions, skills, and agents
```

## Prerequisites

- Node.js 22.12 or later (the functions target Node 22) and npm
- Firebase CLI, for the functions emulator, secrets, and deployment
- Access to the Sanity project, to run or deploy Studio
- GitHub CLI (`gh`), for the `openpr` skill

## Getting started

Each package installs and runs on its own. There is no root `package.json`.

```bash
git clone https://github.com/zertol/ekadventure-blog.git
cd ekadventure-blog
```

| Package | Run from | Install and start | URL |
| --- | --- | --- | --- |
| Frontend | `nextjs-ekadventure` | `npm install`, `npm run dev` | `http://localhost:3000` |
| Studio | `studio` | `npm install`, `npm run dev` | `http://localhost:3333` |
| Functions emulator | `firebase/functions` | `npm install`, `npm run serve` | printed by the emulator |

The emulator is optional. The frontend has no setting that points it to the
emulator. `npm run serve:watch` joins two commands with `&`, which does not run
them in parallel on Windows.

## Environment variables

Never commit values.

| Name | Used by |
| --- | --- |
| `X_API_KEY` | Frontend server code and functions |
| `SANITY_PROJECT_ID` | Functions |
| `SANITY_TOKEN` | Functions (comment creation) |
| `RESEND_API_KEY` | Functions (email) |
| `STRIPE_SECRET_KEY` | Functions (shop) |
| `YOUTUBE_API_KEY` | Functions (videos) |
| `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Functions (product downloads) |

- **Frontend:** set `X_API_KEY` in `nextjs-ekadventure/.env.local`, and in the
  Netlify site settings for production.
- **Functions:** deployed functions read Firebase secrets. Set each one with
  `firebase functions:secrets:set NAME` and enter the value when prompted. For
  the emulator, use an untracked `firebase/functions/.secret.local`.
- **Studio:** the Studio app needs none. Its project ID and dataset are set in
  `sanity.config.ts` and `sanity.cli.ts`.

## Checks

| Package | Lint | Typecheck | Build |
| --- | --- | --- | --- |
| `nextjs-ekadventure` | `npm run lint` | `npx --no-install tsc --noEmit --incremental false` | `npm run build` |
| `studio` | none | same command | `npm run build` |
| `firebase/functions` | `npm run lint` | same command | `npm run build` |

Lint and build must pass before work is done. Lint currently passes with
warnings in the frontend and functions. There are **no automated tests** and no
CI workflow in this repository.

## Deployment

| Package | How |
| --- | --- |
| Frontend | Netlify, configured by [netlify.toml](nextjs-ekadventure/netlify.toml) |
| Studio | `npm run deploy` in `studio` |
| Functions | `npm run deploy` in `firebase/functions`; lint and build run first |

Firestore and Storage security rules are not tracked in this repository.

## Content model

Studio registers posts, pages, authors, categories, tags, comments, hero
sections, buttons, galleries, external images, embeds, rich text, and Google ad
slots in [schemaTypes/index.ts](studio/schemaTypes/index.ts). After a schema
change, regenerate types from `studio` with `npx sanity schema extract` then
`npx sanity typegen generate`. Never edit generated files by hand.

## Working with Copilot

Start with [AGENTS.md](AGENTS.md). Each package also has its own `AGENTS.md`,
and [.github/instructions](.github/instructions/) holds rules for API routes,
Firebase rules, and Sanity schemas.

| Skill | Use it for |
| --- | --- |
| [`crosschange`](.github/skills/crosschange/SKILL.md) | A change across Sanity, Firebase, and Next.js |
| [`contentmodel`](.github/skills/contentmodel/SKILL.md) | Adding or changing a content type |
| [`rulesupdate`](.github/skills/rulesupdate/SKILL.md) | Changing security rules with emulator tests |
| [`openpr`](.github/skills/openpr/SKILL.md) | Opening a pull request between branches you name |
| [`shipper`](.github/skills/shipper/SKILL.md) | Handling review comments on an open pull request |

| Agent | Role |
| --- | --- |
| [`planner`](.github/agents/planner.agent.md) | Plans a cross-system change without editing |
| [`reviewer`](.github/agents/reviewer.agent.md) | Reviews a diff without editing |
| [`rules`](.github/agents/rules.agent.md) | Works only on security rules and their tests |

## Pull requests

1. Commit your work on a branch.
2. Run `/openpr base=master head=<branch>`. It runs the available lint,
   typecheck, test, and build checks, then starts the production frontend for a
   browser smoke test of `/` and `/fr` before asking to create the PR.
3. After review comments arrive, run `/shipper`. It never merges.

## Project documents

- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md): known risks and next steps
- [Decisions](docs/DECISIONS.md)

## License

MIT. See [LICENSE](LICENSE).
