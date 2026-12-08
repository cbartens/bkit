Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 2,3,4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1: tasks 1–4, judged against `build-brief-1-1.md` and `build-diff-1-1.md` at commit `46723e5dcb167549db43367054ddd80411e4793b`.

## Groups Verified

None.

## Integration Gaps

None.

## Previously Attempted

None. This is the first Group 1 verification report.

## Notes

The supplied tests-green audit is enforced and records all 13 planned tests passing, with zero gaps and zero unproven tests. Its 13 rows match the Group 1 Derived Test Matrix and the four tasks' test fields and DONE WHEN conditions. Group 1 remains within the supplied task and test caps. No builds or tests were run during this verification, as instructed; the passing claims use the supplied execution and audit receipts.

Task 1 implements global red-key lookup, ordinary later-owner reuse, batch validation before writes, and replay-safe takeover rows. Its five matrix tests and existing replay tests passed. However, its packing algorithm does not satisfy the additional DONE WHEN requirement that every feasible batch fit within the configured caps; the concrete counterexample is logged below.

Task 2 removes the code-step BLOCKED escape and derives takeover entries from every changed recorded test, including open owners. The integration tests exercise the real CLI and Git, assert exit 11 and the mixed-owner allocation, and verify retry reuse. Existing continuation coverage restores the original test, runs the takeover tests step and records the rewritten baseline before subsequent code completes. The new reason comes from the step, group, recorded owner and baseline blob. Legacy changedTests fixtures preserve historical reading without permitting new edits.

Task 3 includes the baseline blob and a usable `git show` command in both refusal paths. The integration tests compare that blob against a different HEAD version; existing steps coverage preserves editing of unrelated cases in the same file. Refusals retain structured output, command logging and the existing friction record, consistent with `docs/observability.md`.

Task 4 preserves the existing pause readers and answer provenance. The audit's Already landed entries are `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an existing CHANGED_TESTS pause remains readable after the summary stops creating it` (the existing bare-question reader preserves the open question) and `.bkit/core/engine/commands/workflow/decisions.test.ts` `an answered legacy CHANGED_TESTS pause resumes at summary without another changed-test question` (the existing decision engine preserves answer provenance and returns summary metadata with `pauseStep: 15`). Both passed at red and green; neither needs a new red. Existing provenance suites also have passing execution receipts.

The source diff updates tests that previously asserted the removed escape, replaces historical-write setup with persisted legacy rows, and removes direct tests of the retired BLOCKED parser. These implement the changed contract without loosening this group's recorded planned tests. The supplied audit identifies no Updated tests, Taken over, Changed by a code step or test-loosened entries. The shared fix-log fixture now includes its required Fixed field; the execution receipt reports all 13 recorded test-body hashes preserved.

The historical code-helper FAIL records an unexecuted renderer stage after lock admission failed. The later execution-log receipt reports the affected-file check passing, and the parent supplied the reconciled finish receipt with `generate: ran`. HEAD matches that committed candidate. The status row and issue-comment receipt retain the helper's original FAIL; this report does not rewrite that historical verdict or infer task completion from it.

The owner records `1002-planned-test-lock-no-escape` and `1002-takeover-also-covers-a-planned-test-whose-owner-task-is-open` establish the lock and open-owner takeover requirements. Neither accepts the allocation gap below. Workflow, prompt and documentation alignment belongs to Task 5 in Group 2; the plan has no separate Documentation Updates table to gate this group. Serena could not inspect the ignored worktree path, so source inspection used scoped text reads.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/tasks.ts:409` — feasible-batch-rejected: `pack` sorts by file and uses first-fit without reconsidering earlier bins. With `maxPerGroup: 2`, `maxTestsPerGroup: 6`, `maxTestsPerTask: 3`, `maxTestFilesPerTask: 2`, no reusable owners, and six missing tests distributed as a.test.ts × 1, b.test.ts × 1, c.test.ts × 2, d.test.ts × 2, it forms [a,b], [c,c,d], [d], returns null, and reports a conflict even for a fresh group. The same batch fits in [a,c,c] and [b,d,d], each with three tests and two files. This source-level counterexample violates DONE WHEN's every-feasible-batch requirement. Make allocation find a valid packing when one exists and cover this mixed-file case in the allocator tests; preserve the existing no-write behavior for genuinely infeasible batches. — Fixable: true
