Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

11 of 11 (groups 1 to 11; the plan has 11 groups and 35 tasks).

## Integration Gaps

0 integration gaps.

- Group 11 against groups 1 to 10: `readPackageJson` and the new `isBkitRepo` in `.bkit/core/hooks/gateguard-engine.js` are the only source change since `build-plan-verify-holistic-2-2.md`. `isBkitRepo` keeps one caller, `isTemplateCopy` (`gateguard-engine.js:90`). The `readPackageJson` body hashes the same in the source engine and in all ten installed hook copies: `bkit-gateguard` and `bkit-guardrails` under `.claude/hooks`, `.cursor/hooks`, `.codex/hooks` and `.agents/plugins/bkit/hooks`, plus `.opencode/plugin/bkit-gateguard.js` and `bkit-guardrails.js`. The OpenCode guardrails plugin (TASK 30) already imports `node:fs`, which the spliced function needs.
- FIFO probe on the installed hooks, in a scratch git repository whose `package.json` was made with `mkfifo`, running `curl https://off-list.example/x -o /dev/null && sed -i s/a/b/ .bkit/templates/notes.md`. The fixtures were in the scratchpad and are now removed.
  - The OpenCode plugin (2.0 hook) held the first call with the fetch note and the shell-edit notice in 229 ms, and ran the identical retry.
  - Claude, Codex and Antigravity each returned a deny with both the fetch note and the shell-edit notice within about 1 s.
  - Cursor is covered by the planned TASK 34 and TASK 35 tests (below).
- Group 9 against group 10: the OpenCode `edit` branch acknowledges only `advice.selected`, and `shellTargetBlocks` skips a target whose block preparation throws. So an unpreparable target is never acknowledged, and the fetch hold stays. `keeps the OpenCode fetch hold when package.json does not parse` / `cannot be parsed` passed on the 1.x and 2.0 hooks.
- Rendered copies: `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with `[bkit-check] 0 write(s) would occur.` It changed no tracked file. It wrote only the gitignored `.bkit/advisories.md`.

## Previously Attempted

- Run 2 holistic attempt 1: `build-plan-verify-holistic-2-1.md` (PASS, groups 1 to 9, tasks 1 to 31).
- Run 2 holistic attempt 2: `build-plan-verify-holistic-2-2.md` (PASS, groups 1 to 10, tasks 1 to 33). The build challenge then added group 11 (tasks 34 and 35).
- Group 11: `build-plan-verify-11-1.md` (PASS, tasks 34 and 35).
- Run 1 holistic attempts: `build-plan-verify-holistic-1.md` to `-8.md` (the last is PASS for groups 1 to 8, tasks 1 to 29).

## Notes

- Mode `Holistic`: all 11 groups and 35 tasks. Every task carries `[x]` in the plan. The run's diff (`tmp/bkit-diff-787-show-authoring-rules.md`, matching `git diff --stat origin/dev...HEAD`, 24 files) holds the group 9 to 11 work, its rendered copies, and ledger rows written by the workflow (`.bkit/friction.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`). Groups 1 to 8 are already on `origin/dev`. The plan keeps them as history.
- **Tasks 34 and 35 (group 11):** satisfied. `isBkitRepo` reads `package.json` through `readPackageJson`. That function opens the file with `O_RDONLY | O_NONBLOCK`, checks `fstatSync(fd).isFile()`, reads at most 64 KiB + 1 bytes, and returns null for a FIFO, a device, an oversized file or an unreadable file. This follows `.bkit/core/hooks/session-rules-advisory.js:79-89` and `docs/security.md` § Shell-Edit Inspection. The change stays within the owner's 2026-12-19 approval in the plan's Breaking Changes section. `keeps the fetch hold when package.json is a FIFO` and `keeps the fetch hold when package.json is a named pipe` each exist once in `guardrails-cursor.integration.test.ts` and passed. The named-pipe test also asserts the shell-edit notice and a run time under 10 s.
- **Checks run in this verify.** Each file ran on its own with `pnpm exec vitest run <file>`, after waiting for the 1-minute load to fall below 10. Nothing was retried. All 16 files passed, 1,545 tests in total:
  - `guardrails-parity.integration.test.ts` 107/107 (425 s; load rose to about 50 during the run because of other work on the machine)
  - `guardrails-cursor.integration.test.ts` 130/130
  - `gateguard-parity.integration.test.ts` 386/386
  - `gateguard-opencode.test.ts` 57/57
  - `gateguard-claude.integration.test.ts` 32/32
  - `gateguard-cursor.integration.test.ts` 15/15
  - `guardrails-antigravity.integration.test.ts` 28/28
  - `install/modules/core.test.ts` 57/57
  - `install/write.test.ts` 132/132
  - `install/modules/index.integration.test.ts` 239/239
  - `install/modules/core.integration.test.ts` 174/174
  - `install/modules/opencode.integration.test.ts` 49/49
  - `render/parts.test.ts` 11/11
  - `repo/dogfood-templates.test.ts` 86/86
  - `repo/dogfood-noop.test.ts` 2/2
  - `gateguard-dogfood.integration.test.ts` 39/39
  - Logs are in `/private/tmp/claude-501/s/957004861651/scratchpad/h23/`. No stray fixture was left in the worktree: `git status` shows only this report and the workflow's `status.jsonl`.
  - The full `bkit tests changed` gate was not run, because this step names no wider command.
- **Derived Test Matrix:** 59 rows (`grep -cF` of each name in its target file; the known-hit check found every other row once). 39 rows name a test that exists and passed above. Those include every TASK 29 to 35 row. The other 20 rows have no test:
  - 18 planned tests for tasks 1 to 28 were removed by #967 under decision `967-edit-warning-known-writers-only` (`docs/decisions.jsonl:699`). `git grep -l` over `*.ts` also finds no copy anywhere. Per the caller, the manager ruled that the plan stays as history (Decision order step 2) and that the removal goes in the landing notes. This is a note, not a gap. Tasks 1 to 29 are on the `Tasks` line on that basis and on `build-plan-verify-holistic-8.md`'s PASS, not because those 18 tests pass today.
  - The TASK 18 and TASK 22 tests were never written, by owner decision: `build-decision-1-7.md` Q1, `build-decision-1-8.md` Q1, and `build-decision-1-10.md` Q3 and Q4. Each is the owner's own `Decision: Accept`, not assumed.
- **Decision records:** `build-decision-1-10.md` Q1 and Q2 record the owner's TEST EXCEPTION for TASK 3 `stops analysis at each internal bound` and TASK 13 `upgrades shipped registrations without dropping consumer hook groups or permissions`. Both tests exist and passed. `build-decision-1-9.md` Q2 to Q6 accept five TASK 24 spelling variants. `build-decision-2-1.md` accepts the run 2 plan and approves the guard-file change. `build-decision-2-2.md` (CHALLENGE) has no owner answer line in the file. The build followed its default, B "Fix now", which is what tasks 34 and 35 are. `build-decision-1-6.md` Q2 to Q10 have no `Decision:` line, and no gap rests on them.
- **Test-first audit:** none was supplied to this round. `build-plan-verify-11-1.md` reports `build-tests-green-11-1.md` as `Enforced: true`, 0 gaps, 0 unproven, with no Taken over, Updated tests or Already landed sections.
- **Documentation Updates:** the five run 1 rows were confirmed in `build-plan-verify-holistic-6.md`. The two group 9 rows are in `providers.md`, `prompts.md` and `docs/testing.md` (see the diff). `rg -n -i 'except opencode|not on opencode'` over the source and installed `providers.md` / `prompts.md` and `docs/testing.md` finds nothing. The same files hold 123 `opencode` lines, so the search does work. Groups 10 and 11 add no row. `docs/observability.md` sets no logging contract for the hooks, and the new `readPackageJson` catches follow the hooks' existing fail-open pattern (`docs/security.md`, "Advisory, fail-open").
- **Other checks:** there is no `bkit-text-ceiling.json` change in the diff. No engine `.ts` source changed in run 2, so `dist/` needs no rebuild.
- **Out-of-scope observations, not logged:**
  - The TASK 35 `TEST FIRST` says the named-pipe test is "skipped on Windows", but the test has no Windows skip. `DONE WHEN` does not require it, and CI runs on `ubuntu-latest`.
  - The scratch test name `... on the four shell hosts` now covers five hosts. The name is cosmetic, and the plan keeps it.
  - The Derived Test Matrix still lists the 18 removed tests. Changing that would be a plan edit, which this step may not make.

## Identified Gaps Log

None

