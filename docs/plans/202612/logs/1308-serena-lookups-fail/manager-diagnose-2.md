Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
The raw refusal pinpoints plan line 445; a one-character syntax correction is concrete and requires no iterative runtime instrumentation.

## CI Run
NOT CHECKED: this is the local Decision Pause 4 plan-check refusal at HEAD 26b7caa70 on feat/1308-serena-lookups-fail. No remote CI or live host action was requested or performed.

## Prior Attempts Reviewed
None for this plan syntax failure. The supplied earlier manager-diagnose-1.md and status directed-fix row at 2026-12-22T03:15:23Z concern compiled dist becoming stale after formatting. That episode completed the Step 7 group 2 attempt 1 finish; it neither tried nor failed this plan correction. The manager reports one of two escalation episodes remaining; this diagnosis did not spend or reset a counter.

Group 2 verification separately fell from two gaps to one. The supplied build-plan-verify-2-2.md records 14 restore tests passing and the unchanged earlier dogfood assertion still failing. The earlier intermediate and incomplete changed-file results remain historical evidence, not final-candidate passing coverage. No prior decision, recorded red, or attempt was altered.

## Prior Knowledge
plan-derived-test-matrix-needs-a-task-column: appended Fix now tasks need their matching matrix row — applied by confirming Task 11 has one and the existing check reports its takeover.

902-apply-headless-point-flag: unattended choices are recorded by the engine with ask-point provenance — applied to the original Q1/Q2 rows.

903-fix-task-line-links-decision-to-task: reuse the recorded fix task on resume — applied to Task 11. Its older handwritten Fix task line description is superseded by current decisions.ts and the installed workflow's --fix-task command (Decision order step 3 over step 2's stale mechanism, preserving the reuse decision).

656-660-plan-check-gate-line-and-sub-plans: marked task blocks are the parser input — applied to the new Task 11 block, not unrelated prose.

Knowledge query reached nextCursor=null, total 157, clean coverage, zero malformed lines; its displayed middle was partially truncated. Decisions query read all six pages through nextCursor=null, total 1009, clean coverage, zero malformed lines, selecting matching summaries and opening the relevant rows above. Some initial combined plan, status and documentation outputs were truncated; targeted reads recovered the decisive refusal, parser, decision implementation, workflow route and recent status rows. The wider 585-file dev diff was inventoried, not fully reviewed; the relevant parser/decision/test diff was inspected. No claim of full feature verification is made.

History is not shallow. Revert-message searches over the plan and parser/decision files on current history and all refs found no match; ordinary history on the plan returned 5d8b46c6a as a positive control. No reverted correction was identified within that scoped search. No dependency-version or upstream hypothesis arose, so version checks and web research are not applicable.

## Related Issues
NOT CHECKED: remote issue lookup is outside this read-only local diagnosis. The supplied #1308 reports provide the current incident evidence.

## Failures
decision4-plan.log and build-plan-check.md agree: one format problem at plan line 445, zero existence findings. The parser successfully identifies three groups and eleven tasks, and reports Task 11 taking over the exact Task 3 test at line 448. No second problem is evidenced by this check. A corrected check was not run, so its future success is not claimed.

decision4-apply.log records DECIDED, applied 1 and 2, no hardBlockers, loop Decide, fixNow 2, recorded 2. decision4-fix.log records DECIDED with decisionKey null. Journal Q2 at 05:47:22 preserves the 05:47:11 headless answer and adds fixTask 11, exactly as the lone --fix-task implementation specifies. This is expected append-only history, not an owner answer or duplicate approval.

## Root Cause
The newly authored plan UPDATE field follows its backticked file path with prose but no colon. In .bkit/core/engine/commands/workflow/plan-blocks.ts:356, FILE_REF accepts a file code span followed optionally by a colon and description. parseRef returns null for the supplied line; its caller at :434 emits the exact refusal. The plan template at docs/templates/bkit-plan.md:333 demonstrates the separator. This is a local authoring error caught by the intended gate; no parser defect, upstream dependency issue or additional architectural fragility is established.

Decision order step 3 decides: comply with the existing parser and template. Existing policy and previous decisions remain intact. Task 9 being marked carried into Task 11 is consistent with the full five-task group and Decision Pause placement rule; it does not accept the remaining test gap.

## Rot Signals
None. The inspected path rejects malformed input as intended. The earlier dist episode's reliability signal is separate from this one-character plan-authoring failure.

## Recommended Remediation
1. After manager review and explicit direction, insert only a colon immediately after the closing backtick in docs/plans/202612/1308-serena-lookups-fail-plan.md:445. The resulting field is: **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: takes over the Task 3 copy assertion for the workspace plugin. Preserve its indentation, wording and all other plan edits.
2. The current .agents/skills/bkit-build/SKILL.md:322 explicitly says a nonzero check enters Failure Path naming each problem. Do not silently use a generic retry allowance. The caller must follow that failure route and manager escalation protocol, if not already done; this diagnosis itself performs neither. With a manager-directed continuation authorized, re-enter Decision Pause step 5 at the same tests plan-check command, not at decisions apply and not at a fresh build.
3. Preserve Q1, both Q2 rows and fixTask 11. After validation succeeds, continue the existing Decision Pause step 6 route/finish sequence once, using engine-derived results. Do not resubmit answers, mint a second Task 11, grant/reset attempts manually, or mark the remaining verification gap accepted. Task 11's actual test takeover stays at the normal tests-first workflow stage.

This recommendation changes only the plan separator. No sensitive file, parser, hook, host configuration or test is part of this immediate correction. No fix, validation retry, test, commit, journal/status/ledger mutation or tracker action was performed by this diagnosis.

## Out-of-Scope Recommendations
None. The pre-existing dogfood test gap remains assigned to Task 11 in the existing plan; it is not part of the immediate syntax repair. The caller can record this authoring failure/friction through the normal ledger protocol if required; this assignment permits only this report and forbids ledger writes.

## Blast Radius
The plan parser will recognise Task 11's UPDATE target; workflow brief generation and the subsequent test takeover consume that parsed task. Compatibility: the path, task number, group, matrix row, assertion name, DONE WHEN and decision link remain unchanged. No public code/API or runtime behavior changes. Existing workflow validation still gates continuation.

## Suggested Tests
No new test is needed for a one-character plan correction. Run the existing plan check after direction. Later, the already planned Task 11 takeover must retain exact template serena and workspace serena_ws keys, ADOPTED policy, full launch-byte comparison after that one-key normalization, and every other copy/ignore assertion. Existing formal verification and required final gates remain outstanding.

## Verification Commands
After manager-directed correction, from this worktree, use the existing supported invocation:

```bash
/Users/christian/Documents/GitHub/bkit/node_modules/.bin/bkit tests plan-check --plan=docs/plans/202612/1308-serena-lookups-fail-plan.md --existence=report --no-packing --log=docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-check.md
```

Require exit 0 and inspect the complete output before routing the decision. This command was not executed by the diagnosis. The read-only decisions answers command was executed and returned DECIDED with Q1 Decide and Q2 Fix now, by=headless, fixTask=11. No further apply is needed.

## Hypotheses

### Hypothesis 1: Task 11's UPDATE description lacks its required colon

#### Reason

The only reported problem names the new UPDATE field at plan line 445.

#### Act

Read the raw refusal, uncommitted plan diff, plan-blocks.ts parseRef and its caller, and the plan template. No validation retry or test was run.

#### Observe

```text
| 445 | format | TASK 11: UPDATE is neither `symbol` in `file`: what nor `file`: what |
[bkit-tests] plan check: 1 problem(s), 0 existence finding(s) — refused; report in docs/plans/202612/logs/1308-serena-lookups-fail/build-plan-check.md
```

The input line is:

```markdown
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` takes over the Task 3 copy assertion for the workspace plugin.
```

#### Result

CONFIRMED — FILE_REF allows a bare code span or a colon followed by its description; this line instead has unseparated prose. Adding one colon satisfies that grammar by inspection. This is not a retry of the earlier dist fix or a reverted attempt.

### Hypothesis 2: The second Q2 row improperly repeats the decision

#### Reason

The journal holds Q2 at 05:47:11 and 05:47:22 UTC.

#### Act

Compare both records; inspect decisions.ts:1560–1582, the documented lone --fix-task behavior and Decision Pause step 5. Run only the read-only decisions answers command.

#### Observe

```text
| 1 | Verify | Decide — recommended; applied without asking (LOCAL) | headless | false | false | false | null |
| 2 | Task 9 | Fix now — recommended; applied without asking (LOCAL) | headless | false | false | false | 11 |
```

The second apply output is:

```text
status: DECIDED
decisionKey: null
```

#### Result

REFUTED — the first apply settles Q1 and Q2; the lone --fix-task=Q2=11 call appends the existing answer with a fresh timestamp and fixTask. Both keep by=headless and the same words. decisions answers only folds records and writes nothing. Preserve all three rows and do not reapply either choice or task link.

### Hypothesis 3: A new parser regression or an additional plan defect caused this refusal

#### Reason

The feature differs substantially from dev, and the existing alias assertion remains an open verification gap.

#### Act

Inspect the diff against dev for plan-blocks.ts, decisions.ts, the plan and the affected dogfood test; inspect all problems and takeovers reported by the existing check. Read the previous diagnosis and directed-fix record.

#### Observe

```text
Problems: 1
Existence: 0
```

The check lists:

```text
| 11 | 3 | .bkit/core/engine/audits/repo/dogfood-templates.test.ts | adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies | 448 | false |
```

#### Result

REFUTED for the parser-regression claim: the relevant parser and decisions source have no diff against dev, and the input directly violates their grammar. No second plan defect is reported. Corrected-plan success remains unverified because no retry was authorized. The existing alias test gap is real, separate, and is what Task 11 is intended to fix; neither this diagnosis nor the 14 passing restore tests clears it or the wider gate.
