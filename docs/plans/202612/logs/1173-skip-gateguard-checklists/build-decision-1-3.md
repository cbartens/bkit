Question: CHALLENGE
From: challenge
Pause step: 11
Plan: docs/plans/202612/1173-skip-gateguard-checklists-plan.md

**Q1 — Task 10 (`.bkit/core/hooks/guardrails-shell.js:46`):** Say an agent's working folder is a practice repository it made with `git init` under the project's own `tmp/`. When it writes back into the real project, it now gets no warning: a shell write such as `sed -i s/a/b/ ../../src/a.ts` prints nothing, and after the edit tools refuse the first write once, the retry carries no checklist. Before this change both still warned. The cause is that the closest `.git` folder above the working folder counts as the repository, so the real project looks like "outside the repository", which this change treats as scratch. Practice repositories under `tmp/` are a documented practice (`docs/testing.md:758`), and the approved scope defines the repository as the closest `.git` folder, so only the owner can decide whether to keep that definition. What should happen?
A) Accept — the item is recorded as accepted and the build moves on; a practice repository under `tmp/` keeps treating the enclosing project's files as scratch
B) Fix now — one more fix round runs before the build moves on: change which paths count as scratch so the enclosing project's files keep their warning on both the shell and the edit tools, with the planned tests `scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict` and `scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository`
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — the approved scope defines the repository as the closest `.git` folder, so changing it is the owner's call
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-06):
> Ok C, record it as B, fix now, task 10
