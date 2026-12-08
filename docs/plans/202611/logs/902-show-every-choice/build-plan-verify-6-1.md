Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 6

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff (`build-diff-6-1.md`) removes `e.at < started.at` from the `featureRows` filter in `summaryVerb` (`.bkit/core/engine/commands/workflow/workflows.ts:2265-2274`), makes the same change in `dist/commands/workflow/workflows.js`, adds the Task 17 test to `workflows.test.ts`, and appends three LOW challenge deferrals to `docs/deferrals.jsonl`. `git grep`-style count of `e.at < started.at` is 0 in both the source and `dist/`.
- Deviations (`build-brief-6-1.md`): the group follows them. It reads the existing `decision-answer` rows and adds no `auto-decision` row type.
- Task 17: `featureRows` now keeps every `decision-answer` row with a string `point` and `at` whose `workflow` is design, build or debug, whatever its time against the ship start row. This matches the DONE WHEN and `.bkit/core/.bkit/workflows.md:1048`.
- Double-listing check, as the caller asked:
  - The ship run's own rows come from `runStatusRows(events, "ship", started.at)` (`run-facts.ts:109-113`, `workflow === "ship"` only). `featureRows` admits only design, build and debug. The two sets share no row, so a ship row never appears in both the run part and the roll-up.
  - Rows from an earlier ship run stay out: `featureRows` excludes the ship workflow, and `runStatusRows` keeps only rows at or after the newest ship start. The plan asks only for earlier design, build and debug rows (plan lines 34, 79).
  - `summary.ts:856` passes `[...featureRows, ...ownChoices]` through `choiceRowsOf` (`summary.ts:510`), so a repeated row lists once.
  - Scratch repro with the built CLI (`node dist/cli.js workflows summary --workflow=ship`), in a throwaway git repo under the session scratchpad. The status file held: ship start 01-01 plus a `ship.old` row, ship start 01-04 plus a `ship.merge` row, a debug start 01-05, and two identical `debug.fix` rows. Under `## Decisions Taken Without You` the summary listed `debug.fix` once and `ship.merge` once, and did not list `ship.old`. Exit 0.
- Test-first audit (`build-tests-green-6-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`. The Task 17 test went red, then green. The report has no Taken over, Updated, Already landed or Unproven sections.
- Commands I ran myself, each test file named on its own:
  - `pnpm -s bkit:test:file .bkit/core/engine/commands/workflow/workflows.test.ts`: 253 passed.
  - `pnpm -s bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts`: 112 passed.
  - `pnpm -s bkit:test:file .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: 9 passed.
  - Per the caller, I ran no bkit gate. So I did not run `bkit-check-dist` this round. The `dist/` hunk is the compiled form of the source hunk, line for line.
- Per the caller, the slop finding in `no-node-modules-symlink.test.ts` is baseline and outside this group's diff.
- Mandatory checks:
  - `Derived Test Matrix` row 17 (plan line 175) matches the test in Task 17's TEST FIRST.
  - No existing test broke. The earlier roll-up test `ship reads the auto-decision rows of earlier runs in the status file` still passes.
  - Observability: the change adds no new error path.
  - `Documentation Updates`: none needed. `.bkit/core/.bkit/workflows.md:1048` and its rendered copy `.bkit/workflows.md:1048` already describe the new behaviour and name no time filter.
- Side observation, not a gap: the deferral `902-show-every-choice-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2272` (`docs/deferrals.jsonl:75`) still says that `featureRows` keeps design rows "with `e.at < started.at`". The ledger is append-only. The deferral's point still holds, because every design row is still kept.
- Decision record `build-decision-1-1.md` (holistic VERIFY_GAPS Q1, owner answered A) is about the decisions-ledger entries. It has no bearing on Group 6.

## Identified Gaps Log

None
