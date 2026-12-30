# Architecture

## Responsibilities

- **Next.js** is the source of truth for UX display.
- **Sanity** is the source of truth for content management.
- **Firebase** handles backend application data, events, and operations.

These are the intended responsibilities. The implementation uses HTTP between
the frontend and functions, and Firebase functions access Sanity for content.

## System map

```mermaid
flowchart LR
    Visitor[Visitor] --> Next[Next.js frontend]
    Author[Author] --> Studio[Sanity Studio]
    Studio -->|Manage content| Sanity[Sanity content]
    Studio -->|Author reply via HTTP| Functions[Firebase HTTP functions]
    Next -->|HTTP directly or via Next.js API routes| Functions
    Next -->|Content images| Images[Sanity image CDN]
    Functions -->|GROQ reads and comment mutation| Sanity
    Functions -->|Contacts and download tokens| Firestore[Firestore]
    Functions -->|Payments, mail, videos, files| Services[Stripe, Resend, YouTube, R2]
```

## Data flow

1. Authors manage documents using [Studio schemas](../studio/schemaTypes/index.ts).
   The [author-reply action](../studio/actions/commentReplyAction.ts) sends an
   HTTP request to a function.
2. Next.js controllers call function endpoints directly or through local API
   routes. The [shared request helper](../nextjs-ekadventure/src/utils/api/handle-api-request.ts)
   uses an API key and an `ApiResult` response envelope. The frontend package
   does not declare a Sanity or Firebase SDK.
3. [Firebase HTTP controllers](../firebase/functions/src/index.ts) call services
   and repositories. Sanity repositories use HTTP `fetch` with
   [GROQ queries](../firebase/functions/src/cms/sanity/sanity-queries.ts) for
   pages, posts, categories, comments, and search. Comment creation sends a
   Sanity mutation. Although `@sanity/client` is a dependency, the inspected
   Firebase Sanity repositories use `fetch`.
4. Firebase Admin accesses Firestore for contacts and product download tokens.
   Other services use Stripe, Resend, YouTube, and S3-compatible R2 storage.
5. Next.js and Firebase maintain their own TypeScript types. Studio's generated
   types are used by migration helpers and do not currently match the checked-in
   schema definitions; see the [roadmap](ROADMAP.md).

## Localization, caching, and authorization

- The frontend serves `en` (default, no URL prefix) and `fr`, with localized
  paths in [routing](../nextjs-ekadventure/src/i18n/routing.ts).
  [The proxy](../nextjs-ekadventure/src/proxy.ts) redirects according to the
  language stored in the user-settings cookie.
- The shared request helper caches responses for 24 hours by default. The
  [revalidate route](<../nextjs-ekadventure/src/app/[locale]/api/revalidate/route.ts>)
  refreshes the root layout and page.
- The [function response handler](../firebase/functions/src/core/handler/create-api-handler.ts)
  sets a public one-hour `Cache-Control` header before the handler runs.
- [Function authorization](../firebase/functions/src/core/middleware/auth-middleware.ts)
  accepts an API key, an allowlisted origin, or the presence of a
  Stripe-signature header. The Studio reply action sends no API key.
- Function URLs are written directly in the frontend controllers, API routes,
  and the Studio reply action.

## Development workflow

Guidance lives in `AGENTS.md` files and `.github/instructions/`; procedures in
`.github/skills/`; focused roles in `.github/agents/`. `openpr` opens pull
requests and `shipper` handles their review comments. No CI workflow or
automated tests are tracked.

## Environments

The user identifies production as authoritative: Next.js is deployed on Netlify,
Studio on Sanity, and functions on Firebase/Google Cloud Functions. Local
clients are intended to target deployed functions. The functions package also
provides an emulator command; the frontend has no configured emulator target.
These deployment statements were supplied by the user, not verified against live
services. TODO: locate and verify the deployed Firebase security rules.

See [decisions](DECISIONS.md) and [repository guidance](../AGENTS.md).
