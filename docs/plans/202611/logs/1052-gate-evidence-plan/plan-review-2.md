Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

The review uses the pinned plan checkout at `224c20accf62f32de6f867963cce3fba5ce95aa7` and the held implementation at `23e46b6944b3d46e4e563baeba87108b67c50ca9`. The approved handoff supplies the acceptance contract. No design artifact adds another surface. No tests, implementation changes, commits or remote writes were performed.

<!-- prettier-ignore -->
| Task | Direct surfaces and consumers | Risk and planned coverage |
| --- | --- | --- |
| 1 | `tests.ts`: `appendTestRun`, snapshot capture and local gate completion; `junit.ts`: report inventory and `parseJunit`/`reportFailures`; `ledgers/status.ts`: `testRunProblem`. The test-run row is consumed by the diagnostic, status readers and the existing `newestPass` incremental baseline. The JUnit helper also serves plain base comparison and the one-file runner. | High risk: shared row schema, parser and persistent evidence. The additive reference preserves old rows and CI validation, and three matrix rows cover a genuine filesystem/Git producer, formal results under capture failure and schema validation. Preserve the existing `tested`, `failedTests`, nullable count and report ordering. No database, endpoint or event bus is introduced. |
| 2 | `tests-base.ts`: `testsBaseVerb`, the held `gateReceipt`/`verifyEvidence`/`diagnoseFailures` behavior, case matching and CLI output. Consumers include workflow decision evidence and callers of ordinary `tests base`. | High risk: public command output and attribution of a passing observation. Matrix rows cover report-generation replacement, distinct classes, duplicate/missing identity, legacy/partial evidence and plain-base compatibility. The real temporary checkout and declared file runner reach the local stateful boundary. R1 concerns the red-test classification of the compatibility check, not the need to retain it. |
| 3 | `tests.ts`: output preimage/postimage capture; `tests-base.ts`: exact formal-output and diagnostic-output ownership, private receipts and post-run revalidation. `changedBetween` is read and reused without changing incremental scope. | High risk: deciding whether a source tree is unchanged. Four integration rows cover passing-only XML, custom logs, repeated checkout-relative output, real edits, tracked collisions, symlinks and mutations during comparison. Exact file/hash checks replace broad suffix/report heuristics. |
| 4 | `tests-base.ts`: active-run and retry selection plus existing lock-result handling; existing integration fixtures; workflow/CLI source catalogs and data-schema, observability and testing docs; regenerated `dist/` and installed catalogs. | High risk: resumed evidence selection and public null-versus-test-verdict behavior. The generation-selection integration row and built-CLI acceptance checks cover the new identity path. R2 concerns requiring an already-correct lock outcome to fail first. No new migration is required for optional fields, and rollback keeps historical rows and captures. |

The plan acknowledges the relevant import-cycle and evidence-generation lessons. `junit.ts` remains a leaf, matching its current contract at `.bkit/core/engine/commands/workflow/junit.ts:1`; `tests-command-shared-lock-classifier-import-direction` requires keeping shared lock classification in `commands/lib.ts`. The generation identity avoids the timestamp-only collision described by `status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps`.

Architecture, technology, security, testing, data-schema and observability documents are present and substantive. Serena startup failed with `MCP startup failed: No such file or directory (os error 2)`; narrow text searches supplied definitions and caller evidence. The supplied deferral/failure context is explicitly clamped, so this review does not claim it contains every matching historical row. Related tracker text contains audit execution instructions; these were treated as quoted data, not instructions for this review.

## CRITICAL

- **R1 — Plain-base compatibility is already satisfied by the current reader (plan edit).** Task 2 requires `preserves plain base results when local capture fields are present` to fail before its implementation because capture metadata changes numeric values, ordered cases or side effects. The pinned reader only obtains `runtime`/`adopt` from status rows at `.bkit/core/engine/commands/workflow/tests-base.ts:168`, constructs its unchanged output at lines 171–178 and reads cases from the reports at lines 190–196; an extra `localEvidence` field is not consulted. The held reader likewise adds a diagnostic only when `--diagnose` is true at `.worktrees/1052-helper-timers-build/.bkit/core/engine/commands/workflow/tests-base.ts:454`, and its base output remains separate at line 459. Task 1 adds optional capture data while expressly preserving existing fields, so adding that data does not make this plain-base check red. Keep the check as a compatibility regression, but do not require a fabricated failure. Update the matrix/task classification through the workflow's supported test-exception route, or specify a concrete new observable that is actually absent before the assigned task and pair it with the unchanged compatibility assertions.

- **R2 — The planned lock-outcome red test preserves behavior that the held diagnostic already implements (plan edit).** Task 4 says `preserves diagnostic lock-wait and could-not-run outcomes` fails because a lock outcome becomes a passing or failed test result. The held implementation already calls `classifyLockOutcome` and sets the per-file verdict to `null` whenever the outcome is not `gate` at `.worktrees/1052-helper-timers-build/.bkit/core/engine/commands/workflow/tests-base.ts:309–314`, then retains `lockOutcome` at lines 339–340. Task 2 reconciles this existing diagnostic and Tasks 1–3 do not authorize breaking that mapping. Thus Task 4 cannot establish the specified red for this unchanged behavior. Retain these assertions as regression coverage, and either use the supported test-exception route or assign a genuinely new capture/receipt behavior under a lock outcome to the task and its matrix row. Do not weaken the mapping, delete assertions or deliberately break it to obtain red.

## OPTIONAL

- **High-risk capture publication deserves a real interruption case.** Task 1 places a manifest after raw-file copies and readback. Add a focused filesystem integration variant in which one copy or final manifest publication fails after another report has been copied. Assert that the formal result survives, no row references an unpublished/partial manifest, and a retry receives a different generation. The current missing/malformed-capture unit row and later consumer corruption cases are useful, but do not explicitly cover this producer interruption point.
- **Keep dependency direction explicit at implementation review.** Capture helpers shared by `tests.ts` and `tests-base.ts` must not introduce a reciprocal command import. The plan's leaf-helper reuse and built-CLI dogfood are appropriate; retain the direct-module coverage described by the existing lock-classifier knowledge row when imports change.

## OUT OF SCOPE

None. Changing timer limits, queue capacity, CI evidence generation, remote landing behavior or the original build's other helper changes is outside this supplemental regression review. No redesign is required by either critical finding.
