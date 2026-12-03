Question: VERIFY_GAPS
From: verify
Pause step: 8
Plan: docs/plans/202611/1079-feature-ship-opt-plan.md
Group: 3
Verify attempt: 2

**Q2 — Task 10:** The shared-wording file `.bkit/instructions.md` was not brought up to date after the fix round changed `.bkit/core/docs/templates/bkit-audit-issues.md`, so the sync check lists three missing entries and one stale one. Running `pnpm instructions:sync` clears it.
A) Accept — the gap is recorded as accepted and the build moves on; the sync is then run once at the end of the build, together with the mirror upgrade the repo rules require anyway
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — it is a one-command sync with no design choice, and the end-of-build sync plus `bkit check` catches any leftover difference
Default if unanswered: the run waits for you; taken as A when nobody can be asked

**Q3 — Task 11:** Nothing in the repo records that the provider mappings and the 25 baseline links were checked against the current official GitHub, Linear and Jira documentation, or which differences from the released behaviour are intended. No agent in this run has web access, so the check was never done, and the fix round refused to write a note claiming it was.
A) Accept — the gap is recorded as accepted with your reason, and the build moves on; the live documentation check stays with the owner-led release procedure
B) Fix now — one more fix round runs before the build moves on
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only someone with web access can do this check, and only the owner can decide whether to accept it unchecked
Default if unanswered: the run stops when nobody can be asked

**Q4 — Task 12:** `pnpm bkit check` reports four files that would change, because the fix round edited the sources but did not re-render the installed copies. Running `pnpm tsx .bkit/core/engine/cli.ts upgrade` and then `pnpm bkit check` clears it.
A) Accept — the gap is recorded as accepted and the build moves on; the upgrade is then run once at the end of the build, as the repo rules require
B) Fix now — one more fix round runs before the build moves on
Recommended: A) Accept — re-rendering the installed copies is a mechanical step the repo runs once at the end of a build rather than after each edit
Default if unanswered: the run waits for you; taken as A when nobody can be asked
