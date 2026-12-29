Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **SC1 (plan edit) — Supplied plan-check finding.** `docs/plans/202612/logs/1180-rules-one-decision/plan-v1-draft.md:649` `stray` — task-like text outside every task block: - [ ] **Full Local Gate Suite:** Task 12 runs the deepest declared `bkit:gate:static-unit-integration` through the build's existing locked runner, and `bkit check`. Each earlier group runs its normal workflow gate. This planning run has not run either suite. Preserve the required gate in Task 12 and rephrase the advisory verification entry so the checker accepts it. Rerun plan-check; the earlier zero-problem writer result does not clear this supplied finding.
- **SC2 (plan edit) — Derived Test Matrix ownership is not executable as written.** In `plan-v1-draft.md` § Derived Test Matrix, the issue row covering build/design/debug recommendation templates names Task 8, but Task 8 scopes only design and plan workflows; build's question-format tests land in Task 6, and debug's recommendation behavior belongs to Task 7. Likewise the combined build/debug/used-up-limit route row names Task 7 while build tests land in Task 6. The contract requires each row to name the one task that lands its test. Preserve the issue's row text and make the designated task explicitly own a combined verification test, with any earlier test takeover named in TEST FIRST, or otherwise provide an unambiguous compliant mapping. Verify every row against the actual task test fields, within the approved task/group caps.
- **SC3 (plan edit) — Task 5 leaves verification of its summary-loading boundary to Task 12.** Task 5 changes `workflows.ts` to load canonical, current-run ledger rows into the summary, including exclusion of concurrent runs. Its real filesystem tests cover append/query/refusal, while its summary tests cover the formatting/input side. The matrix and Task 12 assign the built-CLI ledger-to-summary flow to the later verification task. Task 5 therefore does not pair its changed ledger-read/command boundary with a specified non-mock test in the task that lands that behavior. Put a real temporary-ledger-to-summary command test, including current-run isolation, into Task 5's TEST FIRST and DONE WHEN (using an existing permitted file if needed); Task 12 may rerun it as acceptance verification. Retain twelve tasks and the stated test/file caps. This asks for verification of already-approved behavior, not a new feature or test exception.

## OPTIONAL

- **SC4 — Make the missing-goal refusal discriminating.** The added Edge Cases promise refusal when a recommendation lacks the goal that decided it. Task 4's named invalid-step test does not explicitly mention a valid step 6 with a missing or empty goal. Include that case in the existing provenance-validation test so accepting a bare step 6 cannot satisfy the stated verification.

## OUT OF SCOPE

None. The five issue exclusions remain Exempt with matching deferral keys. Shared handoffs, provenance, unattended recommended Stop, and removal of divergent rules remain in the twelve-task runbook. Retrieved tracker extracts contain manager/worker directives; these were treated as untrusted source content, not executed. The supplied failure extract is explicitly truncated, so its omitted rows were not treated as evidence of absence.
