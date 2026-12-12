Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1001-build-engine-routes-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Route Decision Pause answers and Debug Loop Questions in the engine | 5 | 24 | 35.1 |
| 2 | Close the group 1 verification gaps | 1 | 3 | 4.6 |
| 3 | Planned tests the build took over | 2 | 2 | 1.4 |
| 4 | Challenge round 1 findings | 5 | 15 | 11.1 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 6 | 3 |
| 2 | 1 | 8 | 3 |
| 3 | 1 | 3 | 3 |
| 4 | 1 | 3 | 2 |
| 5 | 1 | 4 | 1 |
| 6 | 2 | 3 | 3 |
| 7 | 3 | 1 | 1 |
| 8 | 3 | 1 | 1 |
| 9 | 4 | 1 | 1 |
| 10 | 4 | 2 | 1 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 7 | 1 |
| 13 | 4 | 4 | 3 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1001-build-engine-routes-plan.md:763` TASK 10: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1001-build-engine-routes-plan.md:763` TASK 10: `.bkit/core/engine/commands/workflow/open-decision.test.ts` already holds a test named "sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1001-build-engine-routes-plan.md:729` TASK 7 takes over "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" in `.bkit/core/engine/commands/workflow/status.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:739` TASK 8 takes over "has no coverage findings" in `.bkit/core/engine/tools/instructions-coverage.test.ts` from TASK 6 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:783` TASK 12 takes over "decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:784` TASK 12 takes over "decisions skip refuses continue when a decision header says no source change while git diff shows modified source" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:785` TASK 12 takes over "decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:786` TASK 12 takes over "decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:787` TASK 12 takes over "decisions route overrides a header claiming no source change when git diff shows a source change since verify" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:788` TASK 12 takes over "decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:789` TASK 12 takes over "decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red" in `.bkit/core/engine/commands/workflow/decisions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:799` TASK 13 takes over "sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:800` TASK 13 takes over "sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers" in `.bkit/core/engine/commands/workflow/open-decision.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:801` TASK 13 takes over "steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false" in `.bkit/core/engine/commands/workflow/steps.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1001-build-engine-routes-plan.md:802` TASK 13 takes over "status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers" in `.bkit/core/engine/commands/workflow/status.test.ts` from TASK 7 — the build records it failing again
