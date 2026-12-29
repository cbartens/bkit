Verdict: CONCERNS
Failures: 1
Fixable: true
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

First Group 2 verification. `build-plan-verify-1-1.md` recorded the earlier Jira fixture gap against Tasks 1 and 5. `build-decision-1-1.md` records the owner's fix-now decision; it does not accept a defect. Task 6 is the resulting planned test takeover.

## Notes

Reviewed both Group 2 briefs, the test-author and implementation logs, red and green audit reports, the complete 37-line `build-diff-2-1.md`, prior verification and decision, and the relevant plan criteria against checkout `932654761310ff6ff87367f03d5f6c5cc376035a`. Group 2 contains only Task 6. The separately supplied independent review intake is assessed below against its actual owner, Task 3; it is not attributed to the fixture-only group diff.

Task 6 is satisfied. The diff changes the Jira fixture to return existing `fields.labels` for `getJiraIssue`, transitions for `executeRead` with `listJiraIssueTransitions`, and the request's JSON-RPC ID. This matches `tracker.ts`'s real read contract. The named test and every preservation, provider-write and state-transition assertion remain unchanged. Its loop still exercises GitHub, Linear and Jira. No skip, early return or weakened expectation was introduced.

The current test file's SHA256 is `2fbe5411d1e652bdfb41ccde9802efbc538da34c67da6478e279f928faf43c14`, matching the test-author receipt. `tmp/1135-task6-red-final.log` and its JUnit report record the same named case failing on the preimplementation baseline: `github: expected 2 to be +0 // Object.is equality`, with 1 failed and 110 filtered-out tests. The baseline rejects the unsupported next flag at the first provider; this is not separate proof of a Jira-only regression. `tmp/1135-task6-green-final.log` and its JUnit report record that case passing on the implementation, with the same 110 filtered-out tests. The enforced green audit reports PASS, zero gaps and zero unproven tests; its runner evidence also records all 111 issues tests passing.

Taken over: Task 6's `issues.test.ts` case `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira` came from Task 1. It is judged against Task 6's DONE WHEN and its Derived Test Matrix row. The audit's taken-over state is not itself red proof; the separate actual baseline and implementation logs supply that evidence. There is no updated-tests section or test-loosened gap. Group 2 adds no product logic or separate documentation requirement. The plan's documentation work remains in Tasks 3–5; there is no separate Documentation Updates table.

The supplied later execution evidence resolves the earlier failing-fixture symptom: `tmp/1135-group2-changed.log` records 4291 related tests passing and 9486 named tests passing with 3 skipped; `tmp/1135-group2-generate.log` records 304 render tests passing; `tmp/1135-group2-check.log` reports `0 write(s) would occur.` These are attributed to the recorded executions, not new verifier runs. Only Task 6 is listed on this Group 2 report's Tasks line; it does not certify the whole plan or conceal the newly confirmed fallback defect.

Independent intake: main-checkout `tmp/manage-1094/review-1135-repair-10.md` is relevant and valid. Its local `review-1135-10-ellzy7tq/results.json`, transport fixture and call trace show the built CLI's failed Jira label read returning exit 0, `tracker.done: false`, reason `scope`, and `labels: ["next:build"]`. The trace contains `getJiraIssue` only: the CLI itself did not perform the destructive replacement, and the review made no external write. Healthy-read output retains the phase, auto opt-in and unrelated labels.

Current source corroborates the failure chain. In `issues.ts:416–442`, `labelsWrite` defaults supplied labels to an empty array, leaves that array in place after a failed `readLabels`, and still computes the printed transition. In `bkit-plan.md:506–509`, close supplies no current labels and directs the printed labels to the fallback whenever tracker.done is false. Its Jira header (`bkit-plan.md:73–74`) explicitly replaces the whole label set. Applying that printed set through a working fallback therefore drops phase, auto opt-in and unrelated labels. The same close/fallback pattern exists in design (`602–605`), both build endings (`1391–1394`, `1520–1523`) and debug (`923–926`). Their common payload/fallback boundary needs one coherent fix, preserving explicit clearing, board/state handling and healthy-read/write-failure behavior. Obtain authoritative current labels and recompute before replacement, or leave label replacement unapplied while those labels are unknown.

This is one High correctness gap under Task 3's explicit DONE WHEN requirement that all tracker fallback paths follow the lifecycle, involving the Task 1 command boundary. It is distinct from Task 6's healthy fixture correction and supersedes the earlier verification's claim that the printed fallback set always preserves labels. No supplied decision accepts it. Fixable is true: the accepted preservation requirement already determines the required behavior, and the gap does not require an owner scope choice. Add regression evidence for the actual failed-read fallback boundary through the ordinary test-first route.

The existing `attempt` path reports the tracker failure with a bounded diagnostic and structured reason, as shown in the intake output; this defect is unsafe fallback content, not absent error reporting. The language server could not activate the worktree and rejected its ignored path, so focused text reads supplied source evidence. Large document/log results were initially truncated; targeted ranges and summary lines were read for the relevant contracts and results. Unrelated document sections and individual passing cases in the broad gate were not independently reviewed.

No tests, gates, builds, installs, code changes, plan edits, commits or external writes were performed by this verifier. Only this report was written. Per the review-only write scope, the caller must carry the confirmed failure into the normal failure-ledger handling; it must not be silently dropped.

## Identified Gaps Log

TASK 3: High — failed-read close fallback can erase existing labels. `.bkit/core/engine/commands/workflow/issues.ts:416–442` computes a replacement from an empty default after readLabels fails; `.bkit/core/workflows/bkit-plan.md:506–509` sends that printed set to the replace-all tracker fallback (`:73–74`). Local Jira evidence returns tracker.done=false and labels=[next:build], so a working fallback would drop phase, auto and unrelated labels. The same pattern occurs in design, both build endings and debug. Make replacement conditional on authoritative current labels, recomputing the transition after a successful fallback read or declining the label write while unknown, and cover this boundary with regression evidence while preserving clearing, board/state and healthy-provider behavior — Fixable: true
