Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1240-chat-compaction-recommendation-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Live context-size readers and once-per-chat compaction advice at `steps finish` | 4 | 23 | 15.2 |
| 2 | Close-time counts, `bkit stats` mid-step flag, and per-host `providers.md` parity | 3 | 18 | 14.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 6 | 1 |
| 2 | 1 | 9 | 3 |
| 3 | 1 | 7 | 2 |
| 7 | 1 | 1 | 1 |
| 4 | 2 | 9 | 3 |
| 5 | 2 | 6 | 2 |
| 6 | 2 | 3 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish appends compaction advice sentence to comment and progressLine and commits advice row" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish carries an unposted advice sentence to the next posted step comment and writes delivered" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish records unreadable advice row and stderr line once per chat without failing the step" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` already holds a test named "steps finish advises on an over-window fixture while steps done and steps gate stay silent" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:608` TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` already holds a test named "vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1240-chat-compaction-recommendation-plan.md:626` TASK 7 takes over "steps finish advises on an over-window fixture while steps done and steps gate stay silent" in `.bkit/core/engine/commands/workflow/steps.test.ts` from TASK 3 (same group: one test, one baseline)
