Verdict: PASS
Failures: 0
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Narrow independent recheck of the corrected `plan-v3-repair-1.md`, read in full against `plan-repair-1-input.md` and this reviewer's preserved `plan-repair-1-review-2.md`. Reviewed plan SHA-256: `40d3ac741c4bda22557c53ca8abea7d412873e215c2b4d11fa33c13e7f3a6474`. No sibling report was read. Prior read-only source findings remain the basis for the fixture and compatibility comparison; this correction changes task ownership and planned coverage, not that source. No tests, implementation, commits, main-checkout edits or remote actions were performed.

<!-- prettier-ignore -->
| Task | Surface and consumers | Rechecked coverage |
| --- | --- | --- |
| 1 | `tests.ts` formal producer, `junit.ts` execution outputs/inventory and `ledgers/status.ts` optional reference validation; consumed by diagnostics and existing status/formal-result readers. | Five red-first tests across three test files. Lines 405–415 retain actual producer captures, isolation before destructive output initialization, real partial-publication failure, two overlapping executed CLI invocations and a verified queue-only contender. Legacy/CI schema compatibility and formal fields remain covered. |
| 2 | `testsBaseVerb` selection, identity matching, resume/retry and preserved lock classification; shared plain-base `reportFailures`; integration and unit consumers. | Seven red-first tests across two test files. Lines 428–442 now own selection behavior and the resume test together. The actual existing lock fixture and refusal/legacy variants belong here as explicitly traced preservation coverage, without a fabricated red. Plain-base pinned numbers/order and same-journal/path ambiguity remain concrete assertions. |
| 3 | Formal output provenance, source/evidence validation, private diagnostic receipts and existing documentation/catalog sources. Consumers include repeated diagnostics, `--out`, tested-snapshot checks and the built CLI. | Four red-first tests in one file. Lines 455–470 retain source/output safety and mutation coverage, add the former documentation work to this behavior task, and require earlier task regressions and the full fresh-consumer acceptance set to pass. |

**Prior R1 is resolved.** The resume/retry test is now Task 2's `TEST FIRST` at line 442, explicitly recorded red before Task 2's candidate-selection implementation. Its producer-backed fixture ownership is at line 431, and the behavior update at line 428 includes the active-run boundary and resume/retry. There is no later Task 4 demanding a red after the same behavior has landed. The runbook at line 391 consistently states three tasks and 16 new reds split 5/7/4; the Derived Test Matrix assigns resume and lock/refusal preservation to Task 2. Those counts stay within the supplied task, test and file caps.

**All four original repairs remain present:**

1. **Real fixture ownership and runner reachability:** Line 432 names the actual held `diagnostic comparison preserves a verified lock wait without a test verdict`, gives the Task 2 writer its adaptation, requires a real validated bound capture and an external runner-entry marker, and retains null verdict, exit 75/`gave-up` and no formal PASS. Legacy synthetic cases separately prove no runner entry. This addresses the held test's `recordFailedGate` call at `tests-base.integration.test.ts:748` without pretending the two formerly proposed titles exist. The preservation matrix row and line 506 verification remain explicit.
2. **Pinned plain-base compatibility:** Lines 429 and 440 retain restoration of the pre-feature recursive reader and the root/nested fixture. Literal expected output remains `some`, failing 2, baseRed 1, branch 1, undetermined 0, with root/red before nested/pass. Line 505 requires the actual pinned CLI oracle and forbids a held-to-held or reader-only substitute. This still targets pinned `junit.ts:116–122` versus held sorted flattening at line 138.
3. **Same-journal/path ambiguity:** Lines 428, 434 and 441 retain two genuine formal failures in one active journal boundary with the same normalized requested log. Existing CLI inputs must yield unknown/unverified, a null selected count, empty attributed original cases/files and no diagnostic runner entry, while preserving both rows and capture digests. The moved resume test extends this same rule; no selector or latest-row attribution was introduced.
4. **Protection before initialization through publication:** Task 1 and the producer architecture still allocate exclusive execution paths before `freshReportDir`, truncation or child launch, derive counts and sealed evidence only from those paths, and publish the formal row before replaceable compatibility views. Lines 414–415 and 508 retain two actual overlapping legitimate invocations plus a queue-only raw-75 contender with no gate entry, shared-output mutation or formal result. The fix still covers the parent-side writes that occur before child lock admission.

No design surface, prior compatibility assertion or known import-direction safeguard was removed by the task merge. No new migration, endpoint, event or external service boundary is introduced.

## CRITICAL

None. Prior R1 is resolved by the plan edit above.

## OPTIONAL

- **High-risk shared utilities, producer and status shape remain flagged:** JUnit parsing, formal-row production/validation and source/lock helpers have downstream consumers. Retain the planned pinned oracle, actual process/filesystem tests, old-row coverage and helper import direction during implementation. This recheck identifies no additional plan edit for those surfaces.

## OUT OF SCOPE

None. PASS applies to the corrected plan under this narrow regression recheck, not to implementation, executed tests, owner attestation or delivery closure.
