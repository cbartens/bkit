Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **(plan edit) Task 4 verification depends on a file edit scoped to Task 5:** In `## Agent Execution Runbook`, Task 4's second `TEST FIRST` test (`.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 76 and DECISION_ROUTES is the sole copy of the route table`) asserts that no prose route table remains in `.bkit/core/.bkit/workflows.md`, and Task 4's `DONE WHEN` requires `workflow-shape.test.ts` to pass. However, `.bkit/core/.bkit/workflows.md` is only listed in Task 5's `UPDATE:` lines (`DEPENDS ON: 4`). Move the `.bkit/core/.bkit/workflows.md` `UPDATE:` (removing the duplicated route table and `--source-changed` notes) from Task 5 into Task 4 so Task 4's build scope matches its verification test and `DONE WHEN`.
- **(plan edit) Untraced `[MODIFY]` file in `Reuse Inventory`:** `.bkit/core/engine/commands/workflow/counters.ts` appears under `## Architecture & Component Changes` (`#### [MODIFY]`) and in Tasks 1 and 2 (`UPDATE:` lines exporting `SOURCE_PATHS` and `grantLoopAllowance`), and is cited in the `Existing candidates` and `Justification` columns of `## Reuse Inventory` rows 2 and 3, but is omitted from the `File` column of those `EXTEND` rows. Add `.bkit/core/engine/commands/workflow/counters.ts` to the `File` column of `Reuse Inventory` rows 2 and 3 so every modified file traces to its `EXTEND` row.

## OPTIONAL

- **`steps.ts` `continueCheck` calls `skipProblem` without live `sourceChanged`:** `.bkit/core/engine/commands/workflow/steps.ts:1322-1335` (`continueCheck`) validates `bkit steps finish --step=build-decision --field=route=continue` by calling `skipProblem(read, decisionFile)` without `{ sourceChanged }`. For an old-layout decision file or a source edit made between `decisions counts` and `steps finish`, `decisions skip` and `decisions route` would refuse `continue` while `steps finish` would accept it. Consider passing `sourceChangedSinceVerify` into `continueCheck` in Task 1 (or noting why `continueCheck` relies on `decision-counts` only).
- **Three `Edge Cases` rows lack explicit mention in `Derived Test Matrix` / Task 2 `TEST FIRST`:** Row 3 (`bkit decisions route` refusing an `OPEN` or invalid pause with exit 6 and zero grants/ticks), row 5 (idempotent second call on a used-up loop returning `granted: false`, `ticked: []`), and row 7 (`verify` `retry` / `--rerun` emitting `pendingTakeovers: true` when a higher-numbered takeover group is pending) are covered in `Edge Cases` and `Architecture & Component Changes`, but not explicitly named in Task 2's `Derived Test Matrix` rows or `TEST FIRST` bullets. Folding those assertions into Task 2's existing `decisions.test.ts` test descriptions would tighten edge-case coverage without adding tests.

## OUT OF SCOPE

None.
