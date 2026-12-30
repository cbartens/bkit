Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202611/849-keep-local-dev-plan.md

**Q1 — Plan review:** Is this plan ready to build as it is written? It makes every close that lands on `dev` leave local `dev` level with `origin/dev` when a fast-forward can do it safely. When it can't, the final message says the work landed, how far local `dev` is ahead or behind, why it was not moved, and what to do by hand. No assumption in the plan is marked to check first. `Accept` also approves the protected edits listed here.
Sensitive-file changes:
- `.bkit/core/engine/checks/status-holes.ts`: stops expecting the step `ship-switch-to-dev` and accepts it in old logs (Task 10; Q5 A).
- `.bkit/core/workflows/bkit-ship.md`: that step goes, and the closing step is renumbered (Task 10; Q5 A). Its Failure Path and its Merge Question Stop end with the line about local `dev` (Task 9; Q36).
- `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md` and `bkit-debug.md`: the final message, the Failure Path and the Stop routes show the line about local `dev` (Task 9; Q5 A).
- `.bkit/core/engine/commands/workflow/step-table.ts`: the step `ship-switch-to-dev` leaves the list that resume uses, and a run that stopped right after it resumes at `ship-close-workflow` (Task 10; Q36).
- `.bkit/core/engine/commands/workflow/branches.ts` and `worktrees.ts`: the refusals that ask for `dev` to be published get the wording the owner settled on 27 December. When they refuse does not change (Task 4; Q36).
- `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`: new check, every command that can push `dev` must report `localDev`. Four pushes that never reach `dev` are named exemptions, and each one is checked in the source (Task 8; Q36).
- `workflow-shape.test.ts`, `ship-invariants.test.ts`, `skip-ci-subject-audit.test.ts` and `status-holes.test.ts`: only the assertions that state the old ship step or its number follow the new one, and the planned tests are added (Tasks 9 and 10; Q36).
- `.bkit/instructions.md`: the matching lines of the workflow edits above.
- The installed copies, the five render snapshots, `.bkit/version` and `dist/`: only what the repo's own commands rebuild from the edits above.
A) Accept — the plan and the listed protected edits are accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q36 A
