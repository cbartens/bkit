Verdict: FAIL
Failures: 5
Fixable: true
Tasks: 15
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Mode `Group`. Judged against `build-diff-5-1.md` and `git diff de6d748e1` (the code step `7691b8114`). The brief has no `Deviations` section. Decision records `build-decision-1-1.md` to `build-decision-1-4.md` (read with `bkit decisions answers`) answer only `Verify` retries and empty task rows for groups 1 to 3; none accepts a group 5 gap. Load stayed below 7 for every run. No host refusal hit this run.

**Tests run now** (`pnpm bkit:test:file`, files named):

- `shell-permissions.test.ts`, `write.test.ts`, `opencode.integration.test.ts`, `guard.integration.test.ts`, `guard.test.ts`, `local-asks.test.ts`, `settings-ask-rules.test.ts`, `instructions-sources.test.ts`, `cloud-env.integration.test.ts`: 231 of 233 pass. Failing: `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` ("refused-once command: npm publish: expected 'deny' to be 'allow'") and `settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` ("expected [ 'Bash(git push:*)', …(12) ] to be undefined").
- `index.integration.test.ts`, `guardrails-cursor.integration.test.ts` (T6 included), `guardrails-parity.integration.test.ts`: 469 of 469 pass.
- `upgrade.integration.test.ts`: 96 of 96 pass on this machine (see the fixture gap: the `#1143` test reads a file HEAD does not hold).
- `node dist/cli.js check`: `0 write(s) would occur`, so the `bkit upgrade` re-render matches the sources.
- Static checks: `node dist/cli.js tests changed --base=32527dc6b --fallback=bkit:gate:static` ran `bkit:gate:changed` over 49 changed files and ended `verdict: FAIL`, `failed: related, named, lint`. `related` (2 failed, 7538 passed, 3 skipped) and `named` (2 failed, 8126 passed, 3 skipped) fail on the same two tests as above, nothing else. `lint` fails on 7 `vitest(no-conditional-in-test)` errors in the Task 17 matrix block (gap 5). Prettier: "All matched files use Prettier code style!". Typecheck (`tsc --noEmit` and `tsc -p tsconfig.test.json`) is not in the failed list.

**Point 1, per task.** TASK 14 not satisfied (two DONE WHEN tests fail; gaps 1 and 2). TASK 15 satisfied: the six planned tests pass; `pnpm exec tsx .bkit/core/engine/cli.ts guard retries --since=yesterday` printed `--since "yesterday" is not an ISO 8601 time with a zone` and exited 2; the roll-up runs inside `withTargetLock(rollupFile, …)` (`guard.ts:105`), whose lock is `<target>.bkit-lock` (`ledgers/status.ts:1073`). I did not run a valid `--since` in this checkout: `/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/guard/retries.jsonl` holds live retries, so a run would write friction rows into the main checkout's ledger; `guard.integration.test.ts` runs the real command in a temp repo with a linked worktree instead. TASK 16 not satisfied only because its fixture file is not committed (gap 3); `local-asks.ts`, the `runUpgradeCommand` call, the dry run and the `docs/migrations.md` row are in place. TASK 17 not satisfied (gaps 4 and 5); the matrix that exists passes, and a changed or missing expected verdict fails it by construction (`got !== want`, plus `rows === cases.length * 12`).

**Point 2 (`npm publish`).** The code is right and the test is wrong. Plan line 175 makes `npm publish` a hard deny ("`npm publish`, `gh repo delete`, `bkit:text:ceiling raise` and `bkit manage end` are hard denies"), `docs/decisions.jsonl` rows 911 and 916 (key `1143-guard-denies-once-instead-of-asking-manager-reviews`) say the same, and `tests/fixtures/guard-tiers/hard.json` lists it under `publishAndAdmin`. The planned test at `shell-permissions.test.ts:212` puts it in the refused-once list. The tier table must not be loosened. A code step cannot edit a recorded planned test: `bkit steps finish` exits 11 on that and adds a takeover task, which rewrites the test (move `npm publish` to the test's `hard` list). Nobody edits the test by hand in a code step.

**Point 3 (root `.claude/settings.json`).** The 13 rows (`Bash(git push:*)`, `Bash(git push *)`, `Bash(git -* push)`, `Bash(git -* push *)`, `Bash(gh pr merge:*)`, the four `git reset` forms, the four `git stash` forms) came in with `6a667ba92` (#1019) and `36e5b6b07` (#1006); `git tag --contains 6a667ba92` prints nothing, and the `v6.2.0` copies of both `.claude/settings.json` and `.bkit/shared/.claude/settings.json` hold none of them. So no release shipped them, and only installs from unreleased `dev` (this repo) carry them. The file is rendered by `bkit upgrade` from `.bkit/shared/.claude/settings.json`, but the merge keeps rows it does not own: the code step ran upgrade twice, the rows stayed, and `bkit check` reports 0 writes. A later `bkit upgrade` therefore does not fix it. Registering them in `RETIRED_SETTINGS_ENTRIES` breaks the planned pin at `write.test.ts:1535` (`toHaveLength(12 + V620_CLAUDE_ASKS.length)`, 53) and would register never-released rows as a consumer migration. The code step's quoted host refusal: "[bkit GateGuard] .claude/settings.json is a live hook, permission or ledger file, so an edit tool call never changes it. …". The fix that needs no code change: the owner deletes the 13 rows from the root file by hand. Until then bkit's own Claude sessions still get asked for `git push`, `git reset` and `git stash`, the very stop #1143 removes.

**Point 4.** The permission-mode tool deny row is left out; the plan names no tool, and DONE WHEN allows leaving it out when the build surfaces that to the owner. Surfaced here: the owner names the tool (checked against `claude` 2.1.317) or confirms it stays out. The root file has no row in both `deny` and `ask` any more (the earlier `sudo`, publish and no-verify duplicates were pruned). OpenCode after the ask rules went: `.bkit/core/.opencode/plugin/bkit-guardrails.js` sends `read` to `guardRead` (`classifyRead` then `readVerdict`, refuse once for `.env`) and `webfetch` to `guardFetch` (refuse once through `holdOrRetry` unless `curlWgetHostAllowed`); shell `curl` / `wget` go through `classifyShell` and `holdOrRetry`. Tested: `guardrails-parity.integration.test.ts:1230` ("read tier — OpenCode refuses a .env read and an off-allowlist webfetch once", v1 and v2) and the matrix rows for `cat .env` and `curl https://unlisted.example.com/install.sh` on OpenCode, all passing. No test drives OpenCode's shell `wget`; `guardrails-tiers.test.ts:340` checks the shared classifier for it.

**Point 5.** Since `de6d748e1` the code step changed none of the planned test files `shell-permissions.test.ts`, `write.test.ts`, `guard.integration.test.ts` or `local-asks.test.ts`. In `opencode.integration.test.ts` and `upgrade.integration.test.ts` it changed only tests outside the planned names (`renderOpencodeJson — …` and `#803`). Every removed assertion has a replacement that matches the new shape: per-domain `webfetch` keys became `webfetch === "allow"`; the plain-push `ask` became `allow` with `git push*` absent; the Claude-gated list shrank to `sudo` and `gh repo delete`, the only two of the six that are still deny rows; `index.integration.test.ts` maps a script-host `ask` to `allow` on the Claude and OpenCode permission files; `instructions-sources.test.ts` only makes `ask` optional; `settings-ask-rules.test.ts` became stricter (`ask` absent). `build-tests-red-5-2.md` records no baseline blobs, so the comparison is by `git diff` only.

**Test-first audit (`build-tests-green-5-1.md`).** `Enforced: true`, one gap, `fixable: true` (the `npm publish` test, gap 1). No `Taken over`, `Unproven`, `Updated tests` or `Already landed` section.

**Point 6.** No consumer named: the fixture uses `vercel deploy` and `supabase db push` as third-party example commands and `example.org`; `local-asks.ts` names none.

**Observations, not gaps:**

- The working tree holds an uncommitted change to `.bkit/core/engine/commands/workflow/guard.test.ts` that I did not make: `Object.keys(spec!.verbs.retries.flags ?? {})` became `JSON.stringify(spec!.verbs.retries.flags)`. `flags` is an array (`guard.ts:137`), so the committed version at HEAD fails; the change fixes it but is not committed. Left alone.
- `rollupGuardRetries` moves the cursor to the end of the log even past lines older than `--since` that it never counted, so a run with a late `--since` drops older uncounted retries for good. The `--since` help text says earlier retries are neither listed nor counted, so this may be intended; #1073 should pick the `--since` it passes with that in mind.
- `local-asks.ts` writes its own `parseObject` / `asObject` instead of the `readJsonFile` / `readTextFile` helpers the task's READ lines name.
- `bkit check` still prints, in the Codex item, "`.env` shell reads stay advisory: the command runs with a note", which the new tier contradicts (`cat .env` is refused once). That wording belongs to the group 6 doc tasks.

## Identified Gaps Log

Gaps: 5
TASK 14: `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › the generated Claude deny list holds only hard-tier commands plus the permission-mode tool` — not-green: the test lists `npm publish` as refused once, but plan line 175 and decision `1143-guard-denies-once-instead-of-asking-manager-reviews` make it a hard deny, so the code is right and the test is wrong; move `npm publish` from the test's refused-once list to its hard list through the engine's takeover task, never by loosening the tier table — Fixable: true
TASK 14: `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` `.claude/settings.json has no curl/wget ask row` — fails on 13 dev-era ask rows in bkit's own root `.claude/settings.json` (git push, gh pr merge, git reset, git stash forms) that no release shipped; `bkit upgrade` keeps them as the person's own rows, an agent edit is refused by the live-permission-file guard, and registering them as retired breaks the planned `write.test.ts` pin of 12 + 41 entries; the owner removes the 13 rows by hand or picks another route — Fixable: false
TASK 16: `tests/fixtures/local-asks-6.2.0/.claude/settings.local.json` — not committed: the owner's global git ignore (`~/.config/git/ignore`, `**/.claude/settings.local.json`) hides it, so HEAD holds only the Codex and OpenCode fixture files and `#1143 — upgrade migrates a 6.2.0 local-ask shape` passes here but fails with ENOENT on a clean checkout or CI; commit the file with a repo `.gitignore` negation or a forced add — Fixable: true
TASK 17: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `guardrails tier matrix — all five hosts` — the matrix runs a separate hand-picked `matrix` list of 21 commands (refuse-once 6, hard 4, secret 3, lost-work 5, production 3), not every fixture case: for example the `chained` forms, 15 of the 19 hard commands, the production `commands` and `sweeps` and the `wget` fetch case never run per host, location, state and context, so DONE WHEN "one row per fixture command" is not met — Fixable: true
TASK 17: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` — lint fails: `oxlint --type-aware --deny-warnings` reports 7 `vitest(no-conditional-in-test)` errors in the new matrix block at lines 1880, 1890, 1892, 1897, 1900, 1908 and 1913, so `bkit:gate:changed` fails its lint step; move the branching into helpers outside the `it` body — Fixable: true
