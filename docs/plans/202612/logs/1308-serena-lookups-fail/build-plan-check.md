Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1308-serena-lookups-fail-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Make Serena lookup-only by context, wire it on every host and document it | 5 | 8 | 11.8 |
| 2 | Challenge round 1 findings | 5 | 8 | 5.8 |
| 3 | Verify the Antigravity workspace alias | 1 | 1 | 1.1 |
| 4 | Challenge round 2 findings | 5 | 7 | 7.9 |
| 5 | Verify gaps from Group 4 | 3 | 3 | 3.4 |
| 6 | Challenge round 2 findings | 5 | 5 | 5.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 1 | 3 | 3 |
| 3 | 1 | 3 | 2 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 1 | 1 |
| 8 | 2 | 1 | 1 |
| 9 | 2 | 4 | 3 |
| 10 | 2 | 1 | 1 |
| 11 | 3 | 1 | 1 |
| 12 | 4 | 1 | 1 |
| 13 | 4 | 1 | 1 |
| 14 | 4 | 2 | 1 |
| 15 | 4 | 2 | 2 |
| 16 | 4 | 1 | 1 |
| 21 | 5 | 1 | 1 |
| 22 | 5 | 1 | 1 |
| 23 | 5 | 1 | 1 |
| 17 | 6 | 1 | 1 |
| 18 | 6 | 1 | 1 |
| 19 | 6 | 1 | 1 |
| 20 | 6 | 1 | 1 |
| 24 | 6 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1308-serena-lookups-fail-plan.md:590` TASK 20: `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` already holds a test named "workflow restoration and switch context forbid quoting registered project names on activation failure" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1308-serena-lookups-fail-plan.md:437` TASK 9 takes over "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" in `.bkit/core/engine/audits/templates/templates-content.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:438` TASK 9 takes over "Antigravity Serena ships as a workspace plugin" in `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:439` TASK 9 takes over "live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command" in `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:463` TASK 11 takes over "adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies" in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:531` TASK 21 takes over "ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary" in `.bkit/core/engine/audits/templates/templates-content.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:540` TASK 22 takes over "every workflow handover and stop exit after switching restores the language server to the repo root" in `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` from TASK 16 — the build records it failing again
- `docs/plans/202612/1308-serena-lookups-fail-plan.md:600` TASK 24 takes over "bkit's own workflow, prompt and rules text sits exactly at the committed ceilings" in `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` from TASK 23 — the build records it failing again
