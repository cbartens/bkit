# Brief: group 3 — Challenge round 1 findings (tests)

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
- Group 2: Planned tests the build took over — done
  - TASK 6: Take over `progress counts new report lines but not the run journal` from TASK 2 — done
- Group 3: Challenge round 1 findings — this group
  - TASK 7: The code helper follows its new step in a project that uses bkit's own Vitest example, and the run replaces the test file with an XML report — open
  - TASK 8: Two parallel helpers hang, each timer check rewrites the other helper's snapshot, and neither budget ever runs out — open
  - TASK 9: A helper logs the test command it is about to run, and the value of a secret variable in that command is committed with its report — open
  - TASK 10: A workflow that looks for a stopped helper's leftover commands lists processes with their full command lines, and a key passed as an argument lands in the chat or the CI log — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The code helper follows its new step in a project that uses bkit's own Vitest example, and the run replaces the test file with an XML report
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:130` · **Round:** 1
  - **DONE WHEN:** the code helper's step says to run `BKIT_TEST_REPORT="$(mktemp)" pnpm bkit:test:file {file}`, in `bkit-build-plan-tasks.md`, in its entry in `.bkit/instructions.md` and on all five hosts, so a run in a project that declares the shipped Vitest example leaves the test file unchanged. `bkit-build-plan-tests.md` does not change.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `the code helper sets a report path for each single-file test run` fails on the step naming `bkit:test:file` without `BKIT_TEST_REPORT`, in the prompt and in its five copies

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Two parallel helpers hang, each timer check rewrites the other helper's snapshot, and neither budget ever runs out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:2751` · **Round:** 1
  - **DONE WHEN:** a helper progress snapshot never counts as activity, whichever helper it belongs to, so two idle helpers with snapshots in one checkout both reach `remainingMs` 0 and stay there. A snapshot is recognised by its own marker, `kind: bkit-helper-progress`, never by a `*.json` name, so any other changed file, an ordinary JSON file included, still restores the budget. `docs/data-schema.md` says that `activity` leaves out every helper snapshot.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress ignores the snapshot of another helper` fails on the idle helper getting its budget back (`extendedMs` above 0) after the second helper's snapshot in the same checkout is rewritten; it also shows that a changed ordinary JSON file restores the budget

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** A helper logs the test command it is about to run, and the value of a secret variable in that command is committed with its report
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:131` · **Round:** 1
  - **DONE WHEN:** the sentence that asks for the `RUN` line reads ``append `RUN — {command}` without secret values to the log with Bash `echo '…'>>` `` in each of the four prompts, where the single quotes keep the shell from filling a value in; the clause `helper-run-log-line` and the local entry of `bkit-build-plan-tasks` in `.bkit/instructions.md` hold the same words, and the copies on the five hosts match. Tasks 7 and 9 together keep the prompts within the 200 words that the owner approved ("Q45 A").
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `every run log line leaves out environment values` fails on the four prompts asking for the `RUN — {command}` line without leaving out secret values and without single quotes around the logged text

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** A workflow that looks for a stopped helper's leftover commands lists processes with their full command lines, and a key passed as an argument lands in the chat or the CI log
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:48` · **Round:** 1
  - **DONE WHEN:** the shared clause `workflow-provider-stop`, `bkit-build.md` § Helper fallback accounting and the catalog section of the same name give `ps -Ao pid,comm` as the way to look, which lists names only and also shows a process without a terminal, and the copies on the five hosts match. The bullet makes its own room: it starts with "**If** the provider stops a helper (refusal, not turn limit)", and drops no rule. The Jira header of `bkit-build` stays at most 19,999 characters, and the workflows stay within the 400 words that the owner approved ("Q45 A"). The `manage` prompts do not change.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the check for leftover commands lists processes by name only` fails on the four **Provider stop** bullets and both § Helper fallback accounting sections, which do not name `ps -Ao pid,comm`

<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build, debug, design and plan carry the same route for a helper the provider stops, with the check for leftovers before the restart | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 1 |
| `tests progress` extends the timer for a helper with new log lines, changed files or a running test | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| New lines in the helper's report count as activity, and the engine's own records do not | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A running test restores the budget, and only a verified lock waiter earns credit (held by the changed test `helper budget excludes only the same continuously verified waiter`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A budget that has reached 0 stays at 0 when activity is seen later (held by `progress extends the timer while the helper is active`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A checkout that is not a Git repository shows no activity, so the time is charged (held by `progress counts new report lines but not the run journal`) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A snapshot of schema 1 expires under schema 2 | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Each of the five `manage` prompts takes the helper budget from `tests progress`, sets the next check at most `remainingMs` later, and points to the full command, whose section also asks to check for leftovers before a restart | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The code helper checks its own files, starts no gate and waits for its own runs | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| The three fixing helpers log each run before it starts, and again after exit 81 | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| The prompt that reads the `currency` output, and its copy on each of the five hosts, takes each diff from `files` by path and asks for none under a task | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| Take over progress counts new report lines but not the run journal from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 6 |
| the code helper sets a report path for each single-file test run | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 7 |
| progress ignores the snapshot of another helper | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| every run log line leaves out environment values | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 9 |
| the check for leftover commands lists processes by name only | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
