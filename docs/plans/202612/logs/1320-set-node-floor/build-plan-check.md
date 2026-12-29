Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1320-set-node-floor-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Raise and enforce the Node floor | 2 | 2 | 3.5 |
| 2 | Challenge round 1 findings | 1 | 1 | 1.4 |
| 3 | Pin the development Node to a security release | 1 | 1 | 1.6 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 2 |
| 2 | 1 | 0 | 0 |
| 3 | 2 | 1 | 1 |
| 4 | 3 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1320-set-node-floor-plan.md:200` TASK 4 takes over "the Node floor excludes the worker crash and pnpm enforces it" in `.bkit/core/engine/audits/repo/package-json.test.ts` from TASK 1 — the build records it failing again
