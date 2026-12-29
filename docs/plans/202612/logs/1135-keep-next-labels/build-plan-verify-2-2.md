Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-2-1.md`: Task 6 satisfied; one High, fixable Task 3 failed-read fallback gap. `build-plan-gaps-remediate-2-1-log.md` records the subsequent repair and its actual checks. The earlier Group 1 report and `build-decision-1-1.md` remain the record of the separate Jira-fixture takeover.

## Notes

Verified Group 2 and its assigned remediation against `build-diff-2-2.md`, `build-tests-green-2-2.md`, the prior report, the remediation log and current checkout `ddec1503afb6349dca186ce1b747714fbfc25799`. The task scope remains Task 6; the earlier Task 3 finding is rechecked because it was the assigned remediation. This is not holistic verification.

Task 6 remains satisfied. The group diff retains the corrected Jira fixture's `getJiraIssue` labels response, transition-query response and echoed JSON-RPC ID. The original named three-provider case, provider loop and all preservation/write/state assertions remain intact. The earlier actual baseline-red and implementation-green evidence remains applicable to that unchanged case. The new enforced audit reports PASS, zero gaps and zero unproven tests. Taken over: `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira`, from Task 1 to Task 6. Its taken-over state is not itself proof of red; the separate baseline logs already evaluated in attempt 1 provide that proof. There is no test-loosened finding or updated-tests audit gap.

The prior High finding is resolved. `labelsWrite` in `issues.ts` now prints `labels: null`, empty add/remove operations and `changed: false` when the authoritative read fails and no current-label snapshot was supplied. It does not call the label writer after that failed read. A supplied snapshot retains its transition; a successful read followed by a failed write retains the replacement computed from the successful read. An authoritative empty array remains distinct from unavailable labels, so explicit clearing is not mistaken for a failed read.

The corresponding Failure Path boundary is also repaired. `failVerb` and `writeFailedLabels` in `workflows.ts` now propagate read availability and the freshly read set into the printed fallback payload. Without authoritative or supplied labels, a failed read produces null labels and no additions. After a successful read, a failed write still exposes the complete failed/debug transition, preserving phase, auto and unrelated labels. Existing failure cleanup, comment handling, lock outcomes, state computation and return-code behavior remain in place.

Non-label work remains available. The issues command leaves `trackerState`, the board payload and the separate board attempt outside label suppression. The failure command continues to emit its computed review state. All 15 GitHub/Linear/Jira Labels headers across design, plan, build, debug and ship now say `Null labels: omit label writes; apply state and board.` Close and failure call sites still route to those headers. Linear's separate state call and Jira's separate transition call remain, and GitHub board fallback still uses its own outcome. Auto's actual issues-labels failure route also expressly omits null-label writes. The canonical workflow catalog explains null versus empty labels and supplied snapshots; the tracker catalog points to it. Shared wording, rendered host copies and compiled output are included in the diff.

Regression evidence was inspected, not rerun. `tmp/1135-fallback-red.log` records the close regression failing on the former `["next:build"]` payload. `tmp/1135-failure-fallback-red.log` records the failure regression failing on the former `["bkit:failed", "next:debug"]` payload. The new issues case exercises failed reads for GitHub, Linear and Jira, including next-setting, explicit clearing, phase start and failed-on, and asserts the preserved state payload. The other cases cover successful reads followed by failed writes and the failure command's null/authoritative distinction. `tmp/1135-failure-fallback-green.log` records 370 command tests passing. After the recorded lint correction moved response branching into helpers and expected values into table data, `tmp/1135-fallback-test-shape.log` records all three regression cases passing with 367 filtered-out tests. Assertions were retained.

`tmp/1135-fallback-changed-final.log` records exitCode 0 and PASS: 4294 related tests and 9489 named tests pass, with three existing skips. `tmp/1135-fallback-postlint-generate.log` records 304 render tests passing; `tmp/1135-fallback-check.log` reports `0 write(s) would occur.` The scratch-consumer log records that the built CLI preserves healthy phase/queue transitions and leaves stored labels intact after failed close and failure reads. These are supplied execution results, not new verifier executions. The earlier failed lint gate remains preserved and is not represented as having passed.

Task 6's Derived Test Matrix row maps to its existing DONE WHEN and named test. No new documentation row belongs to Group 2; the remediation's affected catalogs, shared clause and workflow instructions are present. The confirmed fallback defect is now recorded in `docs/failures.jsonl` under `1135-label-fallback-replacement-after-failed-read`, with the corresponding knowledge pointer. Existing tracker failure diagnostics and structured reasons remain unchanged, consistent with the observability contract.

Focused code and contract reads were used because the configured language server cannot access this ignored worktree. Repeated generated mirrors were corroborated through the supplied diff, generation and zero-drift evidence; individual passing cases in the broad gate were not all independently reviewed. No code, tests, plan, ledger or unrelated file was edited by this verifier. No gate, test, build, install, commit or external write was executed.

## Identified Gaps Log

None
