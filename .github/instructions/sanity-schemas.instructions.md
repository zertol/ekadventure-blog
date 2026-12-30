---
applyTo: "studio/schemaTypes/**"
---

# Sanity schemas

- Keep content management definitions in Studio; reason: Sanity owns the CMS schema.
- Review Firebase GROQ projections and consumers when changing fields; reason: they depend on document shape.
- Do not independently edit generated types or schema output; reason: generated files have a separate source of truth.
- Preserve localization and reference behavior unless explicitly changed; reason: existing content and queries depend on them.
