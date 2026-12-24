Verdict: PASS
Fixed: 6

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: OpenCode config that outranks bkit's rows — a managed run refuses and names the file when a config OpenCode ranks above `.opencode/opencode.json` names `experimental.tool.auto` or exists and cannot be read; red: `expected null to match object { tier: 'deny' }` for the global `opencode.json`, green: 9 config files, 3 environment variables and the outer-checkout case (`.bkit/core/hooks/guardrails-tiers.js` `opencodeOverride`)
NOTE — Gap 1 source check — OpenCode 2.6.5 ranks policies in this order, first wins: managed folder and preferences, integrations, well-known, global folder, `OPENCODE_CONFIG`, `opencode.json` then `opencode.jsonc` from the filesystem root down to the session's folder, `.opencode/` folders from the outermost down, the per-project folder under the global folder, `OPENCODE_CONFIG_CONTENT` (`~/.opencode/bin/opencode` `Config.load`, `ConfigDiscovery.discover`, `u6`)
NOTE — Gap 1 differences from the instruction — the walk goes on above the checkout root, because OpenCode's does, and covers the `.opencode` folders above it, where one that holds bkit's own rows still passes (a linked worktree under the main checkout); the global folder is `OPENCODE_CONFIG_DIR`, else `opencode` under `XDG_CONFIG_HOME` or `~/.config`; `config.json` is not checked, because OpenCode loads no settings from it (only its update notifier reads it); `OPENCODE_CONFIG_CONTENT` is checked as instructed, although it ranks below bkit's rows
NOTE — Gap 1 action spelling — the policy action is a fixed list of names compared with `===`, so no wildcard action can match `experimental.tool.auto`; nothing to cover
NOTE — Gap 1 left out — OpenCode's managed folder (`/Library/Application Support/opencode`, `/etc/opencode`, `ProgramData\opencode`), macOS managed preferences, integration and well-known organisation configs
DONE — Gap 2: restart clause — dropped; `Config.load` watches the config files and reloads them, and each permission check reads the current entries; red: `not to contain 'restart'`, green
DONE — Gap 3: Codex prompt rule — with reviewer `user` the call's checkout must hold the owner-answer `prompt` rule for the `npx bkit` form in `.codex/rules/bkit.rules`, else the refusal names `bkit upgrade` and a new chat; red: `no rules file: expected null to match object`, green against the text `buildCodexRules` renders (`codexRulesAsk`)
DONE — Gap 4: unreadable Codex reviewer — the refusal says bkit could not read the approvals reviewer from this chat's session log and to start a new chat or use the terminal command; a reviewer that was read and is not `user` keeps its text; red: `to contain 'could not read the approvals reviewer'`, green
DONE — Gap 5: Grok rows — `buildGrokAskRows` returns the four rows in the given order, generated from the tier-table row, and `GROK_BKIT_ROW` recognises that shape only; red: 4 tests in `shell-permissions.test.ts`, green (`.bkit/core/engine/install/shell-permissions.ts`)
DONE — Gap 6: Grok check — a row counts only as an item of the parsed `permission.ask` list; for a file bkit cannot edit, `bkit check` says it cannot tell whether the rows are there, and check, install and upgrade say to check by hand and add any that is missing; red: 2 tests in `host-permissions.test.ts`, green
DONE — Tests changed as directed — the Codex and OpenCode fixtures hold the rule file and use an empty global OpenCode config; the null and undefined reviewer cases moved from the planned Codex test to the new unreadable-log test; the hand-added Grok rows case now expects `missing` to name every row; `managed sensitive-file owner answers…` passes reviewer `auto_review` so its exact text still applies
DONE — Named tests — `guardrails-tiers.test.ts` 77, `guardrails-parity.integration.test.ts` 116, `modules/index.integration.test.ts` 241, `upgrade.integration.test.ts` 102 all pass; `shell-permissions.test.ts`, `host-permissions.test.ts`, `modules/opencode.integration.test.ts` and `uninstall.integration.test.ts` pass with no failure; `tsc --noEmit`, `tsc -p tsconfig.test.json`, prettier and oxlint on the changed files exit 0
DONE — Order of runs — `upgrade.integration.test.ts` ran before the last edit, which moved file reading in `guardrails-tiers.js` into `hostConfigText`; every other named file ran after it
DONE — Linter — 4 conditionals in the parity test's setting loop failed oxlint, so the loop now runs over `OWNER_ASK_GUARDED` with the same assertions
NOTE — Red until upgrade runs — `guardrails-cursor.integration.test.ts`: `T6 — guardrails.cjs installed mirror is its rendered template`, and `cursor`, `claude`, `codex` and `agents: mirror matches its template`
DONE — Slop check — `bkit ci slop` reports no finding in the sources; its 5 net findings are the 5 stale guardrails mirrors, which still hold the earlier `opencodeConfigAsks`; run it again after upgrade
NOTE — Skipped on the caller's instruction — `bkit:generate`, `bkit tests changed`, the group gate and the knowledge ledger
NOTE — Open, not fixed: OpenCode session folder — OpenCode loads configs from the session's folder, but the plugin passes only the call's `workdir`, so a config in a session folder below that `workdir`, or in another checkout, is not checked; the fix belongs in `.opencode/plugin/bkit-guardrails.js`, outside the approved files
NOTE — Open, not fixed: OpenCode project config turned off — with `OPENCODE_DISABLE_PROJECT_CONFIG` or `OPENCODE_CONFIG_PROJECT_DISABLE` set, OpenCode does not load bkit's rows, and the guard does not check for that
NOTE — Open, not fixed: Grok forms without a row — `pnpm bkit`, `npx @cbartens/bkit`, `node …/cli.js` and a variable program match none of the four rows
