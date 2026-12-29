Verdict: PASS
Mode: NORMAL

<!-- verdict:end -->

# Debug Failure Diagnosis

## Mode Reasoning
The recorded P1-9 finding pinpoints the missing acceptance text, and the new human reply supplies that text; iterative runtime instrumentation is unnecessary.

## CI Run
NOT CHECKED: this assignment concerns a local managed-plan exit 8, with no CI failure supplied.

## Prior Attempts Reviewed
First diagnosis; no prior directed-fix rows occur in the supplied 44-row journal. The full JSON row-type inventory and direct journal read agree. Apply Review attempt 1 completed with FAIL because P1-9 could not lawfully be applied without the human answer. Its structural check passed with 0 problems and 0 existence findings. The earlier deferral append rejection was followed by a successful correction and is not this failure. The different approach now uses the explicit human adoption, preserving the earlier failed report.

## Prior Knowledge
`plan-derived-test-matrix-needs-a-task-column`: structural plan checks enforce matrix shape — applied to distinguish the clean mechanical report from the unresolved human contract.

`1335-ask-only-plan-and-reporting-recommendation`: the folded row is an agent recommendation, not approval — applied to keep the new human answer separate from earlier recommendations.

The five policy decisions named in Q2 were opened in full: `909-plan-review-reminders-not-a-stop`, `909-plan-review-q1-q3-defaults-confirmed`, `671-ask-points-hard-limits-assumed-accepts`, `1136-non-grill-ask-defaults-false`, and `1153-managed-run-ask-point-authority`. Their conflicts are already enumerated at plan lines 192–201. Q2 adopts those specified departures only; unrelated policies and owner-only sign-off remain intact.

Ledger queries reported clean coverage, no malformed lines and terminal null cursors. Decisions were paged through all 1,014 winners, filtering summaries for the relevant keys and acceptance symptoms. The knowledge query covered 155 winners, but its displayed output was truncated in the middle; the matching plan-check row was separately opened in full. No claim of exhaustive knowledge matching is made for the undisplayed rows.

History is not shallow. Scoped revert searches found no revert of this issue's plan. The broader prompt/workflow search returned release commit `0ca1216ad`, not evidence of a reverted acceptance repair. No proposed correction resembles a known reverted attempt.

## Related Issues
NOT CHECKED: no new tracker fetch; the existing plan's related-issue list and the five local decision records were used as historical pointers only.

## Failures
`plan-error.md` identifies Apply Review FAIL from unapplied CRITICAL P1-9. `status.jsonl` records attempt 1 at 2026-12-22T01:35:32Z with FAIL, followed by `workflows fail`. Exit 8 is supplied by the caller; `.bkit/workflows.md:1075` documents it as a managed escalation handoff. The journal contains no successful subsequent application of the new owner answer. The mechanical check's 0/0 result does not resolve a semantic acceptance finding.

## Root Cause
Proximate cause: the reviewed plan at `a2a84ed73340c213fe35f50b01f69722c6391519` retains both mandatory MISSING markers at lines 25 and 27, and line 223 explicitly leaves P1-9 open. The updater's Acceptance Scenario contract forbids inventing those fields. Q1 offered exact wording but had not been adopted when attempt 1 ran.

Contributing condition: the supplied bug-report shape had no change-shape acceptance fields or design source. The check validates structure and existence, so its successful result does not certify that human decisions exist. This is an expected authority boundary, not demonstrated engine fragility or an upstream failure.

New evidence: the parent supplies a direct human reply from the worker chat adopting Q1 A, Q2 A and Q3 A at the frozen SHA. It resolves the source gap for the next application; it does not retroactively change attempt 1 or authorize this diagnostic agent to edit the plan.

Decision order step 1 decides: use the supplied human adoption while preserving owner-only sign-off and protected-edit restrictions. Step 3 identifies the concrete updater mechanism: `.bkit/core/prompts/bkit-plan-update.md` Process 17 applies `## Owner answers` and revises every overridden statement.

## Rot Signals
None. No rot pattern is established on this failure path; the old plan accurately describes its pre-answer state.

## Recommended Remediation
1. Limit the directed content repair to `docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md`. Replace the MISSING Narrative at line 25 with Q1's Proposed Narrative verbatim, and the MISSING Success Criteria at line 27 with Q1's five numbered criteria verbatim (lines 172–180). The supplied human answer is the authority; do not rewrite the original bug-report evidence.
2. Reconcile only statements overridden by Q1/Q2/Q3: dependencies at line 9, policy/protected-approval prefaces at lines 97–99, answered questions at lines 164–214, the obsolete P1-9 open-state explanation at line 223, and matching pending-Q2/source-gap descriptions at lines 226, 261 and 270. Retain the answer and frozen SHA as provenance. Preserve every task, test, exact protected source/output entry, scope exclusion and separate publication authorization requirement. The directed repair must not change the plan Verdict, award sign-off, tick any human-confirmation box, or edit protected implementation files.
3. Re-enter the failed **Step 6 — Apply Review**, with the owner answers and this diagnosis as new evidence, updating the existing reviewed plan in place rather than reseeding it. The normal updater/check process must reassess P1-9 and derive its own verdict. Re-run Step 6 substep 5 (`tests plan-check` with existence refusal and ledger checking), then the normal substep 6 finish and substep 7 verdict route. Only that route may advance to Step 7; do not jump to promotion, landing or publication. Preserve the original failed status row and error report; use normal engine records for any new attempt.

No sensitive source change is needed for this diagnosis repair. The owner's final instruction to stop before any additional protected edit remains in force. All confirmation checkboxes stay byte-for-byte unchanged under `prompt:plan-confirmation-boxes`; retain the owner's confirmation words as evidence instead.

## Out-of-Scope Recommendations
`docs/decisions.jsonl`: the plan's existing Q2 procedure requires the authorized orchestrator to record narrowly superseding owner decisions under the existing keys, preserving history and unrelated choices. This is separate planning bookkeeping, not a prerequisite for the diagnostic agent to edit files or grant authority; it lies outside this diagnosis's permitted write path.

Implementation sources and generated outputs listed in the plan remain future build work. Manager-prompt publication remains separately authorized future work. No fix to workflow policy, tools or dependency versions is warranted by this exit 8 evidence.

## Blast Radius
Plan consumers: compatible if the exact adopted text replaces placeholders and all tasks/tests remain intact. The normal updater and plan check must re-evaluate the modified artifact.

Owner authority: compatible only with unchanged confirmation boxes, no directed plan-verdict edit, and no expanded protected permission. The new evidence is not an agent sign-off.

History and resume: compatible through append-only normal engine records. No manual status edits, counter reset, skipped failed check or replacement of prior evidence.

Runtime/API/generated files: no change from the proposed content repair.

## Suggested Tests
No new code tests for this documentation-only repair. Verify exact Narrative and five-criterion equality against the frozen Q1 proposal, absence of now-obsolete pending-answer claims in the corrected sections, unchanged human checkbox states and unchanged tasks/tests/protected-path list. Then run the existing Step 6 plan check and normal independent verdict route. No test or feature implementation was executed in this diagnosis.

## Verification Commands
For the remediator after the content repair, from the verified worktree:

```bash
"{REPO_ROOT}/node_modules/.bin/bkit" tests plan-check --plan=docs/plans/202612/logs/1335-plan-review-ignores/plan-v2-reviewed.md --existence=refuse --ledger-rows --log=docs/plans/202612/logs/1335-plan-review-ignores/plan-update-check.md
```

The command is verified in `.bkit/core/workflows/bkit-plan.md:474`. Not run by this diagnosis because it writes another artifact. Follow the documented Step 6 finish and routing only after the actual updater/check results exist. This report's diagnostic verdict does not change the existing plan verdict.

## Hypotheses

### Hypothesis 1: Apply Review failed because P1-9 lacked an owner-supplied acceptance contract

#### Reason
The error names missing Narrative and Success Criteria, while the structural check is clean.

#### Act
Read the error, check, reviewed plan, all 44 status rows and the supplied direct human reply; compare the updater contract and workflow Step 6.

#### Observe
`plan-error.md`: "Step 6 Apply Review returned FAIL. Finding P1-9 remains open because the bug report lacks change-shape Narrative and Success Criteria and there is no design or audit source."

`plan-update-check.md`:
```text
Problems: 0
Existence: 0
```

`plan-v2-reviewed.md:223`: "Q1 remains open. Its A option adopts the concrete proposal verbatim."

Supplied human reply:
```text
Q1 A — Adopt the proposed Narrative and all five Success Criteria verbatim.\
Q2 A — Approve the specified policy departures and exact protected source and generated changes listed in the reviewed plan at a2a84ed73340c213fe35f50b01f69722c6391519.\
Q3 A — Approve ask-only plan output and rejection of numeric routing and grants for build.plan.\
Confirm all three human-confirmation sections. Stop before any additional protected edit. Manager prompt publication requires separate authorization.
```

#### Result
CONFIRMED — Attempt 1 correctly lacked adoption; the newly supplied human answer provides the precise missing source. Applying it is new evidence, not replaying a failed fix or reverted commit.

### Hypothesis 2: A structural plan defect or dependency failure requires code changes

#### Reason
Exit 8 alone could be mistaken for a failed test or engine defect.

#### Act
Inspect the check report, status step outcomes, diff inventory and managed failure routing in `.bkit/workflows.md:1075`.

#### Observe
`plan-update-check.md`:
```text
## Problems

None.

## Existence (refuses the plan)

None.
```

Status records `"step":"plan-apply-review"` with `"verdict":"FAIL","attempt":1`.

The diff inventory reports `18 files changed, 32983 insertions(+)`, all planning logs or ledgers.

#### Result
REFUTED — Supplied evidence localises the failure to the semantic acceptance contract. No dependency or upstream hypothesis is supported; no build, install, CI or version probing is needed for this correction.

### Hypothesis 3: The owner reply permits an agent to tick confirmation boxes or directly pass the failed plan

#### Reason
The reply confirms all sections, but the directed repair must preserve the authority and verification boundary.

#### Act
Read `.bkit/workflows.md:1148`, updater Process 6 and workflow Step 6 substeps 5–7; compare the parent's explicit directed-fix restriction.

#### Observe
`.bkit/workflows.md:1148`: "Human-confirmation checkboxes on plans must never be ticked by an agent"

Updater Process 6: "Keep each human-confirmation checkbox as you found it. NEVER tick or clear one."

Workflow Step 6: "Hold `verdict` as `APPLY_VERDICT`."

#### Result
REFUTED — Retain the human words as evidence and leave all checkbox states unchanged. The directed fix supplies content only; normal independent Apply Review and its checks determine the plan verdict. This diagnosis is not plan sign-off.
