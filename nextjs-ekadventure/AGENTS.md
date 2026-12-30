# Next.js guidance

- Keep UX display in Next.js; reason: it is the source of truth for presentation.
- Preserve localized App Router behavior under `src/app/[locale]`; reason: routes serve localized pages.
- Preserve the `ApiResult` contract when changing controllers or proxies; reason: callers consume that envelope.
- Treat remote functions as the configured development backend; reason: local clients are intended to target deployed functions.
- Keep server credentials out of client code and output; reason: browser bundles and logs are observable.
- The package exposes `npm run dev`, `npm run lint`, and `npm run build`. The configured `next lint` command currently fails with the installed Next.js version.
