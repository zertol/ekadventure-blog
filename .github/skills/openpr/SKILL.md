---
name: openpr
description: Opens a pull request from a source branch I name into a destination branch I name
argument-hint: 'base=<destination branch> head=<source branch>, add "draft" if needed'
disable-model-invocation: true
---
Open a pull request using the exact branches I give in my message.

1. Read base (destination) and head (source) from my message.
   If base is missing, ask me. If head is missing, use the current
   branch and say so.
2. Stop and tell me if head equals base, or if head is master or main
   (unless I explicitly confirmed that in this message).
3. Run git status. If there are uncommitted changes, stop and ask me.
   Do not commit anything for me. Confirm the current local branch is `<head>`;
   never switch branches. If it is not checked out, stop and ask me to open the
   correct working folder.
4. Before opening the PR, run the available checks from each package directory:

   | Package | Lint | Typecheck | Tests | Build |
   | --- | --- | --- | --- | --- |
   | `nextjs-ekadventure` | `npm run lint` | `npx --no-install tsc --noEmit --incremental false` | `npm test` only if a test script exists | `npm run build` |
   | `studio` | unavailable (no lint script) | `npx --no-install tsc --noEmit --incremental false` | `npm test` only if a test script exists | `npm run build` |
   | `firebase/functions` | `npm run lint` | `npx --no-install tsc --noEmit --incremental false` | `npm test` only if a test script exists | `npm run build` |

   Report missing scripts as unavailable, never as passing. If any available
   check fails, stop and report the failure; do not open the PR.
5. After a successful frontend build, run `npm start` from
   `nextjs-ekadventure/`. Use the URL printed by the server to open `/` and
   `/fr` in a browser; verify the pages render real content rather than an error
   page. If a browser is unavailable, verify successful HTTP responses and
   report that the visual check was unavailable. Stop the server after
   checking. If startup or either route fails, stop and report it; do not open
   the PR.

   Run only read-only page navigation during this smoke check. Do not submit
   forms, initiate checkout, or otherwise write real data: local frontend
   routes call deployed functions and may send analytics.
6. Check both branches exist on origin (git ls-remote --heads origin <name>).
   If head is only local, ask me before running git push -u origin <head>.
7. Show me a summary: repository, head into base, the commits in
   base..head (git log), and the files changed. Wait for my yes.
8. After my yes, write a title and description from those commits and
   the diff against base, then run:
   gh pr create --base <base> --head <head> --title "..." --body "..."
   Add --draft if I asked for a draft.
9. Never create branches, never merge, never change any other branch.
   Reply with the PR link and the exact base and head used.