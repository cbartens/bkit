# Brief: group 1 — Helpers that finish or stop cleanly (tests)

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

- Group 1: Helpers that finish or stop cleanly — this group
  - TASK 1: Add one recovery route for a helper the provider stops — open
  - TASK 2: Let the timer follow progress — open
  - TASK 3: Keep gate runs out of the code helper, log each fixing run and give the plan reviewer enough turns — open
  - TASK 4: Check the helper's model on Antigravity before the start — open
  - TASK 5: Print each diff once in `bkit tasks currency` — open

### Skills to read

- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add one recovery route for a helper the provider stops
  - **READ:** `docs/security.md`: § Untrusted Content & Prompt Injection, because the provider's message is outside text
  - **UPDATE:** `.bkit/instructions.md`: the new clause `workflow-provider-stop`, carried by the four workflows
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the **Provider stop** bullet between **Friction** and **Finish**
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: the same bullet in the same place
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: an index row for **Provider stop**, before the **Finish** row
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the new test beside `interrupted reviewers`
  - **DONE WHEN:** a provider stop leads to one restart, then to a recorded reason: build, debug, design and plan carry the bullet word for word, it asks to confirm before the restart that the old helper and its commands have ended, names one fresh start and then the **Failure Path** with the provider's message, and the tests under `interrupted reviewers` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow routes a helper the provider stopped` fails on the missing "Provider stop" route; the same test also holds the check for leftovers before the restart

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Let the timer follow progress
  - **READ:** `docs/testing.md`: § Test data and the machine load limit
  - **UPDATE:** `helperProgressBudget` in `.bkit/core/engine/commands/workflow/tests.ts`: restore the budget on a changed fingerprint or a running test, but never once it has reached 0
  - **UPDATE:** `progressSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts`: schema 2 with `activity` and `extendedMs`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: the `tests progress` answer prints `extendedMs`, and its help names the new rule
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the budget sentences in § Helper fallback accounting, and the check for leftovers before a restart
  - **UPDATE:** `.claude/commands/manage.md`: the helper timer in § Worker lines becomes the budget from `bkit tests progress`, with the next check at most `remainingMs` later and a pointer to the full command in `.bkit/workflows.md` § Helper fallback accounting
  - **UPDATE:** `.cursor/commands/manage.md`: the same sentence
  - **UPDATE:** `.opencode/commands/manage.md`: the same sentence
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Helper fallback accounting, with the new rule, the check for leftovers before a restart, and the full `bkit tests progress` command with its five required flags
  - **UPDATE:** `docs/data-schema.md`: snapshot schema 2
  - **UPDATE:** `docs/testing.md`: § Test data, on what uses up and what restores the budget
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the planned tests; in the existing test `helper budget excludes only the same continuously verified waiter`, change the running part to the restored budget and the unknown part after it to the time charged since then; take `running` out of the existing test `helper budget charges held places running work and unknown observations` and rename it `helper budget charges held places and unknown observations`; move snapshot fixtures to schema 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: no new test; check that `charges an unavailable queue observation before a later verified wait` still sees charged time, and change its fixture only if a file that the fixture writes counts as activity
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test on the five `manage` prompts
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a helper that makes progress keeps its working time: a changed file, a new report line or a running test restores the whole budget, a lock wait still earns credit, and an idle helper still reaches `remainingMs` 0 and stays there; no `manage` prompt holds a flat 20-minute timer, and each sets the next check at most `remainingMs` later and points to the full command; both § Helper fallback accounting sections ask to confirm before a restart that the old helper and its commands have ended
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress extends the timer while the helper is active` fails on a flat limit that runs out although files changed; the same test also holds that an idle helper runs out, and that activity seen after `remainingMs` 0 restores nothing
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` fails on new report lines being charged; the same test also holds that a folder outside Git shows no activity
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a running test restores the helper budget` fails on running time being charged
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a helper snapshot of schema 1 expires` fails on the old snapshot still being accepted with budget left
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every manage prompt takes the helper budget from tests progress` fails on the flat "20-minute timer"; the same test also holds the next check at most `remainingMs` later, the pointer to § Helper fallback accounting, and the five flags and the check for leftovers in that section

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep gate runs out of the code helper, log each fixing run and give the plan reviewer enough turns
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, and how single test files are run
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace the step that runs `bkit tests changed` with the tasks' own test files plus lint and types, a log line before each run, and no handing back while a run is alive; name the helper's own tests in the `PASS` and `FAIL` lines
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: append `RUN — {command}` to the log before each run of `pnpm bkit:generate`, `bkit tests changed` and the group or holistic gate, and before each run again after exit 81; name the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-remediate.md`: the same line for `bkit tests changed`, and the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-debug-failure-soak.md`: the same line for `bkit tests changed`, and the entry in the log format
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: raise `maxTurns` from 100 to 200, and add "Write each finding to the report as soon as you have it."
  - **UPDATE:** `.bkit/instructions.md`: the new clause `helper-run-log-line`, which the three fixing prompts share; the local entry of `bkit-build-plan-tasks`, its `PASS` and `FAIL` lines included; take that prompt out of `tests-changed-lock-wait`; turn `helper-check-identity` into a local entry of `bkit-build-plan-gaps-remediate`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Local gate scripts, the `bkit:gate:static` and `bkit:gate:changed` rows and the **Undeclared** bullet no longer name the code helper
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the bullet on `bkit:gate:changed` no longer says that agents run the whole `bkit:gate:static` without it
  - **UPDATE:** `.bkit/core/engine/install/modules/core.ts`: the same correction in the text of the `gate-changed-script-missing` advice
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of the changed prompts in § Models and the index, and the tiers in § `maxTurns` calibration
  - **UPDATE:** `GATE_CALLERS` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: drop the code helper's row
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: the existing test `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command` expects 3 callers instead of 4
  - **UPDATE:** `ordered` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: accept the code helper's own checks before the verdict, and ask for `tests changed … --who=` only in the gap fixer. Its negative cases stay for both prompts: a verdict set before the checks, and a `bkit tests changed` run after the verdict or after the stop line, still fail
  - **UPDATE:** `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: the new test
  - **DONE WHEN:** the prompt no longer names `bkit:gate:static` or `bkit tests changed` as a command to run, on any of the five hosts; it names the helper's own test files, lint and types, asks for a log line before each run, and forbids handing back while a run is alive; its `PASS` and `FAIL` lines name the helper's own tests; no catalog or advice text says that a helper runs the whole `bkit:gate:static`; the three fixing prompts ask for a `RUN` log line before each run and before each run again after exit 81; the reviewer's prompt and its § Models row both say 200, and the prompt asks to write each finding at once; the group gate step in `bkit-build.md` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `the code helper checks its own files and starts no gate` fails on the prompt naming "bkit:gate:static"
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `every fixing helper logs each run before it starts` fails on the missing "RUN — {command}" line; the same test also holds the line after exit 81, and the generate and gate runs of the gap fixer
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-plan-review-2 in § Models with 200 maxTurns` fails on the limit still being 100; the same test also holds the sentence on writing each finding at once

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Check the helper's model on Antigravity before the start
  - **READ:** `docs/technology.md`: § Conventions, on editing sources and generating the copies
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: compare the pinned model with the `swarm` model list before the start, then say in one sentence that `gemini-4-carbon` replaces only a missing `gemini-4-neon` (Q1, option D); add "give a replacement a new `name`" to the sentence on a fresh retry or re-ask
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Antigravity, the row on `invoke_subagent` and `swarm`
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: three tests beside `documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL`
  - **DONE WHEN:** a withdrawn `gemini-4-neon` no longer stops the run: the rendered Antigravity text checks the list before the `swarm` start, names `gemini-4-carbon` as its replacement and records both IDs; any other missing model stops the step and is named; Carbon runs at most at high effort, and when it is missing too, the step stops and names both models; an unreadable list starts the helper as today; a replacement gets a new `name`; rendering twice gives the same text
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the Antigravity instructions check the model list first` fails on the missing check before the start; the same test also holds the new `name` for a replacement
    - `.bkit/core/engine/render/hosts.test.ts` `an Antigravity model that is not offered follows the recorded route` fails on the missing sentence for a model that "is not on the model list"; the same test also holds the limit to high effort, the case where the fallback is missing too, and the stop for a model other than Neon
    - `.bkit/core/engine/render/hosts.test.ts` `an unreadable Antigravity model list starts the helper as today` fails on the missing sentence for when "the model list cannot be read"

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Print each diff once in `bkit tasks currency`
  - **READ:** `docs/architecture.md`: § Package boundaries, on commands and their readers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: the `currency` verb prints one `files` entry per changed file, tasks refer to it by path, and the output help matches
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: the two steps that read the `currency` output
  - **UPDATE:** `.bkit/instructions.md`: the local entry of `bkit-build-plan-current`, where it repeats those steps
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the index row of `bkit-build-plan-current`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the new tests; the existing tests `currency matches a task on a moved symbol`, `currency emits no hunk outside the matched set` and `currency judges base...against (origin/dev), not base...HEAD` read the diff from `files` instead of from the task; `currency exits 0 with no hunks when no task matches` also expects an empty `files` list
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test on how the prompt reads the `currency` output
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: the raise for the words that Tasks 1, 2, 3 and 5 add. The orchestrator applies it after the code step is committed and before the group verify, with the approval that Q2 describes; the code helper never edits this file, logs this task `DONE` without the raise, and names the open raise in that log line
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the output grows with the number of files, not with files times tasks: a file named by three tasks has one `files` entry, no task holds a diff, no unmatched file is printed, and no match gives an empty `files` list with exit 0; the prompt and its five copies read each diff from `files` by path; after the approved raise, `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency prints a shared file's diff once` fails on the repeated diff
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency lists the diff of a matched task under its file` fails on the diff not being listed under its file
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency lists no file outside the matched set` fails on the missing list of files, which must hold the matched file and no other
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the plan-currency prompt reads each diff from files by path` fails on the prompt still looking for the diff under each task

<!-- bkit:task 5 end -->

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
| The second plan reviewer has 200 turns in its prompt and in the models table, and writes each finding as soon as it has it | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 3 |
| The Antigravity instructions check the model list before the start | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| An Antigravity model list that cannot be read starts the helper as today | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A model that is not offered follows the recorded route, and never a silent fallback. A fallback that is missing too stops the step and names both models | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A replacement for a killed Antigravity helper gets a new `name` (held by `the Antigravity instructions check the model list first`) | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A file named by three tasks has its diff printed once | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| A matched task names its paths, and the diff is found under the file | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| No diff is printed for a file outside the matched set | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| The prompt that reads the `currency` output, and its copy on each of the five hosts, takes each diff from `files` by path and asks for none under a task | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
