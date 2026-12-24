Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 14: shipped Claude ask rows (five `Read(./.env…)`) from .bkit/shared/.claude/settings.json:22-28
SOURCE — TASK 14: v6.2.0 shipped Claude ask list (41 rows) from `git show v6.2.0:.bkit/shared/.claude/settings.json` permissions.ask
SOURCE — TASK 14: `RETIRED_SETTINGS_ENTRIES` shape `{ file, path, value }` and the 12 earlier entries from .bkit/core/engine/install/write.ts:482-509
SOURCE — TASK 14: `pruneRetiredSettingsEntries(rel, doc)` from .bkit/core/engine/install/write.ts:680-703
SOURCE — TASK 14: OpenCode shipped ask entries (`read` `*.env` / `*.env.*`, `webfetch` `{ "*": "ask" }`, `bash` `curl *` / `wget *`) from .bkit/shared/.opencode/opencode.json (seen in the red run output)
SOURCE — TASK 15: retry log line shape `{ at, host, session, agent, cwd, fid, rule, command }` and its path `<git common dir>/bkit-outbox/guard/retries.jsonl` from .bkit/core/hooks/guardrails-retry.js:64-86
SOURCE — TASK 15: `appendFrictionRow` `amount` option, `recurrenceCount` and latest-row-per-key behaviour from .bkit/core/engine/ledgers/journal.ts:230-263
SOURCE — TASK 15: `runCommand(argv, COMMANDS, { classicVerbs, cwd, io })` call shape from .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts:52-61
SOURCE — TASK 16: `bkit.guard.production` is a list of command prefixes from .bkit/core/engine/shared/settings.ts:171-172
SOURCE — TASK 16: `migrateLocalAsks(cwd, { dryRun })` returning moved and kept entries from docs/plans/202612/1143-guard-refuse-instead-plan.md:713
WROTE — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped Claude settings carry no ask rule`
WROTE — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the shipped OpenCode config carries no ask entry`
WROTE — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool`
WROTE — TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated permissions carry no ask row and OpenCode bash keys hold only deny globs`
WROTE — TASK 14: `.bkit/core/engine/install/write.test.ts` `retired settings entries — find and prune › upgrade prunes the v6.2.0 Claude ask entries`
WROTE — TASK 14: `.bkit/core/engine/install/write.test.ts` `retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask`
WROTE — TASK 14: `.bkit/core/engine/install/write.test.ts` `no retired value is in the shipped .bkit/shared/.claude/settings.json at its path` (updated in place: the loop now covers the non-ask entries, and a new check asserts `permissions.ask` is absent and no v6.2.0 ask value sits in `allow`)
WROTE — TASK 14: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — retired permission.bash keys › prunes the retired OpenCode ask entries`
WROTE — TASK 14: `.bkit/core/engine/install/modules/opencode.integration.test.ts` `reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › lists the retry lines since the given time`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › appends one friction row per rule with the count of new retries`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a second roll-up over the same retries raises no count`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › two roll-ups at once count each retry once`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › a bad --since exits 2 and rolls nothing up`
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/guard.integration.test.ts` `bkit guard retries › never writes command text into .bkit/friction.jsonl`
WROTE — TASK 16: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › drops git asks the tiers cover from .claude/settings.local.json`
WROTE — TASK 16: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › moves stack-specific shell asks to bkit.guard.production`
WROTE — TASK 16: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › rewrites Codex prompt rules and OpenCode local asks`
WROTE — TASK 16: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a second run changes nothing`
WROTE — TASK 16: `.bkit/core/engine/install/local-asks.test.ts` `migrateLocalAsks › a dry run writes nothing and returns every moved and kept entry`
WROTE — TASK 16: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1143 — upgrade migrates a 6.2.0 local-ask shape`
WROTE — TASK 16: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` (updated in place: seeds v6.2.0 asks before the upgrade, expects no generated ask row, `Read(./.env)` gone and the consumer's own `Bash(my-custom-tool *)` ask kept)
NOTE — TASK 14: the existing assertions the plan says to rewrite were changed in place so they match the no-ask shape: `shell-permissions.test.ts` (shared templates test and the "generated Claude and OpenCode shell patterns" test), `write.test.ts` `shipped list holds mcp__claude_ai_Linear__*` (`toHaveLength(12)` became `>= 12`), and `opencode.integration.test.ts` at the `curl *` / `wget *` / `webfetch` / filter-branch and `gh` rows and the two `curl *` expectations in the render and reconcile tests. These fail today and pass once the asks are gone.
NOTE — TASK 14: `opencode.integration.test.ts` still holds ask expectations the plan does not list: `PUSH_VERDICTS.plain: "ask"`, `parsed.permission.bash["git push*"]` `toBe("ask")` (line ~585), and `my-own-tool*` / `my-custom-tool *` consumer asks (those consumer ones are fine). Once Task 14 removes every generated ask row, the `git push*` rows turn red, so the code step must update them or the plan should name them.
NOTE — TASK 14: no planned test pins the OpenCode `opencodeVerdict` for the `.env` / webfetch / curl / wget rows reporting refuse-once after the ask rules are deleted. The plan names none: the `permissions-parity` test and `SHELL_GATES` / `READ_GATES` in `index.integration.test.ts` (UPDATE field only, no TEST FIRST line) still expect `"ask"` for `.env` reads, and `opencodeVerdict` reads only the permission file, so after deletion it returns "allow" for those rows. The refuse-once behaviour lives in the OpenCode hook plugin, not the permission file. Flagged for the plan owner; I wrote no extra test because the mandate is the TEST FIRST entries only.
NOTE — TASK 14: the permission-mode tool row is not named in the plan, so the deny-list test asserts at most one non-`Bash(` deny row shaped like a tool name.
NOTE — TASK 15: the "two roll-ups at once" test runs both commands in one process with `Promise.all`; the code step's `withTargetLock` guards the file, but a real two-process race is not reproduced here.
NOTE — TASK 15: the friction rows are read from the `.bkit/friction.jsonl` of the checkout the command runs in (the main checkout in the test); the tests assume `guard retries` both lists and rolls up.
NOTE — TASK 16: `tests/fixtures/local-asks-6.2.0/` is named by Task 16 CREATE, so it was not written; the `#1143 — upgrade migrates a 6.2.0 local-ask shape` test reads `.claude/settings.local.json` from it and fails today on that file being missing. The code step must create it with at least one shell ask and one non-shell ask. The unit suite builds its own temp folders and does not use it.
NOTE — TASK 16: `local-asks.test.ts` assumes the result shape `{ moved, kept }` and `migrateLocalAsks(cwd, { dryRun })` as written in the plan's file section; the entry text for Claude asks (for example `Bash(git reset:*)`) is expected to appear in `moved` / `kept`.
NOTE — red state seen: every planned test fails today (shell-permissions 6 fail incl. 2 rewritten, write.test.ts 3, opencode 3 incl. 1 rewritten, guard 6 fail on the unknown command, local-asks suite fails to load `./local-asks`, upgrade 2 fail). Each planned name is printed by `--reporter=verbose` as the planned name or ending with a space plus it.
WROTE — TASK 16: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` (cause of missing: the `it` was titled "upgrades a v6.2.0 install by pruning ..." and only the describe carried the planned name; renamed the `it` to the planned name. Verbose line: " × .bkit/core/engine/commands/install/upgrade.integration.test.ts > #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver > #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 827ms → expected [ Bash(git push:*), …(18) ] to deeply equal []" at :3690)
