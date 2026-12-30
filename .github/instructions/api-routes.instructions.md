---
applyTo: "nextjs-ekadventure/src/app/**/api/**,firebase/functions/src/controllers/**"
---

# HTTP API routes

- Preserve the existing response envelope unless all consumers are updated; reason: callers depend on its shape.
- Validate inputs and surface errors explicitly; reason: malformed requests and failures must not look successful.
- Keep credentials out of responses, logs, and client bundles; reason: these outputs may be observable.
- Verify authorization changes with tests; reason: origins and unverified headers are not authentication.
