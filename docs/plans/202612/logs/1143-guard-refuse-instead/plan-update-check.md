Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Guard context, the private retry log and the hard-deny tier | 3 | 23 | 12.6 |
| 2 | The tier table, the refusal on all five hosts and shell secrets | 3 | 24 | 16.0 |
| 3 | Lost work, feature-worktree cleanups, the Read tool and friction counts | 4 | 20 | 9.9 |
| 4 | Production, consumer rules and edit tiers | 3 | 20 | 10.3 |
| 5 | Permission files, the guard command, the migration and the tier matrix | 4 | 22 | 12.8 |
| 6 | `bkit check`, rule wording, docs, live checks and the rebuild | 5 | 6 | 7.5 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 7 | 1 |
| 2 | 1 | 9 | 2 |
| 3 | 1 | 7 | 2 |
| 4 | 2 | 7 | 1 |
| 5 | 2 | 7 | 1 |
| 6 | 2 | 10 | 2 |
| 7 | 3 | 7 | 1 |
| 8 | 3 | 6 | 1 |
| 9 | 3 | 4 | 2 |
| 10 | 3 | 3 | 1 |
| 11 | 4 | 9 | 3 |
| 12 | 4 | 4 | 3 |
| 13 | 4 | 7 | 2 |
| 14 | 5 | 9 | 3 |
| 15 | 5 | 6 | 1 |
| 16 | 5 | 7 | 2 |
| 17 | 5 | 0 | 0 |
| 18 | 6 | 6 | 2 |
| 19 | 6 | 0 | 0 |
| 20 | 6 | 0 | 0 |
| 21 | 6 | 0 | 0 |
| 22 | 6 | 0 | 0 |

## Problems

None.

## Existence (refuses the plan)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1066` TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1066` TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1066` TASK 6: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1191` TASK 11: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` already holds a test named "T6 — guardrails.cjs installed mirror is its rendered template" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1281` TASK 14: `.bkit/core/engine/install/write.test.ts` already holds a test named "no retired value is in the shipped .bkit/shared/.claude/settings.json at its path" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/logs/1143-guard-refuse-instead/plan-v2-reviewed.md:1333` TASK 16: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` already holds a test named "#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver" — name the update to it in TEST FIRST, or give the new test a new name
