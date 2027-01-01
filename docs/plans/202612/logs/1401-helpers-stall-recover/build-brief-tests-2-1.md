# Brief: group 2 — Planned tests the build took over (tests)

Plan: Helpers Stall or Get Stopped Mid-Work Implementation Plan

## Why and what

### Context

A helper is an agent that a workflow starts for one step. The December 2026 friction audit found six faults that stop a helper before its work is done, or leave the run with no way on. They were recorded 23 times up to 29 December 2026.

<!-- prettier-ignore -->
| Fault | Audit finding | Times | Fixed by |
| --- | --- | --- | --- |
| The run has no route when the model provider stops a helper. | friction-4 (`HIGH`) | 2 | Task 1 |
| The 20-minute timer stops helpers that are only slow. | friction-13 (`MEDIUM`) | 10 | Task 2 |
| The code helper's prompt tells it to run a gate. | friction-18 (`MEDIUM`) | 4 | Task 3 |
| The second plan reviewer can run out of turns twice. | friction-19 (`MEDIUM`) | 4 (three at the turn limit, one at the timer) | Task 3 |
| On Antigravity, nobody checks that a helper's model is still offered. | friction-24 (`MEDIUM`) | 2 | Task 4 |
| The plan check before a build prints the same diff many times. | friction-40 (`MEDIUM`) | 1 | Task 5 |

The cause of the provider stop is likely, not proven. This plan covers only these six findings; the rest of the audit report is context.

All five issue tasks still fit today's code and each serves a success criterion, so none is dropped. The plan corrects these points in them:

<!-- prettier-ignore -->
| Issue text | Correction | Reason |
| --- | --- | --- |
| Task 1: extend **Interrupted review** or its equivalent. | A separate **Provider stop** bullet, the same in all four workflows. | **Interrupted review** covers reviewers only, `bkit-debug.md` has no such bullet, and the tests under `interrupted reviewers` fix its carriers to build, design and plan. |
| Task 2: credit the wait for machine load in `tests progress`. | No credit. The three fixing helpers log each run before it starts, as the code helper does, and a new log line restores the budget. The owner chose this ("Q47 A"). | The credit needs two checks that see the same waiting process. Only Claude waits up to 20 minutes in one process. The other four hosts give up after 60 seconds and run again as a new process (`.bkit/core/.bkit/providers.md` § Long-running shell commands). |
| Task 3: `TEST FIRST: n/a — text only an agent reads`. | Three planned tests, and four existing assertions change. | `local-gate-audit.test.ts` and `models-table-parity.test.ts` check this exact text, so the change has a test that can fail. |
| Task 3: lint and types on changed files. | Lint checks the changed files, and types are checked for the whole project. | No script checks the types of single files. |
| Task 4: use the owner's fallback. | Gemini 4 Carbon, only in place of Gemini 4 Neon. | The owner chose option D of Q1 ("Q44 D"). |
| Task 5: only `tasks.ts` changes. | The prompt that reads the output changes in the same task. | `bkit-build-plan-current.md` reads the diff under each task, and that field goes away. |

**Workstreams:** none named, so the plan covers the whole issue.

**Related Issues:**

The supplied related-issues file gives the state of #1052. It does not give the state of the other issues below, and this step did not look them up.

- #1401 — Helpers stall or get stopped mid-work and the run cannot recover (this issue) — https://github.com/cbartens/bkit/issues/1401
- #1052 — Helper timers and build gates fail under machine load (closed). It brought in `bkit tests progress` and the credit for lock waits, which Task 2 builds on — https://github.com/cbartens/bkit/issues/1052
- #843 — Friction triage (state not checked) — https://github.com/cbartens/bkit/issues/843
- #1272 — Use evidence summaries in the failure diagnosis prompt (state not checked) — https://github.com/cbartens/bkit/issues/1272
- #1355 — Wake the manager when a worker stalls, on all five hosts (state not checked) — https://github.com/cbartens/bkit/issues/1355
- #1196 — Friction report: 26 entries from bkit 6.3.0 (state not checked) — https://github.com/cbartens/bkit/issues/1196

---

### Narrative

A helper is an agent a workflow starts for one step. Six faults stop a helper before its work is done, or leave the run with no way on.

### Success Criteria

- A helper the provider stops is started once more. A second stop ends the step with the provider's reason in the run's record.
- A helper that shows progress is not stopped by the timer. Each test or gate run that a code or fixing helper starts, and each new try after a wait, counts as progress. (Reworded: the issue asks for time spent waiting for machine load to be credited back like time spent waiting for the lock. The owner chose this with "Q47 A".)
- The code helper runs only its tasks' own tests plus lint and types on changed files, and never hands back while its own run is still going.
- On Antigravity, a model that is not offered is noticed before the start, and the step runs on Gemini 4 Carbon in place of Gemini 4 Neon and records it; any other missing model stops the step and is named (the owner's "Q44 D").
- `bkit tasks currency` prints each changed file's diff once.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The wording of the diagnosis prompt. #1272 changes it. | `Exempt`: it makes a provider stop rarer, while this plan gives the run a way on after one. | #1272 (`docs/deferrals.jsonl` key `1401-diagnosis-prompt-wording`) |
| Waking the manager when a worker stalls. #1355 covers it. | `Exempt`: it concerns the manager's watch over workers, not a helper inside a workflow. | #1355 (`docs/deferrals.jsonl` key `1401-wake-manager-on-worker-stall`) |
| Give `ship` the same **Provider stop** bullet. | `Exempt`: the issue names only build, debug, design and plan. It is one more copy of the same bullet, about 50 words, and the owner can still add it to this plan. | `.bkit/core/workflows/bkit-ship.md`, in a follow-up issue (`docs/deferrals.jsonl` key `1401-ship-provider-stop-bullet`) |
| Set a turn limit for helpers on the hosts that ignore `maxTurns`. | `Exempt`: no success criterion needs it, and it needs a design decision for each host. | A design of its own (`docs/deferrals.jsonl` key `1401-turn-limit-hosts-without-maxturns`) |

## Where it fits

- Group 1: Helpers that finish or stop cleanly — done
  - TASK 1: Add one recovery route for a helper the provider stops — done
  - TASK 2: Let the timer follow progress — done
  - TASK 3: Keep gate runs out of the code helper, log each fixing run and give the plan reviewer enough turns — done
  - TASK 4: Check the helper's model on Antigravity before the start — done
  - TASK 5: Print each diff once in `bkit tasks currency` — done
- Group 2: Planned tests the build took over — this group
  - TASK 6: Take over `progress counts new report lines but not the run journal` from TASK 2 — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Take over `progress counts new report lines but not the run journal` from TASK 2
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` fails until TASK 5's code exists: build-plan-tasks in group 1 changed the recorded planned test from TASK 2 at blob e52c685c5a52df71600d9d7ec70fde2c445f7a56

<!-- bkit:task 6 end -->

### Earlier tasks this group depends on

- TASK 5 (group 1, done): Print each diff once in `bkit tasks currency` — `.bkit/core/engine/commands/workflow/tasks.ts`, `.bkit/core/prompts/bkit-build-plan-current.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `scripts/gate/bkit-text-ceiling.json`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `tests progress` extends the timer for a helper with new log lines, changed files or a running test | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| New lines in the helper's report count as activity, and the engine's own records do not | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A running test restores the budget, and only a verified lock waiter earns credit (held by the changed test `helper budget excludes only the same continuously verified waiter`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A budget that has reached 0 stays at 0 when activity is seen later (held by `progress extends the timer while the helper is active`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A checkout that is not a Git repository shows no activity, so the time is charged (held by `progress counts new report lines but not the run journal`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A snapshot of schema 1 expires under schema 2 | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Take over progress counts new report lines but not the run journal from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 6 |

### Planned tests taken over from earlier tasks

- TASK 6 `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
