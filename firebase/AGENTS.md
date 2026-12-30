# Firebase guidance

- Keep backend operations in functions and their services or repositories; reason: Firebase owns backend data and events.
- Preserve the HTTP `ApiResult` envelope when changing handlers; reason: Next.js consumers rely on it.
- Consider Sanity schema and frontend types when changing GROQ projections; reason: those contracts are maintained separately.
- Never loosen security rules without tests; reason: authorization changes require verification.
- Do not assume deployed Firestore or Storage rules are present here; reason: no tracked rules file was found.
- From `functions/`, `npm run serve` starts the functions emulator after building; local clients are intended to use deployed functions.
- From `functions/`, `npm run lint` and `npm run build` are configured; build compiles TypeScript.
