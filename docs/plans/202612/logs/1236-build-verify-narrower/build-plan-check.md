Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1236-build-verify-narrower-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Disabled candidate with complete coverage and recovery | 5 | 23 | 12.8 |
| 2 | Takeover tests, owner-approved text ceilings, and full local gate | 4 | 2 | 4.4 |
| 3 | Challenge round 1 findings | 5 | 5 | 7.4 |
| 4 | Group 3 takeover test-fixture fixes | 2 | 2 | 2.4 |
| 5 | Challenge round 1 findings | 5 | 7 | 6.9 |
| 6 | Challenge round 1 findings | 5 | 5 | 6.2 |
| 7 | Group 6 Task 20 takeover test-fixture fix | 1 | 1 | 1.3 |
| 8 | Challenge round 1 findings | 2 | 2 | 2.2 |
| 9 | Challenge round 2 findings | 5 | 5 | 7.7 |
| 10 | Group 9 Task 32 takeover test-fixture fix | 1 | 1 | 1.5 |
| 11 | Challenge round 2 findings | 5 | 5 | 6.3 |
| 12 | Challenge round 2 findings | 1 | 1 | 1.4 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 6 | 1 |
| 2 | 1 | 5 | 1 |
| 3 | 1 | 4 | 1 |
| 4 | 1 | 8 | 3 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 0 | 0 |
| 9 | 2 | 0 | 0 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 3 | 1 | 1 |
| 13 | 3 | 1 | 1 |
| 14 | 3 | 1 | 1 |
| 27 | 4 | 1 | 1 |
| 28 | 4 | 1 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 2 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 5 | 2 | 1 |
| 20 | 6 | 1 | 1 |
| 21 | 6 | 1 | 1 |
| 22 | 6 | 1 | 1 |
| 23 | 6 | 1 | 1 |
| 24 | 6 | 1 | 1 |
| 29 | 7 | 1 | 1 |
| 25 | 8 | 1 | 1 |
| 26 | 8 | 1 | 1 |
| 30 | 9 | 1 | 1 |
| 31 | 9 | 1 | 1 |
| 32 | 9 | 1 | 1 |
| 33 | 9 | 1 | 1 |
| 34 | 9 | 1 | 1 |
| 41 | 10 | 1 | 1 |
| 35 | 11 | 1 | 1 |
| 36 | 11 | 1 | 1 |
| 37 | 11 | 1 | 1 |
| 38 | 11 | 1 | 1 |
| 39 | 11 | 1 | 1 |
| 40 | 12 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1236-build-verify-narrower-plan.md:614` TASK 6 takes over "only applicable completed full report clears pending expansion" in `.bkit/core/engine/commands/workflow/review.integration.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1236-build-verify-narrower-plan.md:627` TASK 7 takes over "production full contract remains in every rendered verifier" in `.bkit/core/engine/render/hosts.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1236-build-verify-narrower-plan.md:718` TASK 27 takes over "restarted full review clears uncertain handover and survives build-decision commit" in `.bkit/core/engine/commands/workflow/review.integration.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1236-build-verify-narrower-plan.md:730` TASK 28 takes over "planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full" in `.bkit/core/engine/commands/workflow/review.integration.test.ts` from TASK 14 — the build records it failing again
- `docs/plans/202612/1236-build-verify-narrower-plan.md:852` TASK 29 takes over "validated challenge additions receive fresh coverage" in `.bkit/core/engine/commands/workflow/review.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1236-build-verify-narrower-plan.md:943` TASK 41 takes over "prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching" in `.bkit/core/engine/commands/workflow/review.integration.test.ts` from TASK 32 — the build records it failing again
