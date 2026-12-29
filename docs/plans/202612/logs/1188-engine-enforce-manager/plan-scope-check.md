Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) Missing verification for `workflows start` limit freezing (`workflow-started.limits["<workflow>.escalate"]`): `Success Criteria` #3, `Data Schema Changes`, `Architecture & Component Changes` (`workflows.ts` `start`), and Task 2's `UPDATE:` / `DONE WHEN` all include freezing valid `bkit.workflows.<workflow>.escalate` into `workflow-started.limits` (and omitting it when absent) so `frozenEscalateSetting` governs the active run, yet neither `Derived Test Matrix` nor Task 2's `TEST FIRST` (or any other task) includes a test for `workflows start` limit freezing or frozen-limit precedence. Add a `Derived Test Matrix` row mapped to Task 2 and a corresponding Task 2 `TEST FIRST` bullet (e.g., in `.bkit/core/engine/commands/workflow/workflows.test.ts`, keeping Task 2 at 9 tests across 3 test files and Group 1 at 22 tests, within caps).

## OPTIONAL

- **Task 2 malformed `episode` error path:** `Architecture & Component Changes` (`ledgers/status.ts`, `counters.ts`) and Assumption 2 specify that `managerUnstickEpisodes(..., { strict: true })` throws and `bkit counters escalate` exits 3 when a `directed-fix` (`by: manager`) row omits or empties `episode`; add an explicit assertion for this malformed-row error path in Task 2's `status.test.ts` or `counters.test.ts` tests.
- **Task 3 pre-lock managed-run failure boundary:** `Edge Cases` row 11 specifies that a managed `bkit workflows fail` invoked before Step 1 acquires a lock (`--token` absent or `status.jsonl` absent) takes the normal pre-lock failure path instead of exiting 8 or 17; cover this boundary in Task 3's `workflows.test.ts` suite so a pre-lock failure in a managed repo cannot be misrouted.
- **Task 4 `exit 17` Failure Path shape assertion:** Task 4 updates all five phase workflows (`bkit-{design,plan,build,debug,ship}.md`) with both `exit 8` and `exit 17` routing, while its `workflow-shape.test.ts` `TEST FIRST` entry only names `exit 8` and `--escalate-declined`; extend that assertion to verify `exit 17` loud-stop routing across all five workflows as well.
- **Q2 plain-English lead-in and Conditional Pre-Flight checkboxes:** In `Open Questions & Assumptions` Q2, options A and B begin with JSON literals (`Seed { "ask": true, "maxEscalate": 2 }`) rather than stating what each option does in plain English before naming identifiers; and in `Pre-Flight / Dependencies` § Conditional, the three applicable items (`Schema State`, `Architecture & UI`, `Observability`) are described as confirmed/checked in prose but left `[ ]` instead of `[x]`.

## OUT OF SCOPE

None.
