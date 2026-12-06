Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1173-skip-gateguard-checklists-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Scratch files get no GateGuard text | 5 | 13 | 10.2 |
| 2 | Prove the outside-repo shell case on every runner | 1 | 1 | 1.3 |
| 3 | Challenge round 1 findings | 3 | 3 | 5.5 |
| 4 | Challenge round 2 findings | 1 | 8 | 8.0 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 1 |
| 2 | 1 | 5 | 1 |
| 3 | 1 | 4 | 2 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 3 | 2 | 1 |
| 8 | 3 | 1 | 1 |
| 9 | 3 | 0 | 0 |
| 10 | 4 | 8 | 2 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:287` TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:287` TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:287` TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:287` TASK 10: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:287` TASK 10: `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` already holds a test named "edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:229` TASK 6 takes over "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:292` TASK 10 takes over "scratch › isScratchPath from a linked worktree is false for a main-checkout file and true for the main checkout's tmp/" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:293` TASK 10 takes over "scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 6 — the build records it failing again
- `docs/plans/202612/1173-skip-gateguard-checklists-plan.md:294` TASK 10 takes over "scratch › isScratchPath is true for a path outside the repository" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 1 — the build records it failing again
