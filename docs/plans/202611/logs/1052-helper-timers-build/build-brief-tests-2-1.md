# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Capture, consume and verify formal gate evidence — done
  - TASK 1: Bind every completed local gate to its captured original evidence — done
  - TASK 2: Diagnose captured original case identities without altering plain base comparison — done
  - TASK 3: Prove generated outputs separately from unchanged source — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: Concurrent lock release in `withStatusAppendLock` throws uncaught `ENOENT` and a 5s lock timeout silently writes `status.jsonl` unlocked — open
  - TASK 5: Concurrent `tests run` completions race inside unlocked `freshReportDir(log)` and report another run's `logBytes` via `fs.statSync(log)` — open
  - TASK 6: Symlinked `--log`, `--artifact`, or clamp-log targets let an untrusted branch overwrite arbitrary host files during `tests run` compatibility and artifact publication — open
  - TASK 7: Diagnostic `sameCase` matches an original failure with missing `classname` (`null`) against any single named rerun class and reports `PASS` — open
  - TASK 8: Removing a prior checkout-relative diagnostic `--out` file permanently forces `sourceStatus: "changed"` on an unchanged checkout — open
- Group 3: Challenge round 1 findings — next
  - TASK 9: Invoking `tests base --diagnose` through a symlinked checkout path fails to exempt `statusPath` and mismatches `manifest.row.resolvedLog` — open
  - TASK 10: `tests progress --checkout` compares a raw resolved path against `bkit-machine-lock.sh`'s canonical toplevel, charging verified waits on symlinked checkouts — open
  - TASK 11: Symlinked subdirectories and XML files inside report folders let `inventoryJunitReports` and `readFailureReports` read and copy arbitrary external `.xml` files — open
  - TASK 12: `checkoutRelPath` lexical fast-path bypasses canonical path containment for symlinked directories inside the checkout — open
  - TASK 13: `tests base --out` follows a pre-existing symlink (or symlinked checkout directory) to overwrite arbitrary target files even after detecting `sourceStatus: "changed"` — open

## The work

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Concurrent lock release in `withStatusAppendLock` throws uncaught `ENOENT` and a 5s lock timeout silently writes `status.jsonl` unlocked
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:315` · **Round:** 1
  - **DONE WHEN:** `withStatusAppendLock` in `.bkit/core/engine/commands/workflow/tests.ts` tolerates `ENOENT` when a competing holder releases `${statusFile}.bkit-lock` between `statSync`/`existsSync` and `readFileSync`, identifies its own lock token before deleting on release or stale-PID reclaim, and fails closed instead of running `fn()` unlocked when the wait deadline expires while a live holder owns the lock (matching the fail-closed lock contract in `.bkit/core/engine/ledgers/status.ts`, `docs/data-schema.md` § Checkout records, and `docs/testing.md` § Test data).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `retries status append lock when a competing holder releases between stat and read` fails on `tests run` crashing with an uncaught `ENOENT` at `fs.readFileSync(lockPath, "utf8")` when `${status}.bkit-lock` disappears between `existsSync` and `readFileSync`, losing the formal `test-run` row and bound capture.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `refuses to append a test-run row unlocked when the status lock stays held past timeout` fails on `withStatusAppendLock` exiting its wait loop with `acquired = false` and still executing `fn()` unlocked to append a `test-run` row while a live process holds `${status}.bkit-lock`.
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Concurrent `tests run` completions race inside unlocked `freshReportDir(log)` and report another run's `logBytes` via `fs.statSync(log)`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3274` · **Round:** 1
  - **DONE WHEN:** Compatibility-view publication in `.bkit/core/engine/commands/workflow/tests.ts` publishes `{log}` and `{log}.reports/` atomically (staging and swapping under serialization per `{log}` target so concurrent completions never crash with `ENOENT` or mix reports from two generations) and emits `logBytes: execLogBuf.byteLength` rather than re-statting the shared `{log}` path (matching `docs/data-schema.md` § Private outbox records, `.bkit/core/.bkit/workflows.md` § Failure count from JUnit reports, and `docs/testing.md` § Test data).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `reports its own execution logBytes even when a concurrent run replaces the shared compatibility log` fails on `tests run` emitting a competing writer's byte length from `fs.statSync(log).size` instead of `execLogBuf.byteLength` when `{log}` is overwritten before `ctx.emit`.
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `publishes compatibility reports atomically without mixing or crashing on a concurrent clear` fails on a competing write/clear to `{log}.reports` mid-publication causing `tests run` to throw `ENOENT` or leave `{log}.reports` containing files mixed from two runs.
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Symlinked `--log`, `--artifact`, or clamp-log targets let an untrusted branch overwrite arbitrary host files during `tests run` compatibility and artifact publication
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3273` · **Round:** 1
  - **DONE WHEN:** Before publishing `log`, `${log}.reports`, `artifactFull`, and `clampLog` in `.bkit/core/engine/commands/workflow/tests.ts`, reject any target whose leaf is a symlink or non-regular file (`fs.lstatSync`) or whose checkout-relative path traverses a symlinked ancestor directory inside `top` (canonical path differs from `path.join(fs.realpathSync(top), ...rel.split("/"))`), leaving external and tracked symlink targets untouched while preserving OS-level symlinks above `top` and legitimate outbox paths (per `docs/security.md` § Trust boundaries and § Input validation), and rebuild `dist/commands/workflow/tests.js` to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `refuses to overwrite symlink targets at log or artifact paths during tests run` fails on `bkit tests run` following pre-existing symlinks at `--log` and `--artifact` (including under `docs/plans/`) and overwriting files outside the checkout.
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Diagnostic `sameCase` matches an original failure with missing `classname` (`null`) against any single named rerun class and reports `PASS`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:803` · **Round:** 1
  - **DONE WHEN:** `sameCase` in `.bkit/core/engine/commands/workflow/tests-base.ts` requires `candidate.classname === original.classname` so an original failure missing `classname` (`null`) stays `unknown` when the rerun reports a named class (while still matching when both omit `classname`), matching `docs/testing.md` § Test data and `docs/observability.md` § Correlation.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `does not match an original failure missing classname to a named rerun class` fails on `tests base --diagnose` returning `verdict: "PASS"` instead of `"unknown"` when a captured failure omits `classname` and the rerun emits a single passing case with `classname="OtherSuite"`.
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Removing a prior checkout-relative diagnostic `--out` file permanently forces `sourceStatus: "changed"` on an unchanged checkout
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:732` · **Round:** 1
  - **DONE WHEN:** `evaluateSource` in `.bkit/core/engine/commands/workflow/tests-base.ts` treats a prior diagnostic `--out` receipt whose `preExisted` is `false` (confirmed absent in `sourceCommit`) as clean when that file no longer exists on disk (`fs.lstatSync` is `undefined`), while still rejecting any modified, executable, or symlinked file that remains present at that path (matching `docs/data-schema.md` § Private outbox records and `docs/observability.md` § Correlation).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `keeps source verified after a prior checkout-relative diagnostic output is removed` fails on `tests base --diagnose` returning `sourceStatus: "changed"` and `verdict: "unknown"` after deleting a previously recorded checkout-relative `--out` file from an otherwise unchanged checkout.
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A formal gate captures an immutable report generation with its tested snapshot and full failure identities; interrupted publication preserves its formal result and a retry uses a new generation. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| Two overlapping legitimate gates sharing requested output paths retain separate executed results, private bytes and capture identities. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| A queue-only contender cannot clear another gate's output or append a formal result. | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 1 |
| Missing or malformed capture never changes the formal verdict, count or legacy display names. | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 1 |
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
| retries status append lock when a competing holder releases between stat and read | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| refuses to append a test-run row unlocked when the status lock stays held past timeout | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 4 |
| reports its own execution logBytes even when a concurrent run replaces the shared compatibility log | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| publishes compatibility reports atomically without mixing or crashing on a concurrent clear | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 5 |
| refuses to overwrite symlink targets at log or artifact paths during tests run | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 6 |
| does not match an original failure missing classname to a named rerun class | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 7 |
| keeps source verified after a prior checkout-relative diagnostic output is removed | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 8 |
| verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 9 |
| refuses to overwrite a symlink target at --out | Integration | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | 13 |

## Deviations

Implement supplemental plan docs/plans/202611/1052-gate-evidence-plan-plan.md on top of the held build in .worktrees/1052-helper-timers-build (publish=false).

Recorded product decisions:
- Diagnostic success never clears a formal failure or proves its cause. Missing or ambiguous evidence reports unknown.
- 1052-local-gate-evidence-bound-at-completion (in docs/decisions.jsonl).

Reconciliation notes (under Tests move with code):
- Note 1: Reconcile the 12 existing held tests outside this plan's TEST FIRST lock: 8 other recordFailedGate tests in tests-base.integration.test.ts (lines 455, 489, 527, 578, 605, 675, 697, 718) + tests.test.ts:118 expecting PASS/runner entry on synthetic legacy rows; 3 recordedPair() tests in tests-base.integration.test.ts asserting superseded held behavior (lines 333, 384, 415); plus line 440 (failedTestsTruncated=true mutation — bind failedTestsTruncated in the manifest row-identity check so tamper stays unknown while real >100-failure captures work).
- Note 2: dev's changedBetween in tests-changed.ts filters BOOKKEEPING_PATHS (^docs/plans/). Keep Task 3 checkout-relative output fixtures outside BOOKKEEPING_PATHS (e.g. evidence/...) and verify whether tampered --artifact` paths under `docs/plans/` need explicit check beyond `changedBetween` without altering incremental scope.
