---
name: rulesupdate
description: Change Firebase security rules with matching emulator tests.
---

# Firebase rules changes

1. Locate the authoritative rules and existing emulator tests before editing.
   The repository currently has no tracked rules file, rules declaration, or
   emulator test setup; the functions emulator is not evidence of rules tests.
2. If the source or test setup is missing, ask the user where it is or obtain
   approval to establish it. Do not invent a test command.
3. Update the rules and matching emulator tests for both allowed and denied
   access. For example, test a permitted read and a rejected read.
4. Run the matching emulator tests and relevant available checks. Never loosen
   rules without tests; report unavailable or failing checks and do not deploy
   without authorization.
