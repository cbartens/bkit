Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Verified tasks 1 and 2 against `build-brief-1-1.md`, `build-diff-1-1.md`, the implementation, the supplied test and implementation logs, `build-tests-green-1-1.md`, and the original `tmp/bkit-1052-group1-changed.log`. No prior verification, remediation, decision record or current-plan report was supplied. No duplicate gate, suite, build or source edit was performed.

- Task 1's four planned tests passed in the enforced test-first audit. The structured reader reuses the authoritative queue scan, distinguishes active waiters from held places, verifies process start identity and ticket identity, preserves duplicates as ambiguous, and retains the legacy plain queue path and slot policy. The template and adopted script agree. Task 1 is satisfied for this verification; the separate gate failure below still requires the normal gate fix round.
- Task 2's four controlled-clock tests and exact-waiter integration test passed. Identity includes the helper name, checkout, invocation, process start and ticket; only matching consecutive waiting observations receive credit. Held, running, unknown and ambiguous observations charge elapsed time. Snapshot validation rejects identity or clock discontinuity, persists private snapshots atomically, and uses the existing verified writer lock. Command imports preserve the existing dependency direction. Queue-observation failure is covered, but the Linux clock-read exception bypasses that conservative path.
- The enforced test-first audit reports one fixable `not-green` gap, zero unproven tests and no changed, updated or taken-over tests. Its duplicate-name test failed at `tests-lock.integration.test.ts:593`: the original holder bytes contained only the first line, while the later read also contained `started=...`. The holder writer in `.bkit/templates/scripts/ci/bkit-machine-lock.sh:490` publishes the first line before resolving and writing the start identity. This demonstrates partial holder-record visibility; it does not establish that progress itself wrote the holder file. Earlier targeted passes do not satisfy the task while its planned assertion remains failed.
- The original changed-files gate exited 1. Its related phase passed 3,066 tests across 40 files; its named Vitest phase passed 6,759 and failed two tests across 107 files. Lint, formatting and production/test type checks passed. Preserve the original result alongside the later test-first audit; neither is a replacement result.
- The other gate failure is the existing no-lstart hold-limit case at `machine-lock.integration.test.ts:2356`. Source attribution is direct: the new unconditional holder lookup at `.bkit/templates/scripts/ci/bkit-machine-lock.sh:492` invokes `ps` through the helper at line 275, which inherits stderr. The failing fixture therefore emits `ps: unrecognized option: lstart`. The preceding assertions established exit 124, one fallback note and the command-only limitation; the later child-dead and lock-free assertions were not reached. This diagnostic regression remains gate-owned because the task does not name this existing test in `DONE WHEN` or `TEST FIRST`, as required by the Group verification rule. Preserve its assertion and fix it through the normal gate path; do not attribute it to load or weaken the assertion.
- Neither failed assertion is a runner timeout. The no-lstart case intentionally exercises a command stopped by its one-second hold limit, reports that it was held for two seconds, and returns 124. That controlled process timeout is distinct from the assertion failure and from any claim that the suite timed out.
- The Group 1 derived test rows map to the tasks' listed tests and their `DONE WHEN` gates. Real disposable process and lock integration tests cover the local boundary without database or ORM mocks. The CLI catalog was regenerated. The remaining documentation rows belong to Group 2 task 5 and are outside this group. Required repository documentation was available; no missing-document warning applies. The Linux clock error still lacks the task's explicit conservative state and diagnostic handling.

## Identified Gaps Log

TASK 2: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `helper progress preserves duplicate-name uncertainty and unrelated lock owners` — not-green — Fixable: true
TASK 2: `.bkit/core/engine/commands/workflow/tests.ts` `helperClock` — the Linux boot_id read at line 2369 can throw before helperSnapshot persists an unknown observation at line 2490; a later successful observation can credit the entire interval from the previous waiting snapshot, including the failed clock observation. Handle and log the read failure conservatively, persist state that breaks wait continuity, and cover this path without loosening the planned tests — Fixable: true
