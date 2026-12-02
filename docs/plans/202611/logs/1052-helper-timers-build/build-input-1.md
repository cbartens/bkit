## Session Prompt — this run's, newer than everything below

Own [Helper timers and build gates fail under machine load](https://github.com/cbartens/bkit/issues/1052) in one sidebar chat. Run /bkit-build #1052 publish=false under tmp/v63/briefs/codex-1052.md. Start with the original five recorded cases and the later Codex observations on the issue. Distinguish a confirmed job waiting for the machine-wide test lock, a live runner, a failed assertion and a timed-out process. Do not presume load caused an assertion just because it passed elsewhere. No stress testing on the shared host. Use small deterministic benign fixtures, controlled clocks and disposable children where applicable. Do not loosen test deadlines or bypass formal gates. The shared main checkout has many staged changes owned by another chat. Before the pre-worktree commit, prove it would exclude that staged index. If that cannot be guaranteed, wait or report the exact risk before touching it; the manager can arrange an isolated checkout. Other worktrees are owned by other chats. The current quiet test window belongs to the reviewer-recovery build, so do the issue evidence, normal lightweight Step 1 startup and static analysis now. Hold heavy setup and tests for a manager release. Recheck the 40 GB free-disk minimum before creating the worktree. Checkpoint and compact in this same issue chat. Fresh independent reviewers are internal subagents. The manager handles final landing and archive.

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
