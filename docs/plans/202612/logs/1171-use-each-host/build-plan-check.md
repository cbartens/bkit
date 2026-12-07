Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1171-use-each-host-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Render the hard-deny table into each host's own deny list | 5 | 11 | 10.6 |
| 2 | Align the Codex root-delete test with the plan | 1 | 1 | 1.3 |
| 3 | Hook tidy-up, docs and live proof | 4 | 2 | 7.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 1 | 3 | 2 |
| 4 | 1 | 3 | 2 |
| 5 | 1 | 3 | 1 |
| 10 | 2 | 1 | 1 |
| 6 | 3 | 0 | 0 |
| 7 | 3 | 2 | 2 |
| 8 | 3 | 0 | 0 |
| 9 | 3 | 0 | 0 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1171-use-each-host-plan.md:364` TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` already holds a test named "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1171-use-each-host-plan.md:364` TASK 3: `.bkit/core/engine/install/shell-permissions.test.ts` already holds a test named "codex rules › every match example is denied by classifyShell and every not_match example is not" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1171-use-each-host-plan.md:364` TASK 3: `.bkit/core/engine/install/modules/index.integration.test.ts` already holds a test named "codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1171-use-each-host-plan.md:410` TASK 10 takes over "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered row, each with match and not_match examples" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 3 — the build records it failing again
