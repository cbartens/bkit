## Session Prompt — this run's, newer than everything below

/bkit-build #1211 publish=false

## Issue description — oldest

###### bkit:blocked-by start
- #1180
###### bkit:blocked-by end

### Problem

A run sometimes reaches a question it cannot settle by itself: a hard blocker (`Recommended: none`), or a choice a rule reserves to the owner. What happens next depends on who is there, and one of the three cases ends the run as failed although nothing went wrong.

Read on `dev` at `481c4860d`:

<!-- prettier-ignore -->
| Who is there | What the run does today |
| --- | --- |
| The owner, in a session | Asks and waits, even with `ask: false` (`.bkit/core/.bkit/workflows.md:1049`, "Hard blockers are still asked in a session"). |
| The manager ([#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)) | The worker is a session, so it asks. The manager answers or passes the question to the owner. |
| Nobody (`runtimeHeadless` true, GitHub Actions) | Takes the Failure Path (`.bkit/core/workflows/bkit-build.md:257`, `.bkit/core/.bkit/workflows.md:1017` and `:1049`). |

The third row costs three things:

- **The run starts over.** A `FAILED` run is not resumed; the next start is a new run (`.bkit/core/.bkit/workflows.md:353`). The open question is no longer the point the run picks up at.
- **The issue is sent to the wrong place.** The Failure Path adds `bkit:failed` and can name `/bkit-debug` as the next step. Debug fixes defects. It cannot answer a question meant for the owner.
- **Waiting is invisible.** A run that stops and waits (the owner's own `Stop`, `.bkit/core/.bkit/workflows.md:1027`) stays `IN_PROGRESS` with a handover comment and no label. `bkit:failed` is the only label that says "this needs a person", so a waiting run and a healthy run look the same on the board.

An unanswered question is not an error.

[#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180) already moves one case off the Failure Path: with `ask: false`, a used-up limit takes the recommended `Stop`, hands over and stays resumable. Its Task 13 makes that resume work in build, debug and ship: the automatic `Stop` stays listed but does not settle the question, a resume in a session asks, and a resume with nobody there stops again. This issue covers the rest, so that every workflow treats "nobody could answer" the same way.

### Outcome

One rule for build, debug and ship, written once in `.bkit/core/.bkit/workflows.md` § Ask points. It keeps two things apart: whether a question has an answer, and who is there to give one.

1. **The run can go on by itself** (a recommendation other than `Stop` exists and no rule reserves the choice): it takes the recommendation and records it under `## Decisions Taken Without You`. Unchanged.
2. **The run cannot go on by itself** (the recommendation is `Stop`, there is none, or a rule reserves the choice): the question is open. Only an answer from the owner or the manager closes it. A `Stop` the run took by itself is a record that nobody answered, never an answer.
3. **An open question always ends in the same waiting state.** Only who is told differs:

<!-- prettier-ignore -->
   | Who is there | What happens |
   | --- | --- |
   | The owner, in a session | Asked, whatever `ask` says. |
   | The manager | The worker asks the manager, which answers what it may or passes it to the owner. |
   | Nobody | The question goes into the handover and onto the issue, the lock is released, and the run stays `IN_PROGRESS`. No `workflow-failed` row, no `bkit:failed`. |

4. **Every resume checks in the same order.** An answer is recorded: follow it. No answer and someone is there: ask. No answer and nobody is there: stop again at the same question.
5. **A waiting run carries a label.** The handover that ends a run on an open question sets it, and the next start of that run clears it.
6. **An unattended job that ends waiting ends red**, with the open question in its job summary. The run's own state stays `IN_PROGRESS`.

`ask: false` then means "do not interrupt while the run can go on", not "never ask".

### Success criteria

- A headless build that reaches a hard blocker or an owner-reserved choice ends with a handover that carries the question, and the run stays `IN_PROGRESS`. It writes no `workflow-failed` row and sets no `bkit:failed` label.
- The next start of that run follows a recorded owner or manager answer, asks the open question when started in a session, and stops again at the same question when headless, without posting a second handover comment.
- An issue whose run waits on an open question carries the waiting label, whoever stopped it (a headless run, or the owner's own `Stop`). An issue whose run is running, failed or done does not.
- An unattended job that ends waiting reports failure and names the open question, and the job that starts unattended runs does not start a waiting run again until an answer is recorded.
- Build, debug and ship point at one statement of the rule, and a test fails when an ask point sends an open question to the Failure Path.

### Constraints and non-goals

- **Errors keep the Failure Path.** A failed command, a refused gate, a used-up recovery budget and missing authorization are failures, not questions.
- **Step 1 questions stay as they are.** The branch-name, issue-reference and more-than-one-issue asks, and debug's "which branch did you mean" ask, come before the run holds its lock or has a status file, so there is nothing to resume.
- **Deliberate no-owner routes stay as they are.** The design grill assumes every answer when nobody is asked, and ship's Confirm Assumed Items defers and merges.
- **`ask` stays fixed for the run** (`.bkit/core/.bkit/workflows.md` § Ask points, "Limits are fixed for the run"). A resume never re-reads it.
- **Who may answer is out of scope.** [#1153 — Who may answer each ask-the-human rule in a managed run](https://github.com/cbartens/bkit/issues/1153) decides which questions the manager may answer, and [#1073 — `/bkit-manage` with PR landing](https://github.com/cbartens/bkit/issues/1073) builds the manager's own answer value.
- **All hosts and all three trackers behave the same.** The change sits in the workflows and the engine, not in one host's settings, and the label works on GitHub, Linear and Jira the way `bkit:failed` does.
- **The label is a rule change.** It adds to `Tracker next labels` and `Tracker workflow labels` in `.agents/rules.md`, so the `.bkit/instructions.md` entry comes first and the no-flag `instructions:sync` check runs before the write.
- **Built from `dev` after #1180 lands**, on top of its Task 13. `### Tasks`, `### Derived Test Matrix` and `### Edge Cases` are written into this issue once that task is committed, because it rewrites the lines these tasks name.

### Where the change lands

Traced on the #1180 branch at `ec62c45c6`, the base this issue builds on:

<!-- prettier-ignore -->
| Workflow | Point | Change |
| --- | --- | --- |
| build | Decision Pause, hard blockers left with nobody there (`decisions apply --by=headless` exit 4 with `RUNTIME_HEADLESS` true, `.bkit/core/workflows/bkit-build.md`) | Goes to the Stop handover instead of the Failure Path. The resume already exists: the owner's own `Stop` uses it. |
| debug | The "which CI run did you mean" ask (`runs locate` exit 8 or 82, `.bkit/core/workflows/bkit-debug.md`) | Its default reads "the run stops when nobody can be asked", and no line says how. The build confirms the route and sends it to the handover. |
| ship | None | The Merge Question is #1180's. Confirm Assumed Items defers on purpose. |
| all six | The `Labels` line, the handover and `workflows start` | The waiting label is set and cleared. |
| auto and the cloud job | The job that starts unattended runs | Ends red on a waiting run and does not start it again without an answer. |

The label touches every place `bkit:failed` is handled: `.bkit/core/engine/commands/workflow/issues.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/trackers.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, the six workflow files and `.bkit/templates/tracker/bkit-tracker-guide.md`. About nine tasks in all.

### Decisions already made

- Owner, 7 December 2026 (#1180): with `ask: false`, a recommended `Stop` ends the run with a handover and the run stays resumable, instead of taking the Failure Path.
- Owner, 11 December 2026: a workflow must be resumable in every case, whether it runs by itself or under the manager. Under the manager, the manager tries to decide, passes the question to the owner when it cannot, and the run resumes once decided. In a session, the run stops and asks. The owner asked whether an unattended run that cannot ask should fail. The agent recommended waiting instead of failing, for the three costs under Problem, and the owner asked for this issue to be filed with that outcome.
- Owner, 11 December 2026: a waiting run is marked with a new label, set by the handover and cleared by the next start. The owner took the agent's recommendation. The name `bkit:waiting` is the agent's proposal, and the owner may change it.
- Owner, 11 December 2026: an unattended job that ends waiting ends red, with the open question in its job summary. The owner took the agent's recommendation.
- Owner, 11 December 2026: no `/bkit-plan` run. The tasks go into this issue and it runs through `/bkit-build` (`next:build`).

### References

- `.bkit/core/.bkit/workflows.md` § Decision Pause, § Ask points, § Failure Path, § `status.jsonl` (Resume rule), § Tracker Integration
- `.bkit/core/workflows/bkit-build.md` § Decision Pause; `.bkit/core/workflows/bkit-debug.md` Loop Question; `.bkit/core/workflows/bkit-ship.md` § Merge Question
- `.bkit/core/engine/commands/workflow/decisions.ts` `applyRecommendations`; `.bkit/core/engine/commands/workflow/counters.ts` `grant`
- [#1136 — Run all orchestrators on top tier and default non-grill ask to false](https://github.com/cbartens/bkit/issues/1136): with `ask` off by default, more runs reach a question with nobody asked.
- [#1193 — Status rows: one set of types for owner and manager directions](https://github.com/cbartens/bkit/issues/1193): the reference for any status row or field this change adds.
- `.agents/rules.md` § Project Goals, `Runs finish unattended`

## Issue comment — posted 2026-12-11T01:41:51.000Z

### 11 December 2026 · Route changed to build, two open questions answered (owner decision)

The issue body was edited in place. It is the current text; this comment lists what changed.

**Changed**

- **Route:** `next:plan` → `next:build`. The owner decided there is no `/bkit-plan` run: the tasks go into this issue. The first routing assumed the change altered how runs resume. A trace showed build reuses the Stop handover and resume that already exist, and the whole change is about nine tasks.
- **Open question 1 (what marks a waiting run):** answered A, a new label set by the handover and cleared by the next start. Now Outcome item 5 and a success criterion. The name `bkit:waiting` is the agent's proposal.
- **Open question 2 (how the unattended job ends):** answered A, red with the open question in the job summary. Now Outcome item 6 and a success criterion, which also says the job that starts unattended runs does not start a waiting run again without an answer.
- **Problem, last paragraph:** now names Task 13 of [#1180 — Rules: one decision order for all agents, Project Goals break ties](https://github.com/cbartens/bkit/issues/1180), the owner-directed fix this issue builds on.
- **Constraints:** the "plan first lists every ask point" line is replaced by the trace itself (new section `Where the change lands`). Added: the label works on all three trackers, and it is a rule change in `.agents/rules.md`.
- **Ship:** was "not traced", now "no change". Its only questions are the Merge Question (#1180's) and Confirm Assumed Items (defers on purpose).
- **Debug:** was "two questions not traced", now one. The "which branch" ask comes before the run exists and stays as it is. The "which CI run" ask is in scope, and no line says what it does when nobody is there.

### Dropped

- `### Open questions`: both questions are answered and moved to `Decisions already made`.

**Still to come:** `### Tasks`, `### Derived Test Matrix` and `### Edge Cases`, written once #1180's Task 13 is committed, because it rewrites the lines these tasks name. On the #1180 branch at `ec62c45c6` its tests are written and its code is not.

## Issue comment — posted 2026-12-14T05:52:29.000Z

Owner decision (2026-12-14): use `bkit:question` aligned to [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) (instead of `bkit:waiting`), authorize editing `.github/workflows/bkit-cloud.yml` (and template), and keep `next:build` after populating `### Tasks` against current `dev`.

## Issue comment — posted 2026-12-15T15:55:46.000Z

### Owner Decisions & Scope Updates

- **Waiting label name:** `bkit:question` (replacing the proposed `bkit:waiting`).
- **Route:** Keep `next:build` (no `/bkit-plan` run); task blocks below follow the `change` shape so `@bkit-build-plan-convert` produces 2 task groups directly.
- **Authoring:** Update shared rule and label clauses in `.bkit/instructions.md` first (preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync`), keep workflow and prompt prose minimal and dense per `.bkit/core/.bkit/authoring.md` (within `bkit:text:ceiling`), and leave internal issue numbers out of shipped files.

### Breaking Changes & Naming

- **New additive label:** `bkit:question` on GitHub, Linear and Jira (additive alongside the active phase label, moves Linear/Jira state to `review`, cleared by phase start, `bkit:failed` and `next:*` transitions).
- **New CLI flags / verb:** `--question=on|off` on `bkit issues labels`, `--question` / `--no-comment` / `--issue` / `--label` on `bkit workflows handover`, and `bkit workflows waiting`.
- **Sensitive-file changes (owner-authorized):**
  - `.bkit/templates/.github/workflows/bkit-cloud.yml`: extend `bkit_gate` to skip waiting runs carrying `bkit:question` until an owner or manager answer is recorded, expose `issue` and `fid` from `context`, and add a post-agent `if: success()` `bkit workflows waiting` step to the `run` (claude), `opencode` and `codex` jobs so a waiting run ends red with the open question in `$GITHUB_STEP_SUMMARY`.
  - `.github/workflows/bkit-cloud.yml`: mirror the template changes in lockstep (preserving the repo's runner and Node-version substitutions checked by `dogfood-templates.test.ts`).

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Headless build hits `decisions apply --by=headless` exit 4 (hard blocker or owner-reserved choice such as an unnamed sensitive file) | Routes to Decision Pause step 7 handover, records `owner-pause`, sets `bkit:question` (and `review` state on Linear/Jira), releases the lock and stops `IN_PROGRESS` with no `workflow-failed` row and no `bkit:failed` label. |
| Headless debug hits `runs locate` exit 8 or 82 (ambiguous or missing CI run) | `RUNTIME_HEADLESS` is already held from Step 2 sub-step 2; routes to Loop Question steps 5-6 handover (`resumes at Step 2.`), sets `bkit:question`, releases the lock and stops `IN_PROGRESS`, never Failure Path. |
| Owner chooses `Stop` in a live session (build Decision Pause, debug Step 2 `runs locate` / Loop Question / Step 6 or 8 sensitive file, ship Merge Question) | Writes handover via `workflows handover --post --question`, sets `bkit:question`, releases the lock and stops `IN_PROGRESS`. |
| Headless run resumes an already-waiting run with no answer recorded | Step 1 clears `bkit:question`, then the workflow reaches the same open question, skips re-invoking `@bkit-debug-abort-handover`, restores `bkit:question` via `workflows handover --post --question --no-comment` (and engine `engine-action` dedup also blocks a second comment), releases the lock and stops without posting a second handover comment. |
| Live session resumes a waiting run with no answer recorded | Clears `bkit:question` at Step 1 and asks the open question even when `ask` is `false`. |
| Resumed run has a recorded owner or manager answer | Clears `bkit:question` at Step 1 and follows the recorded answer without re-asking; `bkit_gate` in `bkit-cloud.yml` allows the run to start once `workflows waiting --check-answered` confirms the answer. |
| Failure Path runs on a waiting issue (or `issues labels --failed=on` / `workflows fail --post`) | Adds `bkit:failed` and drops `bkit:question`; Failure Path `workflows handover` (without `--question`) never adds `bkit:question`. |
| Conflicting label flags (`--question=on` with `--phase`, `--failed=on` or `--next`) | `bkit issues labels` refuses with exit 2 and writes nothing. |
| Waiting handover on a branch with an open PR (e.g. ship or PR-mode debug) | `workflows handover --post --question --push` keeps exit 9 (`open-pr`, no push), still posts the handover comment and writes `bkit:question`, and follows `route: stop`. |
| Unattended cloud job (`claude`, `opencode` or `codex`) ends waiting on an open question | Agent exits cleanly, then the job's post-agent `bkit workflows waiting` step writes `### Waiting on open question` (naming the open question) to `$GITHUB_STEP_SUMMARY` and exits 1 (job ends red) while `status.jsonl` stays `IN_PROGRESS` with no `workflow-failed` row. |
| CI-driven `workflow_run` fires for an issue carrying `bkit:question` with no recorded answer | `bkit_gate` in `bkit-cloud.yml` logs `waiting`, writes the summary row and skips (`skip=true`, exit 0) without starting an agent. |
| Pre-lock Step 1 questions (branch name, issue reference, ambiguous issue/branch) and deliberate no-owner routes (design grill, ship Confirm Assumed Items) | Unchanged; no `bkit:question` label or waiting handover is added. |
| Tracker read failure (`labels: null` / `labelsWrite.done: false`) during `workflows handover --post --question` | Prints `add`, `remove`, `labels: null` and `trackerState` so the workflow applies the existing one-read MCP fallback without failing the handover. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `issues labels` adds `bkit:question` while keeping the phase label and setting `review` state on Linear and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `issues labels` clears `bkit:question` on `--phase`, `--failed=on`, and `--next` transitions | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `issues labels` rejects `--question=on` combined with `--phase`, `--failed=on`, or `--next` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `issues labels --write --question=on` writes `bkit:question` and `review` state across GitHub, Linear, and Jira | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `issues labels --question=on` clears `bkit:failed` when both would otherwise coexist | Unit | `.bkit/core/engine/commands/workflow/issues.test.ts` |
| `workflows handover --post --question` writes `bkit:question`, sets `review` state, and prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows handover --post` without `--question` (Failure Path) never adds `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows handover --post --question` deduplicates the handover comment on re-stop at the same open question while still restoring `bkit:question` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows handover --post --question --no-comment` restores `bkit:question` without posting a handover comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows fail --post` drops `bkit:question` when adding `bkit:failed` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows waiting` exits 1 and writes the open question to `--summary-file` when an active run stopped on an open decision | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows waiting` exits 1 and quotes the handover question when debug or ship stopped `IN_PROGRESS` without a decision file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows waiting --check-answered` reports `answered: true` once an owner or manager answer is recorded | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows waiting` exits 0 for a `DONE` or `FAILED` run | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `workflows waiting` leaves `status.jsonl` `IN_PROGRESS` with no `workflow-failed` row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| Synced `tracker-workflow-labels` and `workflow-labels` clauses include `bkit:question` cleared at start and failure across rules and all six workflows | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| `bkit-utility-update-tracker.md` preserves `bkit:question` in review state with no `next:*` labels | Unit | `.bkit/core/engine/tools/instructions.test.ts` |
| Managed `.agents/rules.md` block stays synced with `.bkit/core/.agents/rules.md` and names `bkit:question` | Unit | `.bkit/core/engine/audits/repo/rules-sync.test.ts` |
| No ask point in `bkit-build.md`, `bkit-debug.md`, or `bkit-ship.md` sends an open question to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` |
| `bkit-build.md` Decision Pause step 7 records `owner-pause` for headless stops too | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` |
| `bkit-build.md` Decision Pause handover passes `--question`, handles `labelsWrite` fallback, and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `bkit-debug.md` Loop Question handover passes `--question`, Step 2 `runs locate` exit 8/82 routes headless and Stop to Loop Question steps 5-6, and headless re-stop uses `--no-comment` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `bkit-ship.md` Merge Question handover passes `--question` and uses `--no-comment` on headless re-stop | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |
| `bkit_gate` in `bkit-cloud.yml` skips with `waiting` verdict and writes a summary row when `bkit:question` is on the issue with no recorded answer | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` |
| `bkit_gate` in `bkit-cloud.yml` passes when `bkit:question` is present but an owner or manager answer is recorded on the branch | Integration | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` |
| All three `bkit-cloud.yml` runner jobs (`run`, `opencode`, `codex`) run `bkit workflows waiting` with `--summary-file` after the agent succeeds | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` |
| `bkit-cloud.yml` `context` job exposes `issue` and `fid` outputs for the runner jobs | Integration | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` |
| `.bkit/core/.bkit/workflows.md` states the single open-question rule in § Ask points without sending headless blockers to the Failure Path | Unit | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` |
| `.bkit/templates/tracker/bkit-tracker-guide.md` documents `bkit:question` in phase transitions and label descriptions | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` |

### Tasks

<!-- bkit:group 1 start -->

### TASK GROUP 1: Engine — `bkit:question` transitions, question handover, waiting check and shared rules

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit:question` label transitions and review state to `bkit issues labels`
  - **UPDATE:** `LabelTransition`, `transitionLabels`, `trackerState`, `labelTransition`, `issuesCommand` in `.bkit/core/engine/commands/workflow/issues.ts`: export `QUESTION_LABEL = "bkit:question"`; add `question?: boolean` and `--question=on|off`; `--question=on` adds `bkit:question`, clears `bkit:failed`, keeps the phase label and returns `states.review` in `trackerState` for Linear/Jira; `--phase=*`, `--failed=on` and `--next=*` clear `bkit:question`; refuse combining `--question=on` with `--phase`, `--failed=on` or `--next` (exit 2).
  - **UPDATE:** `.bkit/core/engine/commands/workflow/issues.test.ts`: add unit tests covering `bkit:question` transitions, flag conflicts, Linear/Jira `review` state and `--write` across GitHub, Linear and Jira.
  - **DONE WHEN:** `bkit issues labels` handles `--question=on|off`, clears `bkit:question` on phase, failed and next transitions, maps Linear/Jira state to `review`, and `.bkit/core/engine/commands/workflow/issues.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `adds bkit:question while keeping the phase label and setting review state` fails on `bkit:question` not being added or Linear/Jira `trackerState` staying null
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:question on phase start, failed, and next transitions` fails on `bkit:question` remaining after `--phase`, `--failed=on`, or `--next`
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `rejects --question=on combined with --phase, --failed=on, or --next` fails on conflicting flags exiting 0 instead of 2
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `writes bkit:question with --write across github, linear, and jira` fails on `--question=on --write` not writing `bkit:question` and `review` state on all three trackers
    - `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:failed when --question=on is set` fails on `bkit:failed` remaining alongside `bkit:question`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `--question` and `--no-comment` to `bkit workflows handover` and drop `bkit:question` in `bkit workflows fail`
  - **UPDATE:** `failVerb`, `writeFailedLabels`, `handoverVerb`, `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: generalize `writeFailedLabels` into a shared label-write helper used by `failVerb` and `handoverVerb`; add `--question`, `--no-comment`, `--issue` and `--label` to `workflows handover` so `--question --post` writes `bkit:question` and `review` state, prints `add`/`remove`/`labels`/`trackerState`/`labelsWrite` (`labels: null` on failed read for MCP fallback), and skips posting a second handover comment when `--no-comment` is set or `status.jsonl` already holds a `question-handover` `engine-action` row for the active run's current progress; ensure `failVerb` drops `bkit:question` via `transitionLabels`.
  - **READ:** `runActionKey`, `postForVerb` in `.bkit/core/engine/commands/workflow/tracker.ts`: engine-action dedup key and `--post` comment delivery contract.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `workflows handover --post --question` sets `bkit:question` (and `review` state), deduplicates re-stop handover comments while restoring `bkit:question`, Failure Path handovers leave `bkit:question` unset, `workflows fail --post` clears `bkit:question`, and `.bkit/core/engine/commands/workflow/workflows.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question sets bkit:question and prints label transition` fails on `bkit:question` not being written or `labelsWrite` being absent
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post without --question leaves bkit:question unset` fails on a Failure Path handover adding `bkit:question`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question` fails on a second handover comment being posted or `bkit:question` not being restored
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question --no-comment restores bkit:question without posting a comment` fails on a comment being posted when `--no-comment` is passed
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post drops bkit:question when adding bkit:failed` fails on `bkit:question` surviving in the failed label set

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add `bkit workflows waiting` for unattended wait detection, answer checks and job summary output
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `waiting` verb (`--workflow` / `--phase`, `--fid`, `--arg`, `--month`, `--issue`, `--worktree`, `--summary-file`, `--check-answered`) that reads the active `IN_PROGRESS` run (`openDecision`, `decision-answer` automatic `Stop`, open `owner-pause`, `{workflow}-handover.md`, and tracker `bkit:question` label when available); emits `{ waiting, answered, workflow, fid, issue, question, handover }`; with `--check-answered` exits 0 with `answered: true` once an owner or manager `decision-answer`, `owner-answer` or `allowance-granted` row settles the wait; without `--check-answered` appends `### Waiting on open question` (naming the open question) to `--summary-file` and exits 1 when `waiting` is true without modifying `status.jsonl`, else exits 0.
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: update `apply` exit 4 help text from `headless → Failure Path` to `headless → handover with bkit:question`.
  - **READ:** `openDecision`, `loopAutoStopped`, `decisionItems` in `.bkit/core/engine/commands/workflow/open-decision.ts`: open pause and automatic-stop detection helpers.
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `bkit workflows waiting` reports waiting vs answered vs non-waiting runs, writes the open question to `--summary-file` and exits 1 only on waiting runs without mutating `status.jsonl`, and `.bkit/core/engine/commands/workflow/workflows.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision` fails on `workflows waiting` not existing, exiting 0, or omitting the open question from `--summary-file`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 with the handover question when debug or ship stopped without a decision file` fails on `workflows waiting` returning `waiting: false` for a debug or ship `IN_PROGRESS` handover
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting --check-answered reports answered true once an owner or manager answer is recorded` fails on a recorded owner or manager answer still reporting `answered: false`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 0 for a completed or failed run` fails on a `DONE` or `FAILED` run being reported as waiting
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row` fails on `status.jsonl` being mutated by the waiting check

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update `.bkit/instructions.md`, `.bkit/core/.agents/rules.md` and `bkit-utility-update-tracker.md` for `bkit:question`
  - **UPDATE:** `.bkit/instructions.md`: update `### tracker-next-labels`, `### tracker-workflow-labels`, `### tracker-failure-label` and `### workflow-labels` (retiring prior versions in `retired` blocks) to document `bkit:question` as the additive waiting label cleared on start and failure and carried without `next:*`; preview with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then apply with `pnpm instructions:sync`.
  - **UPDATE:** `.bkit/core/.agents/rules.md`: carry the synced rules and refresh `.agents/rules.md` managed block via `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
  - **UPDATE:** `.bkit/core/prompts/bkit-utility-update-tracker.md`: carry the synced rules and preserve `bkit:question` in `REVIEW_STATE` with no `next:*` labels.
  - **READ:** `.bkit/core/.bkit/authoring.md`: § All Agent-Read Files and § Docs (no internal issue numbers in shipped text; keep wording dense).
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports clean sync across `.bkit/core/.agents/rules.md`, all six workflows and `bkit-utility-update-tracker.md`, and `.bkit/core/engine/tools/instructions.test.ts` plus `.bkit/core/engine/audits/repo/rules-sync.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure` fails on `bkit:question` being absent from the synced rules or workflow `Labels:` clause
    - `.bkit/core/engine/tools/instructions.test.ts` `update-tracker preserves bkit:question in review state without next labels` fails on `bkit-utility-update-tracker.md` not handling `bkit:question`
    - `.bkit/core/engine/audits/repo/rules-sync.test.ts` `managed rules block names bkit:question alongside bkit:failed` fails on the managed `.agents/rules.md` block lacking `bkit:question`

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Workflows, cloud gate, docs and generated artifacts

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Route headless open questions in `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` to question handover with `bkit:question`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in `**Limits:**`, Decision Pause step 3, step 7 and Gate — Decision Pause, route `decisions apply --by=headless` exit 4 with `RUNTIME_HEADLESS = true` to step 7 handover (never **Failure Path**), record `owner-pause` on every step 7 handover, pass `--question` (with `labelsWrite.done = false` MCP fallback) on both `workflows handover --post` calls in step 7, and on a headless resume stopping again at the same open question skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: move `runtime row` + `runtime assert` (holding `runtimeHeadless` as `RUNTIME_HEADLESS`) into Step 2 sub-step 2 right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`; in Step 2 sub-step 4 (`runs locate` exit 8 or 82), route `RUNTIME_HEADLESS = true` and owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never **Failure Path**); in **Loop Question** step 2 (keeping the existing `LOOP_ASK = false → take step 3's recommendation` structure) and step 5, pass `--question` (with `labelsWrite` fallback), and on a headless resume over an automatic `Stop` skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: in **Merge Question** step 1 and step 3, pass `--question` on `workflows handover --post` (with `labelsWrite` fallback), and on a headless resume over an automatic `Stop` skip `@bkit-debug-abort-handover` and run `workflows handover --post --question --no-comment` before releasing the lock.
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Workflows Only and § Before You Save (keep total workflow word count within `bkit:text:ceiling`).
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** No ask point in `bkit-build.md`, `bkit-debug.md` or `bkit-ship.md` routes an open question to **Failure Path**, every waiting/Stop handover passes `--question` (and `--no-comment` on headless re-stop), and `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` and `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `no ask point in build, debug, or ship sends an open question to the Failure Path` fails on `bkit-build.md` exit 4 headless routing to `**Failure Path**` or `bkit-debug.md` `runs locate` exit 8/82 lacking the headless handover route
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `build Decision Pause step 7 records owner-pause for headless stops too` fails on `owner-pause` being gated behind `PAUSE_ASK = true`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover` fails on Decision Pause handover missing `--question` or headless re-stop missing `--no-comment`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover` fails on Loop Question handover missing `--question` or Step 2 `runs locate` exit 8/82 not routing headless/Stop to Loop Question steps 5-6
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release` fails on Merge Question handover missing `--question` or headless re-stop missing `--no-comment`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Gate `bkit:question` in `bkit-cloud.yml` `bkit_gate` and fail unattended runner jobs red on waiting runs
  - **UPDATE:** `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml`: in `context` job `ctx` step, expose `issue` and `fid` outputs and extend `bkit_gate` so an issue carrying `bkit:question` skips with verdict `waiting` (log notice + `$GITHUB_STEP_SUMMARY` row, `skip=true`) unless `bkit_cli workflows waiting --phase="$PHASE" --fid="$FID" --check-answered --json` reports `answered: true`; in `run` (claude), `opencode` and `codex` jobs, add an `if: success()` post-agent step running `bkit workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --issue="$BKIT_ISSUE" --fid="$BKIT_FID" --summary-file="$GITHUB_STEP_SUMMARY"` so a run ending waiting writes the open question to `$GITHUB_STEP_SUMMARY` and exits 1 (red) while keeping `status.jsonl` `IN_PROGRESS`.
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: preserve the exact placeholder diff count between template and repo copy (`runs-on` x4, `node-version` x3).
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit_gate` skips issues carrying `bkit:question` until answered, all three runner jobs run the post-agent `workflows waiting` check, `.bkit/templates/.github/workflows/bkit-cloud.yml` and `.github/workflows/bkit-cloud.yml` stay in lockstep, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`, `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `bkit:question on the issue gives waiting verdict, skips dispatch, and writes a summary row` fails on `bkit_gate` dispatching when `bkit:question` is present with no recorded answer
    - `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `bkit:question with a recorded owner answer passes the gate so the run resumes` fails on `bkit_gate` skipping after an owner `decision-answer` row settles the open decision
    - `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` `all three cloud runner jobs check bkit workflows waiting after the agent succeeds` fails on `run`, `opencode`, or `codex` lacking the post-agent `workflows waiting` step with `--summary-file`
    - `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` `context job outputs issue and fid for runner jobs` fails on `context.outputs` missing `issue` or `fid`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Consolidate the single open-question rule and `bkit:question` documentation across shipped docs and tracker guide
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: write the single unattended open-question rule once in § Ask points (separating "can go on" vs "open question" from "who is there": session asks, manager answers/escalates, headless hands over `IN_PROGRESS` with `bkit:question`, resume checks answer → ask → stop again without a second handover comment); update § Decision Pause, § `/bkit-debug` (Step 2 `runs locate` exit 8/82), and § Tracker Integration (`bkit:question` additive label and transitions).
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: document `bkit:question` in § Interaction catalog (`issue-update-phase`, `issue-update-failed` and waiting handover).
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: document `bkit_gate`'s `waiting` verdict on `bkit:question` and the post-run red exit + job summary naming the open question.
  - **UPDATE:** `.bkit/templates/tracker/bkit-tracker-guide.md`: add `bkit:question` to the phase-event table, human assignees guidance and label descriptions table.
  - **READ:** `.bkit/core/.bkit/authoring.md`: § All Agent-Read Files and § Docs.
  - **DEPENDS ON:** 4, 5, 6
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md` holds the one canonical rule with no remaining headless-to-Failure-Path claim, all four docs document `bkit:question` consistently, and `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` and `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` `workflows.md states the single open-question rule without sending headless blockers to the Failure Path` fails on `.bkit/core/.bkit/workflows.md` still routing headless hard blockers to the Failure Path or omitting `bkit:question` in Tracker Integration
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-tracker-guide.md documents bkit:question in transitions and label descriptions` fails on `.bkit/templates/tracker/bkit-tracker-guide.md` omitting `bkit:question`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Rebuild `dist/`, sync CLI docs, render installed mirrors and refresh snapshots
  - **UPDATE:** `.bkit/core/.bkit/cli.md` (via `pnpm cli:sync`), `dist/` (via `pnpm build`), rendered mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.opencode/`, `.codex/`, `docs/templates/` (via `pnpm tsx .bkit/core/engine/cli.ts upgrade`), and `.bkit/core/engine/render/__snapshots__/*.txt` (via `vitest run .bkit/core/engine/render -u`).
  - **DEPENDS ON:** 1, 2, 3, 4, 5, 6, 7
  - **DONE WHEN:** `pnpm build`, `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:check:dist`, `pnpm bkit:text:ceiling`, `pnpm bkit:gate:static` and the render snapshot suite pass, and a `node dist/cli.js` dogfood check on a scratch consumer confirms `bkit issues labels --question=on`, `bkit workflows waiting` and rendered mirrors.
  - **TEST FIRST:** n/a — generated build output, CLI doc sync and rendered mirrors verified by static, dist and render checks

<!-- bkit:task 8 end -->

<!-- bkit:group 2 end -->

## Issue comment — posted 2026-12-18T12:36:12.000Z

## Owner answer, 2026-12-18: record two host limits instead of building them

The owner's exact words: "all as recommended", given in the [#1094 — Manage: v6.4 milestone](https://github.com/cbartens/bkit/issues/1094) manager chat on 2026-12-18 and relayed by the #1094 manager. The question was: record Cursor's native triggers and Antigravity's lack of a cloud job as host limits in `cloud.md`, instead of building them. Answer: **yes**.

- **Cursor:** its cloud runs start from Cursor's own Automations, not from `bkit-cloud.yml`. bkit does not build a `bkit-cloud.yml` route for Cursor.
- **Antigravity:** there is no `bkit-cloud.yml` runner job for it, and bkit does not add one. The same answer was given on [#1283 — Feature: Close five-host parity gaps and gate them pre-release](https://github.com/cbartens/bkit/issues/1283#issuecomment-7840525577) (question 1d).

Both go into `.bkit/core/.bkit/cloud.md` as recorded host limits under Task 7, which already updates that file. Nothing is built for either host.

## Issue comment — posted 2026-12-22T02:34:59.000Z

**Answered: Q24 A · Approve the specified scope and limits, by owner, 22 December 2026 at 02:41 UTC.**

## Q24 · Reply in the manager chat

**Recommend A · Step 3.** One unanswered question should produce one resumable handoff. Reuse the run record and existing labels. The unattended job must still signal non-success and explain the wait, so it cannot be mistaken for a passing job. An actual command failure keeps the failure path. No new queue, polling service or permission to answer.

### Scope and options

[#1211 — Unattended runs wait on open questions instead of failing](https://github.com/cbartens/bkit/issues/1211)

**Q24 — Keep unanswered workflow questions resumable**

In `.github/workflows/bkit-cloud.yml` and `.bkit/templates/.github/workflows/bkit-cloud.yml`, expose `issue` and `fid` in `context`, have `bkit_gate` check for recorded answers, and make `run`, `opencode` and `codex` jobs report a waiting question in their failure summary. Sync `tracker-next-labels`, `tracker-workflow-labels`, `tracker-failure-label` and `workflow-labels` in `.bkit/instructions.md`, the source rules, workflows and rendered copies. Preserve who may answer, real failure paths and credential settings.

- A) Approve the precise cloud and rule changes in the task list.
- B) Hold this change. Independent work continues.

I recommend A under decision step 3. The [task list](https://github.com/cbartens/bkit/issues/1211#issuecomment-7740988220) distinguishes a pending question from a broken workflow. Without a reply this change stays on hold.

```text
Q24 A
```

```text
Q24 B
```

Normal review, test and retry limits apply. Stop before any additional protected change. Reply in the manager chat.

<!-- manage-1094:question-24 -->
