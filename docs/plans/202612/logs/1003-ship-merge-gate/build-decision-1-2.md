Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1003-ship-merge-gate-plan.md

**Q1 — Plan review:** May this build go ahead with the plan, now that the extra test file is on its list? This is the plan accepted in `build-decision-1-1.md` with two additions. (1) The fifth entry below, which the owner approved with "Q3 A" (decision `1003-tests-pinned-to-removed-merge-text-approved`). (2) A direction from the manager: when the command prints no next step, ship takes the Failure Path, as it does today when the count fails. The question is asked again only because bkit accepts an approval when the question shows the whole list, and the list has grown by that one file. Check first that a wrong printed step could allow an unsafe merge, so the plan tests every exit code and limit before the old text is removed. Accept approves the sensitive-file changes below.

Sensitive-file changes:

- `scripts/gate/bkit-text-ceiling.json`: lower the `workflows` count to the total that `pnpm bkit:text:ceiling lower` writes. Never raise it.
- `.bkit/core/engine/commands/workflow/counters.ts`, `runs.ts`, `prs.ts`: the shared helper, the printed fields above and the optional `--file` on `prs merge --ship-retry`. No exit code changes, and no gate condition changes.
- `.bkit/core/workflows/bkit-ship.md`: Step 9, Step 10 and the **Limits** line, plus the matching text in `.bkit/instructions.md`, the rendered host copies and the `bkit-ship` snapshots.
- `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts`: assertions pinned to the seven removed blocks move to the printed route.
- `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the one `**If** exit 1 →` check moves to the printed `ask` route; its other checks stay as they are (owner decision `1003-tests-pinned-to-removed-merge-text-approved`).

A) Accept — the plan and the five listed sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):
> q1 A
> Q3 A
