---
applyTo: "**/*.rules"
---

# Firebase security rules

- Never loosen rules without tests; reason: access changes need verified coverage.
- Test authorized and unauthorized access for changed rules; reason: both intended access and denial matter.
- Do not infer deployed rules from repository absence; reason: live rules may be managed elsewhere.
