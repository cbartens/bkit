# Brief: group 1 — Capture, consume and verify formal gate evidence (tests)

Plan: Trustworthy Gate Evidence Supplemental Implementation Plan

## Why and what

### Context & Goals

This supplemental plan closes the three remaining evidence defects in the held helper-timer build: replacement of a report can change the suite attributed to an earlier run, generated output can appear to be a source edit, and two suites in one file can lose their separate identities. The formal gate remains authoritative. A later diagnostic reports observations about that failure without changing its verdict or claiming machine load caused it.

The plan worktree started from committed local `dev` at `224c20accf62f32de6f867963cce3fba5ce95aa7`, on `feat/1052-gate-evidence-plan`. The held implementation at `23e46b6944b3d46e4e563baeba87108b67c50ca9` is read-only evidence. The plan is delivered locally for the manager to land manually. The owner replaced remote worktree setup and landing; no push, PR, `branches land`, remote-close claim or ref update that simulates publication is authorized. The configured runtime's `runtimeDevPushes: true` records capability, not permission.

The initial host move was refused with `Operation not permitted`; the owner approved one retry through normal host approval, and it succeeded. The destination's starting HEAD and the clean held-build HEAD were verified. The manual preparation ran `direnv allow`, copied existing configured ignored inputs and linked installed dependencies. The pinned worktree's built CLI is used so uncommitted main-checkout engine edits cannot become planning inputs. Setup commit: `fdfea355acb6cd29cf0513f3bdfdb2e3123bcc9d`. Local `dev` subsequently advanced; this plan keeps its pinned base.

### Supplemental repair evidence

This version is `1052-plan-repair-1`, starting at `b05a44589f9d3be37d0e47b4fdf82176bfe55b2f`. It corrects the four findings in `plan-repair-1-input.md` and supersedes the earlier plan's approval for these contracts. The prior closed workflow, canonical plan, reviews and ledgers remain historical inputs; this repair creates no workflow-close event or owner attestation. Its plan verdict describes the edits below, not implementation or fresh independent verification. The original anchor is preserved verbatim; its `baseRef` records the earlier engine stamp, while the actual cut was committed local `dev`.

<!-- prettier-ignore -->
| Finding | Verified evidence | Repair and implementation owner | Required proof |
| --- | --- | --- | --- |
| Preservation fixture ownership and reachability | Neither proposed preservation-test title exists in the held integration file. Its actual `diagnostic comparison preserves a verified lock wait without a test verdict` uses `recordFailedGate`, which appends a synthetic legacy row without capture. | The Task 2 test writer adds the new pinned-baseline compatibility fixture and adapts the actual lock fixture to obtain a bound capture from the real producer, retaining separate legacy-unknown coverage. | Literal numeric/ordered-case assertions, and a runner-entry marker plus unchanged null/lock assertions after evidence is verified. The matrix traces this preservation behavior to Task 2 without claiming a new red. |
| Plain-base nested-report order | Pinned `junit.ts:116–122` flattens recursive enumeration order; held `junit.ts:138` sorts paths first. | Task 2 restores the pre-feature reader contract and adds a new nested-report integration test. | A pre-feature pinned CLI baseline, fixed expected numeric fields and ordered cases, and a fixture whose root/nested order differs from sorted paths. Comparing held output with itself is insufficient. |
| Same journal and normalized log cannot name one of two failures | The held `gateReceipt` searches backward by workflow and normalized log. The preserved generation example used separate journals and paths. | Task 2 collects all candidates within the active workflow boundary and exercises that rule on resume/retry; multiple candidates yield unknown without choosing the newest. | Two real formal failures in one journal with the same normalized log; both outcomes/captures survive and the unchanged CLI returns an ambiguous diagnostic with no attributed case or rerun. |
| A contender can clear another run's output before admission | Held `tests.ts:2849` calls `freshReportDir` before the gate; `runToLog` opens the log with `w` before the wrapped child acquires the tests lock. | Task 1 gives each invocation exclusive execution output paths before initialization and keeps them private through capture and row publication. Shared requested paths are compatibility views of completed captures. | Two overlapping legitimate CLI invocations preserve their own bytes/identities; a contender that gives up with raw exit 75 cannot execute a gate, alter the first capture or append a formal result. |

All four findings require the corrections above; none is accepted or deferred. The parent will record the repair's independent reports, structural result and artifact digests after this version is checked.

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

### Narrative

Two real runs had the same tested commit, log path, failed-file count and displayed test name. The suite differed.

The approved dispatch names the handoff as its acceptance contract. This maps its opening observation to Narrative and its five Expected result cells to Success Criteria without recording a new owner answer.

### Success Criteria

1. The diagnostic identifies the original run and case or reports `unknown`.
2. One file reruns once and both original cases receive the result their identities establish.
3. Recognise genuine output by provenance. A real source edit continues to prevent comparison.
4. Keep the formal failure count, preserve its evidence and express what can be established.
5. Preserve numeric values, case ordering and caller behavior.

### Out of Scope

None. This supplemental scope is the producer evidence, its diagnostic consumer and their tests and documentation. It does not create an exempt deferral for any required acceptance case.

## Where it fits

- Group 1: Capture, consume and verify formal gate evidence — this group
  - TASK 1: Bind every completed local gate to its captured original evidence — open
  - TASK 2: Diagnose captured original case identities without altering plain base comparison — open
  - TASK 3: Prove generated outputs separately from unchanged source — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Bind every completed local gate to its captured original evidence
  - **READ:** `docs/architecture.md`: command, leaf helper and private outbox boundaries.
  - **READ:** `docs/security.md`: path containment, untrusted input and private-file access.
  - **READ:** `docs/testing.md`: local stateful integration and JUnit counting contracts.
  - **READ:** `docs/data-schema.md`: checkout rows and private outbox relationships.
  - **READ:** `docs/observability.md`: correlated results and bounded diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: allocate row/generation identity and exclusive outputs in the local gate caller before initialization; count/seal only those outputs, bind formal row identity including `failedTestsTruncated` in the sealed manifest so over-100-failure captures work while row mutations mismatch, append the row through `appendTestRun`, then publish compatibility views without changing formal fields. Queue-only contenders publish neither views nor a formal row.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: route log/report writes to execution-owned paths before the wrapped child waits; inventory every report and preserve raw occurrences through the existing parser. Do not rely on the child's tests lock to protect parent-side initialization/capture.
  - **UPDATE:** `testRunProblem` in `.bkit/core/engine/ledgers/status.ts`: validate optional local capture references and preserve legacy/CI behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: prove formal-field and capture-failure behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the Task 1 test writer adds a real `tests run` fixture that returns its appended row and validated bound capture, without replacing synthetic `recordFailedGate` legacy fixtures. Add partial-publication and two-process overlap/queue-only cases using explicit synchronization outside the tested source tree.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.test.ts`: cover the additive reference schema.
  - **DONE WHEN:** Genuine local failures count and seal only their exclusive execution outputs through row publication, with `failedTestsTruncated` bound in the sealed manifest's row identity; two overlapping legitimate runs retain separate intact results/captures, a raw-75 queue-only contender changes neither another generation nor formal results, missing/interrupted capture preserves formal fields, no row references partial evidence, a retry uses a fresh generation, and the five named tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `captures the original local gate generation at completion` fails on the row having no bound capture after its report is replaced; variants interrupt a real copy/final publication, preserve the formal result with no partial reference, and require a fresh retry generation.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `isolates two overlapping executed gates sharing requested output paths` fails on the two ordinary CLI invocations clearing or mixing each other's log/report bytes before capture, or either formal row binding the other's cases. Synchronize a first live writer and second admitted writer, then verify each immutable generation and both formal counts.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps a queue-only contender from changing another gate's evidence` fails on a second ordinary CLI invocation truncating/clearing the first writer's bytes before its verified raw-75 give-up, or appending a test-run result despite never executing its gate. Keep the established caller lock-wait exit mapping and verify no contender gate-entry marker.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `preserves the formal result when local evidence capture is unavailable` fails on missing capture behavior not being reported independently of the formal fields.
    - `.bkit/core/engine/ledgers/status.test.ts` `validates optional local evidence references without rejecting older rows` fails on malformed evidence references being accepted.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Diagnose captured original case identities without altering plain base comparison
  - **READ:** `docs/security.md`: report content and runner paths are untrusted data.
  - **READ:** `docs/testing.md`: JUnit identity and real temporary checkout fixtures.
  - **READ:** `docs/data-schema.md`: formal rows and local capture references.
  - **READ:** `docs/observability.md`: formal counts and separately attributed observations.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: reconcile the diagnostic, require one formal candidate under existing journal/workflow/active-run-boundary/normalized-log inputs, and return unknown without a runner or attributed count/cases for competing candidates, including after resume/retry. Read a bound capture only after unambiguous selection, verifying manifest row identity including `failedTestsTruncated` (treating omitted local `source` as `local`) so mutating `failedTestsTruncated` on `status.jsonl` stays unknown while genuine over-100-failure captures remain comparable; preserve both formal outcomes and existing lock classification.
  - **UPDATE:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts`: restore pinned recursive enumeration/flattening for the public plain-base reader; keep capture inventory ordering separate from that contract.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: prove conservative one-to-one multiset matching.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the Task 2 test writer adds all seven named tests, including the new pinned nested-report fixture, two genuine failed producer calls in one journal using the same normalized log, and the resume/retry scenario before candidate-selection code changes. Keep existing all/some/none/unknown base assertions and use Task 1's real capture fixture for diagnosis; the proposed compatibility title did not previously exist.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: in the Task 2 code step (outside the `TEST FIRST` lock, under `Tests move with code`), adapt the actual existing `diagnostic comparison preserves a verified lock wait without a test verdict` (line 734) to obtain and validate a bound capture before diagnosis with the lock-status runner configured before the producer snapshot, prove runner entry via a marker outside tested source, assert null verdict, exit 75/`gave-up` and no formal passing row, and add refusal variants with existing status mapping; also reconcile the 8 other held `recordFailedGate` tests expecting `PASS` or runner entry (lines 455, 489, 527, 578, 605, 675, 697, 718) to use real producer-bound captures while retaining `recordFailedGate` only in separate legacy-unknown cases asserting no runner entry, reconcile the 2 held `recordedPair()` tests asserting superseded shared-report replacement/mutation or same-journal/same-log behavior (lines 333, 384), and keep line 440's `failedTestsTruncated = true` row-mutation unknown check green. These preservation and reconciliation updates require no new red or exception; the proposed `preserves diagnostic lock-wait and could-not-run outcomes` title did not exist and is not an existing test to run.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: in the Task 2 code step (outside the `TEST FIRST` lock), reconcile existing `a passing diagnostic leaves the original gate failed and its counts unchanged` (line 118) to use a real producer-bound capture rather than a synthetic legacy row so diagnostic `PASS` still verifies the unchanged formal `FAIL` row and counts.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Unambiguous replacement retains OriginalSuite or unknown; two distinct classes get proven outcomes from one file run; incomplete/legacy evidence and `failedTestsTruncated` row tamper report unknown while genuine over-100-failure captures remain comparable and the selected formal denominator is preserved; same-journal same-path failures yield unknown with no selected count/cases/rerun and both rows intact, including after resume/retry; plain-base numeric fields and full nested-report case order match the pre-feature pinned oracle. All seven named red-first tests, the adapted bound-capture lock/refusal preservation fixtures, and the reconciled existing held tests in `tests-base.integration.test.ts` and `tests.test.ts` pass; legacy fixtures remain unknown without runner entry, and lock outcomes have no diagnostic test verdict or formal passing row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `does not attribute a later report generation to the original suite` fails on a LaterSuite pass satisfying the original OriginalSuite failure.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `compares distinct classes in one file with one runner invocation` fails on distinct original classes being left ambiguous despite two uniquely matching observations.
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `requires one proven observation for each original occurrence` fails on one pass being reused or missing identity being guessed.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps formal counts when original evidence is incomplete or legacy` fails on available reports replacing the formal denominator or supplying an unproved original suite.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `preserves pinned plain base numbers and nested-report case order` fails on held lexical report sorting changing the pinned recursive case-array order. The root `z-root.xml` contains `root failure` in `tests/root.test.ts`, which fails at base; `a-nested/child.xml` contains `nested failure` in `tests/nested.test.ts`, which passes at base. Record the pre-feature pinned CLI result and assert `verdict: some`, `failing: 2`, `baseRed: 1`, `branch: 1`, `undetermined: 0`, and exactly `cases: [{name: "root failure", file: "tests/root.test.ts", atBase: "red"}, {name: "nested failure", file: "tests/nested.test.ts", atBase: "pass"}]`. Include optional capture fields and omit `--diagnose`; retain representative all/some/none/unknown and side-effect assertions. Expected output must not be computed with the held/new reader.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `returns unknown for two formal failures sharing one journal and normalized log` fails on the latest matching row lending its suite, denominator or rerun to an ambiguous request. Produce both failures in one journal/active boundary with the same normalized requested log and identical displayed names, preserve both row/capture digests, invoke the unchanged CLI and assert unknown/unverified with null selected count, empty original cases/files and no runner entry.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps gate generations separate across resume and reused log retries` fails on a row outside the active workflow boundary supplying its capture, or the newest of competing same-path rows being selected after resume. Include one unambiguous current candidate plus a prior closed-run row, then two current same-path failures; verify selection only in the first case and no runner/attribution in the second. Record this test's red together with the other candidate-selection tests before Task 2 implementation.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Prove generated outputs separately from unchanged source
  - **READ:** `docs/security.md`: canonical containment, safe file types and input validation.
  - **READ:** `docs/architecture.md`: private outbox ownership.
  - **READ:** `docs/testing.md`: Git snapshot and complete report fixtures.
  - **READ:** `docs/observability.md`: source verification and evidence correlation.
  - **READ:** `docs/deployments.md`: compiled output in the same implementation commit.
  - **READ:** `.bkit/core/.bkit/workflows.md`: current test-run, resume and retry contracts.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: record exact preimage/postimage provenance for command-owned formal outputs.
  - **READ:** `changedBetween` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: compare against the original tested snapshot without altering `BOOKKEEPING_PATHS` (`^docs/plans/`, `^docs/audits/`, ledger/roadmap/lock paths) or incremental scope behavior.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: validate command-owned formal outputs (including `--artifact` paths under `docs/plans/` or other `BOOKKEEPING_PATHS` filtered out by `changedBetween`) and prior diagnostic `--out` paths directly against their recorded provenance, containment, regular non-executable type and digest without altering `changedBetween`, and repeat source/evidence checks after comparison.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: exercise passing-only XML, custom log suffix, repeated `--out`, real edits, unsafe files and mid-run mutation, keeping Task 3's checkout-relative `--log`, report and `--out` fixtures outside `BOOKKEEPING_PATHS` (for example under `evidence/...`, not `docs/plans/...`) so `changedBetween` exercises them while also verifying that a tampered `--artifact` under `docs/plans/...` prevents unchanged-source verification; in the Task 3 code step (outside the `TEST FIRST` lock), reconcile existing `keeps a source file selected as the raw log in the checkout comparison` (line 415) so `evidence/new-source.mjs` exists in the tested snapshot before the gate overwrites it.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the completed producer/consumer capture, ambiguity, resume and conservative diagnostic contract.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate tests command output documentation from its engine schema.
  - **UPDATE:** `docs/data-schema.md`: document capture and diagnostic receipt fields.
  - **UPDATE:** `docs/observability.md`: document correlation, formal counts, explicit unknown and output provenance.
  - **UPDATE:** `docs/testing.md`: document pinned order, real capture/lock fixtures, overlapping invocations and the acceptance regressions.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All genuine inventoried outputs remain comparable on unchanged source, a second diagnostic recognizes only its proven previous output, and any real source/unsafe-file/evidence mutation (including a tampered `--artifact` under `docs/plans/` and overwriting a pre-existing source file named as `--log`) prevents diagnostic PASS without altering `changedBetween` incremental scope; the four named tests, the reconciled held test at line 415 and earlier task regressions pass, affected docs describe the complete corrected contract, and the built CLI executes the full acceptance set in a fresh scratch consumer with compiled output current.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes passing reports and custom logs by captured provenance` fails on an unchanged checkout being classified changed because of a passing-only XML or gate.txt.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes an unchanged prior diagnostic output on the next invocation` fails on the first diagnostic output preventing a second unchanged-source comparison.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims` fails on a tracked collision, edited output, symlink or real source edit being exempted as generated data.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `invalidates passing observations when source or capture changes during comparison` fails on a provisional PASS surviving an observed change.

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A formal gate captures an immutable report generation with its tested snapshot and full failure identities; interrupted publication preserves its formal result and a retry uses a new generation. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| Two overlapping legitimate gates sharing requested output paths retain separate executed results, private bytes and capture identities. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| A queue-only contender cannot clear another gate's output or append a formal result. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| Missing or malformed capture never changes the formal verdict, count or legacy display names. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
| Local evidence references validate their version, identity and digest while older local and CI rows keep their existing validation. | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 1 |
| A replaced report cannot turn OriginalSuite into LaterSuite for an earlier gate. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Two classes with the same file and display name rerun one file once and receive separate proven outcomes. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Duplicate complete identities and missing identity fields cannot reuse one passing observation for two failures. | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 2 |
| Missing, truncated, unreadable, mismatched or legacy evidence preserves the formal failure count and reports unknown evidence. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Plain base numeric fields and the full ordered case array match the pinned pre-feature contract for nested reports. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Two genuine failed gates in one journal sharing a normalized log yield ambiguous unknown evidence without selecting a row or rerunning. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| Passing-only XML and a custom log extension are recognized through exact captured output provenance. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A second diagnostic accepts its unchanged checkout-relative output only with the first diagnostic's valid provenance. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| Source edits, tracked output collisions, symlinks and modified generated bytes prevent unchanged-source verification. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| A source or evidence mutation during comparison invalidates a provisional passing diagnostic. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 3 |
| Resume and retry select a capture only when one formal candidate is established by the existing active-run boundary and CLI inputs; repeated same-path candidates remain ambiguous. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |
| A verified bound capture reaches the diagnostic runner and preserves lock-wait/refusal null verdicts, lock outcomes and absence of a formal passing row; synthetic legacy evidence remains unknown without runner entry. Preservation coverage, not a required new red. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 2 |

## Deviations

Implement supplemental plan docs/plans/202611/1052-gate-evidence-plan-plan.md on top of the held build in .worktrees/1052-helper-timers-build (publish=false).

Recorded product decisions:
- Diagnostic success never clears a formal failure or proves its cause. Missing or ambiguous evidence reports unknown.
- 1052-local-gate-evidence-bound-at-completion (in docs/decisions.jsonl).

Reconciliation notes (under Tests move with code):
- Note 1: Reconcile the 12 existing held tests outside this plan's TEST FIRST lock: 8 other recordFailedGate tests in tests-base.integration.test.ts (lines 455, 489, 527, 578, 605, 675, 697, 718) + tests.test.ts:118 expecting PASS/runner entry on synthetic legacy rows; 3 recordedPair() tests in tests-base.integration.test.ts asserting superseded held behavior (lines 333, 384, 415); plus line 440 (failedTestsTruncated=true mutation — bind failedTestsTruncated in the manifest row-identity check so tamper stays unknown while real >100-failure captures work).
- Note 2: dev's changedBetween in tests-changed.ts filters BOOKKEEPING_PATHS (^docs/plans/). Keep Task 3 checkout-relative output fixtures outside BOOKKEEPING_PATHS (e.g. evidence/...) and verify whether tampered --artifact` paths under `docs/plans/` need explicit check beyond `changedBetween` without altering incremental scope.
