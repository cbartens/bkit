Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

10 of 10 (groups 1 to 10; the plan has 10 groups and 33 tasks).

## Integration Gaps

0 integration gaps.

- Group 10 against group 9: `isBkitRepo` and `shellTargetBlocks` in `.bkit/core/hooks/gateguard-engine.js` are the only source changes since `build-plan-verify-holistic-2-1.md`. The OpenCode guardrails plugin (TASK 30) reaches `shellTargetBlocks` through `composeAdvice` (`.bkit/core/hooks/guardrails-advice.js:80-81`), so a target whose per-file block throws is skipped. It never enters `advice.selected`, so the `edit` branch's `acknowledgeSelected(advice.selected)` cannot acknowledge it. The fetch note and the shell-edit notice still reach the hold.
- Group 10 against groups 1 to 8: the same engine part is spliced into the Claude, Cursor, Codex and Antigravity `gateguard` and `guardrails` hooks and the OpenCode `gateguard` plugin. The installed copies carry the same hunk (`tmp/bkit-diff-787-show-authoring-rules.md`). `isBkitRepo` keeps its only caller, `isTemplateCopy` (`gateguard-engine.js:59`). An unparseable `package.json` now makes a `.bkit/templates/` path count as a consumer template copy, where it used to throw.
- Rendered copies: `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with `0 write(s) would occur`, and it changed no tracked file.
- The `dev` merge 872922a12 brings only test, `.cursor/mcp.json` and ledger changes from other features. None of them touches a hook source or a planned test file.

## Previously Attempted

- Run 2 holistic attempt 1: `build-plan-verify-holistic-2-1.md` (PASS, groups 1 to 9, tasks 1 to 31). The build challenge then added group 10 (tasks 32 and 33).
- Group 10: `build-plan-verify-10-1.md` (PASS, tasks 32 and 33).
- Run 1 holistic attempts: `build-plan-verify-holistic-1.md` to `-8.md` (the last is PASS for groups 1 to 8, tasks 1 to 29).

## Notes

- Mode `Holistic`: all 10 groups and 33 tasks. Every task carries `[x]` in the plan. The run's diff (`tmp/bkit-diff-787-show-authoring-rules.md`) holds the group 9 and group 10 work, their rendered copies, and ledger rows (`.bkit/friction.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`) written by the workflow.
- **Tasks 32 and 33 (group 10):** satisfied. `isBkitRepo` returns false on an unreadable, unparseable or non-object `package.json`. `shellTargetBlocks` skips a target whose block preparation throws, so `composeAdvice` keeps the fetch note and the shell-edit notice. The guard sits in `gateguard-engine.js`, the file the owner approved for tasks 32 and 33 (plan § Breaking Changes, second paragraph). Their three planned tests each exist once in their target files and passed in batch 1 (below).
- **Checks run in this verify (neither batch was retried):**
  - Batch 1, `pnpm exec vitest run` on `guardrails-parity.integration.test.ts`, `guardrails-cursor.integration.test.ts`, `gateguard-parity.integration.test.ts` and `gateguard-opencode.test.ts`: 4 files passed, 678 tests passed (279 s). The 1-minute load was 8.09 at the start and 25.19 at the end.
  - Batch 2, on `gateguard-claude.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `install/modules/core.test.ts`, `install/write.test.ts`, `install/modules/index.integration.test.ts` and `install/modules/core.integration.test.ts`: 7 files passed, 677 tests passed (46 s). The load was 9.19 at the start.
  - The full `bkit tests changed` gate was not run, because this step names no wider command.
  - Logs: `/private/tmp/claude-501/s/957004861651/scratchpad/h22-batch1.log` and `/private/tmp/claude-501/s/957004861651/scratchpad/h22-batch2.log`.
- **Derived Test Matrix:** 57 rows. 37 name a test that exists in its target file and passed in batch 1 or 2. Those include the TASK 29 mirror tests, every TASK 30 row and the three group 10 rows. The other 20 are the 18 tests removed by the later shell-parser feature (below), plus the TASK 18 and TASK 22 tests, which were never written by owner decision.
- **Tasks 30 and 31 (group 9):** satisfied, as `build-plan-verify-9-1.md` and `build-plan-verify-holistic-2-1.md` found. Group 10 leaves `.bkit/core/.opencode/plugin/bkit-guardrails.js` unchanged.
- **Correction to `build-plan-verify-holistic-2-1.md`:** that report says the 48 matrix rows for tasks 1 to 29 "passed". They did not all run. 18 planned tests for tasks 1 to 28 no longer exist anywhere under `.bkit/core/engine`. I checked this with `grep -cF` on the target file and with `rg -l` and `git grep -l` over the whole engine. The known-hit check found `treats stdout-carrying fd redirects as edits` once in the same file.
  - Missing for TASK 1: `retains lexical context for nested shell edits`, `recognizes direct edit command families` and `normalizes literal working directories without guessing`.
  - Missing for TASK 2: all four of its tests.
  - Missing for TASK 3: `bounds direct source inspection without executing it`.
  - Missing for tasks 14, 15, 16, 19, 20, 23, 24, 25, 27 and 28: their one test each.
  - `git log -S` shows they were added in e4377aad7 (this feature's run 1, 2026-11-13) and removed in bf5e0a51e (`feat(967-shell-guard-parser)`, 2026-11-17). That later feature rewrote `guardrails-cursor.integration.test.ts` (969 lines changed).
- **Why this is no gap:** the owner decision `967-edit-warning-known-writers-only` in `docs/decisions.jsonl` (ACTIVE, approved 2026-11-16) reverses `787-design-choice-02`. It says script runners are never read or warned on, and that `guardrails-shell.js` dropped "the interpreter, patch and script-tracking readers". So the behaviour tasks 2, 3 (source inspection), 14, 15, 19, 20, 24, 25, 27 and 28 built is deliberately gone. Restoring it would go against an active owner decision. For tasks 1, 16 and 23, the tests went when the same feature replaced the lexer with a parser, and the behaviour remains (probes below). The reopened plan says "Groups 1-8 are built and stay as history", and the owner accepted that plan as written (`build-decision-2-1.md`, "A) Accept"). TASK 30's own planned test asserts the post-967 behaviour, with `python3 gen.py` silent. Groups 1 to 8 passed holistically before the removal (`build-plan-verify-holistic-8.md`). I list tasks 1 to 29 on the `Tasks` line on that basis, not because their tests pass today.
- **Behaviour that remains, probed on the installed `.cursor/hooks/bkit-guardrails.cjs`:**
  - `timeout 5 sed -i … src/timeout.ts` (TASK 16), `echo x &> src/amp.ts` (TASK 17) and the `git commit -m "$(cat <<'EOF' … don't … EOF)" && sed -i … src/after-commit.ts` form (TASK 23) name their targets.
  - `find src … -exec sed -i … {} +` and `git apply x.patch` give the "may edit" notice.
  - `echo x 2> src/err.ts`, `python3 gen.py` and `ruby fix.rb` are silent, as decision 967 requires.
- **Decision records:** `build-decision-1-7.md` Q1 accepts TASK 18 and `build-decision-1-8.md` Q1 accepts TASK 22. Both are the owner's own `Decision: Accept`, not assumed. Their planned tests were never written. `build-decision-1-10.md` records the owner's TEST EXCEPTION for TASK 3 `stops analysis at each internal bound`, TASK 13 `upgrades shipped registrations without dropping consumer hook groups or permissions`, and the unwritten TASK 18 and TASK 22 tests. `build-decision-1-9.md` Q2 to Q6 accept five TASK 24 spelling variants. `build-decision-2-1.md` accepts the run 2 plan and approves the guard-file change. `build-decision-1-6.md` Q2 to Q10 have no `Decision:` line, and no gap rests on them.
- **Test-first audit:** none was supplied to this round. `build-plan-verify-10-1.md` reports `build-tests-green-10-1.md` as `Enforced: true`, 0 gaps, with no Taken over, Unproven or Updated tests sections.
- **Documentation Updates:** the five run 1 rows were confirmed in `build-plan-verify-holistic-6.md`. The two group 9 rows are done in `providers.md`, `prompts.md` and `docs/testing.md` (see the diff). Group 10 adds no row. `docs/observability.md` sets no logging contract for the hooks, and the two new silent catches follow the hooks' existing fail-open pattern.
- **Other checks:** there is no `bkit-text-ceiling.json` change in the diff. No engine `.ts` source changed in run 2, so `dist/` needs no rebuild.
- **Ledger rows from the build challenge:** three LOW deferrals were added to `docs/deferrals.jsonl`. Two cover the OpenCode `agHandledDeliveries` memory growth, and one covers the "The command is allowed." wording inside a hold. They are LOW findings deferred by the workflow, not task work.
- **Out-of-scope observations, not logged:**
  - The scratch test name `... on the four shell hosts` now covers five hosts, while `docs/testing.md` says five. The name is cosmetic, and the plan keeps it.
  - The Derived Test Matrix still lists the 18 removed tests. Updating it is a plan edit, which this step may not make.

## Identified Gaps Log

None
