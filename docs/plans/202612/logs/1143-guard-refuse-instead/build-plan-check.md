Problems: 0
Existence: 8

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1143-guard-refuse-instead-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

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
| 7 | Owner fix round for the group 6 gaps | 3 | 0 | 3.2 |
| 8 | Planned tests the build took over | 3 | 3 | 2.2 |
| 9 | Planned tests the build took over | 2 | 2 | 1.3 |
| 10 | Planned tests the build took over | 1 | 1 | 0.9 |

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
| 29 | 7 | 0 | 0 |
| 30 | 7 | 0 | 0 |
| 31 | 7 | 0 | 0 |
| 23 | 8 | 1 | 1 |
| 24 | 8 | 1 | 1 |
| 25 | 8 | 1 | 1 |
| 26 | 9 | 1 | 1 |
| 27 | 9 | 1 | 1 |
| 28 | 10 | 1 | 1 |

## Problems

None.

## Existence (reported only)

- `docs/plans/202612/1143-guard-refuse-instead-plan.md:992` — TASK 4: `SHELL_ASK_TABLE` is not in `.bkit/core/hooks/guardrails-tiers.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:994` — TASK 4: `gitAskRule` is not in `.bkit/core/hooks/guardrails-tiers.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:995` — TASK 4: `shellAskRule` is not in `.bkit/core/hooks/guardrails-tiers.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:996` — TASK 4: `askRule` is not in `.bkit/core/hooks/guardrails-tiers.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1037` — TASK 5: `ocPendingHolds` is not in `.bkit/core/.opencode/plugin/bkit-guardrails.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1038` — TASK 5: `OC_HOLD_MAX` is not in `.bkit/core/.opencode/plugin/bkit-guardrails.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1039` — TASK 5: `OC_RETRY_SUFFIX` is not in `.bkit/core/.opencode/plugin/bkit-guardrails.js`
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1040` — TASK 5: `holdOnceKey` is not in `.bkit/core/.opencode/plugin/bkit-guardrails.js`

## Planned test names already in use (reported only)

- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "refuse-once tier › recoverable git commands are refused once" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "allow tier › git stash list and show are allowed anywhere" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "allow tier › a bkit [skip ci] commit is not refused" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "chained and wrapped forms keep their tier" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "a command past the analysis limit is a hard deny with split advice" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1018` TASK 4: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` already holds a test named "a command past the parse deadline is refused once" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "refuse once — Claude Code refuses, then runs the identical retry" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "refuse once — Cursor refuses, then runs the identical retry" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "refuse once — Antigravity refuses, then runs the identical retry" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "refuse once — OpenCode refuses through the shared store, then runs the identical retry" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "bkit tests jump is refused once on every host" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1051` TASK 5: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "a command the lexer cannot fully analyse is a hard deny on every host" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1505` TASK 23 takes over "lost work › single-file restore of a modified path is a hard deny" in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1514` TASK 24 takes over "lost work › a forced git clean -x or -X counts as at risk on a clean tree" in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1523` TASK 25 takes over "main checkout › a branch switch, stash push and plain reset, restore and clean are refused once" in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 8 — the build records it failing again
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1538` TASK 26 takes over "readBkitConfig › reads bkit.guard and reports a malformed value" in `.bkit/core/engine/shared/settings.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1547` TASK 27 takes over "detectInvalidGuardConfig › reports bkit-guard-invalid with its fix" in `.bkit/core/engine/checks/before/repo.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1143-guard-refuse-instead-plan.md:1562` TASK 28 takes over "shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 14 — the build records it failing again
