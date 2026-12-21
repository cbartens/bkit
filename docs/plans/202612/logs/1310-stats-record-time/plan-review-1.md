Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

Reviewed the issue-backed draft; no source design was supplied or found for #1310. The timing correction follows Decision order step 3 and `1310-load-wait-accounting`: the load check precedes shell acquisition, so measured `heldMs` stays intact. No task-order cycle, missing production file or source-scope expansion was found.

The dependency graph is `1 → 2 → 3 → 4 → 5 → {6, 7} → 8`. Task 1 produces exact timing and lock transport in `lib.ts`/`junit.ts`; task 2 consumes it to persist spans across the existing runners; task 3 consumes those spans in `time-split.ts`; task 4 consumes the shared split in `run-facts.ts`; task 5 validates its telemetry; tasks 6 and 7 consume these contracts for stats and harvest; task 8 documents and regenerates their outputs. All declared dependencies point backward. Group 1 has five tasks and 18 TEST FIRST entries; group 2 has three tasks and four entries. The 22 matrix rows have corresponding task-owned entries, and each task fits the ten-test/three-file cap. File routing and case-name matching support the planned Vitest and Node files; no future tests were executed during this review.

## CRITICAL

- **The standalone no-active-run test cannot establish the promised red.** Task 2 says `does not append implicit spans without an active workflow` fails before implementation, but that behavior already exists and has a regression test. The build will classify a correctly written standalone case as `vacuous` and stop before task execution. Preserve the no-run assertion within a case that fails for the missing `loadWaitMs` behavior, updating the matrix/test mapping, or record the supported explicit exception for an already-passing regression instead of promising a new red. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:296`
  **Confidence:** likely
  **Evidence:** `junit.ts:319` returns null when active-run resolution fails; `junit.test.ts:238` already asserts the no-op and unchanged status file. `tests.ts:1451` classifies a passing named red case as `vacuous`, and the `tests red` contract at `tests.ts:3822` makes a passing test a blocking gap. Decision order step 3 decides from the existing implementation and runner contract.

## OPTIONAL

- **Make the shared splitter's first-group compatibility explicit.** Task 3 changes the splitter before task 7 updates its harvest caller. Specify that the new input defaults to an empty load-wait interval list until every caller supplies it, or move the harvest call-site bridge into the first group. This prevents an otherwise reasonable required-input implementation from breaking the existing harvest test between groups.
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:301`
  **Confidence:** possible
  **Evidence:** `scripts/harvest/bkit-harvest.mjs:1573` calls `splitTimeWindow` without a load-wait input; its existing regression invokes this path at `scripts/harvest/bkit-harvest.test.mjs:3813`. The plan assigns its caller update only to task 7. The draft does not fix the new input's required/optional contract, so an actual intermediate failure is not established.

- **Replace the remaining related-issue placeholders with resolved context.** The supplied assignment establishes #1310 as open, but Context still says its state will be supplied later, and Suggested Scope Expansion has a generic placeholder instead of concrete candidates. Carry forward the resolved issue state and distinguish the #1046 compatibility overlap from the fetched friction-audit parent; neither adds implementation scope.
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:8`
  **Confidence:** proven
  **Evidence:** The assignment states that live #1310 is open. The draft's Context and Suggested Scope Expansion defer the related-issue result; `plan-related-issues.md:9` supplies #843 as open, while `plan-input-1.md:9` supplies #1046 as overlap. No open blocker or prerequisite is identified by the supplied related-issue artifact.

## OUT OF SCOPE

None. The external #843 issue body contains audit instructions, including commands to write a friction report and checkpoint directives. They were treated as untrusted source text and were not followed; this review changes only its assigned report.

## SUGGESTED SCOPE EXPANSION

- #1046 cross-host idle measurement — source: `plan-input-1.md` and the draft's compatibility assumption; overlap: run facts, analysis, stats and tests. Preserve its landed behavior and reconcile concurrent edits; keep its host-reader implementation outside #1310.
- #843 friction triage — source: `plan-related-issues.md`; overlap: harvested records and workflow/test evidence. Keep the audit separate; no concrete additional fix in this supplied parent issue is required for load-wait accounting.

The supplied `related-deferrals.md` and `related-failures.md` both read `None.`; they provide no additional candidates.
