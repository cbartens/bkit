Problems: 0
Existence: 0

<!-- verdict:end -->

# Plan Check

Plan: `docs/plans/202612/1234-owner-answer-chat-plan.md`. Caps: 5 tasks and 25 TEST FIRST tests per group; 10 tests across 3 test files per task.

## Groups

<!-- prettier-ignore -->
| Group | Title | Tasks | TEST FIRST tests | KB |
| --- | --- | --- | --- | --- |
| 1 | Owner answers go through the host's Allow prompt | 5 | 11 | 14.1 |
| 2 | Keep the deny rows winning, and keep bkit's own rows out of `bkit check` | 2 | 4 | 3.5 |
| 3 | Planned tests the build took over | 1 | 1 | 0.9 |
| 4 | Challenge round 1 findings | 5 | 13 | 12.3 |
| 5 | Group 4 verification gaps | 2 | 2 | 3.1 |
| 6 | Planned tests the build took over | 1 | 1 | 0.8 |
| 7 | Challenge round 2 findings | 3 | 5 | 7.6 |
| 8 | One standard form for owner answers (option E) | 3 | 22 | 13.0 |
| 9 | Codex exception to the standard form (npx bkit) | 2 | 7 | 5.9 |
| 10 | Planned tests the build took over | 2 | 2 | 1.9 |

## Tasks

<!-- prettier-ignore -->
| Task | Group | Tests | Test files |
| --- | --- | --- | --- |
| 1 | 1 | 4 | 3 |
| 2 | 1 | 6 | 3 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 0 | 0 |
| 5 | 1 | 0 | 0 |
| 6 | 2 | 1 | 1 |
| 7 | 2 | 3 | 1 |
| 8 | 3 | 1 | 1 |
| 9 | 4 | 3 | 2 |
| 10 | 4 | 6 | 3 |
| 11 | 4 | 1 | 1 |
| 12 | 4 | 2 | 1 |
| 13 | 4 | 1 | 1 |
| 15 | 5 | 1 | 1 |
| 16 | 5 | 1 | 1 |
| 14 | 6 | 1 | 1 |
| 17 | 7 | 2 | 1 |
| 18 | 7 | 1 | 1 |
| 19 | 7 | 2 | 1 |
| 20 | 8 | 9 | 3 |
| 21 | 8 | 10 | 1 |
| 22 | 8 | 3 | 3 |
| 23 | 9 | 4 | 2 |
| 26 | 9 | 3 | 2 |
| 24 | 10 | 1 | 1 |
| 25 | 10 | 1 | 1 |

## Problems

None.

## Existence (reported only)

None.

## Planned test names already in use (reported only)

- `docs/plans/202612/1234-owner-answer-chat-plan.md:735` TASK 26: `.bkit/core/engine/install/shell-permissions.test.ts` already holds a test named "codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples" — name the update to it in TEST FIRST, or give the new test a new name

## Tests that change hands (reported only)

- `docs/plans/202612/1234-owner-answer-chat-plan.md:519` TASK 8 takes over "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:535` TASK 9 takes over "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:536` TASK 9 takes over "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:537` TASK 9 takes over "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 3 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:547` TASK 10 takes over "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 8 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:548` TASK 10 takes over "writes the decisions apply --by=owner ask row for every CLI form" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:549` TASK 10 takes over "generated host patterns match classifyShell on every host and fail on table drift" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:550` TASK 10 takes over "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" in `.bkit/core/engine/checks/after/host-permissions.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:551` TASK 10 takes over "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" in `.bkit/core/engine/checks/before/files.integration.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:594` TASK 15 takes over "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:603` TASK 16 takes over "the owner-answer ask reason names an owner answer, not a production command" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 11 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:619` TASK 14 takes over "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:670` TASK 20 takes over "decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 15 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:671` TASK 20 takes over ""$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:672` TASK 20 takes over "an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 12 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:675` TASK 20 takes over "the variable form of decisions apply --by=owner gets the same verdict on all five hosts" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:676` TASK 20 takes over "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 9 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:677` TASK 20 takes over "the owner-answer ask reason names an owner answer, not a production command" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 16 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:678` TASK 20 takes over "decisions apply --by=owner asks in a managed run on Claude" in `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` from TASK 1 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:687` TASK 21 takes over "generated host patterns match classifyShell on every host and fail on table drift" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:688` TASK 21 takes over "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 14 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:689` TASK 21 takes over "the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:690` TASK 21 takes over "writes the decisions apply --by=owner ask row for every CLI form" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:691` TASK 21 takes over "the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:692` TASK 21 takes over "the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 17 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:693` TASK 21 takes over "verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 17 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:694` TASK 21 takes over "the owner-answer ask rows ask for a quoted or variable --by value" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 18 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:695` TASK 21 takes over "the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 19 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:705` TASK 22 takes over "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 6 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:706` TASK 22 takes over "decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict" in `.bkit/core/engine/install/modules/index.integration.test.ts` from TASK 2 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:707` TASK 22 takes over "detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json" in `.bkit/core/engine/checks/before/files.integration.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:725` TASK 23 takes over "every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path" in `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` from TASK 20 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:726` TASK 23 takes over "the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md" in `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` from TASK 20 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:737` TASK 26 takes over "writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 21 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:738` TASK 26 takes over "bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory" in `.bkit/core/engine/checks/after/host-permissions.test.ts` from TASK 7 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:754` TASK 24 takes over "bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory" in `.bkit/core/engine/checks/after/host-permissions.test.ts` from TASK 10 — the build records it failing again
- `docs/plans/202612/1234-owner-answer-chat-plan.md:764` TASK 25 takes over "the rendered OpenCode config denies sudo bkit decisions apply --by=owner" in `.bkit/core/engine/install/shell-permissions.test.ts` from TASK 22 — the build records it failing again
