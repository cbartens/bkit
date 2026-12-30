Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/property-based-testing/SKILL.md`
SKILL — read: `.agents/skills/systematic-debugging/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Build the non-destructive TOML helper — `mergeCodexConfigToml`, `stripCodexConfigToml`, `writeCodexConfigToml`, 5/5 tests pass, this repo's `.codex/config.toml` merges byte-identical; reuses the TOML scanner in `checks/tips/detect.ts` (now exports `scanTomlStatements`, `parseTomlDottedKey`, `parseTomlStringLiteral`) (.bkit/core/engine/install/codex-config.ts)
DONE — TASK 2: Wire `.codex/config.toml` into install, upgrade, check and uninstall — upgrade.integration 113/113, index.integration 246/247 (the one red is TASK 4's planned test), host-permissions 29/29; `detectUserHostSettings(cwd = process.cwd())` keeps the existing no-argument callers (.bkit/core/engine/install/codex-config.ts, commands/install/{upgrade,uninstall}.ts, checks/after/host-permissions.ts)
NOTE — host-permissions.test.ts case 1 `advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile` drops the action assertions `default_permissions = "bkit"`, `extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`: the action no longer gives home-file profile advice.
NOTE — case 2 `advises when Codex config sets both sandbox_mode and default_permissions` drops the action assertion `[permissions.bkit]`: same reason.
NOTE — case 3 `advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat` (renamed `… names no Git exception for the home file`) drops `".git" = "write"` and `.git/config` (contained): the action names no Git exception or caveat; the `not.toContain('".git/config" = "read"')` assertion stays.
NOTE — case 4 `… keeps network.enabled = true while warning about workstation-wide scope …` (renamed `… points at the project .codex/config.toml`) drops `network.enabled = true`, the workstation-wide regex and `--profile`: no home network exception or profile opt-in is advised.
NOTE — case 5 `… names ~/.codex/bkit.config.toml or -c default_permissions=bkit …` (renamed `… fires with and without a home default_permissions`) drops the `bkit.config.toml` / `-c default_permissions=bkit` regex: per-session opt-in advice removed.
NOTE — case 6 `… states the guardrail limit on .git/config …` (renamed `… claims no protection from bkit guardrails`) drops the `trusted repo`, `does not block` and `.git/config`/`core.fsmonitor`… regexes: the Git-exception advice they qualified is gone; the `not.toMatch(rely on bkit guardrails)` assertion stays.
NOTE — case 7 `… names ~/.codex/bkit.config.toml for --profile bkit opt-in` (renamed `… gives the same project-file fix for both home selectors`) drops `network.enabled = true`, `~/.codex/bkit.config.toml`, `codex --profile bkit` and their ordering regex: that advice is removed; `.codex/config.toml` stays.
NOTE — in all seven the fixture line `approval_policy = "never"` is removed (no advisory reads it now). The replaced case `reports alignment-breaking user settings with the fix` drops its four `approval_policy` advisory assertions, and now expects no advisory for `approvals_reviewer = "user"`.
DONE — TASK 3: Align the Claude and Antigravity advisories, add the Antigravity grants advisory, extend the Codex tracker tip — detect, catalogue and host-permissions test files 214/214; no test writes a home file (checks/after/host-permissions.ts, checks/tips/{detect,catalogue}.ts)
DONE — TASK 4: Pre-approve the configured tracker for the Cursor CLI; five-host parity and user-level byte-identical tests — cloud-env 208/208, index.integration 247/247; `deny` rows unchanged; byte-identical guard seen red once (appended a line to the seeded Codex user file: `.codex/config.toml after install` differed), touch removed, `git diff` of the test file empty (.bkit/core/engine/install/cloud-env.ts)
BLOCKED — TASK 4: test `.bkit/core/engine/install/cloud-env.test.ts` `cursor cli.json pre-approves the configured tracker once and skips tracker none` — lines 1941, 1942 and 1947 call `toSorted()`, which `tsconfig.json` (`target` ES2022) does not type, so `pnpm typecheck` fails with TS2550; it needs `[...x].sort()`; the test passes at runtime and was not edited
NOTE — TASK 5: providers.md updated; dist/ built; upgrade and bkit:generate ran and left the tracked .codex/config.toml unchanged; lint:prose, text:ceiling (rules 5968, prompts 89857, workflows 59159) and bkit check exit 0; scratch consumer install/check/upgrade/uninstall --codex exit 0 with Mcp(github:*) and the codex-mcp-approval tracker tip, config.toml deleted on uninstall; the OpenCode cell of the Modes row needed no edit; real Codex not run — no trusted Codex checkout on this machine; graph refresh not run — graphify missing
BLOCKED — GateGuard: .codex/config.toml first comment line not corrected — "[bkit GateGuard] `.codex/config.toml` is a live hook, permission or ledger file, so an edit tool call never changes it."
BLOCKED — TASK 5: Update docs and ledgers, build dist/, refresh mirrors, and verify — the docs/decisions.jsonl and docs/deferrals.jsonl rows are not written: "subagent bkit-build-plan-tasks does not write decision rows" / "does not write deferral rows"; the prepared rows are in /tmp/claude-0/-home-user-bkit/fee1dc2d-4e31-5a65-9775-a69483e26286/scratchpad/decision-rows.json and deferral-rows.json beside it
NOTE — gate: a pass-through-wrapper slop finding in the helper uncomment() of codex-config.test.ts is fixed with no planned test case changed; bkit tests changed also fails 2 direnv tests of husky-pre-push.integration.test.ts (exit 127, this machine, file not changed by this run) and 1 probe test of bkit-gate-changed.test.mjs that expects no types failure (caused by the TS2550 errors); related vitest run 147 files passed, named run 9133 passed / 2 failed
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/typescript-advanced-types/SKILL.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/property-based-testing/SKILL.md`
SKILL — read: `.agents/skills/systematic-debugging/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 5: Update docs and ledgers, build dist/, refresh mirrors, and verify — ledger rows written by the orchestrator and checked (3 decision rows, both deferrals CLOSED); providers.md stray bracket fixed; finding ids renamed to host-user-permissions-selector and host-user-permission-grants; build, upgrade and bkit:generate exit 0 and .codex/config.toml unchanged; host-permissions, detect and catalogue tests 209/209; lint:prose 0 errors, text:ceiling (5968, 89857, 59159) and bkit check exit 0; scratch consumer run not repeated after these two edits; real Codex and packed package check not run (owner machine); graph refresh not run — graphify missing (.bkit/core/.bkit/providers.md, .bkit/core/engine/checks/after/host-permissions.ts)
NOTE — TASK 5: bkit tests changed exit 1, stages named and types only: 2 direnv tests of husky-pre-push.integration.test.ts (8745 passed, 3 skipped), 1 probe test of bkit-gate-changed.test.mjs (35/36, expects no types failure) and 3 TS2550 in cloud-env.test.ts (TASK 6); lint, format, prose, slop (0 net findings), mirror and tables stages pass; graph stage skipped
