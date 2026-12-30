# Helpers Stall or Get Stopped Mid-Work Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

A helper is an agent that a workflow starts for one step. The December 2026 friction audit found six faults that stop a helper before its work is done, or leave the run with no way on. They were recorded 23 times up to 29 December 2026.

<!-- prettier-ignore -->
| Fault | Audit finding | Times | Fixed by |
| --- | --- | --- | --- |
| The run has no route when the model provider stops a helper. | friction-4 (`HIGH`) | 2 | Task 1 |
| The 20-minute timer stops helpers that are only slow. | friction-13 (`MEDIUM`) | 10 | Task 2 |
| The code helper's prompt tells it to run a gate. | friction-18 (`MEDIUM`) | 4 | Task 3 |
| The second plan reviewer can run out of turns twice. | friction-19 (`MEDIUM`) | 4 | Task 3 |
| On Antigravity, nobody checks that a helper's model is still offered. | friction-24 (`MEDIUM`) | 2 | Task 4 |
| The plan check before a build prints the same diff many times. | friction-40 (`MEDIUM`) | 1 | Task 5 |

The cause of the provider stop is likely, not proven. This plan covers only these six findings; the rest of the audit report is context.

All five issue tasks still fit today's code and each serves a success criterion, so none is dropped. The plan corrects these points in them:

<!-- prettier-ignore -->
| Issue text | Correction | Reason |
| --- | --- | --- |
| Task 1: extend **Interrupted review** or its equivalent. | A separate **Provider stop** bullet, the same in all four workflows. | **Interrupted review** covers reviewers only, `bkit-debug.md` has no such bullet, and the tests under `interrupted reviewers` fix its carriers to build, design and plan. |
| Task 2: only `tests.ts` changes in the engine. | `waitForRoom` in `junit.ts` changes too. | A load wait happens before the run joins the lock queue, so `tests progress` cannot see it today. |
| Task 3: `TEST FIRST: n/a — text only an agent reads`. | Two planned tests, and three existing assertions change. | `local-gate-audit.test.ts` and `models-table-parity.test.ts` check this exact text, so the change has a test that can fail. |
| Task 4: use the owner's fallback. | One sentence depends on the owner's answer (Q1). The rest does not wait for it. | The owner has not chosen a model yet. |
| Task 5: only `tasks.ts` changes. | The prompt that reads the output changes in the same task. | `bkit-build-plan-current.md` reads the diff under each task, and that field goes away. |
| References: `docs/failures.jsonl` keys `antigravity-model-unavailable` and `currency-duplicate-hunks`. | Neither key is in that file today. | Only `.bkit/friction.jsonl` holds a related row, `1079-plan-current-tasks-currency-duplicate-hunks`. |

**Workstreams:** none named, so the plan covers the whole issue.

**Related Issues:**

The input carries no issue states, and this step did not look them up.

- #1401 — Helpers stall or get stopped mid-work and the run cannot recover (this issue) — https://github.com/cbartens/bkit/issues/1401
- #843 — Friction triage (state not checked) — https://github.com/cbartens/bkit/issues/843
- #1272 — Use evidence summaries in the failure diagnosis prompt (state not checked) — https://github.com/cbartens/bkit/issues/1272
- #1355 — Wake the manager when a worker stalls, on all five hosts (state not checked) — https://github.com/cbartens/bkit/issues/1355
- #1196 — Friction report: 26 entries from bkit 6.3.0 (state not checked) — https://github.com/cbartens/bkit/issues/1196

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A helper is an agent a workflow starts for one step. Six faults stop a helper before its work is done, or leave the run with no way on.

### Success Criteria

- A helper the provider stops is started once more. A second stop ends the step with the provider's reason in the run's record.
- A helper that shows progress is not stopped by the timer, and time spent waiting for machine load is credited back like time spent waiting for the lock.
- The code helper runs only its tasks' own tests plus lint and types on changed files, and never hands back while its own run is still going.
- On Antigravity, a model that is not offered is noticed before the start, and the step uses the fallback the owner chose and records it.
- `bkit tasks currency` prints each changed file's diff once.

### Process Sketch

- **WHEN** the model provider stops a helper **→ THEN** the workflow starts the same helper once more in a fresh context.
- **WHEN** the provider stops it a second time **→ THEN** the step ends, and the provider's message is in the run's record.
- **WHEN** a helper waits for a busy machine, changes files or runs a locked test **→ THEN** it keeps its working time.
- **IF** a helper shows no new log lines, changed files or running test for the whole timer **→ THEN** it is stopped, as today.
- **WHEN** the code helper finishes its tasks **→ THEN** it runs its own test files, lint and types, waits for those runs to end, and leaves the gate to the workflow.
- **IF** Antigravity no longer offers a helper's model **→ THEN** the step uses and records the owner's fallback, or stops and names the missing model when none is set.
- **WHEN** a file is named by several tasks **→ THEN** `bkit tasks currency` prints its diff once.

### Concrete Example

**Setup:** The owner has started a managed build of a plan with three tasks that all name `src/shared.ts`. The machine is busy with other builds, and each helper has a budget of 20 minutes.

**Steps:**

1. The build checks the plan against `dev` → `bkit tasks currency` lists three tasks and prints the diff of `src/shared.ts` once.
2. The code helper writes code for 15 minutes → each check of `bkit tests progress` sees changed files and restores the whole budget.
3. The helper runs its own test files, lint and types, and hands back when they have ended → the workflow runs the group gate.
4. The gap-fixing helper waits 12 minutes because the machine's load is above its limit → those 12 minutes are credited back.
5. The provider stops the review helper → the workflow starts it once more, and it finishes.

**Outcome:** The build reaches its next group with no helper stopped mid-work and no question to the owner.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A helper shows no new log lines, changed files or running test for the whole timer | Stopped, as today |
| No fallback model is set for an Antigravity helper | The step stops and names the missing model, as today |
| The process that waited for load is killed | Its note goes stale after 30 seconds and earns no more credit |
| The load-wait note cannot be written or read | The failure is logged, the test run goes on, and the time is charged, as today |
| Two runs with the same helper name are active at once | The state is `ambiguous` and the time is charged, as today |
| The checkout is not a Git repository | No activity is seen, and the time is charged, as today |
| Only the engine's own records changed (`status.jsonl`, `.bkit/*.jsonl`, `.lock`) | This does not count as activity |
| A snapshot from an older bkit is open during an upgrade | It reads as damaged and expires, as a damaged snapshot does today |
| The Antigravity model list cannot be read | The helper starts as today, because an unreadable list proves nothing |
| No task matches a landed change | `bkit tasks currency` prints no task and no file, and exits 0 |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test. This repository has no @live or E2E tier.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Build, debug, design and plan carry the same route for a helper the provider stops | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 1 |
| `tests progress` credits machine-load waits as well as lock waits | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `tests progress` extends the timer for a helper with new log lines, changed files or a running test | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| New lines in the helper's report count as activity, and the engine's own records do not | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A running test restores the budget, and only a verified waiter earns credit | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| A real process that waits for load is seen and credited by a second process | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 2 |
| Each of the five `manage` prompts takes the helper budget from `tests progress` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| The code helper checks its own files, starts no gate and waits for its own runs | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| The second plan reviewer has 200 turns in its prompt and in the models table | Unit | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 3 |
| The Antigravity instructions check the model list before the start | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A model that is not offered follows the recorded route, and never a silent fallback | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| A file named by three tasks has its diff printed once | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| A matched task names its paths, and the diff is found under the file | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |
| No diff is printed for a file outside the matched set | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 5 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:**

- `bkit tasks currency`: `tasks[].hunks` goes away. A new `files` list holds one `{path, hunks}` entry per changed file, and tasks refer to it by path. The only reader found is `bkit-build-plan-current.md`, which changes in the same task.
- `bkit tests progress`: the private snapshot moves from schema 1 to schema 2. There is no reader for the old shape. A snapshot that is open during an upgrade expires.

**New names:**

- Workflow bullet: **Provider stop**, and its shared-wording entry `workflow-provider-stop`.
- `bkit tests progress` output field: `extendedMs`, the time given back because the helper was active.
- Folder `load-wait/` in bkit's cache folder, with one small file per waiting process.
- Run record row `model-fallback`, only if the owner picks a fallback in Q1.

**Sensitive-file changes:** Every line below is `NOT YET APPROVED`. Each file the plan changes was checked. No CI workflow, hook, guard, permission setting, secret, release or deployment file changes.

- `scripts/gate/bkit-text-ceiling.json` — `NOT YET APPROVED`: raise the word limits for workflows (about 210 words) and prompts (about 30 words) to the exact counts that `pnpm bkit:text:ceiling update` prints at build time, with the reason (Q2).
- `.bkit/core/engine/commands/workflow/tests.ts` — `NOT YET APPROVED`: `helperProgressBudget`, `progressSnapshot`, `observeHelper`, `helperSnapshot` and the `progress` verb credit load waits and restore the budget on activity. The verbs that run tests and gates do not change.
- `.bkit/core/engine/commands/workflow/junit.ts` — `NOT YET APPROVED`: `waitForRoom` writes, refreshes and removes a small note while it waits. The load limit, the wait budget and the result do not change.
- `.bkit/core/engine/commands/lib.ts` — `NOT YET APPROVED`: takes over the one-line helper `cacheDir` from `disk.ts`, unchanged.
- `.bkit/core/engine/commands/workflow/disk.ts` — `NOT YET APPROVED`: imports `cacheDir` instead of defining it.
- `.bkit/core/engine/commands/workflow/tasks.ts` — `NOT YET APPROVED`: the `currency` verb prints one diff per file.
- `.bkit/core/engine/render/hosts.ts` — `NOT YET APPROVED`: the text of `ANTIGRAVITY_SUBAGENT_PROTOCOL` gains the model check.
- `.bkit/core/workflows/bkit-build.md` — `NOT YET APPROVED`: the **Provider stop** bullet, and the budget sentence in § Helper fallback accounting.
- `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md` and `.bkit/core/workflows/bkit-plan.md` — `NOT YET APPROVED`: the **Provider stop** bullet.
- `.bkit/core/prompts/bkit-build-plan-tasks.md` — `NOT YET APPROVED`: the step that runs `bkit tests changed --fallback=bkit:gate:static` becomes the helper's own tests, lint and types. The group gate still runs right after the helper.
- `.bkit/core/prompts/bkit-plan-review-2.md` — `NOT YET APPROVED`: `maxTurns` 100 becomes 200 (Q3).
- `.bkit/core/prompts/bkit-build-plan-current.md` — `NOT YET APPROVED`: reads the diff from `files` instead of from each task.
- `.bkit/instructions.md` — `NOT YET APPROVED`: the shared wording behind the edits above.
- `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md` — `NOT YET APPROVED`: the flat 20-minute timer becomes a 20-minute budget read from `bkit tests progress`.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` — `NOT YET APPROVED`: drops the code helper's `GATE_CALLERS` row, limits the `tests changed … --who=` check to the gap fixer, lets the order check accept the code helper's own checks, and adds the test that it starts no gate.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` — `NOT YET APPROVED`: two new tests.
- `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` — `NOT YET APPROVED`: one new test.
- `dist/` and the installed copies on the five hosts — `NOT YET APPROVED`: generated by `pnpm bkit:generate` from the files above, never edited by hand.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption** `[check this first]`**:** A helper that keeps changing files is working. → If that is wrong, a helper that edits in circles is no longer stopped by the timer. On Claude its turn limit still stops it; the other hosts have no turn limit.
- **Assumption** `[check this first]`**:** When a provider stops a helper, the host returns a message that says so. → If the host returns nothing, the workflow cannot tell a provider stop from a lost report, and the existing report repair or the Failure Path applies.
- **Assumption:** One run of a single test file takes less than the 20-minute budget. Such a run takes no lock, so `tests progress` does not see it as running. → If it takes longer and writes nothing, the helper is still stopped.
- **Assumption:** Two helpers rarely share one checkout at the same time. → Where they do, the work of one also restores the budget of the other, so a stuck helper is noticed only after the busy one ends.
- **Assumption:** Antigravity's model list uses the same IDs as the helper pins, as the Antigravity `manage` prompt already assumes. This was read in the prompt, not tried on a live host. → If the IDs differ, the check reports an offered model as missing.
- **Q1 — Fallback model on Antigravity:** When Google no longer offers the model a helper is set to, may the helper run on another model, and on which one? bkit never switches models silently today, on purpose. → The owner decides, in chat or on the issue.
  - A) Gemini 4 Carbon (`gemini-4-carbon`), at the helper's effort but at most high — it is documented and measured, and runs go on; helpers set to extra-high effort drop to high, and Carbon could be withdrawn too.
  - B) The model of the current chat — always available, with nothing to maintain; its quality depends on what you happened to pick, and a reviewer may then share the author's model.
  - C) None — the step stops and names the missing model, as today; nothing changes silently, but the run waits for you.
  - Recommended: A) Gemini 4 Carbon — `Decision order` step 4: it serves `Quality code out` better than B and `Runs finish unattended` better than C. When Carbon is not offered either, the step stops and names both.
  - Default if unanswered: the plan assumes C. Task 4 still adds the check before the start. Only the sentence about the fallback, and the last part of the fourth success criterion, wait for the answer.
- **Q2 — Raise of the word limits:** The workflows and prompts have a fixed word limit, and a check fails when they grow. This plan adds about 210 words to the workflows (one new rule in four files) and about 30 to the prompts. May the limits go up by the exact number of words added? → The owner approves the exact counts at the build, after the script prints them.
  - A) Raise both limits by the exact growth — nothing else changes; agents read slightly more text on each run.
  - B) Keep the limits and cut the same number of words elsewhere — the size stays the same; the cuts would touch wording that this issue does not cover.
  - Recommended: A) Raise both limits — `Decision order` step 1: B breaks `Scope discipline`.
  - Default if unanswered: the plan stops at Gate 1 until you answer.
- **Q3 — More turns for the second plan reviewer:** The issue asks for 200 turns instead of 100. An earlier decision of yours (`maxturns-tiers-50-100-200-400`) kept the reviewers at 100, because none had run out of turns at that time. The audit has now recorded it four times. Does the new number replace the earlier decision for this one reviewer? → The owner decides.
  - A) Yes, 200 turns — the reviewer can finish its report; a stuck reviewer runs longer before it is stopped.
  - B) No, keep 100 and have it write each finding to its report at once — the earlier decision stands; a reviewer that runs out twice still fails the run.
  - Recommended: A) 200 turns — `Decision order` step 4, goal `Runs finish unattended`. It overturns part of the earlier decision, with new evidence.
  - Default if unanswered: the plan assumes A, because the issue is newer than the decision and names the number.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach:** Change text only: add the **Provider stop** bullet, reword the code helper's step, raise the reviewer's turns, add the Antigravity check, and give the helper timer a larger number.
  - It leaves out the credit for load waits, the timer that follows progress and the single diff per file.
  - It gives up the second and fifth success criteria, and a larger number only makes a stuck helper block longer.
  - The plan does not take it. The issue names all five outcomes as its success criteria. The plan does take the text-only form wherever text is enough (Tasks 1, 3 and 4), and adds no new source file.
- **Provider stop as part of Interrupted review:** Rejected at `Decision order` step 4, goal `Same job, same steps`. That bullet covers reviewers only, and debug does not have it. One separate bullet can read the same in all four workflows.
- **Resume the stopped helper instead of a fresh start:** Rejected at step 3. A resume sends the same conversation again, which holds the content that was stopped. This is reasoned from how a resume works, not measured.
- **Read the machine's load inside `tests progress`:** Rejected at step 1, because it breaks the issue's first edge case: a helper that hangs on a busy machine would earn credit for ever. The note proves that this helper's own run is waiting.
- **Credit activity only for the interval in which it is seen:** Rejected at step 4, goal `Runs finish unattended`. A helper that thinks for three minutes between edits would still use up its budget. Restoring the whole budget matches "shows progress is not stopped by the timer".
- **A setting for the Antigravity fallback:** Rejected at step 4, goal `One home per fact`. The owner picks one model, so one sentence in the protocol is enough. Decision `489-no-code-without-a-production-caller` also speaks against a setting with no value.
- **Limit the size of the `currency` output:** Rejected at step 4, goal `Quality code out`. A cut diff could hide the change that breaks a task.
- **Recommendation for later:** Give `ship` the same **Provider stop** bullet (step 4, goal `Same job, same steps`). See `Suggested Scope Expansion`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The wording of the diagnosis prompt. #1272 changes it. | `Exempt`: it makes a provider stop rarer, while this plan gives the run a way on after one. | #1272 (`docs/deferrals.jsonl` key `1401-diagnosis-prompt-wording`) |
| Waking the manager when a worker stalls. #1355 covers it. | `Exempt`: it concerns the manager's watch over workers, not a helper inside a workflow. | #1355 (`docs/deferrals.jsonl` key `1401-wake-manager-on-worker-stall`) |

## Suggested Scope Expansion

These are candidates for the owner. None is a runbook task.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Give `ship` the **Provider stop** bullet. The **Finish** bullets of `ship` and `debug` also name **Interrupted review**, which neither file defines. | Found while planning | Task 1 | Fold in if the owner agrees: one more copy of the same bullet, about 50 words. |
| Load waits credited in `tests progress` | `docs/deferrals.jsonl` `1225-credit-load-waits-in-tests-progress` | Task 2 | Task 2 delivers the credit. Close that part of the row after the build; its timing-budget part stays deferred. |
| `helperSnapshot` accepts a snapshot file that others can write, and creates folders before it checks its flags | `docs/deferrals.jsonl`, the `1052-helper-timers-build-challenge-low` row for `tests.ts` | Task 2 | Keep deferred: `LOW`, and no success criterion needs it. |
| `pnpm bkit:generate` runs twice around a code step | `docs/deferrals.jsonl`, the `1051-build-code-step-review-low` row for `bkit-build-plan-tasks.md` | Task 3 | Keep deferred. |
| Have the check that the code helper runs name any locked planned test it changed | friction-11, tracked in #1196 | Task 3 | Needs a new home: it builds on `bkit tests changed` in the code helper, which Task 3 removes. |
| Clean-up in the Antigravity rewrite | `docs/deferrals.jsonl`, the `1119-fix-antigravity-skill-challenge-low` row for `hosts.ts` | Task 4 | Keep deferred. |
| Tell an Antigravity helper not to wait on the swarm while its own command runs in the background | friction-67 | Task 4 | Fold in only if the owner wants it: it changes the same text. |
| A turn limit for helpers on the hosts that ignore `maxTurns` | Found while planning | Task 2 | Needs a design decision per host. |

## Security & Privacy

- [ ] **New API Route** — not applicable.
- [ ] **New DB Table/Column** — not applicable.
- [ ] **Role-Gated Mutation** — not applicable.
- [ ] **User Input** — not applicable.
- [ ] **PII** — not applicable: the load-wait note holds a run name, a checkout path, a process ID and a time, stays on the machine, and is never sent anywhere.
- [ ] **Redirect URL** — not applicable.
- [ ] **Webhook** — not applicable.
- [ ] **New Secret/Env Var** — not applicable: `LOCAL_STACK_LOCK_WHO` exists already.

None — no new routes, DB writes, secrets, or user input. Three points for the build:

- `tests progress` reads the load-wait notes as untrusted local files: a note with a wrong shape is ignored, and it can only earn credit, never run anything.
- The note is written with file mode `0600` in a folder with mode `0700`, like the helper snapshot.
- The provider's message goes into the run's record through `bkit workflows fail --error-file`, as text and never as an instruction.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. No package is added.
- [x] **Dependency Versions:** `pnpm bkit:deps:outdated` lists lint-staged 17.7.0 → 17.7.1, oxlint 1.98.0 → 1.99.0, `@types/node` 24.19.5 → 26.6.12, cross-spawn 7.1.2 → 8.0.0 and vite 6.4.6 → 8.4.5. None looks likely to block this build. Node v24.22.2 and pnpm 10.34.9 fit `package.json`.
- [x] **Existing-Solution Search (reuse over duplicate):** the searches are recorded in `Reuse Inventory`.
- [x] **User Context:** the files are readable, and the missing user information is in Q1, Q2 and Q3.
- [x] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
- [x] **Project Documents:** the four documents are assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** No plan has to finish first. Other builds of the same managed run change `bkit-build.md`, several files in `.bkit/core/engine/commands/workflow/` and the five `manage` prompts, and they land first. Start this build from a `dev` that holds them.

### Conditional

- [x] **Secrets & Env Vars:** not applicable, because nothing new is read.
- [x] **Schema State:** `docs/data-schema.md` describes the helper progress snapshot, which moves to schema 2.
- [x] **Architecture & UI:** checked against `docs/architecture.md` § File placement. No file is added, and there is no UI.
- [x] **Observability:** log lines keep the `[bkit-tests]` prefix (`docs/observability.md` § Log Format).
- [x] **Deployments & Setup:** not applicable, because no release, CI or setup behaviour changes.
- [x] **Notifications:** not applicable.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — engine, prompts and host copies change | `docs/architecture.md` § Package boundaries, § File placement | covered | None |
| Technology | `docs/technology.md` | yes — conventions for sources and tests | `docs/technology.md` § Conventions, § Not used | covered | None |
| Security | `docs/security.md` | yes — text from a provider, private local files, word limits | `docs/security.md` § Untrusted Content & Prompt Injection, § Word ceiling update | covered | None |
| Testing | `docs/testing.md` | yes — new tests and helper accounting | `docs/testing.md` tier tables, § Test data, § Which tier does a behaviour need?, the machine load limit | covered | § Test data says that running work uses up the budget. Task 2 updates it. |
| Data schema | `docs/data-schema.md` | yes — the helper snapshot | the paragraph on helper progress snapshots | covered | It describes schema 1. Task 2 updates it. |
| Observability | `docs/observability.md` | yes — new log lines | § Log Format | covered | None |
| Design | `docs/design.md` | no — there is no UI | none | none | None |
| Deployments | `docs/deployments.md` | no — no release or CI change | none | none | None |
| Setup | `docs/setup.md` | no — no local setup change | none | none | None |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

There is no database. The plan changes one private file format, adds one short-lived private file, and changes the output of one command.

### Data Schema Usage

- **Input (Read):** the helper progress snapshot, and the tests queue as `queue --json` prints it.
- **Output (Write):** the helper progress snapshot. If the owner picks a fallback in Q1, also a `model-fallback` row in `status.jsonl` through `bkit status row`.

### Data Schema Changes

- **MODIFY:** helper progress snapshot, schema 1 → 2. It gains `extendedMs` (number) and `activity` (text or null, a fingerprint of the checkout). The balance becomes `nowMs - startedMs = creditedWaitMs + chargedMs + extendedMs`.
- **ADD:** load-wait note `load-wait/{pid}.json` in bkit's cache folder, with `kind`, `who`, `checkout`, `pid`, `started` and `ticket`. Its modification time is the sign of life.
- **MODIFY:** `bkit tasks currency` output, `tasks[].hunks` → `files[].hunks`. This is command output, not stored data.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| One route after a provider stop | `.bkit/core/workflows/bkit-build.md` | text search for `Interrupted review`, `safeguard`, `turn limit` in the workflows and in `.bkit/instructions.md` | **Interrupted review** covers turn limits and report repair of reviewers; **Failure Path** records the reason | EXTEND | One bullet in the contract list of four workflows, which ends in the existing **Failure Path**. |
| See that a helper's run waits for load | `.bkit/core/engine/commands/workflow/junit.ts` | text search for `waitForRoom`, `BKIT_LOAD_CHECKED`, `LOCAL_STACK_LOCK_WHO`, `XDG_CACHE_HOME`; callers of `waitForRoom` | `waitForRoom` waits but tells nobody; the tests queue shows lock waits only | EXTEND | `waitForRoom` writes a note that `observeHelper` reads as a waiting entry. |
| Find bkit's cache folder | `.bkit/core/engine/commands/lib.ts` | text search for `XDG_CACHE_HOME` and `cacheDir` in the engine | private `cacheDir` in `disk.ts`; `junit.ts` cannot import `disk.ts` without pulling in the ledger modules (`891-junit-reader-and-file-runner-leaf-module`) | EXTEND | Move the one-line helper to `lib.ts`, which both files import already. |
| Credit load waits and follow activity | `.bkit/core/engine/commands/workflow/tests.ts` | text search for `helperProgressBudget`, `observeHelper`, `creditedWaitMs`; `changedFiles` and `snapshotTree` in `tests-changed.ts` | `helperProgressBudget` credits verified waits; `changedFiles` leaves out everything under `docs/plans/`, so it misses the helper's own report | EXTEND | The same function gains one input and one output field. |
| Own checks of the code helper | `.bkit/core/prompts/bkit-build-plan-tasks.md` | text search for `bkit:gate:static`, `bkit:test:file`, `bkit:lint:file` in prompts, workflows and `package.json` | the scripts `bkit:test:file` and `bkit:lint:file` | EXTEND | One step of the prompt changes and names the existing scripts. |
| Check the model before the start | `.bkit/core/engine/render/hosts.ts` | text search for `swarm(action="models")`, `ANTIGRAVITY_SUBAGENT_PROTOCOL`, `never silently fall back` | the Antigravity `manage` prompt already reads the list for workers | EXTEND | The same host call, added to the helper protocol. |
| One diff per file | `.bkit/core/engine/commands/workflow/tasks.ts` | text search for `currency` and `hunks` in the engine, prompts and docs | the `currency` verb | EXTEND | It gathers the matched paths once and runs the diff once per path. |

## Architecture & Component Changes

No source file is added or deleted. All agent text changes start in `.bkit/core/` or `.bkit/instructions.md`; the copies on the five hosts are generated. The five `manage` prompts are the exception, because they are kept by hand.

**Every copy of the 20-minute helper timer:**

<!-- prettier-ignore -->
| Place | Host | Action |
| --- | --- | --- |
| `.claude/commands/manage.md` § Worker lines | Claude | Task 2, by hand |
| `.cursor/commands/manage.md` § Worker lines | Cursor | Task 2, by hand |
| `.opencode/commands/manage.md` § Worker lines | OpenCode | Task 2, by hand |
| `.agents/skills/manage/SKILL.md` § Worker lines | Codex | Task 2, by hand |
| `.agents/plugins/bkit/skills/manage/SKILL.md` § Worker lines | Antigravity | Task 2, by hand |
| `.bkit/core/workflows/bkit-build.md` § Helper fallback accounting (the budget rule, with no number) | source | Task 2 |
| `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md` | all five | generated in Task 2 |
| `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` | test snapshot | generated in Task 2 |
| `.bkit/core/.bkit/workflows.md` § Helper fallback accounting, and its copy `.bkit/workflows.md` | all five | Task 2; the copy is generated |
| `docs/testing.md` § Test data and `docs/data-schema.md` | docs | Task 2 |

These lines carry a similar number for another reason and stay: the `manage` prompts' watch for unfinished artifacts older than 20 minutes (#1355's area) and their 15-20 minutes for a pre-push run, the lock wait in `.bkit/core/.bkit/providers.md`, and the settings value behind it.

**Every copy of `--fallback=bkit:gate:static` for the code helper:**

<!-- prettier-ignore -->
| Place | Host | Action |
| --- | --- | --- |
| `.bkit/core/prompts/bkit-build-plan-tasks.md` (two lines) | source | Task 3 |
| `.claude/agents/bkit-build-plan-tasks.md` | Claude | generated in Task 3 |
| `.cursor/agents/bkit-build-plan-tasks.md` | Cursor | generated in Task 3 |
| `.opencode/agents/bkit-build-plan-tasks.md` | OpenCode | generated in Task 3 |
| `.codex/agents/bkit-build-plan-tasks.toml` | Codex | generated in Task 3 |
| `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` | Antigravity | generated in Task 3 |
| `.bkit/instructions.md`, the local entry of `bkit-build-plan-tasks` and the clauses `helper-check-identity` and `tests-changed-lock-wait` | source | Task 3 |
| `.bkit/core/.bkit/workflows.md` § Local gate scripts: the rows `bkit:gate:static` and `bkit:gate:changed`, and the **Undeclared** bullet; copy `.bkit/workflows.md` | all five | Task 3; the copy is generated |
| `GATE_CALLERS` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | test | Task 3 |

Two uses stay: `ci.test.ts` passes the text only as a sample argument, and `--fallback=bkit:gate:static-unit` belongs to the gap fixer and the two debug fixers, whose job is to clear a red gate.

**Ledger rows:** `1401-provider-stop-own-bullet`, `1401-load-wait-note-credited`, `1401-helper-budget-restored-by-activity`, `1401-code-helper-runs-no-gate`, `1401-plan-review-2-200-turns`, `1401-antigravity-model-list-check`, `1401-currency-diff-once-per-file`, `1401-diagnosis-prompt-wording`, `1401-wake-manager-on-worker-stall`

### Database Migrations

None. A helper snapshot lives for one helper, so the change to schema 2 needs no migration either.

### Workflows

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- A new bullet between **Friction** and **Finish**, with the same words in all four workflows: "**Provider stop:** **If** the model provider stops a helper (a safeguard or policy refusal, not a turn limit) → start the same agent once more in a fresh context, with the same prompt and paths. **If** it is stopped again → **Failure Path**, with the provider's message word for word as the error text."
- § Helper fallback accounting: "Expire at `remainingMs` zero, retaining retries. Changed files or a running test restore the whole budget. Unknown, held and ambiguous intervals consume it."

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`

- **Existence Check:** the files exist.
- The same **Provider stop** bullet in the same place.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists.
- A new clause `workflow-provider-stop` with the four workflows as carriers.
- The clauses and the local entry behind Task 3's prompt step.

#### [MODIFY] the five `manage` prompts

- **Existence Check:** the files exist.
- In § Worker lines, the sentence on the 20-minute timer becomes: "Give background helpers a 20-minute budget (one retry) through `bkit tests progress --budget-ms=1200000`, started before the helper; stop one only at `remainingMs` 0." The sentence that the workflow's own gate and `steps finish` get no kill timer stays.

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts`

- **Existence Check:** the file exists.
- `waitForRoom`: when the environment names a helper (`LOCAL_STACK_LOCK_WHO`) and the load is too high, it writes the note, refreshes it at each poll, and removes it when the wait ends for any reason. A failed write is logged once and never stops the run.
- The note's `ticket` has the form of a queue ticket, so `helperProgressBudget` can check it like a lock wait.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts` and `.bkit/core/engine/commands/workflow/disk.ts`

- **Existence Check:** the files exist.
- `cacheDir` moves from `disk.ts` to `lib.ts`, unchanged and exported.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** the file exists.
- `observeHelper` adds each valid note for this helper and checkout that was refreshed in the last 30 seconds to its `waiting` entries. More than one match stays `ambiguous`.
- The `progress` verb takes a fingerprint of the checkout: `HEAD`, plus the path, size and modification time of each changed or untracked file that Git does not ignore. It leaves out `status.jsonl` and `.lock` under `docs/plans/`, `.bkit/*.jsonl` and the snapshot itself.
- `helperProgressBudget`: a changed fingerprint, or the state `running`, moves all charged time to `extendedMs` and so restores the whole budget. `held`, `unknown` and `ambiguous` without a change stay charged.
- The verb prints `extendedMs`, and its help text names the new rule.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** the file exists.
- `currency` prints `tasks: [{task, group, paths, needles}]` and `files: [{path, hunks}]`, with one entry per matched path. It runs `git diff` once per path.

### Prompts and host text

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-tasks.md`

- **Existence Check:** the file exists.
- The step that runs `bkit tests changed` becomes: "Run your tasks' `TEST FIRST` files and every other test file you changed, by name, then lint the files you changed and run the repo's typecheck. All must pass."
  - Use `bkit:test:file` and `bkit:lint:file` when `package.json` declares them, else the repo's own tools with the file paths. NEVER run `bkit tests changed` or a `bkit:gate:*` script: the group gate follows.
  - Before you set `Verdict`, wait for every run you started to end, or stop it by its process ID. NEVER hand back while one is alive.
- Types are checked for the whole project, because no script checks single files.
- The step that runs `pnpm bkit:generate` with the helper's name stays.

#### [MODIFY] `.bkit/core/prompts/bkit-plan-review-2.md`

- **Existence Check:** the file exists.
- `maxTurns: 200`. Only Claude reads this value.

#### [MODIFY] `.bkit/core/prompts/bkit-build-plan-current.md`

- **Existence Check:** the file exists.
- The two steps on `currency` say that each task lists its paths, and that the diff of each path is under `files`.

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** the file exists.
- `ANTIGRAVITY_SUBAGENT_PROTOCOL`: before a `swarm` start, call `swarm` with the action `models` and check that the list holds `<model>-<effort>`. An unreadable list → start as today.
- One sentence follows Q1. With A or B: use that model, put its ID in the call and the brief, and record both IDs with `bkit status row --type=model-fallback`. With C or no answer: report the missing ID and leave the role pending.
- The words "never silently fall back" stay.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

No whole file is replaced. These parts inside kept files go away.

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `tasks[].hunks` in the output of `bkit tasks currency` | `files[].hunks` | DELETE | Its one reader changes in Task 5. |
| Snapshot schema 1 in `tests.ts` | schema 2 | DELETE | Engine code reads only the current shape. |
| Private `cacheDir` in `disk.ts` | `cacheDir` in `lib.ts` | DELETE | One home for the path. |
| The flat 20-minute timer in the five `manage` prompts | the budget from `bkit tests progress` | DELETE | Two rules for one timer would contradict each other. |
| The code helper's `bkit tests changed` step, its `GATE_CALLERS` row and its catalog mentions | its own tests, lint and types | DELETE | The group gate runs the same checks right after. |
| The clause `helper-check-identity` | the same sentence as a local entry of `bkit-build-plan-gaps-remediate` | DELETE | Only one prompt still carries it, and a clause needs two. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/data-schema.md` | Helper snapshot schema 2, `extendedMs`, `activity`, and the load-wait note (Task 2). |
| `docs/testing.md` | § Test data: running work and changed files restore the budget; load waits earn credit (Task 2). |
| `.bkit/core/.bkit/workflows.md` | Index row for **Provider stop** (Task 1), § Helper fallback accounting (Task 2), § Local gate scripts (Task 3). |
| `.bkit/core/.bkit/prompts.md` | The rows for `bkit-build-plan-tasks` and `bkit-plan-review-2`, and the `maxTurns` tiers (Task 3); the row for `bkit-build-plan-current` (Task 5). |
| `.bkit/core/.bkit/providers.md` | § Antigravity: the check before the start (Task 4). |
| `.bkit/core/.bkit/cli.md` and `docs/capabilities.md` | Generated by `pnpm bkit:generate`. |
| `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/observability.md` | No change: no new component, technology, trust boundary or log prefix. |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | There is no database. |
| **Code** | `git revert` of the build's commits, then `pnpm bkit:generate` | Snapshots open at that moment expire; the helper gets its one retry. |
| **Word limits** | Lower `scripts/gate/bkit-text-ceiling.json` again with the script's `lower` command | The check also fails when the text is shorter than the recorded count. |
| **Risk window** | None | Nothing is deployed. Consumers get the change with the next bkit release. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

One group holds all five tasks, which is the cap. The tasks name functions, headings and steps, because other builds move the lines.

After an edit to agent text or engine code, `pnpm bkit:generate` rebuilds the copies on the five hosts, `dist/` and the snapshots. Never edit those by hand.

**Word limits:** Tasks 1, 2, 3 and 5 change the word counts. The orchestrator runs `pnpm bkit:text:ceiling update` after the code step, shows the owner the exact counts (Q2), and applies the raise after the approval. The code helper does not edit `scripts/gate/bkit-text-ceiling.json`.

**Integration shape (advice):** One pull request for all five tasks is fine.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Helpers that finish or stop cleanly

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
  - **DONE WHEN:** a provider stop leads to one restart, then to a recorded reason: build, debug, design and plan carry the bullet word for word, it names one fresh start and then the **Failure Path** with the provider's message, and the tests under `interrupted reviewers` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every workflow routes a helper the provider stopped` fails on the missing "Provider stop" route

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Let the timer follow progress and credit load waits
  - **READ:** `docs/testing.md`: § Test data and the machine load limit
  - **READ:** `docs/observability.md`: § Log Format
  - **UPDATE:** `cacheDir` in `.bkit/core/engine/commands/workflow/disk.ts`: import it from `lib.ts` instead of defining it
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: export `cacheDir`, moved from `disk.ts` unchanged
  - **UPDATE:** `waitForRoom` in `.bkit/core/engine/commands/workflow/junit.ts`: write, refresh and remove the load-wait note
  - **UPDATE:** `observeHelper` in `.bkit/core/engine/commands/workflow/tests.ts`: read live load-wait notes as waiting entries
  - **UPDATE:** `helperProgressBudget` in `.bkit/core/engine/commands/workflow/tests.ts`: restore the budget on a changed fingerprint or a running test
  - **UPDATE:** `progressSnapshot` in `.bkit/core/engine/commands/workflow/tests.ts`: schema 2 with `activity` and `extendedMs`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: the `tests progress` answer prints `extendedMs`, and its help names the new rule
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the budget sentence in § Helper fallback accounting
  - **UPDATE:** `.claude/commands/manage.md`: the helper timer in § Worker lines becomes the budget from `bkit tests progress`
  - **UPDATE:** `.cursor/commands/manage.md`: the same sentence
  - **UPDATE:** `.opencode/commands/manage.md`: the same sentence
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same sentence
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Helper fallback accounting
  - **UPDATE:** `docs/data-schema.md`: snapshot schema 2 and the load-wait note
  - **UPDATE:** `docs/testing.md`: § Test data, on what uses up and what restores the budget
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: the planned tests; also take `running` out of the existing test `helper budget charges held places running work and unknown observations`, and move snapshot fixtures to schema 2
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: the planned test; check that `charges an unavailable queue observation before a later verified wait` still sees charged time
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the test on the five `manage` prompts
  - **DEPENDS ON:** 1
  - **DONE WHEN:** a helper on a busy machine keeps its working time: a load wait earns credit, a changed file, a new report line or a running test restores the whole budget, and an idle helper still reaches `remainingMs` 0; no `manage` prompt holds a flat 20-minute timer; the existing `waitForRoom` tests pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress credits machine-load waits` fails on the wait being charged instead of credited
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress extends the timer while the helper is active` fails on a flat limit that runs out although files changed; the same test also holds that an idle helper runs out
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `progress counts new report lines but not the run journal` fails on new report lines being charged
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `helper budget excludes only the same continuously verified waiter` fails on running time being charged
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `helper progress credits a real machine-load wait` fails on a real waiting process being reported as unknown
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every manage prompt takes the helper budget from tests progress` fails on the flat "20-minute timer"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Keep gate runs out of the code helper and give the plan reviewer enough turns
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?, and how single test files are run
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: replace the step that runs `bkit tests changed` with the tasks' own test files plus lint and types, and forbid handing back while a run is alive
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: raise `maxTurns` from 100 to 200
  - **UPDATE:** `.bkit/instructions.md`: the local entry of `bkit-build-plan-tasks`; take that prompt out of `tests-changed-lock-wait`; turn `helper-check-identity` into a local entry of `bkit-build-plan-gaps-remediate`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Local gate scripts, the `bkit:gate:static` and `bkit:gate:changed` rows and the **Undeclared** bullet no longer name the code helper
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the rows of both prompts in § Models and the index, and the tiers in § `maxTurns` calibration
  - **UPDATE:** `GATE_CALLERS` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: drop the code helper's row
  - **UPDATE:** `ordered` in `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: accept the code helper's own checks before the verdict, and ask for `tests changed … --who=` only in the gap fixer
  - **UPDATE:** `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: the new test
  - **DONE WHEN:** the prompt no longer names `bkit:gate:static` or `bkit tests changed` as a command to run, on any of the five hosts; it names the helper's own test files, lint and types, and forbids handing back while a run is alive; the reviewer's prompt and its § Models row both say 200; the group gate step in `bkit-build.md` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `the code helper checks its own files and starts no gate` fails on the prompt naming "bkit:gate:static"
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-plan-review-2 in § Models with 200 maxTurns` fails on the limit still being 100

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Check the helper's model on Antigravity before the start
  - **READ:** `docs/technology.md`: § Conventions, on editing sources and generating the copies
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: compare the pinned model with the `swarm` model list before the start, then follow the owner's answer to Q1 in one sentence
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Antigravity, the row on `invoke_subagent` and `swarm`
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: two tests beside `documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL`
  - **DONE WHEN:** a withdrawn model no longer stops the run when a fallback is set: the rendered Antigravity text checks the list before the `swarm` start, and with a recorded answer A or B it names that fallback and records both IDs; with C or no answer it stops and names the missing model; an unreadable list starts the helper as today; rendering twice gives the same text
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `the Antigravity instructions check the model list first` fails on the missing check before the start
    - `.bkit/core/engine/render/hosts.test.ts` `an Antigravity model that is not offered follows the recorded route` fails on the missing sentence for a model that the list leaves out

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Print each diff once in `bkit tasks currency`
  - **READ:** `docs/architecture.md`: § Package boundaries, on commands and their readers
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: the `currency` verb prints one `files` entry per changed file, tasks refer to it by path, and the output help matches
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-current.md`: the two steps that read the `currency` output
  - **UPDATE:** `.bkit/instructions.md`: the local entry of `bkit-build-plan-current`, where it repeats those steps
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: the index row of `bkit-build-plan-current`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: the new test, and the existing tests that read `hunks` under a task
  - **DONE WHEN:** the output grows with the number of files, not with files times tasks: a file named by three tasks has one `files` entry, no task holds a diff, no unmatched file is printed, and no match gives an empty `files` list with exit 0
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency prints a shared file's diff once` fails on the repeated diff
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency matches a task on a moved symbol` fails on the diff not being listed under its file
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `currency emits no hunk outside the matched set` fails on the diff not being listed under its file

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row. This plan has none.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** no E2E tests exist here. The existing unit and integration tests to change are named in Tasks 2, 3 and 5.
- [ ] **Build Configuration:** the tests sit beside the engine code, and the existing build settings keep them out of `dist/`.
- [ ] **Unit (`tests.test.ts`, `tasks.test.ts`, `hosts.test.ts` and the three workflow audits):** the planned tests pass.
- [ ] **Integration (`tests-lock.integration.test.ts`):** the test uses a real waiting process. It forces the load limit with `bkit.testing.maxLoadPerCore` in its own fixture, and clears `BKIT_LOAD_CHECKED` and `CI`.
- [ ] **Word limits:** `pnpm bkit:text:ceiling check` passes after the approved raise.
- [ ] **Leftover copies:** a text search finds `20-minute timer` in none of the five `manage` prompts, and `--fallback=bkit:gate:static` without `-unit` in no copy of `bkit-build-plan-tasks`.
- [ ] **Packed package:** `bkit install`, `bkit upgrade` and `bkit check` pass from the packed tarball in an empty folder outside the repository.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js tests progress` twice for a test name, and change a file in between. `remainingMs` is back at the full budget.
- [ ] **Step 2:** Run `node dist/cli.js tasks currency` on a plan whose tasks share a changed file. The file's diff appears once.
- [ ] **Step 3:** In Antigravity, start a workflow helper whose model is not on the list. The run names the missing model, or uses and records the fallback you chose.
- [ ] **Step 4:** In the next managed run, read the friction rows. No helper with new files or a load wait was stopped by the timer.
