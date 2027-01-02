Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1003-ship-merge-gate-plan.md

**Q1 — Plan review:** May this build go ahead with the plan as written? When ship cannot merge a pull request, the bkit command that found the problem will also print the next step, and ship will follow it instead of working it out from seven copies of the same text. Every case keeps the route it has today. Check two things first. (1) A wrong printed step could allow an unsafe merge, so the plan tests every exit code and limit before the old text is removed. (2) One more test file outside the approved list, `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, requires a line that the plan removes. Accept does not approve that file: it needs its own yes, and without one Task 4 is blocked on it. Accept approves only the sensitive-file changes below.

Sensitive-file changes:

- `scripts/gate/bkit-text-ceiling.json`: lower the `workflows` count to the total that `pnpm bkit:text:ceiling lower` writes. Never raise it.
- `.bkit/core/engine/commands/workflow/counters.ts`, `runs.ts`, `prs.ts`: the shared helper, the printed fields above and the optional `--file` on `prs merge --ship-retry`. No exit code changes, and no gate condition changes.
- `.bkit/core/workflows/bkit-ship.md`: Step 9, Step 10 and the **Limits** line, plus the matching text in `.bkit/instructions.md`, the rendered host copies and the `bkit-ship` snapshots.
- `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`: assertions pinned to the seven removed blocks move to the printed route.

A) Accept — the plan and the listed sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):
> q1 A

Owner (2026-12-30), on Q3 of issue comment 8212433656 (decision `1003-tests-pinned-to-removed-merge-text-approved`):
> Q3 A
