Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1282-smooth-run-settings-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Ship `.codex/config.toml` and align smooth-run settings and checks across all five hosts | 5 | 18 | 23.3 |
| 2 | Make the Cursor tracker test pass the type check | 1 | 1 | 0.9 |
| 3 | Keep a consumer's Codex config valid, stricter and unlinked | 1 | 5 | 4.4 |
| 4 | Challenge round 1 findings | 5 | 7 | 6.1 |
| 5 | Make the Codex config merge and strip simpler | 1 | 5 | 2.7 |
| 6 | Challenge round 2 findings | 3 | 6 | 5.2 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 5 | 1 |
| 2 | 1 | 4 | 3 |
| 3 | 1 | 5 | 3 |
| 4 | 1 | 4 | 2 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 3 | 5 | 2 |
| 8 | 4 | 1 | 1 |
| 9 | 4 | 1 | 1 |
| 10 | 4 | 1 | 1 |
| 11 | 4 | 2 | 1 |
| 12 | 4 | 2 | 1 |
| 13 | 5 | 5 | 1 |
| 14 | 6 | 2 | 2 |
| 15 | 6 | 3 | 1 |
| 16 | 6 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Tests that change hands (reported only)

- `docs/plans/202612/1282-smooth-run-settings-plan.md:370` TASK 6 takes over "cursor cli.json pre-approves the configured tracker once and skips tracker none" in `.bkit/core/engine/install/cloud-env.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:470` TASK 13 takes over "adds no codex_app tool approval under a stricter server-wide approval mode" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:471` TASK 13 takes over "adds no network or write grant to a bkit profile that extends read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:472` TASK 13 takes over "adds no write grant below a folder the consumer denied or made read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:500` TASK 15 takes over "flags a legacy sandbox_mode in the project Codex config" in `.bkit/core/engine/checks/after/host-permissions.test.ts` from TASK 9 — the build records it failing again
