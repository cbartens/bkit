Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **R1 (plan edit): Task 6 consumes the workflow changes assigned to Task 7.** `plan-v1-draft.md:528` requires Task 6's integration tests to drive the real CLI through the source workflow command sequence, and its completion condition requires those tests to pass. Task 7 alone adds preparation before dispatch and verification before completion (`plan-v1-draft.md:551`), while depending on Task 6. The existing harness reads the actual workflow and throws when a command is missing (`.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts:43`). Therefore the consumed preparation / verification sequence is produced only by a later task. Move the workflow contract changes ahead of the tests that consume them, or move the complete workflow integration cases into a later task after the command and completion logic. Update dependencies and matrix ownership together, retaining the task and group caps. The work can be reordered without changing the approved scope.

## OPTIONAL

- **Make the shared proof prerequisite concrete.** The plan acknowledges that Group 2 waits for the already-fixed proof implementation, but its prerequisite row also says that no tracker blockers are introduced (`plan-v1-draft.md:192`). `proveAtParent` and `tests prove` are planned by `docs/plans/202612/927-build-debug-prove-plan.md` and are absent from the reviewed engine baseline. Name the required producer tasks and the code / command checks that establish availability before Task 5 starts. Keep Group 1 independently executable and retain the single-runner decision.
- **Place the proof record definition with its first writer.** Task 5 writes prepared / verified `reproduction-check` records, while Task 6 owns their definition, engine-only registration and timing classification (`plan-v1-draft.md:522`). Putting that record contract and registration in Task 5 makes the order explicit: define and produce evidence, then consume it at completion. Task 6 can retain completion links and resume behavior.

## OUT OF SCOPE

None.

## SUGGESTED SCOPE EXPANSION

- **Per-run debug attempt budgets:** `plan-related-issues.md` § #979 overlaps `status.ts`, `steps.ts` and the debug workflow. Keep its budget-reset work in its own issue and add it as a coordination candidate; this plan should preserve its active-run semantics if it lands first.
- **Test weakening and unenforced test-first reporting:** `plan-related-issues.md` § #1012, Q3-Q8, overlaps test completion and summary verdicts. Keep those separate from proving the original reproduction; retain #1025 as the existing hardening candidate.
- **Ordinary reproduction across additional runner tiers:** `related-deferrals.md`, key `927-debug-engine-runner-for-normal-reproductions`, also describes end-to-end, shell and soak runner support. Ordinary proof is already pulled into the approved scope. Keep any additional runner adapters as a separate candidate; the present plan must report unsupported runners as unproven.
