Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Both tasks meet their `DONE WHEN`.

- **Task 6:** `loopProgress` reads `closing` when the last test row's `failures` minus the new names is below the previous test row's `failures` and the code changed, else `worse`. In a gated round, `prevRow` and `lastRow` are the gate's own `test-run` rows, so verify gaps do not count. Each new name holds at least one failing case, or is one failed job in a CI round, so the rule cannot claim progress that did not happen. The `closing` sentence has its own text.
- **Task 7:** A `FAIL` that named no test, followed by named failures or a `PASS`, reads `unknown` with `recommend` null when no source changed. `trendLine` says that a round recorded no count.
- **Test-first audit:** `Enforced: true`, `Gaps: 0`, `Unproven: 0`. The test file's blob is the one the red step recorded (`4316836a1`). The `sameSource` helper gained an optional argument, and no expectation was loosened.
- **Checks run in this step:** `counters.test.ts` 142 passed. `decisions.test.ts` and `loops.test.ts` together 403 passed. `bkit:lint:file` on both changed files exits 0. Not run: typecheck, build and the group gate. `dist/commands/workflow/counters.js` was compared with the source by reading the diff only.
- **Decision record:** `build-decision-1-2.md`, `Fix now` by the manager for both tasks. `bkit-text-ceiling.json` is unchanged.

Not gaps, for the manager:

- **Two doc sentences are now incomplete:** `.bkit/core/.bkit/workflows.md:1075` (and its copy `.bkit/workflows.md:1075`) says the counts judge "when those names are unchanged", and `docs/testing.md:815` says "where no names were recorded or the names are unchanged". Since Task 6 the counts also judge a round that adds new names beside every earlier one. No `DONE WHEN` of this group names these files, the `Documentation Updates` rows are done as written, and the manager's answer keeps both fixes in `counters.ts` and its test. Task 5 updated both sentences for its own rule, so a follow-up edit fits.
- **Plan text lags behind Task 6:** line 88 (`Process Sketch`) and line 382 (the `counters.ts` design) of the plan still say that new failing tests with no earlier one fixed read `worse`. Task 6's `DONE WHEN` governs.

## Identified Gaps Log

None
