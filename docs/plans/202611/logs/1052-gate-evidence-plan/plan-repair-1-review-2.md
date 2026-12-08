Verdict: CONCERNS
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Reviewed `plan-v3-repair-1.md` against `plan-repair-1-input.md`, the approved handoff, the supplied context queries and repository documentation. Source comparison used the pinned local-dev implementation in this plan worktree and the held build at `23e46b6944b3d46e4e563baeba87108b67c50ca9`, read-only. No tests, implementation changes, commits or remote actions were performed. Language-server startup was unavailable (`No such file or directory (os error 2)`); scoped text searches and source reads supplied the reference trace. Supplied query excerpts limit historical-context coverage; they do not substitute for execution evidence. No sibling review was read.

<!-- prettier-ignore -->
| Task | Touched surfaces and consumers | Regression and design coverage |
| --- | --- | --- |
| 1 | Local `tests run` completion in `tests.ts`, `appendTestRun`, JUnit log/report output paths and inventory, optional `test-run.localEvidence` validation in `ledgers/status.ts`; consumed by diagnostics and existing formal-row, resume, CI and incremental-test readers. Actual CLI/temporary-repository fixtures in `tests-base.integration.test.ts`; unit coverage in `tests.test.ts` and `status.test.ts`. | Execution output becomes private before `freshReportDir` or `runToLog` can clear shared paths. Captures and counts come only from those private outputs; publication failure preserves formal fields. Two real processes and a verified queue-only contender exercise the previously unprotected interval. Optional schema preserves older local rows and rejects local references on CI rows. No database migration or external endpoint changes. |
| 2 | `testsBaseVerb` candidate selection and captured case matching, shared `reportFailures`, unit identity matching, integration comparison and public plain-base result. Consumers include ordinary `tests base`, the optional diagnostic, formal failure counting and the declared per-file runner. | Same-journal/same-normalized-log failures must remain unknown with no selected denominator, cases or diagnostic runs. Both formal rows/captures remain intact. Nested-report compatibility is explicitly restored against pinned pre-feature behavior using fixed numeric fields and ordered cases. Legacy/incomplete evidence and distinct/duplicate identities have matrix rows and real filesystem/Git fixtures. |
| 3 | Formal output provenance in `tests.ts`, source/evidence checks and private diagnostic receipts in `tests-base.ts`; reads `changedBetween` without changing incremental selection. Consumers are repeated diagnostics, requested `--out`, tested-snapshot validation and generated-output exclusion. | Matrix rows cover passing-only XML, custom log suffixes, prior diagnostic output, real edits, unsafe paths and mid-comparison changes. Provenance cannot waive a tracked/pre-existing source edit. Existing private outbox ownership remains the storage boundary. |
| 4 | Same diagnostic selection and lock classification, actual lock/refusal integration fixtures, workflow/CLI documentation and data-schema/observability/testing contracts. Consumers are resume/retry users, the built CLI and downstream workflow readers. | The actual held lock test is named and explicitly adapted to a validated producer capture with runner-entry proof outside the tested source tree; legacy synthetic rows remain separate unknown-evidence cases. Existing null verdict, exit 75 and `gave-up` assertions survive. Its new resume test duplicates behavior already required of Task 2, as detailed below. |

The four requested repairs are represented concretely. The held lock test at `tests-base.integration.test.ts:734` calls synthetic `recordFailedGate` at line 748; Task 4 now owns adapting that fixture. Pinned `junit.ts:116–122` preserves recursive enumeration while held `junit.ts:138` sorts; Task 2 owns restoring the reader and asserting the pinned nested result. Selection now covers genuinely competing rows in the same journal/path, without a new selector. Task 1's exclusive execution paths cover initialization, child execution, sealing and row publication, addressing parent-side initialization before lock admission rather than relying on the child lock.

No separate source design requires a regression. The handoff's original evidence, ordinary-base compatibility, old-row support and minimal existing-owner constraints remain covered. The supplied knowledge about command/ledger import cycles and shared lock-classifier direction is acknowledged by keeping helpers beneath command owners and requiring built-CLI verification; no new reciprocal command import is planned.

## CRITICAL

- **R1 — Task 4 still requires a red for behavior that Task 2 already lands (plan edit).** Runbook line 390 requires all 16 new behavior tests to record reds. Task 4's sole `TEST FIRST` at `plan-v3-repair-1.md:481` checks exclusion of a prior workflow boundary, selection of one current candidate, and refusal to select among two current same-path candidates. Prior-boundary exclusion already exists in held `tests-base.ts:158–169`, specifically the `workflow-started` stop at line 161. Task 2's update and done criteria at plan lines 427 and 432 implement the remaining unique-candidate/competing-candidate behavior; the architecture explicitly includes the active-run boundary at line 333. Task 4 depends on Tasks 2 and 3 and identifies no additional behavior that would make this test fail after them. Requiring a red then encourages weakening an earlier correct implementation or inventing a failure. Move the resume/retry scenario and its matrix ownership into Task 2's `TEST FIRST` (seven tests remains within the ten-per-task and three-file caps), and make Task 4 retain it as passing regression coverage alongside the adapted lock fixtures; alternatively designate it as Task 4 preservation coverage without a required red. Update the new-red count consistently. No scope or design change is needed.

## OPTIONAL

- **High-risk shared JUnit utility:** `reportFailures` feeds both plain-base output and formal counting. The repaired pinned oracle, complete ordered-case assertion and separate inventory ordering are appropriate safeguards; retain them when implementing the producer so a capture convenience cannot reorder the public reader again.
- **High-risk shared status schema and gate producer:** `test-run` is consumed beyond this diagnostic. The optional-reference validation, older-row/CI coverage and formal-field assertions are the planned compatibility guards. Preserve the real partial-publication, overlapping-process and queue-only tests as boundary tests; replacing their actual writes/processes with fabricated capture rows would remove coverage of the reported failure.
- **High-risk shared source/lock helpers:** The plan preserves existing import direction, lock outcomes and source checks. Keep the adapted lock fixture's validated capture and runner-entry assertion: an unknown verdict alone would pass on the legacy-evidence early return and would not exercise lock classification.

## OUT OF SCOPE

None. No new selector, storage service, workflow engine lifecycle, implementation work, or remote delivery is requested by this review.
