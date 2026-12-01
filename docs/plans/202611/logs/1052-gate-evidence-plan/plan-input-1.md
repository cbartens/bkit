## Session Prompt — this run's, newer than everything below

bkit-plan #1052 publish=false

Prepare the supplemental plan for Helper timers and build gates fail under machine load, https://github.com/cbartens/bkit/issues/1052. Read the approved scope and acceptance cases in /Users/christian/Documents/GitHub/bkit/tmp/v63/briefs/1052-plan-handoff.md and shared worker rules v8 in /Users/christian/Documents/GitHub/bkit/tmp/v63/briefs/build-rules.md. The held build at 23e46b6944b3d46e4e563baeba87108b67c50ca9 is read-only planning input. Plan the minimal trustworthy gate evidence record and diagnostic consumer, preserving plain base behavior and older rows. Remove diagnostic passes attributed to another run or suite and manual reconstruction of gate output identity.

The owner replaces remote setup and landing with a local-dev cut and manual local landing by the manager. This plan worktree is /Users/christian/Documents/GitHub/bkit/.worktrees/1052-gate-evidence-plan, branch feat/1052-gate-evidence-plan, starting at pinned committed local dev 224c20accf62f32de6f867963cce3fba5ce95aa7. Do not push, open a PR, call branches land, change main/dev, or simulate remote publication. Keep independent review, scope and verification steps. Record any engine-only gate that cannot certify a local-only close. Plan documents, plan logs and workflow-required local records only. No implementation. Preserve the original build and all main-checkout edits. Report in this chat for manager collection.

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
