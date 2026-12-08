## Session Prompt — this run's, newer than everything below

/bkit-build #1052 feat/1052-helper-timers-build publish=false — implement supplemental plan docs/plans/202611/1052-gate-evidence-plan-plan.md on top of the held build in .worktrees/1052-helper-timers-build.

Recorded product decisions:
- Diagnostic success never clears a formal failure or proves its cause. Missing or ambiguous evidence reports unknown.
- 1052-local-gate-evidence-bound-at-completion (in docs/decisions.jsonl).

Reconciliation notes (under Tests move with code):
- Note 1: Reconcile the 12 existing held tests outside this plan's TEST FIRST lock: 8 other recordFailedGate tests in tests-base.integration.test.ts (lines 455, 489, 527, 578, 605, 675, 697, 718) + tests.test.ts:118 expecting PASS/runner entry on synthetic legacy rows; 3 recordedPair() tests in tests-base.integration.test.ts asserting superseded held behavior (lines 333, 384, 415); plus line 440 (failedTestsTruncated=true mutation — bind failedTestsTruncated in the manifest row-identity check so tamper stays unknown while real >100-failure captures work).
- Note 2: dev's changedBetween in tests-changed.ts filters BOOKKEEPING_PATHS (^docs/plans/). Keep Task 3 checkout-relative output fixtures outside BOOKKEEPING_PATHS (e.g. evidence/...) and verify whether tampered --artifact paths under docs/plans/ need explicit check beyond changedBetween without altering incremental scope.

## Issue description — oldest

### Failing test or CI run

No failing test or CI run is identified separately. See **What happened** for the original evidence.

### What happened

With two or three builds running on one machine, steps fail or stall because of the machine's load, not because of the code under build. Five cases were seen while landing v6.3 issues, four of them with a row in `.bkit/friction.jsonl`:

<!-- prettier-ignore -->
| # | Run | Key | What went wrong |
| --- | --- | --- | --- |
| 1 | `1030-later-scope-passing` | `plan-tasks-gate-wait/build-plan-tasks` | The code agent finished its task in minutes, then waited on `bkit tests changed --fallback=bkit:gate:static` behind the machine-wide tests lock at load 15-26. Its log still read `Verdict: PENDING` when the 20-minute fallback timer fired, so it was stopped and the step run again. |
| 2 | `1039-ledger-query-status` | `plan-tasks-gate-wait/build-plan-tasks` | The code agent wrote `Verdict: PASS`, then stayed alive on a second `bkit:gate:changed` run for 30 minutes at load 23-34. |
| 3 | `1018-subagent-commits-makes` | `helper-overrun-under-load/build-plan-gaps-remediate` | The fix agent hit the 20-minute fallback timer twice at load 36-41. The first run had made the fix but not written its report. |
| 4 | `1018-subagent-commits-makes` | `holistic-gate-red-on-load/build-holistic-gate` | At load ~45 the gate took 31 minutes and failed two tests in files the branch does not touch: `locks.test.ts` "serializes publication for one target and invocation" (`timeoutMs: 30`) and `tracker.test.ts` "logs cache receipt lock and reconciliation problems". Both passed once the load fell to 5.48. |
| 5 | `1035-ledger-commit-outbox` | (no row; reported by the build session, group 1) | Five gate failures at load ~45 that passed on a re-run. |

### What should happen

- Time a subagent spends waiting for the tests lock does not count against its fallback timer.
- A subagent that has written its verdict does not start another gate run.
- A gate that goes red only under load is told apart from a gate that is red because of the diff.

### How bad

Medium. Nothing wrong is landed, but each event costs 20 to 30 minutes and an orchestrator turn, and row 4 is a red gate that an unattended run would take as a real failure and spend a fix round or a Failure Path on.

### Possible fix

Reproduce each row first; drop any that does not reproduce.

- Rows 1 and 3: start the fallback timer from the agent's last log write, or have `bkit tests changed` print a "waiting on the tests lock" line the orchestrator can read as progress.
- Row 2: find where the code agent's prompt lets it run the changed-files gate a second time after its verdict, and remove that.
- Row 4: raise or remove the 30 ms timeout in the `locks.test.ts` case, and find why the `tracker.test.ts` case depends on load.
- Rows 4 and 5: on a red gate, re-run only the failed test files once before the gate is reported red, and say so in the gate's output.

### Removes

The orchestrator's hand recovery in each row (stop the agent, stop its leftover gate processes, run the step again). Possibly the 20-minute fallback timer's fixed start point.

### Steps to reproduce

Use the conditions and observations in **What happened**. No separate reproduction sequence was recorded.

## Issue comment — posted 2026-11-19T05:35:40.000Z

Three more cases for this issue, all from the build of "A takeover task whose tests are recorded blocks a second takeover" (https://github.com/cbartens/bkit/issues/1064) on 2026-11-19, while two other builds ran their gates on the same machine (load average 15 to 40). The change under build did not touch any of the failing code.

<!-- prettier-ignore -->
| # | Key | What went wrong |
| --- | --- | --- |
| 6 | `.bkit/friction.jsonl` `holistic-gate-pnpm-pack-flake/build-holistic-gate`; `docs/failures.jsonl` `release-workflow-published-tarball-pnpm-pack-fails-under-parallel-gates` | Holistic gate attempt 1 failed one suite: `release-workflow.integration.test.ts`, "published tarball excludes test sources (BAR-138, real pnpm pack inspection)", `Command failed: pnpm pack --dry-run --json` in `beforeAll`. 104 of 105 test files passed. The same pack run alone exited 0 in 1.2 s. |
| 7 | `docs/failures.jsonl` `test-file-script-corepack-could-not-fetch-pnpm-under-parallel-gates` | 16 tests of `test-file-script.integration.test.ts` failed because corepack could not fetch pnpm. The file alone passed 17 of 17. |
| 8 | (no row) | The holistic fix agent, given a red gate it could not trace to the diff, ran the whole gate itself twice to confirm that, under the same load. Row 7 is from its first run. |

What this adds to "What should happen":

- The tests lock gives out several slots by design, so two builds can run their gates at once. Rows 6 and 7 are failures of single tests under that, not a broken lock.
- Row 8 is row 2's problem in a second agent: a fix agent that finds nothing to fix should say so and stop, and leave the gate re-run to the workflow.

What the run did, as the workflow has it today: the pause was answered with Stop, the lock released and the run resumed, so only the gate ran again (`bkit-build.md` § Resume, "Gate rerun"). The gate passed with no file change. The run then still ended as failed, which is its own issue: "A gate re-run after a no-change fix round leaves the summary FAIL" (https://github.com/cbartens/bkit/issues/1065).

## Issue comment — posted 2026-11-19T07:58:37.000Z

Two more cases for this issue, both from 2026-11-19 while three builds ran on the same machine (load average 12 to 21). Neither change touched the failing code. Both tests assert a fixed wall-clock limit, so the load alone fails them.

<!-- prettier-ignore -->
| # | Key | What went wrong |
| --- | --- | --- |
| 9 | `docs/failures.jsonl` `tracker-test-comment-budget-flaky-under-machine-load` | Holistic gate attempt 1 of the build of "Host-made worktrees: gaps left after setup adopts them" (https://github.com/cbartens/bkit/issues/1050) failed 1 of 5958 tests: `.bkit/core/engine/commands/workflow/tracker.test.ts`, "bounded nonfatal publication > reserves new comment opportunity within total delivery budget", `expected 2106.32 to be less than 1500`. The build session ran the same gate again with no file change and it passed. |
| 10 | `docs/failures.jsonl` `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` | A push of `dev` was refused by the pre-push hook. Its integration tier failed 1 of 64 files: `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts:464`, "taking the tests lock while holding another named lock is refused, naming the lock order", `expected 2794 to be less than 2000`. The two assertions on the refusal message passed. The same push passed the unit tier (183 files). |

What this adds:

- The pre-push hook is hit as well as the build gates. A push that carries several landed changes is refused for a test none of them touches, and the only route today is to wait for a quiet machine and push again.
- Possible fix for both rows: assert the behaviour, not the clock. Row 10's test wants to prove the refusal returns without waiting for the lock; it can assert that no wait line was printed. Row 9's test can run on fake timers. The four sibling tests in `machine-lock.integration.test.ts` that end in `expect(result.ms).toBeLessThan(2000)` share the limit.

## Issue comment — posted 2026-11-24T07:48:24.000Z

2026-11-24 · Tracker organisation

Filed [#1052 — Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) as a **Bug** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:52.000Z

2026-11-25 · Aligned this description with the bug report headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-11-25T10:08:20.000Z

### Additional v6.3 observations from Codex Desktop

Two active builds show why the manager needs to distinguish a waiting runner, a failed assertion, and a failed timing bound.

- [Plan review 2 can use all 100 turns before it writes its result](https://github.com/cbartens/bkit/issues/1054) passed its first implementation gate. After a separately reviewed workflow fix, a whole-feature gate had one failure: `reserves new comment opportunity within total delivery budget` at `tracker.test.ts:722`. Its 200 ms publication returned `done: false`. The test and implementation match the feature base. The existing failure ledger key is `tracker-new-comment-budget-shell-observation-flake`.
- [Shell cancellation test intermittently misses worker cleanup](https://github.com/cbartens/bkit/issues/1103) passed all 68 wrapper tests, all 107 tracker tests and all 39 authoring-audit tests in its Step 10 gate. The sole failure was a Cursor cold-start measurement of 1,062 ms against the existing 1,000 ms bound. The gate had started at one-minute load 4.770. That start reading does not establish the cause of the later measurement.
- [Finish derived-artifact cleanup after placeholder scanning](https://github.com/cbartens/bkit/issues/1056) encountered an outer test-lock exit 75 before `pnpm bkit:generate` had started. Later the exact generation command ran and passed all 290 renderer tests. The absence of a test result while waiting was observable separately from a completed failing test.

The manager preserved the original outcomes and kept the timing bounds. The two affected builds have separate quiet retry windows. These observations supplement the existing issue’s examples.

## Issue comment — posted 2026-11-27T03:52:47.000Z

Independent review returned the held build to **In progress**. The full gate passed 8,820 unit tests and 2,544 integration tests, with three unit tests skipped. The final planned-test check passed all 20 cases. Those results belong to `70a8500d15fa56cd1454841ccdb7b05949ed4bf8`.

Three fixes remain before landing. One passing case could satisfy two distinct original failures with the same name and class. A diagnostic could compare a changed checkout with the original failure and call it unchanged. The generator also takes the test lock under a different name from the helper whose wait is being measured.

The original build worker is fixing these findings and reconciling the missing call evidence in the closing audit. The revised commit will receive a fresh review.

## Issue comment — posted 2026-11-27T04:57:53.000Z

The revised candidate `e3c00b1fd6a8688b16db2fea436860091373533a` passed an offline install from its packed tarball, followed by `bkit install`, `bkit upgrade` and `bkit check` in an empty project. Both helper prompts rendered correctly on all five hosts.

Fresh independent review found one HIGH and two MEDIUM findings. When one of two original failure reports was unavailable, the diagnostic counted only the surviving failure and could return `PASS`. A gate could also count its own new output files as source edits, and a valid older local receipt could lose its tested snapshot. The worker is repairing all three. The existing generator queue and identity checks passed.

## Issue comment — posted 2026-11-27T05:31:08.000Z

Independent review of `23e46b694` found a HIGH issue in the optional diagnostic. Two genuine runs shared a test name and file but had different suites. Reading the later report could produce a diagnostic `PASS` for the wrong suite. The original gate still recorded `FAIL`. The reviewer also found two MEDIUM issues with identifying generated output files and distinguishing two suites in the same file. The packed install, upgrade and check passed. The build is back in progress while the writer checks whether the original gate already saves enough information to make the comparison reliable. Landing is on hold.

## Issue comment — posted 2026-11-27T06:09:33.000Z

The writer confirmed that the two original runs saved the same commit, failure count, display name and log path. The differing suite appears only in the report that the later run can replace. The manager has routed this to **plan, then build**. The plan needs to specify how the gate records its reports at completion, how a later comparison identifies the original cases, and what happens when an older run lacks that evidence. The three findings remain open. The plan starts after its required `dev` baseline is published.

## Issue comment — posted 2026-11-27T06:46:28.000Z

The owner directed the plan to start from committed local `dev` and keep the result local. The new linked checkout is pinned at `224c20acc`, and the existing build remains at `23e46b694`. The host refused the move into the repository’s plan-worktree folder. The plan worker stopped before writing a plan and is waiting for approval of that move. Its report is available in the original chat, as the owner requested.

## Issue comment — posted 2026-11-27T06:58:00.000Z

The owner approved the exact worktree move. The original plan worker moved the linked checkout into the repository and attached `feat/1052-gate-evidence-plan`. The manager verified its starting commit, `224c20acc`, from committed local `dev`. The held build remains at `23e46b694`. Planning has resumed locally. The next deliverable is the independently reviewed plan for matching a rerun to the original gate evidence.

## Issue comment — posted 2026-11-27T07:28:54.000Z

The supplemental plan closed locally at `b05a44589` from the owner-approved `dev` base `224c20acc`. Its structural check passed with four tasks and twelve planned tests. An independent review then checked the plan against the held build and found four corrections before implementation:

- Two failures can reuse the same journal and log path. The diagnostic needs to identify the intended run or report `unknown`.
- Two overlapping local commands can share output before either has secured its test slot. The first run’s evidence needs protection from the first write through capture.
- The held reader sorts nested report paths. The pre-feature reader used filesystem enumeration order. The plan needs a compatibility check with the original expected order and numeric values.
- Two tests listed as existing need to be written. The existing lock-wait fixture also needs a captured gate so it reaches the runner and exercises the intended assertions.

The original planner is correcting all four. The delivery remains open. The plan and held build are both local, and neither has landed on `dev`.

## Issue comment — posted 2026-11-27T07:56:34.000Z

The planner revised all four findings in `7e08cf60f`. The handoff at `f6548ea8a` adds the repair receipt. The plan now has three tasks and sixteen planned tests. Its checks and internal rechecks passed. A separate probe reproduced the ordering difference: both readers found two failures, but only the pre-feature reader put the root report first.

The fresh outside reviewer verified the fixed plan identity. Its shared-queue request then exited 73 before the independent check ran. That review remains open pending approval to retry the same command, and the held build awaits the reviewed plan. The work is local.

## Issue comment — posted 2026-12-01T02:23:37.000Z

2026-12-01 · Fresh independent review of the repaired supplemental gate-evidence plan (`224c20acc..f6548ea8a`) passed (0 CRITICAL, 0 HIGH, 2 non-blocking build-reconciliation notes handed to the resumed build). Landed `docs/plans/202611/1052-gate-evidence-plan-plan.md` locally on `dev` at `037758d32` (not pushed). Held build `23e46b694` is queued to resume on the next open test slot.

## Plan — docs/plans/202611/1052-gate-evidence-plan-plan.md — last committed 2026-12-01T02:23:03.000Z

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

**Setup:** A build manager has two genuine failed gate runs in the same workflow journal, using the same normalized log path and tested commit. Their displayed case is `widget.test.js > displays value`; the original XML records `OriginalSuite`, and the later XML records `LaterSuite`.

**Steps:**

1. Each gate records its own formal failure and immutable captured generation. The later gate publishes a compatibility report for `LaterSuite` at the shared requested location.
2. The manager invokes the existing optional diagnostic with that journal, workflow and log path. The CLI has no selector that distinguishes the two formal rows.
3. The diagnostic finds both candidates and reports unknown without rerunning a file or attributing either suite to the request.

**Outcome:** Both formal `FAIL` rows, counts and captures survive. The diagnostic does not choose the newest row, invent a combined count or report a pass for the earlier failure. A separately unambiguous one-row fixture still proves that replacing a report cannot change its captured `OriginalSuite` identity.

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
| Two formal rows in the same active workflow boundary share one normalized log path. | The existing CLI cannot identify one row; report ambiguous unknown evidence, run no file and preserve every formal row and capture. |
| Two legitimate local invocations overlap while requesting the same log and report paths. | Initialize and write each invocation's exclusive paths only; derive counts/captures from those paths, then publish compatibility views from completed captures. Neither run can clear or mix the other's evidence. |
| A second ordinary invocation gives up on the tests lock with raw exit 75 while the first is still writing reports. | The contender's private waiting output cannot modify the first run's bytes. It executes no gate and appends no formal test-run result; the caller retains the existing lock-wait mapping. |
| A root report and nested report have different recursive and lexical orders. | Plain base preserves the pre-feature pinned numeric values and exact recursive case-array order. |

### Derived Test Matrix

`Unit` covers identity and schema rules. `Integration` reaches the real temporary Git checkout, CLI, captured files and declared one-file runner. The fixtures are offline and do not claim an external service boundary.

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

The Task 2 nested-report test is new and exposes the held ordering regression. Other plain-base values remain explicit compatibility assertions. Task 2 also owns the resume/retry scenario at the same red-first stage as candidate-selection changes, and its test writer adapts the actual existing lock test to a real bound capture with refusal variants. Unchanged null-verdict/lock behavior is preservation coverage, not a fabricated new red. Proposed test names below are new unless explicitly identified as existing.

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
- **Assumption:** The existing journal/workflow/log inputs may identify several formal rows. No new selector is authorized; ambiguity must remain unknown. Choosing the newest row would break attribution to an earlier failure.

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
| Architecture | `docs/architecture.md` | Yes | Package boundaries, File placement, Tracker reporting boundary; Package boundaries and File placement re-consulted for review | Covered | Extend the existing private outbox with execution-owned staging through capture/publication; keep shared helpers independent of reciprocal command imports. |
| Technology | `docs/technology.md` | Yes | Stack, Build & Output, Conventions | Covered | Use Node built-ins, TypeScript and Vitest; add no dependency. |
| Security | `docs/security.md` | Yes | Trust boundaries, Authorization, Input validation, Shell Injection | Covered | Validate capture paths and hashes and pass runner arguments as argv. |
| Testing | `docs/testing.md` | Yes | Tiers this project has, Test data, Which tier does a behaviour need?, Tests lock, JUnit reports for bkit; Test first re-consulted for review and Tests lock/JUnit reports re-consulted for repair | Covered | Use real producer captures for bound diagnostic fixtures, a pinned pre-feature nested-report oracle, same-journal same-path rows and overlapping CLI processes. Retain legacy/lock assertions and actual queue-only semantics. No live service or UI tier applies. |
| Data schema | `docs/data-schema.md` | Yes | Overview, Checkout records, Private outbox records, re-consulted for review | Covered | Record requested versus execution-owned output paths and every formal capture; an ambiguous request selects no row and publishes no synthetic formal result. |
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

- **Input (Read):** All formal candidates matching the explicit journal, workflow, active-run boundary and normalized log, with each `test-run` identity, `tested`, nullable `failures`, `failedTests`, `source`, `log` and optional `artifact`; the Git snapshot and each bound private capture. A log path alone is not a row selector.
- **Output (Write):** An optional `localEvidence` reference on each newly completed executed local `test-run`; its exclusive execution/staging directory and immutable manifest; separate private diagnostic results and exact output provenance. Shared requested log/report paths are compatibility views, never authoritative capture inputs. Historical rows/captures are never rewritten. A queue-only invocation writes no formal test-run result or compatibility output.

### Data Schema Changes

- **ADD:** `test-run.localEvidence = {version: 1, id, manifest, sha256}`. `id` is a fresh engine-generated identifier, `manifest` is a path relative to the canonical private outbox, and `sha256` binds its exact bytes. Missing is the supported legacy form. CI rows do not carry it.
- **ADD:** `<git common dir>/bkit-outbox/gate-evidence/{id}/` with separate invocation-private execution/staging paths and exclusive sealed copies of the completed raw log and every XML report. Allocate execution paths before opening or clearing output; the child receives only those paths, never the sealed-copy paths. The manifest binds the workflow run boundary, workflow, step, attempt, per-step run, `tested`, formal verdict/count, requested logical log path, execution paths, inventory and output provenance. Publish the manifest only after sealed copies are written and read back with their hashes; formal row publication then binds that completed generation. A contender cannot mutate these paths.
- **ADD:** Private diagnostic receipts bound to the formal `localEvidence.id`; they name their own logs and any checkout-relative `--out` with exact path, bytes, mode and digest. A later diagnostic can recognize only that recorded unchanged output. They are observations, never formal `test-run` PASS events.
- **PRESERVE:** Ambiguity changes no formal row. With multiple candidates, the existing diagnostic uses `verdict: unknown`, unverified evidence/source, `formalFailures: null`, no attributed original cases and no file runs. Null means no single denominator was selected; it does not erase, combine or reduce the counts retained on the candidate rows. Emit a bounded ambiguity reason through the existing diagnostic channel, with no new selector or result schema.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Capture the completed gate once and reference it from its formal row. | `.bkit/core/engine/commands/workflow/tests.ts` | Searched `test-run`, `snapshotTree`, `appendTestRun`, `reportFailures` and `failedTests`; read `freshReportDir` before `runGateUnderLock` and the completion path. | Existing snapshot, formal row, unique private outbox and JUnit count path. | EXTEND | Allocate exclusive execution outputs before destructive initialization, seal each executed generation, then publish its row and compatibility views; queue-only attempts cannot touch another generation. |
| Read complete report inventory and preserve raw identity. | `.bkit/core/engine/commands/workflow/junit.ts` | Read pinned `reportFailures` enumeration/flattening and held `readFailureReports` sorting, plus `runToLog` opening before child admission. | One leaf parser and file runner; no dependency on workflow commands. | EXTEND | Restore pinned plain-reader order, keep any capture ordering separate, and pass only execution-owned output paths to the runner. Add no second XML parser. |
| Diagnose an earlier gate using its captured identities and output provenance. | `.bkit/core/engine/commands/workflow/tests-base.ts` | Read `testsBaseVerb`, `caseFile`, `baseVerdict`; inspected held `gateReceipt`, `verifyEvidence`, `newGateOutput` and `diagnoseFailures`. | Existing base command plus the held optional diagnostic. | EXTEND | Collect candidates using existing inputs; select only one unambiguous row, then validate its capture. Multiple same-path rows remain unknown; no latest-row inference or new CLI flag. |
| Validate additive local evidence references while accepting older records. | `.bkit/core/engine/ledgers/status.ts` | Read `testRunProblem` and searched tested-snapshot and failure-label consumers. | Existing local/CI validation split. | EXTEND | Validate only the optional new shape, keep legacy local rows with omitted `source`, and leave existing reducers and formal counts intact. |
| Exercise producer and consumer across actual file and Git boundaries. | `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` | Read `recordFailedGate` and actual existing lock test; inspected saved generation fixtures and their separate journals. Neither proposed preservation title exists in the held file. | Existing temporary checkout, CLI fixture and offline declared runner. | EXTEND | Add new producer-backed fixtures, preserve synthetic legacy coverage, adapt the actual lock test with bound capture/runner reachability, and test nested pinned order, same-journal ambiguity and overlapping processes. |
| Guard formal fields, identity matching and row validation. | `.bkit/core/engine/commands/workflow/tests.test.ts`, `.bkit/core/engine/commands/workflow/tests-base.test.ts`, `.bkit/core/engine/ledgers/status.test.ts` | Read current formal-row, base-verdict, file-resolution and schema cases. | Existing colocated suites. | EXTEND | No new source module, runner, test file, dependency or report parser is needed. |

`docs/capabilities.md` and the scoped command searches locate the existing owner; the held build supplies the optional diagnostic absent from this pinned base. Node already supplies exclusive filesystem writes/copies and SHA-256 hashing. The official [filesystem API](https://nodejs.org/api/fs.html#fscopyfilesyncsrc-dest-mode) documents exclusive-copy behavior and warns that copying itself is not atomic, so the manifest is the final publication point. Installed Node 24 also exposes `createHash`; `tests.ts` already imports it.

## Architecture & Component Changes

The producer owns original evidence. The diagnostic owns later observations. A uniquely selected formal row and its capture identity join them; a reusable log path or newest timestamp cannot establish that selection.

**Ledger rows:** `1052-local-gate-evidence-bound-at-completion`

### Database Migrations

None.

### Formal local gate producer

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** The pinned base contains `appendTestRun`, `failedTestsField` and the local `tests run` completion path.
- Allocate a unique generation and exclusive private execution log/report paths before any `freshReportDir`, log truncation, report deletion or child launch. The wrapped gate writes only those paths, even while waiting for the tests lock. Do not initialize shared requested paths before admission. Distinct legitimate invocations may overlap and request the same logical log; neither may clear, append to or count the other's execution output.
- Determine each executed gate's formal identity once. After the child and reporters finish, derive its formal report count from its completed exclusive execution reports independently of capture-write success. Copy those outputs to separate exclusive sealed paths and read back their hashes; failure to seal preserves the formal count/result and attaches no valid capture reference. Publish a completed manifest when available and the formal row while execution files remain exclusive. Only then publish requested log/report compatibility views from that completed generation, never from another run. Compatibility views may later be replaced, so no capture, count or diagnostic identity may be reconstructed from them. Queue-only outcomes publish no views or formal row.
- Preserve the existing failure count, display-label cap, sorting, exit mapping, `tested` field and formal verdict. The capture records all failing occurrences independently of the capped label list; it does not redefine the count.
- Retain sealed copies of the raw execution log and all XML reports, including passing-only XML, in the schema's unique private directory and inventory. Copy sources remain execution-owned through readback and publication; children never receive sealed destinations. Record missing, unreadable, malformed or truncated evidence explicitly; a failed copy or parse cannot claim complete proof. A shared requested path is never a sealing source.
- A capture failure emits a bounded diagnostic and preserves the formal result and nullable count. Attach no valid reference to an incomplete unpublished manifest; later diagnosis is `unknown`. A lock wait still writes no `test-run` row, and could-not-run outcomes retain their existing null verdict.
- Exercise a copy or final-publication failure after one report has been copied through the real filesystem. No formal row may reference that partial capture; a later executed gate receives a different generation.
- The output-safety interval starts before initialization and ends after capture/row publication; the consumer script's tests lock alone does not cover it. Use unique private paths for the entire interval. Keep the established raw-75/verified-lock-status mapping and machine FIFO behavior: a waiting contender is not an executed failed gate.

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** `JunitCase`, `parseJunit`, `reportFailures` and `runTestFile` exist.
- Reuse the one parser to retain original `file`, `classname`, `name`, outcome and multiplicity from the captured reports. Keep report identity and occurrence separately for accounting; neither a report ordinal nor an occurrence ordinal substitutes for case identity when matching a rerun.
- Restore `reportFailures` to the pinned pre-feature recursive enumeration/flattening order; the held `xml.sort()` is not the compatibility baseline. Preserve numeric semantics and the complete ordered case array for plain base. Capture inventory may use separate deterministic ordering without changing this reader or collapsing distinct classes/countable occurrences.
- Task 2's new root/nested fixture uses a pinned pre-feature CLI baseline and fixed expected numbers/cases. Its expected output cannot come from held `readFailureReports` or a held-to-held comparison.
- Keep shared parser, capture and lock-classification helpers below both command owners. Preserve direct-module coverage when imports change; no command may acquire a reciprocal import through the other command.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** `testRunProblem` validates local and CI evidence rows.
- Validate the optional reference version, identifier, contained relative manifest path and digest. Older local records, including omitted `source`, remain valid. Reject a capture reference on a CI row. No status fold uses the optional capture to overwrite the formal gate verdict or count.

### Optional diagnostic consumer

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** `testsBaseVerb`, `caseFile` and `baseVerdict` exist at the pinned base. The held implementation adds `--diagnose` in this same file; reconcile it here rather than introducing a parallel command.
- Collect every formal candidate matching the explicit journal, workflow, active-run boundary and normalized log. Select a failed local row only when those existing inputs establish exactly one candidate; any competing matching formal row makes the request ambiguous. Do not choose the latest row, resolve ambiguity by report bytes/commit/count/display label, or add a selector. On ambiguity use the Data Schema Changes unknown result and run nothing, preserving both formal outcomes and captures.
- After unambiguous selection, the row's evidence reference identifies the original generation. Validate its manifest digest, row identity, snapshot, inventory and captured bytes before rerunning anything. A mismatch remains unknown even when commit/count/display label agree. Legacy rows still follow their explicit unknown-evidence path.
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
| New gate and same-attempt rerun | Each executed gate has exclusive output paths, its own capture and formal per-step run number. Reusing `--log` cannot replace a capture; multiple matching formal rows in the active boundary make the existing diagnostic request ambiguous. |
| Workflow resume | The existing status run boundary limits candidates. Exactly one matching formal candidate can supply its capture; several matching rows yield unknown without selecting the latest. No newest-file search reconstructs evidence. |
| Diagnostic repeated after resume | With one established candidate, reuse its capture and recognize only exact earlier diagnostic outputs from that capture's private receipts. Ambiguity runs no file and attributes no prior diagnostic receipt. |
| Older local receipt | Preserve validation, formal count and available `tested`. Missing capture or unavailable Git object is explicit unknown evidence, not a migration or synthetic backfill. |
| CI evidence, red/green and incremental pass selection | They retain their current consumers, counts and snapshot behavior. The new local optional reference is not a CI evidence generation, planned-red proof or a new `since-pass-of` baseline. |
| Build gate-only retry and no-plan conversion | They invoke the same isolated producer and retain every executed outcome. The existing active-run boundary can exclude older workflow runs; retries that leave competing same-path candidates inside it yield unknown. A prior attempt cannot lend its diagnostic result to another. |
| Overlapping legitimate invocations, including a queue-only contender | All execution files are private before either child waits or runs. Executed gates seal/count only their own generation and publish compatibility views afterward. A raw-75 verified queue-only contender writes no formal test-run row and cannot alter another run's evidence. |

### Local plan endpoint

Keep the plan branch and evidence worktree for manual local landing by the manager. An engine close gate that requires `origin/dev`, `branches land`, deleted branch or removed worktree cannot certify this authorized endpoint. Record the observed gate limitation rather than asserting those remote conditions or modifying refs to imitate them. Plan approval, independent reviews and scope checks remain required; this planning run changes no implementation file.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — the plan replaces no file, public API or persistent record. It extends their existing owners. Remove reconstruction from current reports/display labels, latest-matching-row attribution, suffix-based output ownership, failure-only XML ownership and pre-admission clearing of shared execution output. Restore the pinned plain-reader order instead of retaining held lexical sorting. These algorithms have no independent artifact to retain or deprecate.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | Document execution-owned output before admission through capture/publication, queue-only absence of formal results, optional diagnosis and conservative ambiguity under existing inputs. |
| `.bkit/core/.bkit/cli.md` | Regenerate the tests command schema and output description from the engine; add any required explanatory prose in its source. |
| `docs/data-schema.md` | Document requested/execution paths, optional row capture and diagnostic receipts; explain that ambiguous requests select no formal denominator and preserve every candidate row. |
| `docs/observability.md` | Explain formal versus diagnostic results, unambiguous capture correlation, missing/ambiguous evidence and private execution provenance. |
| `docs/testing.md` | Document pinned nested-report order, producer-backed lock fixtures, same-journal same-path ambiguity, overlapping local invocations and immutable capture. |

The planning decision was appended with its registered invocation; no implementation task writes or checks ledger rows. Existing document kinds and source placement do not change, so the document index needs no new row. Render installed catalogs through the existing generation command; do not hand-edit mirrors.

## Rollback Strategy

Code-only — a normal `git revert` of the implementation commit is sufficient. Old readers ignore optional fields; retain captures and historical formal rows for audit. Do not delete or rewrite historical failures as part of rollback. There is no database migration or deployment race. Losing a private capture makes later diagnosis unknown while leaving formal and plain-base behavior available.

## Agent Execution Runbook

Reconcile these tasks with the original held build after this plan is approved and landed locally. The task references exist at the pinned base; the original worker integrates its already-held diagnostic in those same files. The plan itself implements none of them.

Before Task 1, verify that the implementation checkout includes the reconciled held diagnostic and the manager-landed plan. The group has three behavior tasks and 16 planned new tests requiring recorded reds: five in Task 1, seven in Task 2 and four in Task 3. Every title under `TEST FIRST` names a test the assigned test writer must add, not an assertion that the title already exists. Task 2 also adapts the actual existing lock test with bound capture and keeps legacy/refusal preservation variants; unchanged classification does not require a fabricated red. The matrix includes that preservation row explicitly. Preserve all original numeric, case-order, null-verdict and lock assertions. Task 3 completes the shared documentation alongside its provenance behavior; there is no separate documentation-only task.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Capture, consume and verify formal gate evidence

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Bind every completed local gate to its captured original evidence
  - **READ:** `docs/architecture.md`: command, leaf helper and private outbox boundaries.
  - **READ:** `docs/security.md`: path containment, untrusted input and private-file access.
  - **READ:** `docs/testing.md`: local stateful integration and JUnit counting contracts.
  - **READ:** `docs/data-schema.md`: checkout rows and private outbox relationships.
  - **READ:** `docs/observability.md`: correlated results and bounded diagnostics.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: allocate row/generation identity and exclusive outputs in the local gate caller before initialization; count/seal only those outputs, append the row through `appendTestRun`, then publish compatibility views without changing formal fields. Queue-only contenders publish neither views nor a formal row.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: route log/report writes to execution-owned paths before the wrapped child waits; inventory every report and preserve raw occurrences through the existing parser. Do not rely on the child's tests lock to protect parent-side initialization/capture.
  - **UPDATE:** `testRunProblem` in `.bkit/core/engine/ledgers/status.ts`: validate optional local capture references and preserve legacy/CI behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: prove formal-field and capture-failure behavior.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the Task 1 test writer adds a real `tests run` fixture that returns its appended row and validated bound capture, without replacing synthetic `recordFailedGate` legacy fixtures. Add partial-publication and two-process overlap/queue-only cases using explicit synchronization outside the tested source tree.
  - **UPDATE:** `.bkit/core/engine/ledgers/status.test.ts`: cover the additive reference schema.
  - **DONE WHEN:** Genuine local failures count and seal only their exclusive execution outputs through row publication; two overlapping legitimate runs retain separate intact results/captures, a raw-75 queue-only contender changes neither another generation nor formal results, missing/interrupted capture preserves formal fields, no row references partial evidence, a retry uses a fresh generation, and the five named tests pass.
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
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: reconcile the diagnostic, require one formal candidate under existing journal/workflow/active-run-boundary/normalized-log inputs, and return unknown without a runner or attributed count/cases for competing candidates, including after resume/retry. Read a bound capture only after unambiguous selection; preserve both formal outcomes and existing lock classification.
  - **UPDATE:** `reportFailures` in `.bkit/core/engine/commands/workflow/junit.ts`: restore pinned recursive enumeration/flattening for the public plain-base reader; keep capture inventory ordering separate from that contract.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: prove conservative one-to-one multiset matching.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the Task 2 test writer adds all seven named tests, including the new pinned nested-report fixture, two genuine failed producer calls in one journal using the same normalized log, and the resume/retry scenario before candidate-selection code changes. Keep existing all/some/none/unknown base assertions and use Task 1's real capture fixture for diagnosis; the proposed compatibility title did not previously exist.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: the same Task 2 test writer adapts the actual existing `diagnostic comparison preserves a verified lock wait without a test verdict` to obtain and validate a bound capture before diagnosis, with the lock-status runner configured before the producer snapshot. A marker outside tested source proves runner entry; assert verified evidence reaches that runner and retains null verdict, exit 75/`gave-up`, and no formal passing row. Add refusal variants with existing status mapping. Retain the synthetic helper only in separate legacy-unknown cases, which assert that no runner is reached. These matrix-owned preservation fixtures run with Task 2 and require no new red or exception; the proposed `preserves diagnostic lock-wait and could-not-run outcomes` title did not exist and is not an existing test to run.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Unambiguous replacement retains OriginalSuite or unknown; two distinct classes get proven outcomes from one file run; incomplete/legacy evidence preserves the selected formal denominator; same-journal same-path failures yield unknown with no selected count/cases/rerun and both rows intact, including after resume/retry; plain-base numeric fields and full nested-report case order match the pre-feature pinned oracle. All seven named red-first tests and the adapted bound-capture lock/refusal preservation fixtures pass; legacy fixtures remain unknown without runner entry, and lock outcomes have no diagnostic test verdict or formal passing row.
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
  - **READ:** `changedBetween` in `.bkit/core/engine/commands/workflow/tests-changed.ts`: compare against the original tested snapshot without changing incremental scope behavior.
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: validate formal and prior diagnostic outputs by exact provenance and repeat source/evidence checks after comparison.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`: exercise passing-only XML, custom log suffix, repeated --out, real edits, unsafe files and mid-run mutation.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the completed producer/consumer capture, ambiguity, resume and conservative diagnostic contract.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate tests command output documentation from its engine schema.
  - **UPDATE:** `docs/data-schema.md`: document capture and diagnostic receipt fields.
  - **UPDATE:** `docs/observability.md`: document correlation, formal counts, explicit unknown and output provenance.
  - **UPDATE:** `docs/testing.md`: document pinned order, real capture/lock fixtures, overlapping invocations and the acceptance regressions.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** All genuine inventoried outputs remain comparable on unchanged source, a second diagnostic recognizes only its proven previous output, and any real source/unsafe-file/evidence mutation prevents diagnostic PASS; the four named tests and earlier task regressions pass, affected docs describe the complete corrected contract, and the built CLI executes the full acceptance set in a fresh scratch consumer with compiled output current.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes passing reports and custom logs by captured provenance` fails on an unchanged checkout being classified changed because of a passing-only XML or gate.txt.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `recognizes an unchanged prior diagnostic output on the next invocation` fails on the first diagnostic output preventing a second unchanged-source comparison.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `rejects source edits and unsafe generated output claims` fails on a tracked collision, edited output, symlink or real source edit being exempted as generated data.
    - `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts` `invalidates passing observations when source or capture changes during comparison` fails on a provisional PASS surviving an observed change.

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** Every capability extends its named existing owner.
- [ ] **Extensions landed:** Producer, parser, schema and diagnostic changes landed together with their own tests.
- [ ] **No gate weakened:** Formal results, clock limits, assertions and lock mappings remain authoritative.
- [ ] **Red before code:** Each new test in a task's `TEST FIRST` field was recorded red before that task's implementation. The adapted existing lock/refusal and legacy preservation fixtures retain their assertions and pass in their owning task; their existing classification is not claimed as a new red.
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
- [ ] **Pinned formal compatibility:** Before implementation, run the actual pre-feature pinned CLI from `224c20accf62f32de6f867963cce3fba5ce95aa7` against the root/nested fixture and preserve its output as the independent oracle. The pinned plan checkout's engine and `dist/` are available as read-only input; verify their equality to the pinned commit before use. Task 2 embeds literal expected numeric fields and the full ordered case objects, then compares the repaired built CLI with that oracle for nested reports and representative all/some/none/unknown cases. A reader-only probe or held-to-held comparison cannot clear this check. Preserve original side effects and ledger/log/report bytes before and after diagnostics.
- [ ] **Bound lock-fixture reachability:** Run the adapted existing `diagnostic comparison preserves a verified lock wait without a test verdict` and refusal variants in `.bkit/core/engine/commands/workflow/tests-base.integration.test.ts`. Verify the real producer's bound capture and a runner-entry marker before asserting null verdict, original lock outcome and no formal passing row. Separate synthetic legacy cases must report unknown without runner entry; they cannot stand in for the bound lock path.
- [ ] **Same-journal ambiguity:** Inspect the two real failures in one journal with one normalized log, their separate intact captures and unchanged formal counts. The existing CLI must report unknown with no selected denominator, original case identity or runner invocation. Repeat after resume/retry; no new selector is authorized.
- [ ] **Overlapping output ownership:** Exercise two ordinary simultaneous CLI invocations sharing requested log/report paths, and separately a raw-75 verified queue-only contender. Synchronize actual writers/admission without arbitrary short sleeps; inspect private execution bytes, both executed rows/captures, and the contender's lack of gate entry, shared-output writes and formal test-run result.
- [ ] **Fresh-consumer dogfood:** Rebuild the CLI and exercise all five original acceptance cases plus the repair cases in a fresh temporary Git consumer. Include an unambiguous replaced-report request, two real failures sharing one journal/path, nested plain-base reports against the pinned oracle, overlapping producer runs and a queue-only contender. Inspect actual identities, raw bytes, numeric/case arrays and every preserved formal outcome; a successful exit alone proves none of these contracts.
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

- [ ] Run the original/later-suite scenario in one journal with one normalized path and confirm unknown without latest-row attribution; retain both failed rows and captures. Separately verify unambiguous report replacement retains OriginalSuite or unknown.
- [ ] Run both distinct same-name classes and confirm the file executes once and each case has its own outcome.
- [ ] Run a second checkout-relative diagnostic, then edit a real source file and confirm only the real edit prevents comparison.
- [ ] Remove one captured report or use an older row and confirm the formal count survives with explicit unknown evidence.
- [ ] Omit `--diagnose` and compare literal numbers and full nested-report case order against the pre-feature pinned CLI result.
- [ ] Overlap two legitimate invocations and a queue-only contender; verify private bytes, executed formal outcomes and the contender's absence from formal results.
