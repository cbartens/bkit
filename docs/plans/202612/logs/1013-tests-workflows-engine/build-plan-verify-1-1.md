Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3, 4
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

- **Result:** Tasks 1, 3 and 4 are satisfied. Task 2 has one gap, logged below. Its other parts are in place: the previous-round comparison, compile recovery, the gated rounds, the plan-only rule and both decision rows (`SUPERSEDED`, and `ACTIVE` with the exception).
- **Why the Task 2 gap counts although its tests pass:** the plan's § Architecture steps and its Edge Cases row describe only a cut list from which an earlier name disappears, and the code follows them. They leave out the case where the names stay the same and the count falls. The task's UPDATE field covers that case, and the result contradicts success criterion 2.
- **Tests run here, one file at a time through `pnpm bkit:test:file`, all exit 0:** `steps.test.ts` 366, `review.integration.test.ts` 59, `gate-rerun.integration.test.ts` 10, `counters.test.ts` 138, `loops.test.ts` 35, `decisions.test.ts` 366, `workflow-shape.test.ts` 456, `verdict-vocabulary.test.ts` 42, `debug-ci-evidence.integration.test.ts` 12, `instructions.test.ts` 154.
- **Checks run here, all exit 0:** the text ceiling check, the instructions and `cli.md` drift reports, `node dist/cli.js check` and the graph check.
- **Not run here:** `pnpm build`, `node dist/cli.js upgrade` and `pnpm bkit:gate:static`, because this run allows no build and no gate. Task 4 relies on the tasks log for their exit 0; the group gate runs next.
- **Workflow length against the group's start commit `286eab0aa`:** `bkit-build.md` went from 1612 to 1610 lines and from 16375 to 16327 words. `bkit-debug.md` stayed at 1070 lines and went from 12054 to 12041 words.
- **`cli.md` is unchanged:** it lists flag names and not their help text, so the new help text changes nothing there.
- **Fresh-consumer check:** `tmp/1013-consumer/docs/plans/202612/logs/fixture/status.jsonl` holds exactly one `step-done` row (`build`, `build-run-tests`, attempt 1, `PASS`, scope `unit`, failures 0).
- **Sensitive files:** `build-decision-1-1.md` records the owner's `Accept` with the listed edits, not assumed. The ceiling change is a decrease (58859 to 58798) with no `reason` change.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven, and no taken-over, updated or already-landed tests.
- **Tasks log:** its `BLOCKED` line for Task 2 was resolved by the later `DONE` line; both decision rows are in `docs/decisions.jsonl`.
- **Left as planned:** `bkit-debug.md` Step 3 still holds `TEST_FAILURES`, which nothing reads. The plan leaves that line to `#1005`.

## Identified Gaps Log

TASK 2: `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: the `unknown` rule for cut `failedTests` lists is only partly built. The task's UPDATE field asks for `unknown` with `recommend: null` when truncated `failedTests` hide whether a test passed, but `cut` also requires `fixed > 0`. When the previous list was cut and the same 100 names fail again on an ungated loop (`build-run-tests`, `debug-run-tests`), the result is `stuck` with `recommend: "stop"`. A direct call with `300 → 150` failures, the same first 100 names and changed source printed "No failing test from the previous round now passes (300 → 150)."; `150 → 100` with a whole last list does the same. The sentence is false, and the count rule this replaces reads both as `closing`. Fix: on an ungated loop, when the previous list was cut and `fixed` is 0, return `unknown` with the existing "cut at 100 names" line instead of `stuck`, keep the gated fallback to `loopTrend`, and add the case to `.bkit/core/engine/commands/workflow/counters.test.ts` — Fixable: true
