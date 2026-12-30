# Sanity Studio guidance

- Keep content definitions in `schemaTypes/`; reason: Studio registers its schema there.
- Consider Firebase GROQ projections when changing schemas; reason: backend reads depend on content shape.
- Do not independently edit `sanity.types.ts` or `schema.json`; reason: they are generated artifacts.
- Treat `migrations/import-wp/` as not intended for use; reason: the user retired that migration.
- The package exposes `npm run dev`, `npm run build`, and `npm run deploy`; it defines no test, lint, or typecheck script.
