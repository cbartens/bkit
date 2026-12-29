Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Carry `PLAN_REVIEW` sensitive-file approval through build | 4 | 4 | 7.6 |
| 2 | Challenge round 1 findings | 5 | 8 | 8.7 |
| 3 | Challenge round 1 findings | 5 | 5 | 6.8 |
| 4 | Challenge round 1 findings | 2 | 2 | 2.4 |
| 5 | Planned tests the build took over | 1 | 1 | 0.9 |
| 6 | Takeover fix for TASK 12 planned test | 1 | 1 | 1.1 |
| 7 | Challenge round 2 findings | 5 | 6 | 9.2 |
| 8 | Challenge round 2 findings | 4 | 6 | 6.6 |
| 9 | Planned tests the build took over | 1 | 1 | 0.8 |
| 10 | Challenge round 3 findings | 4 | 25 | 11.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 1 |
| 5 | 2 | 2 | 2 |
| 6 | 2 | 2 | 2 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 2 | 2 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 1 | 1 |
| 14 | 3 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 4 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 6 | 1 | 1 |
| 19 | 7 | 1 | 1 |
| 20 | 7 | 1 | 1 |
| 21 | 7 | 2 | 2 |
| 22 | 7 | 1 | 1 |
| 23 | 7 | 1 | 1 |
| 24 | 8 | 2 | 2 |
| 25 | 8 | 2 | 2 |
| 26 | 8 | 1 | 1 |
| 27 | 8 | 1 | 1 |
| 28 | 9 | 1 | 1 |
| 29 | 10 | 9 | 3 |
| 30 | 10 | 5 | 3 |
| 31 | 10 | 10 | 3 |
| 32 | 10 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "an owner Accept does not approve a PLAN_REVIEW list written after it" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "decisions apply stores the questionHash of a plan review for owner, manager and worker answers" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/plans.test.ts` already holds a test named "plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "an answer without a questionHash counts only for a plan review with no Sensitive-file changes label" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:667` TASK 29: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "a Sensitive-file changes label after the first option line is refused and never approved" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:682` TASK 30: `.bkit/core/engine/commands/workflow/plans.test.ts` already holds a test named "plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:682` TASK 30: `.bkit/core/engine/commands/workflow/decisions.test.ts` already holds a test named "decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:682` TASK 30: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1155-ask-owner-change-plan.md:708` TASK 32: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1155-ask-owner-change-plan.md:528` TASK 17 takes over "owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits" in `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:544` TASK 18 takes over "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" in `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:655` TASK 28 takes over "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:693` TASK 31 takes over "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:694` TASK 31 takes over "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:695` TASK 31 takes over "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 19 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:696` TASK 31 takes over "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 24 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:697` TASK 31 takes over "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 28 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:698` TASK 31 takes over "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 24 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:699` TASK 31 takes over "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" in `.bkit/core/engine/commands/workflow/plans.test.ts` from TASK 14 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:700` TASK 31 takes over "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" in `.bkit/core/engine/commands/workflow/plans.test.ts` from TASK 15 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:701` TASK 31 takes over "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" in `.bkit/core/engine/commands/workflow/plans.test.ts` from TASK 21 — the build records it failing again
- `docs/plans/202612/1155-ask-owner-change-plan.md:702` TASK 31 takes over "plans summary resolves Plan headers against the target worktree checkout rather than cwd" in `.bkit/core/engine/commands/workflow/plans.test.ts` from TASK 26 — the build records it failing again
