Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1006-make-shell-hooks-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Shared shell lexer, fail-closed templates, and five-host `classifyShell` | 3 | 10 | 11.4 |
| 2 | Hook-derived host permissions, retired-row migration, live OpenCode check, and mirror sync | 3 | 9 | 10.1 |
| 3 | Challenge round 1 findings | 5 | 5 | 7.5 |
| 4 | Challenge round 1 findings | 4 | 4 | 5.8 |
| 5 | Planned tests the build took over | 3 | 3 | 2.3 |
| 6 | Challenge round 2 findings | 5 | 5 | 9.9 |
| 7 | Challenge round 2 findings | 2 | 5 | 3.7 |
| 8 | Planned tests the build took over | 1 | 1 | 0.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 3 | 2 |
| 2 | 1 | 2 | 1 |
| 3 | 1 | 5 | 2 |
| 4 | 2 | 4 | 3 |
| 5 | 2 | 3 | 3 |
| 6 | 2 | 2 | 1 |
| 7 | 3 | 1 | 1 |
| 8 | 3 | 1 | 1 |
| 9 | 3 | 1 | 1 |
| 10 | 3 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 1 | 1 |
| 14 | 4 | 1 | 1 |
| 15 | 4 | 1 | 1 |
| 16 | 5 | 1 | 1 |
| 17 | 5 | 1 | 1 |
| 18 | 5 | 1 | 1 |
| 19 | 6 | 1 | 1 |
| 20 | 6 | 1 | 1 |
| 21 | 6 | 1 | 1 |
| 22 | 6 | 1 | 1 |
| 23 | 6 | 1 | 1 |
| 24 | 7 | 1 | 1 |
| 26 | 7 | 4 | 1 |
| 25 | 8 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1006-make-shell-hooks-plan.md:388` TASK 19: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1006-make-shell-hooks-plan.md:424` TASK 23: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` already holds a test named "env split-string variants and long wrapper options do not bypass deny, ask, or private-key tiers" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1006-make-shell-hooks-plan.md:449` TASK 26: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` already holds a test named "cursor: mirror matches its template" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1006-make-shell-hooks-plan.md:449` TASK 26: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` already holds a test named "claude: mirror matches its template" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1006-make-shell-hooks-plan.md:449` TASK 26: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` already holds a test named "codex: mirror matches its template" — name the update to it in TEST FIRST, or give the new test a new name
- `docs/plans/202612/1006-make-shell-hooks-plan.md:449` TASK 26: `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts` already holds a test named "agents: mirror matches its template" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1006-make-shell-hooks-plan.md:353` TASK 16 takes over "all five installed hooks give one verdict for the same command table" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1006-make-shell-hooks-plan.md:363` TASK 17 takes over "path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1006-make-shell-hooks-plan.md:373` TASK 18 takes over "double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1006-make-shell-hooks-plan.md:467` TASK 25 takes over "wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 19 — the build records it failing again
