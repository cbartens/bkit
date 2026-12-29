Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 groups verified: original Tasks 1–5 and approved fixture-takeover Task 6.

## Integration Gaps

0. The command transitions, provider contracts, workflow fallback instructions, tracker reconciliation and generated output agree across both groups.

## Previously Attempted

First holistic attempt. Group reports `build-plan-verify-1-1.md` and `build-plan-verify-2-1.md` recorded the Jira-fixture and failed-read fallback gaps. The remediation logs preserve the blocked fixture repair and subsequent successful repair. `build-plan-verify-1-2.md` and `build-plan-verify-2-2.md` report the final group outcomes. `build-decision-1-1.md` records Fix now; it does not accept a defect or waive a test.

## Notes

Reviewed the plan, task/test-author logs, group verification and remediation reports, decision record, current test-first audits, relevant sections of `tmp/bkit-diff-1135-keep-next-labels.md`, and current source at `3dfae25dbdca2b4774c9f8ceb5cc27b8324d4295`. The independent intake in main-checkout `tmp/manage-1094/review-1135-repair-10.md` was included. All six tasks are judged against their DONE WHEN criteria, not their checked boxes.

Task 1: next-label setting, replacement and clearing retain phase, auto and unrelated labels. Validation rejects incompatible phase/next flags and unsupported or empty next values. Phase start and merged still clear queues and failure markers. The three-provider test, Linear create-before-write test and real CLI/process integration are present. The integration persists labels and verifies them through a second CLI invocation; the repository has no database requirement.

Task 2: failure routing uses the exact `/^\/bkit-debug(?:\s|$)/` predicate. Non-debug failures clear stale queues; merged ship preserves the intended label order. Auto uses its actual issues-labels failed-on route, and the real failure dispatcher still rejects workflow auto. Failure cleanup, locking, logging and return-code paths remain intact. Current enforced audits record all named tests passed.

Task 3: design close uses emitted plan count; plan queues build; both build endings queue ship; debug distinguishes PR and direct-dev mode; ship clears queues when setting merged. Build Steps 7–14 supply a debug target for code/test/gate failures, with prerequisite failures explicitly excluded. The five workflows retain the three provider contracts, including separate Linear label/state calls and Jira full-set labels followed by a separate transition.

The independent review's High fallback defect is resolved in the inspected code. After an unavailable label read with no supplied snapshot, `labelsWrite` emits null labels and no add/remove operations. `writeFailedLabels` informs `failVerb` whether a read succeeded, so failure output also withholds unknown replacements and retains the freshly read set after a failed write. Explicit empty sets remain distinct from unknown labels. State and board handling remain independent. All 15 phase-workflow Labels headers omit null-label writes while retaining state and board operations; Auto's actual failure fallback has the same protection. The close and failure regression logs record failures on the former partial replacement sets, and the final changed-file gate records their successful execution. The existing failure-ledger key is `1135-label-fallback-replacement-after-failed-read`; the knowledge ledger records the shared cause. No new defect was discovered here.

Task 4: source rules, shared instructions, catalogs and the tracker utility express independent next queues and preserve reviewed status and bare-Auto phase precedence. The tests parse Rules and Clauses separately. Task 3–5 documentation requirements are present; the plan has no separate Documentation Updates table. Every Derived Test Matrix row maps to its task's DONE WHEN suite or named test, including Task 6's takeover row.

Task 5: inspected execution records supply the required build, upgrade, test and scratch-consumer evidence. `tmp/1135-fallback-changed-final.log` records exitCode 0/PASS, 4294 related tests and 9489 named tests passing, with three existing skips. `tmp/1135-fallback-postlint-generate.log` records build, instruction sync, upgrade with zero conflicts and 304 passing render tests. `tmp/1135-fallback-check.log` reports zero writes, with 13 advisories and zero blockers; zero drift does not mean zero advisories. `tmp/1135-fallback-dogfood.log` records the built CLI's persisted handoff, phase-start clearing and safe failed-read behavior on a scratch consumer. Git object IDs confirm both changed command sources and their compiled outputs match the previously verified repair commit `ddec1503` exactly. Earlier failed gates remain preserved and are superseded by successful checks after changes, not reclassified as passes.

Task 6, taken over: `.bkit/core/engine/commands/workflow/issues.test.ts` `bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira`. The fixture supplies `fields.labels` from `getJiraIssue`, transitions from the adapter's transition query and the request ID in the response. The same name, all three providers and original preservation/write/state assertions remain. `tmp/1135-task6-red-final.log` records one failure on the preimplementation baseline at the first provider's unsupported-next exit code; this proves the whole case red, not Jira-only red. `tmp/1135-task6-green-final.log` records the same case passing across all providers. Both focused runs filter out 110 other tests. The taken-over audit state alone is not red proof; these separate execution records provide it.

Both final enforced audits report PASS, zero gaps and zero unproven tests. Already landed: Task 1's Linear create-before-write case passed at red because the existing adapter already creates labels before separate label/state writes; its accepted existing-behavior evidence is retained. There is no current updated-tests or test-loosened audit gap. The original failed-on expectation changed to assert the planned stale-next clearing behavior.

No tests, gates, builds or installs were run by this verifier, as instructed. Results above are attributed to inspected execution records, not fresh executions. The verification-before-completion skill's demand to rerun commands does not override that assigned scope. The language server rejected this ignored worktree path, so focused text reads were used. Large diff/log outputs were partial; relevant source, test and result ranges were inspected, while repeated host mirrors and individual passing cases in broad gates were corroborated by generation/audit evidence rather than read exhaustively. No source, plan, ledger or unrelated file was edited, and no commit or external write was made. Only this report was written.

## Identified Gaps Log

None
