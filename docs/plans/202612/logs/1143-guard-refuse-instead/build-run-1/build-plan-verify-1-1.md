Verdict: CONCERNS
Failures: 7
Fixable: true
Tasks: none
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

- Judged against the group diff `0b3ed0517afd4adcf963b15cb5fbbbe27516cb7d..HEAD` and `build-brief-1-1.md`; the brief has no `Deviations` section. No test or build was run here (caller instruction); every "pass" below comes from `build-tests-green-1-1.md` or the code step log.
- Test-first audit `build-tests-green-1-1.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections, so nothing was decided from it. All 23 planned TEST FIRST tests across Tasks 1-3 went red, then green.
- Derived Test Matrix rows 155-177 (Tasks 1-3) each map to a TEST FIRST test in their task's `DONE WHEN`; none is missing.
- Met in the code: `guardrails-context.js` holds `guardContext` and `withGuardContext`, strips `GIT_DIR` / `GIT_WORK_TREE` / `GIT_INDEX_FILE`, runs one `git rev-parse` with a 2 s timeout, and checks the FID slug. Some catches `continue` or fall through to the no-lock result instead of returning; the unreadable-marker catch returns managed, as the plan requires. Both are read as the fail-open default. `adviseOnceDelivery` returns the four fields with `retried` only on the pending-digest branch. `guardrails-retry.js` holds the three functions, and no catch only logs. `HOOK_SOURCES`, the slop override with `_reason`, and the `## Hook Text` entries `guardrails-retry-not-logged`, `guardrails-hard-rows` and the hard-deny advice text are in place. The new part emits no message, so it needs no Hook Text entry of its own. In the deny table, `leaseFlag` is gone from `guardrails-deny.js` (checked with a known hit at base), `--force-if-includes` is covered, and the six new rows have ids. `classifyShell` returns `table: "hard"`. In `shell-permissions.ts`, the lease ask overrides are gone, and the parity mapping and representatives are updated. The planned test updates landed, and `dist/` was rebuilt for the two engine files.
- Open item 2 (`bkit:generate`) is a real group-1 gap, caused by Task 3's `.bkit/instructions.md` edit; see the `ask-no-verify` gap line for the file, the lines and the fix. `bkit:generate` runs `instructions:sync` before `bkit upgrade` (`package.json:67`), so this failure is also why the mirrors were never re-rendered.
- Open item 1 (index, dogfood and settings-ask-rules runs refused by the host) is logged as the Task 3 re-render gap. These tests need the re-render, not code changes. The Cursor test edit at :840 swaps the `sudo`-wrapped edit-advice probes for `env` / `nice` wrappers, because `sudo` is now a hard deny. That edit is in a non-planned file under the Task 3 UPDATE, so it is not a loosened planned test.
- Out of group 1, for Task 19: the `### force-push` rule text (`.bkit/instructions.md:1426`) still allows `--force-with-lease` on a personal branch, while `deny-force-push` now denies it.
- `docs/failures.jsonl` was not written: the caller allows edits to this report only. The Q1 A behaviour gap is recorded here instead.
- The gap lines were written with the Edit tool, not `echo >>`, because they name guarded command text, which the caller's shell rules keep off the command line.

## Identified Gaps Log

Gaps: 7
TASK 1: `guardLockLive` in `.bkit/core/hooks/guardrails-context.js:84-113` (called with `fid` null from `guardContext` at :136) treats the main checkout as workflow context for ANY live lock, but the CREATE field's main-checkout lock rule (Q1 A, plan :326 and Architecture :624) makes it workflow only while the live lock's FID has no `.worktrees/{FID}` folder; with a build running in its worktree the owner's main-checkout chat reads "workflow" and later loses the production ask. Fix: when `fid` is null, skip a candidate whose `path.join(mainRoot, ".worktrees", candidate)` exists, and add a context test for a live lock whose FID has a worktree leaving the main checkout "chat" — Fixable: true
TASK 1: DONE WHEN `pnpm bkit:slop:delta` passes is unproven: no step log or artifact records a run (Task 3 log line says it was not run) — Fixable: true
TASK 2: CREATE `tests/fixtures/guard-tiers/refuse-once.json` missing (`tests/fixtures/guard-tiers/` does not exist); Tasks 4 and 17 UPDATE this file. Fix: create it holding the probe commands the Task 2 tests run, with no default-branch push — Fixable: true
TASK 2: DONE WHEN items unproven: `pnpm bkit:slop:delta` and the `antigravity deny-once delivery — retry folder` tests in `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts` have no recorded run — Fixable: true
TASK 3: CREATE `tests/fixtures/guard-tiers/hard.json` missing; Task 17 UPDATEs it. Fix: create it holding the hard-tier probe commands the Task 3 tests run — Fixable: true
TASK 3: UPDATE `.bkit/instructions.md` renamed the `## Permissions` entry `ask-no-verify` to `deny-no-verify` but left the rule entry `### pre-push` pointing at the old name: `.bkit/instructions.md:1399` (`- partial: ask-no-verify` under `- permission:`) and the drift item at :1400-1402 (`permission ask-no-verify: ... are ask, not deny` plus its `kept:` line). `checkCoverage` (`.bkit/core/engine/tools/instructions.ts:1505-1513`) reports "drift names no `## Permissions` entry", so `pnpm instructions:sync` exits 1 and `pnpm bkit:generate` stops before its `pnpm bkit upgrade` step; `.bkit/core/engine/tools/instructions-coverage.test.ts` `the repo › has no coverage findings` fails the same way. Fix: change :1399 to name `deny-no-verify`, and delete :1400-1402, because the permission now denies and matches the rule, so no drift is left to keep — Fixable: true
TASK 3: DONE WHEN not met: `pnpm tsx .bkit/core/engine/cli.ts upgrade` never ran (the group diff has no change under `.claude/`, `.cursor/`, `.codex/`, `.opencode/` or `.agents/plugins/`), so the rendered mirrors still carry the old ask rows; `.claude/settings.json:266` still holds `Bash(sudo:*)` under `ask`, so the updated `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` fails until the re-render. The T6 mirror tests in `.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts`, `.bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts` and `settings-ask-rules.test.ts` have no recorded pass (the host refused the runs). Fix: after the instructions fix, run `pnpm build` and the upgrade, then these named files — Fixable: true

