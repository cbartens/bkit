<!-- bkit:anchor
baseSha: 224c20accf62f32de6f867963cce3fba5ce95aa7
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Trustworthy Gate Evidence Supplemental Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
> **Rules:** Preserve formal gate results and original evidence. Implement only the approved supplemental scope, using the task order and named tests below.

## Context & Goals

This supplemental plan closes the three remaining evidence defects in the held helper-timer build: replacement of a report can change the suite attributed to an earlier run, generated output can appear to be a source edit, and two suites in one file can lose their separate identities. The formal gate remains authoritative. A later diagnostic reports observations about that failure without changing its verdict or claiming machine load caused it.

The plan worktree started from committed local `dev` at `224c20accf62f32de6f867963cce3fba5ce95aa7`, on `feat/1052-gate-evidence-plan`. The held implementation at `23e46b6944b3d46e4e563baeba87108b67c50ca9` is read-only evidence. The plan is delivered locally for the manager to land manually. The owner replaced remote worktree setup and landing; no push, PR, `branches land`, remote-close claim or ref update that simulates publication is authorized. The configured runtime's `runtimeDevPushes: true` records capability, not permission.

The initial host move was refused with `Operation not permitted`; the owner approved one retry through normal host approval, and it succeeded. The destination's starting HEAD and the clean held-build HEAD were verified. The manual preparation ran `direnv allow`, copied existing configured ignored inputs and linked installed dependencies. The pinned worktree's built CLI is used so uncommitted main-checkout engine edits cannot become planning inputs. Setup commit: `fdfea355acb6cd29cf0513f3bdfdb2e3123bcc9d`. Local `dev` subsequently advanced; this plan keeps its pinned base.

**Related Issues:**

- [#1052 — Helper timers and build gates fail under machine load (open)](https://github.com/cbartens/bkit/issues/1052)
- [#1064 — A takeover task whose tests are recorded blocks a second takeover (closed)](https://github.com/cbartens/bkit/issues/1064)
- [#1065 — A gate re-run after a no-change fix round leaves the summary FAIL (closed)](https://github.com/cbartens/bkit/issues/1065)
- [#1050 — Host-made worktrees: gaps left after setup adopts them (closed)](https://github.com/cbartens/bkit/issues/1050)
- [#1080 — How to organise work in the tracker (open)](https://github.com/cbartens/bkit/issues/1080)
- [#1054 — Plan review 2 can use all 100 turns before it writes its result (closed)](https://github.com/cbartens/bkit/issues/1054)
- [#1103 — Shell cancellation test intermittently misses worker cleanup (open)](https://github.com/cbartens/bkit/issues/1103)
- [#1056 — Finish derived-artifact cleanup after placeholder scanning (closed)](https://github.com/cbartens/bkit/issues/1056)
- [#753 — Area: Workflow engine, dispatch and resume (open)](https://github.com/cbartens/bkit/issues/753)
- [#1038 — Retry the failed gate before starting another fix round (closed)](https://github.com/cbartens/bkit/issues/1038)

### Preserved fixture examination

The generator independently read the actual saved formal rows, reports, commands and result JSON under `.worktrees/1052-helper-timers-build/tmp/acceptance-gate-evidence.Ox7zMf9K/`. It did not rerun the held scripts or change their fixtures. A read-only JSON comparison confirmed these observations:

<!-- prettier-ignore -->
| Fixture | Observed held result | Required supplemental behavior |
| --- | --- | --- |
| `generation-3pbil_xw` | Both genuine formal rows have tested `7ee751a4d02481138402e41faae1ce6cc7d6d711`, count 1 and display label `widget.test.js > displays value`. OriginalSuite versus a LaterSuite rerun is unknown; replacing the original report changes the diagnostic's original class to LaterSuite and returns PASS. | Bind original identity at completion; a replacement must not change it. |
| `different-classes-9bx723pz` | Two original classes `group-one` and `group-two` share `alpha.test.js > returns a value`; one file runs, but evidence is unverified and the diagnostic is unknown. | Preserve both class identities and match their two observations independently. |
| `mixed-reporters-i9eo1k_p` and `log-txt-oz5gkl5o` | Formal count 2 and complete evidence, but source is changed and no file reruns. | Recognize all genuine recorded outputs, including the passing-only report and custom extension. |
| `normal-out-file-ojumqp_4` | First diagnostic passes; the saved summary says the second is unknown because its source is changed. | Record the first diagnostic's exact output provenance for the later call. |
| `missing-evidence-9pn9erqk` | Formal count remains 2, available original cases are 1, evidence is unverified and no file reruns. | Keep the formal denominator and explicit unknown evidence. |
| `changed-source-zk7ekzbl` | A source edit yields changed source and no comparison. | Preserve this refusal. |

The preserved outside-review evidence and contract reports were also read. Their earlier focused tests and package checks are input evidence, not fresh proof of this plan or of the held endpoint. The original full-suite and planned-test receipts name `70a8500d15fa56cd1454841ccdb7b05949ed4bf8`; the issue records a packed install/upgrade/check for `e3c00b1fd6a8688b16db2fea436860091373533a`. Do not attribute either to new implementation work.

## 👤 ⚠️ Acceptance Scenario

### Narrative

Two real runs had the same tested commit, log path, failed-file count and displayed test name. The suite differed.

The approved dispatch names the handoff as its acceptance contract. This maps its opening observation to Narrative and its five Expected result cells to Success Criteria without recording a new owner answer.

### Success Criteria

1. The diagnostic identifies the original run and case or reports `unknown`.
2. One file reruns once and both original cases receive the result their identities establish.
3. Recognise genuine output by provenance. A real source edit continues to prevent comparison.
4. Keep the formal failure count, preserve its evidence and express what can be established.
5. Preserve numeric values, case ordering and caller behavior.

### Process Sketch

- **WHEN** a later real gate replaces the report at the original location **→ THEN** the diagnostic identifies the original run and case or reports `unknown`.
- **WHEN** two suites share one file and display name **→ THEN** one file reruns once and both original cases receive the result their identities establish.
- **WHEN** a gate writes a passing-only report, custom log or checkout-relative diagnostic result **→ THEN** output provenance distinguishes those files from real source edits.
- **WHEN** original evidence is missing, truncated or old **→ THEN** the formal count survives and the diagnostic states what is unknown.
- **WHEN** the caller omits the diagnostic option **→ THEN** the existing base comparison keeps its numeric values, case ordering and caller behavior.

### Concrete Example

**Setup:** A build manager has two genuine failed gate runs on the same tested commit. Their displayed case is `widget.test.js > displays value`; the original XML records `OriginalSuite`, and the later XML records `LaterSuite`.

**Steps:**

1. The original gate records its failure and the evidence it observed at completion.
2. A later gate replaces the report at the original location with the report for `LaterSuite`.
3. The manager requests the optional diagnostic for the original gate. The one-file runner reports only a passing `LaterSuite` case.

**Outcome:** The diagnostic retains `OriginalSuite` as the original identity and returns `unknown` for its unobserved rerun case. The formal gate still records `FAIL` with its original failure count.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A later real gate replaces the report at the original location. The class differs and the displayed test name is identical. | The diagnostic identifies the original run and case or reports `unknown`. |
| Two cases share one file and display name but belong to distinct classes. Both reruns pass. | One file reruns once and both original cases receive the result their identities establish. |
| A failing gate also writes a passing-only XML report, uses a custom log filename, or writes a checkout-relative diagnostic output that a later invocation reads. | Recognise genuine output by provenance. A real source edit continues to prevent comparison. |
| Some original evidence is missing, truncated or comes from an older receipt. | Keep the formal failure count, preserve its evidence and express what can be established. |
| The caller uses the existing base comparison without the diagnostic option. | Preserve numeric values, case ordering and caller behavior. |
| Cases have identical file, class and name, or an identity field is missing. | Preserve multiplicity. Attribute a result only when the available fields and one-to-one matching prove it; otherwise report `unknown`. |
| The checkout, a source file, a generated output or captured evidence changes during comparison. | Revalidate after the run, preserve observations and withhold a diagnostic PASS. |
| No JUnit report exists, the gate fails outside reported tests, or the tested Git object is unavailable. | Preserve the formal verdict and nullable count. Report unavailable evidence or source verification explicitly. |
| A tests-lock wait or a refused runner prevents the diagnostic run. | Retain the existing lock outcome and report no test verdict for that file. |

### Derived Test Matrix

`Unit` covers identity and schema rules. `Integration` reaches the real temporary Git checkout, CLI, captured files and declared one-file runner. The fixtures are offline and do not claim an external service boundary.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A formal gate captures an immutable report generation with its tested snapshot and full failure identities; interrupted publication preserves its formal result and a retry uses a new generation. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| Missing or malformed capture never changes the formal verdict, count or legacy display names. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Local evidence references validate their version, identity and digest while older local and CI rows keep their existing validation. | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 1 |
| A replaced report cannot turn OriginalSuite into LaterSuite for an earlier gate. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Two classes with the same file and display name rerun one file once and receive separate proven outcomes. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Duplicate complete identities and missing identity fields cannot reuse one passing observation for two failures. | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 2 |
| Missing, truncated, unreadable, mismatched or legacy evidence preserves the formal failure count and reports unknown evidence. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Passing-only XML and a custom log extension are recognized through exact captured output provenance. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A second diagnostic accepts its unchanged checkout-relative output only with the first diagnostic's valid provenance. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| Source edits, tracked output collisions, symlinks and modified generated bytes prevent unchanged-source verification. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A source or evidence mutation during comparison invalidates a provisional passing diagnostic. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| Resume, retries and reused log paths select only the current workflow run's exact captured gate generation. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 4 |

Plain-base compatibility and the existing lock-outcome mapping are preservation regressions owned by Tasks 2 and 4. Their named checks remain in the runbook and Verification Plan; their already-correct behavior does not require a new red.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the contract above.

## 👤 ⚠️ Breaking Changes & Naming Review

No existing CLI flag, formal result field or status row is removed. `localEvidence` is an optional field for new local rows. Its private `gate-evidence/{id}` folder is not a public export or an install migration. Preserve the held optional `--diagnose` name and result fields when reconciling the original build. Older rows remain accepted; their unverifiable diagnostic identity is reported as unknown. Plain `tests base` retains its contract.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

## 👤 ⚠️ Open Questions & Assumptions

No unresolved representation question blocks planning; the dispatch delegates that choice.

- **Assumption:** The held implementation will be reconciled with this plan by its original build worker after the manager lands the approved plan locally. The pinned plan base does not contain `--diagnose`; implementing only an incremental edit against that base would omit the existing diagnostic feature.
- **Assumption:** Local evidence in Git's private outbox may be absent after a clone, pruning or manual removal. The diagnostic must return `unknown` when its bound capture is unavailable; it cannot reconstruct it from a reused log path.
- **Assumption:** JUnit `file`, `classname` and `name` are the runner's available identity fields. If they cannot distinguish two occurrences, neither ordinal position nor a display label proves a rerun match.
- **Assumption:** Passing a diagnostic establishes the reported observations on a verified source snapshot. It does not establish a cause, clear the formal gate or authorize landing.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Approach | Assessment |
| --- | --- |
| Bind a unique local capture to the formal row at completion. | Recommended. The producer still has the original reports and can establish their identity before a later invocation replaces them. |
| Reconcile current reports against count and saved display labels. | Rejected. The genuine-run fixture proves that these values can agree while the suite differs. A new digest of current bytes proves only current bytes. |
| Infer output files from extensions or the cases in failing reports. | Rejected. It misses passing-only XML, custom log extensions and earlier diagnostic output, and may hide unrelated edits. |
| Store full XML directly in every status row or add a general artifact registry. | Rejected. The existing private outbox and a small optional reference retain raw evidence without expanding committed rows or creating a second artifact system. |

## Out of Scope

None. This supplemental scope is the producer evidence, its diagnostic consumer and their tests and documentation. It does not create an exempt deferral for any required acceptance case.

## Suggested Scope Expansion

These existing candidates add no runbook work. The original helper-timer implementation remains with its build worker.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Strengthen failed-job count validation for CI evidence. | `docs/deferrals.jsonl`, `912-debug-loop-question-challenge-low-bkit-core-engine-ledgers-status-ts-338` | `testRunProblem` has both local and CI branches. | Keep deferred; this plan adds local capture validation and preserves the CI branch. |
| Existing machine-load timing failures in tracker, publication locks, child deadlines and test wrappers. | Open `docs/failures.jsonl` rows, including `tracker-test-comment-budget-flaky-under-machine-load`, `publication-lock-test-fails-under-load-30ms-ps-budget` and `vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load` | They motivate trustworthy formal and diagnostic results. | Keep with the original incident scope or their existing owners. Do not relax clocks or classify cause from a passing comparison. |
| Gate rerun summary behavior. | [#1065 — A gate re-run after a no-change fix round leaves the summary FAIL](https://github.com/cbartens/bkit/issues/1065) | Formal retry evidence feeds summaries. | Preserve the existing summary consumer; this change cannot clear a formal failure by diagnostic PASS. |
| Restore only the owning run's failed marker after a push-gate lock wait. | `docs/deferrals.jsonl`, `951-build-repeat-whole-challenge-low-bkit-core-engine-commands-ci-push-gate-ts-108` | Evidence ownership and failure preservation. | Keep separate; this plan does not change push-gate restoration. |
| Avoid selecting a stale worktree status copy. | `docs/deferrals.jsonl`, `1050-host-made-worktrees-challenge-low-bkit-core-engine-commands-lib-ts-1238` | Status selection. | Keep separate; bind this diagnostic to its explicit status file and active run. |
| Investigate an intermittently absent local pre-push evidence artifact. | `docs/failures.jsonl`, `debug-ci-evidence-local-round-artifact-missing-in-pre-push` | Capture-failure handling. | Keep the existing failure open; unknown-evidence handling does not fix its unreproduced cause. |
| Reuse deterministic ownership and unknown-attribution contracts. | [#860 — Move deterministic bookkeeping and safe recovery into the engine](https://github.com/cbartens/bkit/issues/860) | Receipt ownership and attribution. | Reuse the existing contracts without a parallel metadata system. |

## Security & Privacy

- [x] **User Input:** Treat XML, status rows and private manifests as data. Validate version, identity, digest and canonical path containment before use. Reject traversal, symlink substitution and generation mismatches. Pass the resolved safe file through the existing argv runner.
- [x] **PII:** Keep raw captured logs and XML in the private Git-common outbox with the existing owner-only access policy. Public status records carry the reference and digest, not raw XML or newly copied log bodies. Bounded failure diagnostics expose no credentials or report contents.
- **New API Route / DB Table / Role-Gated Mutation / Redirect URL / Webhook / Secret:** Not applicable. This CLI change adds none of these surfaces.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** The pinned manifest and lockfile provide Node and pnpm tooling; this plan adds no dependency and does not modify either file. The existing installed dependency input is available.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` ran on 2026-11-27 and exited 1 because newer versions exist: Vitest and coverage 5.1.0 → 5.1.1; lint-staged 17.6.0 → 17.6.1; oxlint-tsgolint 7.0.2006 → 7.0.2007; Oxlint 1.92.0 → 1.94.0; Prettier 3.9.10 → 3.10.1; Node types 24.19.2 → 26.6.6; Vite 6.4.5 → 8.3.8. No update was made or required by this evidence change. Actual tools: Node 24.16.0, pnpm 10.34.9, TypeScript 7.0.2, Vitest 5.1.0, Git 2.56.0 and gh 2.102.0. Node satisfies `>=24`; pnpm matches the manifest pin.
- [x] **Existing-Solution Search:** The existing test-run writer, JUnit parser, snapshot reader and optional diagnostic were inspected; searches and extension decisions appear in Reuse Inventory.
- [x] **User Context:** The approved handoff, actual acceptance fixtures, issue input, pinned source and held implementation were readable. No credential or user information is missing.
- [x] **Project Context:** Canonical ledger queries covered all active knowledge and decisions and all open failures and deferrals. Relevant rows read in full include `891-junit-reader-and-file-runner-leaf-module`, `912-local-gate-count-stays-junit-only`, `workflow-ledgers-importing-tests-closes-a-steps-cycle`, `status-ci-evidence-identity-needs-generation-with-second-resolution-timestamps` and `local-pnpm-test-full-parallelism-integration-timeouts-flake`.
- [x] **Project Documents:** Architecture, technology, security and testing are substantive adopted documents; applicable data-schema, observability and deployment sections were consulted.
- [x] **Prerequisite Plans:** No other plan must be completed first. Before Task 1, the original build worker must reconcile the held helper-timer implementation at `23e46b6944b3d46e4e563baeba87108b67c50ca9` with the manager-landed supplemental plan. The pinned plan branch lacks the diagnostic and is not a standalone implementation base. This supplemental plan does not reopen the helper timer or queue design.

### Conditional

- **Secrets & Env Vars:** Not applicable; no credential or environment contract is introduced.
- [x] **Schema State:** This is file-backed state. `docs/data-schema.md` confirms no application database, ORM or database migration.
- [x] **Architecture & UI:** Extend the CLI command, its leaf JUnit helper and existing outbox; no UI applies.
- [x] **Observability:** Preserve raw evidence, formal results and correlation; document the new local capture and explicit unknown reasons.
- [x] **Deployments & Setup:** Engine changes must include regenerated `dist/`; source doc changes render installed catalogs. The planning endpoint is held locally for the manager, and the remote landing gate cannot certify it.
- **Notifications:** Not applicable; no alert or toast is added.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** The owner confirms the contract above; this agent does not tick the owner box.
- [ ] **Breaking Changes confirmed:** The owner confirms the additive naming contract below.
- [ ] **Open Questions confirmed:** The owner accepts the assumptions above.
- [x] **Security & Privacy checked:** Applicable file, path and untrusted-input boundaries are specified below.
- [x] **Reuse Inventory complete:** Every capability extends an inspected existing artifact.
- [x] **Reuse reasons:** No new source module or test file is planned.
- [ ] **Gate 1 — Verified:** Required owner confirmations remain for the plan approval process.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | Yes | Package boundaries, File placement, Tracker reporting boundary; Package boundaries and File placement re-consulted for review | Covered | Extend existing commands, leaf helpers, tests and private outbox; keep shared helpers independent of reciprocal command imports. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Use Node built-ins, TypeScript and Vitest; add no dependency. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authorization, Input validation, Shell Injection | Covered | Validate capture paths and hashes and pass runner arguments as argv. |
| Testing | `docs/testing.md` | Yes | Tiers this project has, Test data, Which tier does a behaviour need?, Tests lock, JUnit reports for bkit; Test first re-consulted for review | Covered | Real local filesystem and Git integration; prove new capture behavior red first and retain already-correct base/lock behavior as named regressions. No live service or UI tier applies. |
| Data schema | `docs/data-schema.md` | Yes | Overview, Checkout records, Private outbox records, re-consulted for review | Covered | Add the optional local capture reference and its private artifact relationship; publish no reference to partial evidence. |
| Observability | `docs/observability.md` | Yes | Correlation, Error tracking, Scope, Bookkeeping effects and receipts, re-consulted for review | Covered | Distinguish formal counts, captured cases, rerun results and unknown reasons; capture interruption preserves the formal result. |
| Deployments | `docs/deployments.md` | Yes | dist commit policy | Covered | Rebuild engine output and preserve the local-only endpoint. |
| Design | `docs/design.md` | No — no UI | Not needed | Not applicable | None. |
| Setup | `docs/setup.md` | No — no new installation requirement | Manual worktree preparation supplied by the caller | Not applicable | None. |
| Noise | `docs/noise.md` | No — no mute or severity downgrade | Not needed | Not applicable | None. |

Serena could not start (`No such file or directory (os error 2)`), so definitions and callers were verified by narrow repository text searches. No permission was refused during this subagent's reads.

## Documentation Warnings

None. The required documents are present and substantive. The unavailable language server affects lookup technique, not document coverage.

## Data Schema Integration

This change extends file-backed local gate evidence. It changes no database schema and requires no install migration.

### Data Schema Usage

- **Input (Read):** The current workflow run's `test-run` identity, `tested`, nullable `failures`, `failedTests`, `source`, `log` and optional `artifact`; the Git snapshot and the command's private outbox capture.
- **Output (Write):** An optional `localEvidence` reference on a newly completed local `test-run`; one immutable evidence directory; separate private diagnostic results and exact output provenance. Historical status rows and captures are never rewritten.

### Data Schema Changes

- **ADD:** `test-run.localEvidence = {version: 1, id, manifest, sha256}`. `id` is a fresh engine-generated identifier, `manifest` is a path relative to the canonical private outbox, and `sha256` binds its exact bytes. Missing is the supported legacy form. CI rows do not carry it.
- **ADD:** `<git common dir>/bkit-outbox/gate-evidence/{id}/` with a manifest and exclusive copies of the completed raw log and every XML report. The manifest binds the workflow run boundary, workflow, step, attempt, per-step run, `tested`, formal verdict/count, original log path, report inventory and output provenance. The manifest is published only after its files are written and read back with their recorded hashes.
- **ADD:** Private diagnostic receipts bound to the formal `localEvidence.id`; they name their own logs and any checkout-relative `--out` with exact path, bytes, mode and digest. A later diagnostic can recognize only that recorded unchanged output. They are observations, never formal `test-run` PASS events.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Capture the completed gate once and reference it from its formal row. | `.bkit/core/engine/commands/workflow/tests.ts` | Searched `test-run`, `snapshotTree`, `appendTestRun`, `reportFailures` and `failedTests`; read the writer and its local-run completion branch. | Existing snapshot, formal row, raw log and JUnit count path. | EXTEND | Allocate one evidence generation per executed local gate and keep the existing formal fields unchanged. |
| Read complete report inventory and preserve raw identity. | `.bkit/core/engine/commands/workflow/junit.ts` | Read `parseJunit`, `reportFailures`, `JunitCase`, `runTestFile`; inspected held `readFailureReports` and the duplicate-class fixture. | One leaf parser and one file runner; no dependency on workflow commands. | EXTEND | Add capture/inventory support in the leaf helper without changing `reportFailures` count/order semantics or adding a second XML parser. |
| Diagnose an earlier gate using its captured identities and output provenance. | `.bkit/core/engine/commands/workflow/tests-base.ts` | Read `testsBaseVerb`, `caseFile`, `baseVerdict`; inspected the held `gateReceipt`, `verifyEvidence`, `newGateOutput` and `diagnoseFailures`. | Existing base command plus the held optional diagnostic. | EXTEND | Reconcile that diagnostic into the existing command and replace its report-reconstruction proof with the producer's capture. |
| Validate additive local evidence references while accepting older records. | `.bkit/core/engine/ledgers/status.ts` | Read `testRunProblem` and searched tested-snapshot and failure-label consumers. | Existing local/CI validation split. | EXTEND | Validate only the optional new shape, keep legacy local rows with omitted `source`, and leave existing reducers and formal counts intact. |
| Exercise producer and consumer across actual file and Git boundaries. | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | Read fixture, `gateReport`, CLI invocation and one-file runner; inspected the preserved acceptance inputs/results. | Existing real temporary checkout and offline declared runner. | EXTEND | Add the new cases to the established fixture and assert command count, raw bytes, row identity and diagnostic case results. |
| Guard formal fields, identity matching and row validation. | `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-base.test.ts`, `.bkit/core/engine/ledgers/status.test.ts` | Read current formal-row, base-verdict, file-resolution and schema cases. | Existing colocated suites. | EXTEND | No new source module, runner, test file, dependency or report parser is needed. |

`docs/capabilities.md` and the scoped command searches locate the existing owner; the held build supplies the optional diagnostic absent from this pinned base. Node already supplies exclusive filesystem writes/copies and SHA-256 hashing. The official [filesystem API](https://nodejs.org/api/fs.html#fscopyfilesyncsrc-dest-mode) documents exclusive-copy behavior and warns that copying itself is not atomic, so the manifest is the final publication point. Installed Node 24 also exposes `createHash`; `tests.ts` already imports it.

## Architecture & Component Changes

The producer owns original evidence. The diagnostic owns later observations. A unique capture identity, rather than a timestamp or reusable log path, joins them.

**Ledger rows:** `1052-local-gate-evidence-bound-at-completion`

### Database Migrations

None.

### Formal local gate producer

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** The pinned base contains `appendTestRun`, `failedTestsField` and the local `tests run` completion path.
- Allocate the gate generation before its execution and determine its exact formal row identity once. Capture the Data Schema Changes record after execution and before appending that row. Retries using the same log path get different generation IDs.
- Preserve the existing failure count, display-label cap, sorting, exit mapping, `tested` field and formal verdict. The capture records all failing occurrences independently of the capped label list; it does not redefine the count.
- Save the raw log and all XML reports, including passing-only XML, as exclusive files in the schema's unique private directory and inventory. Record missing, unreadable, malformed or truncated evidence explicitly; a failed copy or parse cannot claim complete proof.
- A capture failure emits a bounded diagnostic and preserves the formal result and nullable count. Attach no valid reference to an incomplete unpublished manifest; later diagnosis is `unknown`. A lock wait still writes no `test-run` row, and could-not-run outcomes retain their existing null verdict.
- Exercise a copy or final-publication failure after one report has been copied through the real filesystem. No formal row may reference that partial capture; a later executed gate receives a different generation.

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** `JunitCase`, `parseJunit`, `reportFailures` and `runTestFile` exist.
- Reuse the one parser to retain original `file`, `classname`, `name`, outcome and multiplicity from the captured reports. Keep report identity and occurrence separately for accounting; neither a report ordinal nor an occurrence ordinal substitutes for case identity when matching a rerun.
- Keep `reportFailures` behavior and its callers unchanged. New inventory support records every report, not only reports containing failed cases. Do not collapse distinct classes or two counted occurrences into one display label.
- Keep shared parser, capture and lock-classification helpers below both command owners. Preserve direct-module coverage when imports change; no command may acquire a reciprocal import through the other command.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** `testRunProblem` validates local and CI evidence rows.
- Validate the optional reference version, identifier, contained relative manifest path and digest. Older local records, including omitted `source`, remain valid. Reject a capture reference on a CI row. No status fold uses the optional capture to overwrite the formal gate verdict or count.

### Optional diagnostic consumer

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** `testsBaseVerb`, `caseFile` and `baseVerdict` exist at the pinned base. The held implementation adds `--diagnose` in this same file; reconcile it here rather than introducing a parallel command.
- Select the latest matching formal row within the active workflow run, using normalized log identity only to select the row. That row's evidence reference selects the original report generation. Validate the reference, manifest digest, row identity, snapshot, inventory and captured bytes before rerunning anything. A mismatched generation remains unknown even when commit/count/display label agree.
- Resolve each captured original failure to a file conservatively. Run each unique safe file once through the existing declared `bkit:test:file`. Match original failures against rerun cases one-to-one by resolved file, class and name. Two different classes can each match their corresponding observation; one passing case cannot satisfy two originals. Missing fields, duplicate indistinguishable identities, missing cases, skips and ambiguous paths yield unknown for affected cases.
- Preserve the original formal failure total even if only part of the capture is readable. Expose available original cases and their individual observations without relabelling missing cases as absent or reducing the denominator. Diagnostic PASS requires complete bound evidence, verified source before and after, and a proven passing observation for every original occurrence. `cause` stays `unknown`.
- A legacy row without a bound capture remains valid. Read its formal count and tested snapshot when available, but current report bytes and saved labels alone cannot certify original suite identity. Report the diagnostic unknown with its available observations; do not backfill a receipt or guess identities. Plain base comparison keeps using its existing report input and result shape.
- Build source verification on `changedBetween` and the formal `tested` snapshot. Exempt only exact engine-owned output paths with proven preimage and current bytes. At gate start record whether each known output existed in the snapshot; a tracked/pre-existing source path cannot become exempt just because a caller names it as a log. New regular, non-executable outputs absent from the source snapshot can be excluded only while their captured digest and containment still match. No suffix, sibling directory, XML classification or failure-count heuristic establishes ownership.
- If a later formal gate reuses an output already present in its tested snapshot, preserve that preimage. Under this plan, that changed path remains unknown source evidence; an earlier producer receipt does not authorize removing bytes from the later tested snapshot. Reused-log identity still selects the exact capture and cannot borrow another generation's cases.
- Cover the raw log regardless of extension, every inventoried report and the specific derived artifact. Handle status append bookkeeping through the existing status boundary. Recognize a preceding diagnostic's `--out` only through its bound private receipt and exact unchanged bytes; validate it before writing a new output. Unrelated siblings, changed outputs, executable files, symlinks and actual source edits still invalidate comparison.
- Keep diagnostic logs and receipts in the private outbox. A requested external `--out` remains supported and its provenance is recorded after successful writing and readback. Recheck source and evidence at completion, invalidating provisional passes after a change. Diagnostic output never appends a formal passing test-run row or overwrites original evidence.
- With `--diagnose` absent, execute the original base path with the same numeric values, case order, output fields, side effects and exit behavior. With it present, keep that top-level result and add the diagnostic section only.

### Resume and retry tracing

<!-- prettier-ignore -->
| Path | Evidence behavior |
| --- | --- |
| New gate and same-attempt rerun | Each executed gate receives its own unique capture and formal per-step run number. Reusing `--log` cannot replace the referenced capture. |
| Workflow resume | The existing status run boundary selects the row; its reference locates the capture. No search for the newest filesystem report reconstructs it. |
| Diagnostic repeated after resume | Reuse the original capture, rerun each failed file once per requested diagnostic and recognize only exact earlier diagnostic outputs from that capture's private receipts. |
| Older local receipt | Preserve validation, formal count and available `tested`. Missing capture or unavailable Git object is explicit unknown evidence, not a migration or synthetic backfill. |
| CI evidence, red/green and incremental pass selection | They retain their current consumers, counts and snapshot behavior. The new local optional reference is not a CI evidence generation, planned-red proof or a new `since-pass-of` baseline. |
| Build gate-only retry and no-plan conversion | They continue to invoke the same test-run producer. The current row/capture identity is selected after the existing active-run boundary; a prior failed attempt cannot lend its diagnostic result to the new one. |

### Local plan endpoint

Keep the plan branch and evidence worktree for manual local landing by the manager. An engine close gate that requires `origin/dev`, `branches land`, deleted branch or removed worktree cannot certify this authorized endpoint. Record the observed gate limitation rather than asserting those remote conditions or modifying refs to imitate them. Plan approval, independent reviews and scope checks remain required; this planning run changes no implementation file.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — the plan replaces no file, public API or persistent record. It extends their existing owners. Within the diagnostic, remove reconstruction of original identities from current reports and display labels, suffix-based log ownership and the heuristic that recognizes only failure-bearing XML. Those algorithms have no independent artifact to retain or deprecate.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Extend the local `test-run` row and JUnit evidence contract with capture lifecycle, optional diagnosis, unknown evidence and unchanged plain base behavior. |
| `.bkit/core/.bkit/cli.md` | Regenerate the tests command schema and output description from the engine; add any required explanatory prose in its source. |
| `docs/data-schema.md` | Document the optional row reference, unique private manifest and diagnostic output receipt relationship and legacy absence. |
| `docs/observability.md` | Explain formal versus diagnostic results, exact capture correlation, missing evidence and output provenance. |
| `docs/testing.md` | Document immutable formal report capture and regressions for reused logs, same-name classes, legacy rows and repeated diagnostics. |

The planning decision was appended with its registered invocation; no implementation task writes or checks ledger rows. Existing document kinds and source placement do not change, so the document index needs no new row. Render installed catalogs through the existing generation command; do not hand-edit mirrors.

## Rollback Strategy

Code-only — a normal `git revert` of the implementation commit is sufficient. Old readers ignore optional fields; retain captures and historical formal rows for audit. Do not delete or rewrite historical failures as part of rollback. There is no database migration or deployment race. Losing a private capture makes later diagnosis unknown while leaving formal and plain-base behavior available.

## Agent Execution Runbook

Reconcile these tasks with the original held build after this plan is approved and landed locally. The task references exist at the pinned base; the original worker integrates its already-held diagnostic in those same files. The plan itself implements none of them.

Before Task 1, verify that the implementation checkout includes the reconciled held diagnostic and the manager-landed plan. The group has 12 new behavior tests requiring recorded reds and two named preservation regressions. Preserve the regressions' assertions and run them in their owning tasks; do not break existing behavior to manufacture a red.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Capture, consume and verify formal gate evidence

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Bind every completed local gate to its captured original evidence
  - **READ:** `docs/architecture.md`: command, leaf helper and private outbox boundaries.
  - **READ:** `docs/security.md`: path containment, untrusted input and private-file access.
  - **READ:** `docs/testing.md`: local stateful integration and JUnit counting contracts.
  - **READ:** `docs/data-schema.md`: checkout rows and private outbox relationships.
  - **READ:** `docs/observability.md`: correlated results and bounded diagnostics.
  - **UPDATE:** `appendTestRun` in `.bkit/core/engine/commands/workflow/tests.ts`: allocate the exact row identity once and capture its completed local evidence before row append without changing existing result fields.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: inventory every report and preserve raw occurrences through the existing parser; preserve `reportFailures` semantics.
  - **UPDATE:** `testRunProblem` in `.bkit/core/engine/ledgers/status.ts`: validate optional local capture references and preserve legacy/CI behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: prove formal-field and capture-failure behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: create the actual producer capture in a disposable Git consumer, including partial-copy/final-publication failure and a fresh retry generation.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.test.ts`: cover the additive reference schema.
  - **DONE WHEN:** A genuine local failed gate has a valid immutable capture bound to its exact row and snapshot; missing or interrupted capture never changes its formal verdict, nullable count or label behavior, no row references an unpublished partial capture, a retry uses a fresh generation, and the three named tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `captures the original local gate generation at completion` fails on the row having no bound capture after its report is replaced; variants interrupt a real copy/final publication, preserve the formal result with no partial reference, and require a fresh retry generation.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `preserves the formal result when local evidence capture is unavailable` fails on missing capture behavior not being reported independently of the formal fields.
    - `.bkit/core/engine/ledgers/status.test.ts` `validates optional local evidence references without rejecting older rows` fails on malformed evidence references being accepted.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Diagnose captured original case identities without altering plain base comparison
  - **READ:** `docs/security.md`: report content and runner paths are untrusted data.
  - **READ:** `docs/testing.md`: JUnit identity and real temporary checkout fixtures.
  - **READ:** `docs/data-schema.md`: formal rows and local capture references.
  - **READ:** `docs/observability.md`: formal counts and separately attributed observations.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: reconcile the held optional diagnostic, read only the bound capture for original identities and preserve the base-only branch.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: prove conservative one-to-one multiset matching.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: prove report replacement, distinct classes and missing/legacy capture; retain `preserves plain base results when local capture fields are present` as a compatibility regression with exact numeric, ordered-case and side-effect assertions.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The replacement fixture retains OriginalSuite or reports unknown; two classes receive their own results from one file execution; incomplete/legacy evidence preserves the formal denominator; plain-base output and side effects match the existing contract; the five named tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `does not attribute a later report generation to the original suite` fails on a LaterSuite pass satisfying the original OriginalSuite failure.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `compares distinct classes in one file with one runner invocation` fails on distinct original classes being left ambiguous despite two uniquely matching observations.
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `requires one proven observation for each original occurrence` fails on one pass being reused or missing identity being guessed.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps formal counts when original evidence is incomplete or legacy` fails on available reports replacing the formal denominator or supplying an unproved original suite.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prove generated outputs separately from unchanged source
  - **READ:** `docs/security.md`: canonical containment, safe file types and input validation.
  - **READ:** `docs/architecture.md`: private outbox ownership.
  - **READ:** `docs/testing.md`: Git snapshot and complete report fixtures.
  - **READ:** `docs/observability.md`: source verification and evidence correlation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: record exact preimage/postimage provenance for command-owned formal outputs.
  - **READ:** `changedBetween` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: compare against the original tested snapshot without changing incremental scope behavior.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: validate formal and prior diagnostic outputs by exact provenance and repeat source/evidence checks after comparison.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: exercise passing-only XML, custom log suffix, repeated --out, real edits, unsafe files and mid-run mutation.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All genuine inventoried outputs remain comparable on unchanged source, a second diagnostic recognizes only its proven previous output, and any real source/unsafe-file/evidence mutation prevents diagnostic PASS; the four named tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes passing reports and custom logs by captured provenance` fails on an unchanged checkout being classified changed because of a passing-only XML or gate.txt.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes an unchanged prior diagnostic output on the next invocation` fails on the first diagnostic output preventing a second unchanged-source comparison.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims` fails on a tracked collision, edited output, symlink or real source edit being exempted as generated data.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `invalidates passing observations when source or capture changes during comparison` fails on a provisional PASS surviving an observed change.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Preserve resume and lock outcomes and publish the evidence contract in existing docs
  - **READ:** `docs/architecture.md`: one command owner and generated catalog boundaries.
  - **READ:** `docs/security.md`: private capture access and diagnostic data handling.
  - **READ:** `docs/deployments.md`: compiled output in the same implementation commit.
  - **READ:** `.bkit/core/.bkit/workflows.md`: current test-run, resume and retry contracts.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: preserve current-run selection and lock outcomes across resumed and repeated calls.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: prove row-bound generation selection; retain `preserves diagnostic lock-wait and could-not-run outcomes` and existing `diagnostic comparison preserves a verified lock wait without a test verdict` as regressions asserting the unchanged null verdict, lock outcome and absence of a formal passing row.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the new optional capture and conservative diagnostic contract.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate tests command output documentation from its engine schema.
  - **UPDATE:** `docs/data-schema.md`: document capture and diagnostic receipt fields.
  - **UPDATE:** `docs/observability.md`: document correlation, formal counts, explicit unknown and output provenance.
  - **UPDATE:** `docs/testing.md`: document the actual capture and acceptance regressions.
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** Resume/retry select only their exact current-run capture, lock waits and refusal still have no diagnostic test verdict, the two named integration tests pass, affected docs describe the final contract, and the built CLI runs the acceptance scenarios in a fresh scratch consumer with compiled output current.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps gate generations separate across resume and reused log retries` fails on a later run or attempt providing the earlier run's original cases.

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every capability extends its named existing owner.
- [ ] **Extensions landed:** Producer, parser, schema and diagnostic changes landed together with their own tests.
- [ ] **No gate weakened:** Formal results, clock limits, assertions and lock mappings remain authoritative.
- [ ] **Red before code:** Each test in a task's `TEST FIRST` field was recorded red before that task's implementation. The two named preservation regressions retain their assertions and pass in their owning tasks.
- [ ] **Tests unchanged:** Planned tests retain their recorded assertions, or the build reports the exact blocked change for the owner.
- [ ] **Unproven tests:** Only an owner-approved exception can clear a missing red.
- [ ] **Gate 2 — Verified:** Every item above has evidence.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** Each row is owned by the one task named in its Task cell.
- [ ] **Sweep existing tests:** Preserve existing formal-count, base-only, decision-reader, lock and incremental-baseline tests.
- [ ] **Sweep new tests:** All named task tests exist and pass.
- [ ] **Verify observability:** Captures, formal and diagnostic identity and unknown reasons match the documented contract.
- [ ] **Update documentation:** Complete every Documentation Updates row through its canonical source.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** Every Documentation Updates row matches the implemented behavior.
- [ ] **Docs index accurate:** Existing document rows still identify the canonical topic homes.
- [ ] **Gate 3 — Verified:** Every item above has evidence.

## Verification Plan

### Automated Tests

- [ ] **Targeted Unit and Integration:** Run the exact affected files named by the tasks and existing `junit.test.ts`, `tests-base.test.ts`, `tests.test.ts`, `status.test.ts` and diagnostic decision-reader coverage through the repository runner.
- [ ] **Formal compatibility:** Compare plain-base JSON deeply for representative all/some/none/unknown cases; verify exact ordered cases and original numeric values. Check formal ledger/log/report bytes before and after diagnostics.
- [ ] **Plain-base preservation regression:** Run `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `preserves plain base results when local capture fields are present`; keep its numeric, ordered-case and side-effect assertions. It verifies already-correct behavior and is not a planned red.
- [ ] **Lock-outcome preservation regression:** Run `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `preserves diagnostic lock-wait and could-not-run outcomes` and the existing `diagnostic comparison preserves a verified lock wait without a test verdict`; retain null verdict, original lock outcome and no formal passing row assertions. They verify already-correct behavior and are not planned reds.
- [ ] **Fresh-consumer dogfood:** Rebuild the CLI, run the formal producer followed by two diagnostics in a fresh temporary Git consumer, replace a report with a genuine later generation, and inspect capture identity, raw files, row count and original formal FAIL. Inspect all five approved acceptance cases, not only a successful exit.
- [ ] **Static and distribution:** Run affected static checks, `pnpm build`, the built CLI and the existing install/upgrade/check package path. Keep compiled `dist/` current. Regenerate catalogs and mirrors from canonical sources.
- [ ] **Full local gate:** The workflow's named deepest declared local gate and `bkit check` pass. Keep the FIFO name through exit 75, re-enter within 120 seconds, start below one-minute load 10, and preserve timeouts/assertions. Repeat only a timeout-only red once as v8 permits; report a second failure.
- [ ] **Text ceiling:** If implementation changes workflow or prompt sources, run `pnpm bkit:text:ceiling check`; shrink text or stop on excess. Never raise a ceiling. This plan does not itself edit those sources.
- **Test Synchronization:** No UI E2E or live test applies. Existing test-only sources stay excluded from the production build as the current TypeScript configuration requires.
- **Apply local migrations:** Not applicable; no database or install migration is added.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** Each applicable automated check has its actual result, tested commit and evidence path. These boxes are advisory to the build; required behavior is already in task DONE WHEN fields.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing in the implementation merge or plan approval.

- [ ] Run the original/later-suite scenario and confirm the original suite remains OriginalSuite or unknown while the formal gate remains failed.
- [ ] Run both distinct same-name classes and confirm the file executes once and each case has its own outcome.
- [ ] Run a second checkout-relative diagnostic, then edit a real source file and confirm only the real edit prevents comparison.
- [ ] Remove one captured report or use an older row and confirm the formal count survives with explicit unknown evidence.
- [ ] Omit `--diagnose` and compare the existing base result's numbers and case order.
