Verdict: FAIL
Failures: 4
Fixable: true
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against the working tree versus `HEAD` (`tmp/bkit-diff-1234-owner-answer-hosts.md`, plus `docs/decisions.jsonl`, which changed after the diff was cut). The caller's accepted differences were applied as deviations: four plain Grok `Bash(bkit …)` / `Bash(npx bkit …)` rows; the Codex prompt-rule check and the OpenCode other-config / environment-variable refusals; the Antigravity App row `not run` plus deferral `1234-antigravity-app-owner-answer-prompt-not-seen`; owner-only boxes and the pre-push gate suite; no `docs/architecture.md` change (a text search finds no host config file named there).
- Tasks 1 to 4: every `TEST FIRST` test exists with the planned name, and every `Derived Test Matrix` row has its test: `guardrails-tiers.test.ts` (Codex reviewer `user`, unreadable log, missing prompt rule; OpenCode policy present and higher-ranked config; Antigravity every mode; `--by=manager` / `--by=headless` on every host and mode), `guardrails-parity.integration.test.ts` (latest-turn reviewer; record per setting), `guardrails-antigravity.integration.test.ts` (`force_ask` on every call, nothing held), `shell-permissions.test.ts` and `modules/index.integration.test.ts` (Grok rows), `modules/opencode.integration.test.ts` (policies). Upgrade, uninstall and `bkit check` coverage is in `upgrade.integration.test.ts`, `uninstall.integration.test.ts` and `host-permissions.test.ts`.
- Test results were judged by reading only, as instructed. The remediation log's green run predates later code: the OpenCode environment-variable refusal (the log still lists it as open, while `ownerPromptGap` and the tiers test now cover it). Whether the current files pass rests on the caller's run in progress.
- Existing tests changed by the build: `decisions apply --by=owner asks on Claude and Antigravity …` (expectation rewritten for the Antigravity ask) and `managed sensitive-file owner answers …` (now passes reviewer `auto_review` and asserts the new exact refusal text). Both still assert exact verdicts; neither is loosened. No test-first audit report was supplied.
- Task 5: `pnpm build` and the upgrade ran: `dist/**` and the five installed guardrails copies hold `ownerPromptGap`, `opencodeOverride` and the environment-variable check, the Codex copy holds `latestReviewer`, and the Antigravity copy prints `force_ask`. `.bkit/providers.md` and `.bkit/README.md` match their sources. The verification record's rows match `OWNER_ASK_SETTINGS`. The decision row `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked` supersedes `1234-owner-answer-asks-on-prompting-hosts`. Knowledge rows `opencode-auto-asks-only-with-an-experimental-tool-auto-policy` and `codex-app-server-thread-start-saves-folder-trust` and the two deferrals match the code. Task 5 is left off `Tasks` because of the four gaps below.
- The one `Fixable: false` gap (Grok saved grants) needs the owner to pick a route. Once that choice is recorded as a decision, it becomes `Fixable: true`.
- Open limits that the plan's `DONE WHEN` does not cover, noted and not counted as gaps: deferral `1234-opencode-guard-does-not-see-session-folder-config` (`needs-decision`); Grok forms that match no row (`pnpm bkit`, `npx @cbartens/bkit`, `node …/cli.js`, a variable program), which no bkit hook sees on Grok.
- `.grok/config.toml` at the repo root is untracked (`?? .grok/`). The upgrade wrote it, and it belongs in the commit with the other installed files.

## Identified Gaps Log

TASK 5: `.bkit/core/.bkit/providers.md` § Guardrails verification record, `Grok Build` row — build-challenge-2 TASK 1 (HIGH, left to the owner) is unresolved: a saved Grok "Always allow" / "don't ask again" grant satisfies bkit's `.grok/config.toml` ask rows, so later owner answers run with no person, yet the row gives Grok `host rule` with only a "answer with a one-time yes" note. No owner decision picks a route (a `bkit check` advisory for `[ui] remember_tool_approvals = false`, Grok recorded as not certain to prompt, or the risk accepted by the owner), no accepted difference covers it, and the record shows no result after an "Always allow" answer — Fixable: false
TASK 5: `.bkit/core/.bkit/providers.md:609` § Permissions / auto-approve, `Modes` row, OpenCode cell still says `--auto` and `Auto-accept permissions` "approve every `ask` row"; with bkit's `policies` rows OpenCode prompts for the owner answer under `--auto`. The plan's `Documentation Updates` row names § Permissions / auto-approve — Fixable: true
TASK 5: the docs name fewer OpenCode managed-run refusal cases than `ownerPromptGap` / `opencodeOverride` in `.bkit/core/hooks/guardrails-tiers.js`: `docs/security.md` says "no other readable config sets that policy", but a config that exists and cannot be read also refuses, and it leaves out the `OPENCODE_DISABLE_PROJECT_CONFIG` / `OPENCODE_CONFIG_PROJECT_DISABLE` case; the `.bkit/instructions.md` `guardrails-decisions-owner` `fires:` line leaves out the environment-variable case; the `.bkit/core/.bkit/providers.md` Owner answers row leaves out the `.opencode` folders above the checkout, `OPENCODE_CONFIG_CONTENT` and an unreadable config — Fixable: true
TASK 5: `docs/testing.md` — the plan's row "Coverage of the changed test files" is done only for `guardrails-antigravity.integration.test.ts`, `guardrails-parity.integration.test.ts` and `shell-permissions.test.ts`; the rows for `.bkit/core/engine/install/modules/index.integration.test.ts` (line 967, new `bkit check reports a missing Grok owner-answer ask row`), `.bkit/core/engine/install/modules/opencode.integration.test.ts` (lines 1083-1087, new `opencode.json — owner-answer policies`), `.bkit/core/engine/commands/install/uninstall.integration.test.ts` (line 924, new `.grok/config.toml` removal) and `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (line 929, new Grok and OpenCode policy upgrade cases) do not name the new coverage — Fixable: true
