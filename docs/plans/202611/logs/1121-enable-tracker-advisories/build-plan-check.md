Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/1121-enable-tracker-advisories-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Enable Antigravity tracker advisories, diagnostics, and session setup docs | 3 | 5 | 10.3 |
| 2 | Challenge round 1 findings | 2 | 2 | 2.7 |
| 3 | Five-host parity for `bkit status`, `bkit doctor` and session setup docs (run 2) | 4 | 6 | 12.3 |
| 4 | Challenge round 1 findings | 1 | 2 | 1.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 1 | 1 |
| 4 | 2 | 1 | 1 |
| 5 | 2 | 1 | 1 |
| 6 | 3 | 3 | 1 |
| 7 | 3 | 3 | 1 |
| 8 | 3 | 0 | 0 |
| 9 | 3 | 0 | 0 |
| 10 | 4 | 2 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202611/1121-enable-tracker-advisories-plan.md:278` TASK 10: `.bkit/core/engine/commands/install/doctor.test.ts` already holds a test named "runDoctor never advises bkit install --codex for the consumer-owned .codex/config.toml" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202611/1121-enable-tracker-advisories-plan.md:280` TASK 10 takes over "runDoctor prints codex host diagnostics when codex is installed" in `.bkit/core/engine/commands/install/doctor.test.ts` from TASK 7 — the build records it failing again
