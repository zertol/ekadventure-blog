# Ekadventure Studio

Sanity Studio for the site's content. It uses the `production` dataset, so edits
made locally change real content.

```bash
npm install
npm run dev
```

- Content types are in `schemaTypes/`.
- Document actions are in `actions/`.
- `migrations/` holds a retired WordPress import.

See the [root README](../README.md) for checks, type generation, and deployment,
and [AGENTS.md](AGENTS.md) for conventions.
