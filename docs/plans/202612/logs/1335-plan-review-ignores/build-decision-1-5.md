Question: VERIFY_GAPS
From: verify
Pause step: 9
Plan: docs/plans/202612/1335-plan-review-ignores-plan.md
Group: 3
Verify attempt: 1

**Q1 — Task 9:** The code fix for a failed deferral write is in place: ship now writes the "deferred" marks only after the deferral rows land, so a failed write leaves every item listed for the retry. But the new test that proves it is broken in its own setup: it runs the listing command as ship's workflow writes it, which prints a plain table, and then tries to read that table as JSON. Only the tests step may rewrite a planned test, so the fix round could not touch it. Should the build add a task that rewrites this test (for example, asking for `--json` output) and proves it red and then green? (`ship-verdict.integration.test.ts` `a failed deferral keeps every item listed for the retry`)
A) Accept — the item is recorded as accepted and the build moves on, with the broken test left failing
B) Fix now — one more fix round runs before the build moves on: a new task takes over the test, the tests step rewrites it to read the listing correctly, and the code step makes it pass
Recommended: B) Fix now — step 1: accepting leaves a red test and an unproven fix, which breaks Completeness over shortcuts
Default if unanswered: the run waits for you; taken as B when nobody can be asked

**Q2 — Task 10 — .bkit/core/.bkit/workflows.md, docs/observability.md, .bkit/core/engine/audits/workflows/ask-point-authority.test.ts — Sensitive files:** Following your Q156 B.1, the build already made Task 10's edits to protected files: the local landing sentence in `.bkit/core/.bkit/workflows.md` (and its rendered copy `.bkit/workflows.md` with its `.bkit/version` hash) and the local landing cell in `docs/observability.md` now say local landing runs `bkit decisions pending --defer --root=<worktree>` before it lands, and `ask-point-authority.test.ts` gained the test `local landing claims a deferral only where a command writes it`, which fails if either doc claims a deferral without naming that command. Q156 B.1 chose this direction, but the plan lists these exact edits as proposed and not yet approved, so only you can approve them. Approve these exact edits?
A) Accept — the item is recorded as accepted and the build moves on, keeping the edits as made
B) Fix now — one more fix round runs before the build moves on, and approves this change to these files
C) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-26):
> Q159 B, Q160 A, Q161 A
