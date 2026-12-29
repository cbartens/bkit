Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 4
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

- `docs/plans/202612/logs/1234-owner-answer-hosts/build-plan-verify-1-1.md`: FAIL, 4 gaps, Tasks 1, 2, 3, 4.
- `docs/plans/202612/logs/1234-owner-answer-hosts/build-plan-verify-1-2.md`: FAIL, 1 gap (Grok `Always allow`, `Fixable: false`), Tasks 1, 2, 3, 4.

## Notes

- Judged against the uncommitted `git diff` on top of `3ff2092bc` (19 files), limited by the caller to the second challenge round (`build-challenge-1-r2.md`, `build-challenge-2-r2.md`).
- OpenCode watcher off (challenge 1-r2 TASK 1): closed as the caller scoped it. Both config-change fix texts in `ownerPromptGap` (`.bkit/core/hooks/guardrails-tiers.js:1429`, `:1439`) now end "and then to restart OpenCode"; the environment-variable text at `:1435` already said restart. The test at `guardrails-tiers.test.ts:1905-1906` now asserts `restart OpenCode` where it used to assert no `restart`, and a new assert covers the override text. This is a stronger expectation, not a loosened one. The challenge's mtime check (keep refusing when a config changed after OpenCode started) was not built; the caller accepted the restart text in its place.
- Empty `OPENCODE_CONFIG_DIR` (challenge 2-r2 TASK 3): closed. `??` became `||` at `:1381`, and the new test case stubs `""` and expects a refusal that names `<global>/opencode.json`.
- Grok rows (challenge 1-r2 TASK 2, 2-r2 TASK 1): closed for `npx … bkit`, `pnpm … bkit` and `node …/cli.js`, each with both flag spellings (8 rows, matching the repo's `.grok/config.toml`). The new `GROK_BKIT_ROW` matches all 8 rows and the old `npx bkit` rows, so upgrade replaces them and uninstall removes them. Manager and headless answers through `pnpm exec bkit` and `node dist/cli.js` stay `allow` in the test model. A live Grok run (`scratchpad/live/batch10.sh`, results `y-*`) showed `asked=1` for the standard form, `npx`, `npx -y`, `npx @cbartens/bkit`, `pnpm exec` and `node …/cli.js`, and `asked=0` for `--by=manager`, a quoted `echo` and `"$BKIT"`. `~/.grok` settings were unchanged by that run (shasum check in the script). The forms that are still uncovered (`yarn`, `bunx`, `tsx …/cli.ts`, a variable) are named in `providers.md` as running with no prompt.
- Unreadable `.grok/config.toml` (challenge 1-r2 TASK 4): partly closed. The read is now inside a `try` and comes back as `refused: "content bkit cannot read (…)"`. Repro: a folder at that path and a mode-000 file both leave install, upgrade and `bkit check` reading sensibly (`.grok/config.toml holds content bkit cannot read (EACCES: …), so bkit leaves it unchanged. Check by hand …`). Two gaps remain, logged below: uninstall reports "holds no bkit ask rows", and a `.grok` file still crashes install and upgrade.
- Docs: `.bkit/core/.bkit/providers.md` (Owner answers row and Grok verification row) and `.bkit/core/.bkit/README.md` ("eight") match the code and the live run. `docs/security.md` gets "eight" right but keeps two "every host" claims that do not hold on Grok (gap below).
- Ledgers: deferrals `1234-codex-prompt-rule-reload-during-chat-not-checked` and `1234-grok-invalid-toml-config-accepted-by-merge` exist, both LOW, OPEN and `low-severity`, each with a remediation. Decision `1234-grok-saved-always-allow-risk-accepted` records `decided.by: owner`, goal `Agents mean well`. Deferral `1234-grok-always-allow-answer-silences-owner-prompt` is CLOSED and names the decision. This settles attempt 1-2's `Fixable: false` gap.
- Mirrors and `dist/`: the changed lines in the five guard mirrors match the source hunk byte for byte (same md5 of changed lines). `.bkit/providers.md` and `.bkit/README.md` carry the same hunks as their sources. All six files hash to the values in `.bkit/version`. `dist/install/shell-permissions.js` carries the same three changes as the `.ts` source; it was compared by reading, not rebuilt.
- Tests run (all passed): `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, `.bkit/core/engine/checks/after/host-permissions.test.ts` (135 tests); `.bkit/core/engine/commands/install/uninstall.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts` (373 tests).
- Task 3 stays off `Tasks` because of the two Grok config gaps. Task 5 stays off because of the `docs/security.md` gap. The Antigravity App `not run` row is the deviation accepted in attempt 1-1 (deferral `1234-antigravity-app-owner-answer-prompt-not-seen`), so it is not counted here.
- No test-first audit report was supplied.

## Identified Gaps Log

TASK 3: `removeGrokAskRows` in `.bkit/core/engine/install/shell-permissions.ts:1433-1435` (challenge 1-r2 TASK 4) — for a `.grok/config.toml` bkit cannot read, `editGrokConfig` returns `before: null` with `refused` set, but `removeGrokAskRows` then checks the empty text, finds no rows and returns `refused: null`, so `buildDecisionTable` (`.bkit/core/engine/commands/install/uninstall.ts:602-606`) reports "holds no bkit ask rows — 100% consumer content". Repro: a mode-000 file holding `'Bash(bkit decisions apply *--by=owner*)'`, and a folder at that path, both give `{"outcome":"none","refused":null}`. The file is left alone, but uninstall says it holds no bkit rows instead of naming the read error and the rows to remove by hand; the new test asserts only `outcome: "none"` — Fixable: true
TASK 3: `writeGrokAskArtifact` in `.bkit/core/engine/install/shell-permissions.ts:1409-1410` (challenge 1-r2 TASK 4, evidence `:1402`) — when `.grok` is a file, `fs.existsSync(".grok/config.toml")` is false, so the merge goes ahead and `fs.mkdirSync` throws `EEXIST: file already exists, mkdir '<cwd>/.grok'` with no caller catching it: `bkit install --cursor` and `bkit upgrade` still stop with a raw file-system error, while `bkit check` (dry run) reports every row missing and advises `bkit upgrade`, which then crashes. Repro run in a temp folder; dry run gave `wrote: true, refused: null` — Fixable: true
TASK 5: `docs/security.md:22` — still says "The guard refuses every other spelling with the retry command" and that a chained owner answer "is a hard deny on every host", with no Grok exception, while no bkit hook sees a Grok shell call and an owner answer through a program held in a variable (`"$BKIT"`), or through another tool, runs on Grok with no prompt (live run `g10-var`: `asked=0 bkit_ran=YES`). `.bkit/core/.bkit/providers.md` was corrected to "on every host that runs bkit's shell hook" and names the variable form; `docs/security.md` was not — Fixable: true
