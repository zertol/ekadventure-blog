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
   Do not commit anything for me.
4. Check both branches exist on origin (git ls-remote --heads origin <name>).
   If head is only local, ask me before running git push -u origin <head>.
5. Show me a summary: repository, head into base, the commits in
   base..head (git log), and the files changed. Wait for my yes.
6. After my yes, write a title and description from those commits and
   the diff against base, then run:
   gh pr create --base <base> --head <head> --title "..." --body "..."
   Add --draft if I asked for a draft.
7. Never create branches, never merge, never change any other branch.
   Reply with the PR link and the exact base and head used.