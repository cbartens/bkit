Problems: 0
Existence: 2

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202611/1019-git-rules-shell-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Pre-push hints stop telling agents to push raw | 1 | 3 | 1.6 |
| 2 | One ask tier, the message and Codex hold-once | 4 | 17 | 9.2 |
| 3 | Migration, ledger, docs and final build | 3 | 5 | 4.8 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 1 |
| 2 | 2 | 10 | 3 |
| 3 | 2 | 2 | 2 |
| 4 | 2 | 5 | 2 |
| 5 | 2 | 0 | 0 |
| 6 | 3 | 5 | 1 |
| 7 | 3 | 0 | 0 |
| 8 | 3 | 0 | 0 |

## Problems

None.

## Existence (reported only)

- `docs/plans/202611/1019-git-rules-shell-plan.md:304` — TASK 5: `dist/` does not exist
- `docs/plans/202611/1019-git-rules-shell-plan.md:358` — TASK 8: `dist/` does not exist

## Planned test names already in use (reported only)

- `docs/plans/202611/1019-git-rules-shell-plan.md:271` TASK 3: `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` already holds a test named "hands the ask tier to Antigravity's own approval prompt" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202611/1019-git-rules-shell-plan.md:328` TASK 6: `.bkit/core/engine/install/write.test.ts` already holds a test named "shipped list holds mcp__claude_ai_Linear__* for .claude/settings.json permissions.allow" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202611/1019-git-rules-shell-plan.md:292` TASK 4 takes over "ASK on \" in `.bkit/core/engine/install/modules/index.integration.test.ts` from TASK 2 (same group: one test, one baseline)
