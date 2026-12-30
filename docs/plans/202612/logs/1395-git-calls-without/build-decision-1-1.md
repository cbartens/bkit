Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1395-git-calls-without-plan.md

**Q1 — Plan review:** May this build go ahead with the plan as written? It lets six calls to Git read much longer lists and makes a list that could not be read in full count as a failure. Check two assumptions first. (1) The advisory check of changed files against the project's rules (`diffPaths` in `comply.ts`) still logs a Git error and carries on, because it only reports and never blocks. (2) When Git itself has failed, bkit decides that a folder is a Git repo by finding a `.git` entry in it or in a parent folder. The plan also adds six tests to the issue's five, and updates `docs/security.md`, `docs/testing.md` and `.bkit/core/.bkit/providers.md` (with its rendered copy and the `.bkit/version` re-pin). Accept also approves the sensitive-file changes below.

Sensitive-file changes: approved by the owner on 29 December 2026 with "Q6 A" (comment id 8186127472 on the managed run's parent issue). Nothing beyond these two rows.

- `scripts/gate/bkit-gate-changed.mjs`: the Git calls in `trackedFiles`, `testsNaming` and `hasDeletedCeilingPath` get a large output limit, and a cut-off list of files fails the check instead of passing.
- `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`: the Git call in `testsNaming` gets a large output limit, and a cut-off list of files fails the check instead of passing.

A) Accept — the plan and both sensitive-file changes are approved, and the build starts
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-29):
> Q9 A, Q11 A, Q12 A, Q15 A, Q16 A
