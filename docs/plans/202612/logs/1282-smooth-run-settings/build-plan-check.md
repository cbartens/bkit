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
| 7 | Planned tests the build took over | 1 | 1 | 0.8 |
| 8 | Uninstall leaves a file that Codex loads | 1 | 7 | 3.5 |
| 9 | Challenge round 3 findings | 2 | 5 | 3.6 |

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
| 17 | 7 | 1 | 1 |
| 18 | 8 | 7 | 1 |
| 19 | 9 | 1 | 1 |
| 20 | 9 | 4 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1282-smooth-run-settings-plan.md:580` TASK 19: `.bkit/core/engine/install/codex-config.test.ts` already holds a test named "selects no bkit profile while the project writes permissions as an inline table" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1282-smooth-run-settings-plan.md:589` TASK 20: `.bkit/core/engine/install/codex-config.test.ts` already holds a test named "keeps a project's own :workspace selection through merge and strip" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1282-smooth-run-settings-plan.md:589` TASK 20: `.bkit/core/engine/install/codex-config.test.ts` already holds a test named "selects :workspace again when the strip leaves a profile that bkit's selector covered" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1282-smooth-run-settings-plan.md:384` TASK 6 takes over "cursor cli.json pre-approves the configured tracker once and skips tracker none" in `.bkit/core/engine/install/cloud-env.test.ts` from TASK 4 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:484` TASK 13 takes over "adds no codex_app tool approval under a stricter server-wide approval mode" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:485` TASK 13 takes over "adds no network or write grant to a bkit profile that extends read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:486` TASK 13 takes over "adds no write grant below a folder the consumer denied or made read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:514` TASK 15 takes over "flags a legacy sandbox_mode in the project Codex config" in `.bkit/core/engine/checks/after/host-permissions.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:539` TASK 17 takes over "codex-mcp-approval fires for a missing tracker table and stays quiet once it is approved" in `.bkit/core/engine/checks/tips/catalogue.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:560` TASK 18 takes over "writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:561` TASK 18 takes over "keeps a profile name the consumer chose in default_permissions and extends through merge and strip" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:562` TASK 18 takes over "adds no network or write grant to a bkit profile that extends read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:563` TASK 18 takes over "adds no write grant below a folder the consumer denied or made read-only" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:564` TASK 18 takes over "strips every entry that holds bkit's value after the consumer tightened a setting" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:565` TASK 18 takes over "adds no write grant below a folder closed in an inline table or by an unknown value" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 13 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:592` TASK 20 takes over "strips only bkit keys and tables on uninstall and returns null when empty" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1282-smooth-run-settings-plan.md:593` TASK 20 takes over "keeps the bkit profile while a consumer profile extends it" in `.bkit/core/engine/install/codex-config.test.ts` from TASK 11 — the build records it failing again
