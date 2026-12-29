Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Missing verification coverage for `addTakeoverTasks` Gate 2–4 reset in `.bkit/core/engine/commands/workflow/tasks.ts`:** `Reuse Inventory` row 6, `Architecture & Component Changes` (`#### [MODIFY] .bkit/core/engine/commands/workflow/tasks.ts`), and TASK 4 `UPDATE` scope `addTakeoverTasks` to invoke `resetBuildGates` when takeover task blocks are added, and `Verification Plan → Automated Tests` lists `tasks.test.ts`, but `Derived Test Matrix`, TASK 4 `UPDATE`, TASK 4 `DONE WHEN`, and TASK 4 `TEST FIRST` omit `tasks.test.ts` and any test verifying takeover-triggered Gate 2–4 resets. Because TASK 4 is already at the 3-test-files-per-task cap and Group 1 is at the 5-tasks-per-group cap, add a `Derived Test Matrix` row and a `tasks.test.ts` `TEST FIRST` + `DONE WHEN` verification step by splitting Group 1 into two groups (or moving `tasks.ts` + `tasks.test.ts` into a separate task in Group 2) so every task stays within caps.

## OPTIONAL

- **Incomplete `Derived Test Matrix` / `TEST FIRST` coverage for `steps finish` plan-stage hooks, `steps finish` failure resets, and CLI usage errors:**
  - `Architecture & Component Changes` and TASK 4 `UPDATE` hook `steps finish` on `/bkit-plan` steps (`plan-generate`, `plan-apply-review`) and on build execute/remediate/failed-verify/failed-run-tests resets, while `Derived Test Matrix` row 12 and TASK 4 `TEST FIRST` for `steps.test.ts` only cover happy-path build ticking (`build-plan-convert`, `build-holistic-gate`, `build-run-tests`, `build-summary`). Add assertions or dedicated rows for `plan-generate`/`plan-apply-review` ticking and `steps finish` failure/re-entry resets.
  - `Edge Cases` row 10 specifies that `bkit plans tick` exits `2` (`EXIT.USAGE`) and writes nothing on a missing `--plan` file or unknown `--stage` value, and `Edge Cases` row 7 specifies unticking Gate 1 mirror + `Gate 1 — Verified` when a human un-ticks a confirmation box, but neither edge case is explicitly named in `Derived Test Matrix` or TASK 2 `TEST FIRST`.
- **Pre-commit `status.jsonl` timing in `challenge merge` and `steps finish`:** `Architecture & Component Changes` specifies that `Gate 2` requires a `build-challenge` `step-done` row in `status.jsonl`, and `Gate 3`/`Gate 4` read `build-holistic-gate`/`build-run-tests` `step-done` rows, yet `challenge merge` runs before `steps finish --step=build-challenge` writes `step-done` and `steps finish` invokes `tickPlanGates` before `writeStepRow` appends the current step's `step-done` row. Clarify the in-flight completion context parameter passed to `tickPlanGates` for `challenge merge` (`route === "none"`), `build-holistic-gate`, and `build-run-tests` so fail-closed checks do not falsely stay unticked on the committing call.
- **Degenerate/standalone plan edge cases for Gate 2 and Gate 3:** Clarify expected behavior when a plan has zero `EXTEND` rows in `Reuse Inventory` (`Extensions landed`), when `Documentation Updates` is `None` or lists ledger rows already committed on the base branch (`Docs updated`), and when `bkit plans tick` runs standalone outside a feature branch with no base ref.

## OUT OF SCOPE

None.
