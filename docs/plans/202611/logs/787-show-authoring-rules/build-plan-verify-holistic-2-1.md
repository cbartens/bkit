Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 (groups 1 to 9; the plan has 9 groups and 31 tasks).

## Integration Gaps

0 integration gaps.

- Groups 1 to 8 against group 9: `git diff --stat origin/dev HEAD` over `.bkit/core/hooks`, the Claude, Cursor, Codex and Antigravity hook sources and `.bkit/core/engine/install` is empty, so groups 1 to 8 ship unchanged from what `build-plan-verify-holistic-8.md` passed. Group 9 changes only `.bkit/core/.opencode/plugin/bkit-guardrails.js`, its installed copy, two test files, three docs and `.bkit/version`.
- Shared warning identity: the OpenCode guardrails plugin now calls `composeAdvice(..., { session: sessionID })`, which reaches `shellTargetBlocks(targets, root, call.session, call.agent)` (`.bkit/core/hooks/guardrails-advice.js:81`) with no agent id. The OpenCode GateGuard plugin keys `prepareAdvice` / `firstTouchAdvice` on the same bare `sessionID` (`.bkit/core/.opencode/plugin/bkit-gateguard.js:88`, `:218`). So a shell hold and a later edit-tool call share one record. `shell advice › a shell edit from a subfolder acknowledges the file the edit tools name` now runs over `SHELL_HOSTS` with `opencode` in it, and it passed.
- Delivery contract: the `edit` tier reuses the group 2 `adviseOnceDelivery` (TASK 9) and acknowledges `advice.selected` only when `delivered`. An identical retry or a store error returns null and acknowledges nothing, which matches TASK 5's "acknowledge only selected complete blocks on verified routes". The `refuse-once` branch acknowledges only after a first-call hold. `deny` still returns `advice.text` first, and the `read` / `webfetch` guards, the exports and the driver after `// bkit:end` are unchanged.
- Budgets: OpenCode uses the existing `ADVICE_BUDGETS.opencode` (8000 chars) with the `AG_RETRY_SUFFIX` reserve. The cold-start case now also asserts that the maximum input carries the shell notice on every host.
- Rendered copies: `pnpm tsx .bkit/core/engine/cli.ts check` exited 0 with `0 write(s) would occur`, and it changed no tracked file.

## Previously Attempted

- This is the first holistic attempt of run 2. Run 1 holistic attempts: `build-plan-verify-holistic-1.md` to `-8.md` (the last is PASS for groups 1 to 8, tasks 1 to 29).
- Group 9: `build-plan-verify-9-1.md` (PASS, tasks 30 and 31).

## Notes

- Mode `Holistic`: all 9 groups and 31 tasks. Every task carries `[x]` in the plan. The run's diff (`tmp/bkit-diff-787-show-authoring-rules.md`) holds only group 9 work plus `.bkit/friction.jsonl` rows written by the workflow. Per the caller, the `dev` merge 4936e6415 (8b5f675ad, now on `origin/dev`) and 409aa8311 (the restored 910 plan log) are not this feature's work.
- Checks run in this verify (load average 13 to 15 on 10 cores):
  - Batch 1, `pnpm exec vitest run` on `guardrails-parity.integration.test.ts`, `gateguard-parity.integration.test.ts`, `gateguard-opencode.test.ts`, `render/parts.test.ts`, `tools/instructions-sources.test.ts`, `repo/dogfood-templates.test.ts`, `install/modules/opencode.integration.test.ts`, `install/write.test.ts`, `gateguard-dogfood.integration.test.ts` and `repo/dogfood-noop.test.ts`: 10 files passed, 894 tests passed (199 s).
  - Batch 2, the group 1 to 8 matrix owners `guardrails-cursor.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `gateguard-claude.integration.test.ts`, `gateguard-cursor.integration.test.ts`, `install/modules/core.test.ts`, `install/modules/core.integration.test.ts` and `install/modules/index.integration.test.ts`: 7 files passed, 672 tests passed (89 s).
  - Neither batch was retried.
  - The full `bkit tests changed` gate was not run, because this step names no wider command.
- **Derived Test Matrix:** 54 rows. The six TASK 30 rows each exist once in their target file and passed in batch 1. The 48 rows for tasks 1 to 29 passed in batch 1 or 2, except the TASK 18 and TASK 22 rows. Those two tests were never written, by owner decision (below).
- **Caller-named unplanned test change 1:** the test that was `the rendered OpenCode guardrails plugin excludes GateGuard checklists, ...` is now `... carries GateGuard checklists ...` in `guardrails-parity.integration.test.ts`. No gap: TASK 30 requires the `gateguard-engine.js` splice, so the old `not.toContain("gateguard-engine.js")` assertion and the absence checks for `GATE_CONFIG_PATTERNS`, `investigationChecklist` and `reuseChecklist` (all defined by that engine) contradict the plan. They are replaced by positive checks for the part and for `shellTargetBlocks` / `acknowledgeSelected`, the two engine functions the new branch calls. Every `classifyShell`, `composeAdvice`, `lexShell`, `KNOWN_WRITERS`, `shellEditTargets` and webfetch assertion is kept.
- **Caller-named unplanned test change 2:** `MATRIX_HOST_ROWS` `git checkout -- a.txt` now sets `opencode` to `refuse-once` in `feature/clean/chat`, `/workflow` and `/managed`, through the shared `CHECKOUT_EDIT_HOLD` object, the same as Antigravity. No gap: `classifyShell` gives that command the `edit` tier in those contexts, and the OpenCode `edit` branch now holds the first call, so the old run-through result could no longer hold. The new expectation is stricter, and the other contexts keep their inherited values.
- **Documentation Updates:** the five run 1 rows were confirmed in `build-plan-verify-holistic-6.md` and are unchanged. The two group 9 rows are done:
  - `providers.md` has the updated Shell-as-edit-channel row, `gateguard-engine.js` part row, OpenCode `guardrails` parts line and OpenCode edit-tool row.
  - `prompts.md` has the updated Guardrails row.
  - `docs/testing.md` has the updated `gateguard-parity`, `guardrails-parity` and Guardrails OpenCode plugin rows.
  - `rg -n -i 'except opencode|not on opencode|omitting `gateguard-engine'` over `.bkit/core`, `.bkit/shared`, `.bkit/instructions.md`, `docs/testing.md`, `docs/security.md` and `README.md` found nothing. Known-hit check: the same pattern finds three lines on `origin/dev`.
- **Decision records:** `build-decision-1-7.md` Q1 accepts TASK 18 and `build-decision-1-8.md` Q1 accepts TASK 22. Both are the owner's own `Decision: Accept`, not assumed. `build-decision-1-10.md` records the owner's TEST EXCEPTION for TASK 3 `stops analysis at each internal bound`, TASK 13 `upgrades shipped registrations without dropping consumer hook groups or permissions`, and the unwritten TASK 18 and TASK 22 tests. `build-decision-1-9.md` Q2 to Q6 accept five TASK 24 spelling variants. `build-decision-2-1.md` accepts the group 9 plan and approves the guard-file change.
- **Open records:** `build-decision-1-6.md` Q2 to Q10 have no `Decision:` line. The owner chose Try again at Q1, and `build-plan-verify-holistic-6.md` to `-8.md` later passed the full gate, so no gap rests on them.
- **Test-first audit:** none was supplied to this round. `build-plan-verify-9-1.md` reports `build-tests-green-9-1.md` as `Enforced: true`, `Gaps: 0`, `Unproven: 0`.
- **Other checks:** there is no `bkit-text-ceiling.json` change in the diff. `docs/observability.md`: the new branch adds no error path, and the plugin still lets the command run on its own errors.
- **Out-of-scope observation, not logged:** the scratch test name `... on the four shell hosts` now covers five hosts. The name is cosmetic, and the plan keeps it.

## Identified Gaps Log

None
