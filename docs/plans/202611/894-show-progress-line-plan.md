<!-- bkit:anchor
baseSha: c12808aa7d4c89d9098f54d17f5a12bc6c56ba54
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS
<!-- verdict:end -->

# Show the Group Start Line and Each Worker's Newest Progress Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Two gaps hide a build's progress from the owner, who reads only the manager's chat (the chat that runs several builds at once).

- When a task group starts, the engine prints a progress line, but `.bkit/core/workflows/bkit-build.md` Step 7 sends it to `/dev/null`.
- The manager repeats the last line a worker sent it. That line can be hours old. No command prints the current one.

**Related Issues:**

- #945 — Print a show-this instruction with every progress line (open) — https://github.com/cbartens/bkit/issues/945
- #948 — Show step progress and open questions as tracker labels (open) — https://github.com/cbartens/bkit/issues/948
- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a build starts a task group, its chat shows the progress line for that group. When the manager reports, each worker's line is read from that worker's run log at that moment, so you see where the run is now.

### Success Criteria

- A build shows the engine's line when a task group starts, for example `Progress: ████░░░░░░ 37% · Step 7/16 Plan Execute · Group 1 of 2`.
- A new command, `bkit status progress --file={STATUS}`, prints `progressLine`: the line of the newest finished step, word for word as that step printed it. It is the same from the main checkout and from the worker's worktree.
- After a stop and restart, the command prints the percentage from before the stop, not the low percentage of the repeated Steps 1 and 2.
- The command writes nothing, so reading a worker's run log leaves it unchanged.
- The manager runs the command for every worker just before each owner report and each update of the status comment.

### Process Sketch

- **WHEN** a build starts a task group **→ THEN** its chat shows the line with `Group {g} of {G}`
- **WHEN** the manager is about to report **→ THEN** it runs `bkit status progress` for every worker and copies the line word for word
- **IF** the command prints no line **→ THEN** the manager shows the worker's last reported line, or `no progress line`

### Concrete Example

**Setup:** A manager runs one build with two task groups. The build finished group 1, stopped, and was started again.

**Steps:**

1. The build repeats Steps 1 and 2 → its own chat shows the low percentages of those steps.
2. You ask the manager for a report → it shows `Progress: ████░░░░░░ 42% · Step 8/16 Plan Verify · Group 1 of 2`.
3. The build starts group 2 → its chat shows `Progress: █████░░░░░ 53% · Step 7/16 Plan Execute · Group 2 of 2`, and the next report shows the same line.

**Outcome:** Every report shows the run's position at that moment, without asking the worker.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Group start | The percentage counts Step 7 of that group as done, although its work is only starting. The engine counts every step this way, and that stays. |
| A build continues inside a group that already started | No second group start line in its chat. The manager's read still shows the group. |
| Resumed run | The repeated Steps 1 and 2 are passed over. The line from before the stop shows. |
| New run | The command prints nothing and exits 0 until a step finishes, or while there is no run log. Then it prints that step's line, Steps 1 and 2 included. |
| A run log with several workflows, such as plan and then build | The line of the run that did something last: the run with the newest start or finished step. A paused build that goes on after another workflow ran shows its own line again. |
| Finished, failed or paused run | The line of the last step that finished; 100% for a finished run. |
| Retry loop | The newest finished step with its `Attempt {a}`. The percentage can go down when a run goes back a step. |
| Ship Steps 3 and 9, which write no row | The line of the step before them, until the next step finishes. |
| Cloud worker | The position as of the last push that the manager brought into `.worktrees/{FID}`. |
| The plan file is broken | No line, the reason on stderr and exit 2. |
| The run log is not valid | No line, the reason on stderr and exit 3. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a restart, `status progress` prints the line from before the stop, not that of the repeated setup steps | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| From the main checkout, `status progress` prints the line the step itself printed in its worktree, with `Group 2 of 2`, and leaves the run log unchanged | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| A broken plan makes `status progress` exit 2 with the reason and no line | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| With no finished step or no run log, `status progress` prints nothing and exits 0 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| Build does not discard the group start line, and says to show it | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| All five `manage` prompts hold the read command | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| status progress follows a resumed build after another workflow ran in between | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New command:** `bkit status progress --file={STATUS}`, with the usual `--json`. It only reads. Its one output field is `progressLine`, the name every other command uses for this line.
- **Nothing else changes its name or shape:** `bkit status resume` stays as it is, and no row in `status.jsonl` changes.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2 shows the group start line instead of discarding it. Nothing else in the file changes.
- The five `manage` files that Task 3 lists: § Reports and finish, item 2 and **Output format** item 3. Nothing else in them changes.
- The entry in `.bkit/instructions.md` and the installed copies of the build workflow, written by the sync and upgrade commands.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** #1073 has not landed when this is built, so the manager's text is in five `manage` files. → **If** it has landed, Task 3 changes `.bkit/core/workflows/bkit-manage.md` instead. Neither issue waits for the other.
- **Assumption:** The manager can read each worker's run log on this machine. → For a cloud worker the line is as old as the last push.
- **Decided (owner, 2027-01-01):** This issue shows the line that is hidden today when a task group starts, and has the manager read each worker's newest progress just before it reports. Nothing else.
- **Decided (owner, 2027-01-01) — Q1, where the current line is printed:** in a new command, `bkit status progress`, as the owner first decided on [#948 — Show step progress and open questions as tracker labels](https://github.com/cbartens/bkit/issues/948) on 10 December 2026. #948 no longer builds it.
- **Decided (owner, 2027-01-01) — Q1, where the current line is printed:** in a new command, `bkit status progress`, as the owner first decided on #948 on 10 December 2026. → #948 drops its Task 3, which would build the same command.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach, taken:** show the group start line and have the manager read the newest line. It leaves out a line at the start of every other step. It gives up seeing which step a worker is starting: a report names the last step that finished. `Decision order` step 1: the owner's scope decision of 1 January 2027, `894-group-start-line-and-manager-progress-read`.
- **A `progressLine` field on `bkit status resume`, with no new command:** rejected. Step 7: the owner chose the command (Q1). `status resume` also adds a row to the run log it reads, so the manager's read would need `BKIT_ENGINE_JOURNAL=off`.
- **Only change the `manage` prompts, and have the manager work the line out from the log:** rejected. Step 4, goal `Engine over agents`: the line has one right answer, and the prompts forbid rebuilding it.
- **Ask each worker for its line:** rejected. Step 3: a worker cannot answer while one of its agents runs.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The real percentage in the worker's own chat right after a restart, and no lines for its repeated Steps 1 and 2 | `Exempt`: the owner reads the manager's chat, and the manager's read gives the right percentage after a restart (third Success Criterion) | None planned |
| A start line before every numbered step or retry, and the command `bkit steps start` that would print it | `Exempt`: the manager's read shows the position without it | None planned |
| A `done` mark on a task group's last line | `Exempt`: the next group's start line shows the boundary | None planned |
| A percentage that does not count Step 7 as done at a group's start | `Exempt`: the engine counts every step this way | None planned |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The plan path check (`containedPlanInput`) stays in force.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no dependency is added.
- [ ] **Dependency Versions:** not affected.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** the owner answered Q1 on 1 January 2027. No question is open.
- [ ] **Project Context:** the ACTIVE decision `894-group-start-line-and-manager-progress-read` is read.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. #1004 changes how Steps 1 and 2 start, which this plan does not touch.

### Conditional

- [ ] **Observability:** the command's missing log row is described in `docs/observability.md`.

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
| architecture, technology, security | `docs/architecture.md`, `docs/technology.md`, `docs/security.md` | no — no new file, library, input or permission | none | none | None. |
| testing | `docs/testing.md` | yes — six tests | the test file table | covered | Task 3 extends three rows. |
| observability | `docs/observability.md` | yes — a command that writes no log row | the `[bkit-telemetry] journal write failed` bullet, which names `status invocation` | covered | Task 1 adds `status progress` to it. |
| workflows | `.bkit/workflows.md` | yes | § Progress Lines | covered | Tasks 1 and 2 extend it. |

## Data Schema Integration

No database is used.

### Data Schema Usage

None

### Data Schema Changes

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Print the current progress line without writing anything | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n progressLine -- .bkit/core/engine`, `docs/capabilities.md` | `status resume` reads the same run but prints no line; `steps done` and `steps finish` print the line but write a row | EXTEND | Add the verb `progress` to `bkit status`, by the owner's answer to Q1 |
| Work out the line of a step already in the log | `.bkit/core/engine/commands/workflow/steps.ts` | the callers of `stepProgress` and `runProgress` | `stepProgress` covers a step being recorded now, and counts attempts from every row in the log | EXTEND | Let it count only the rows before the step |
| Pick the newest finished step of a run log | `.bkit/core/engine/commands/workflow/latest-progress.ts` | `git grep -n latestProgress -- .bkit/core/engine`, the importers of `steps.ts` and `status.ts` | None — `resumePoint` names the next step, not the last finished one | NEW | In `steps.ts` it would make `status.ts` and `steps.ts` import each other |
| Keep one command out of the run log | `.bkit/core/engine/commands/lib.ts` | `git grep -n selfRecorded -- .bkit/core/engine` | the rule that keeps `status invocation` from adding a row | EXTEND | Let the rule cover `status progress` too |

## Architecture & Component Changes

**Ledger rows:** `894-group-start-line-and-manager-progress-read`

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists, and `stepProgress` is in it.
- `stepProgress` takes an optional list of the rows before the step. Without it, it behaves as today. It becomes an export, for the new file below.

#### [NEW] `.bkit/core/engine/commands/workflow/latest-progress.ts`

- **Existence Check:** no file of this name exists.
- It holds `latestProgress` apart from `steps.ts`, because `pnpm bkit:graph:check` and its clean-checkout form disagreed on the register while `status.ts` and `steps.ts` imported each other.
- It imports `stepProgress` from `steps.ts`. `steps.ts` never imports it.
- New export `latestProgress(file)` returns `string | null`:
  - Take the run in `file` that did something last, among those whose workflow is in `WORKFLOW_STEPS`, whatever its status: the run with the newest start or finished step. **If** there is none, or no file → `null`.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists, and holds the `status` verbs. None is called `progress`.
- New verb `progress`, `use: "by-hand"`, with the flag `--file` and the exit code `EXIT_NO_STATUS`. It prints `progressLine` from `latestProgress`. **If** that is `null` → print nothing and exit 0.
- Never take the line from `resumePoint`: that names the next step, not the last finished one.
- Load `latestProgress` with `await import("./latest-progress.js")`, because that file reaches `steps.ts`, which already imports `status.ts`.
- Let a `CommandError` through: the command then prints the reason on stderr and exits 2 for a broken plan, or 3 for a run log that is not valid.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** the file exists, and `selfRecorded` is in it.
- `selfRecorded` also covers `status progress`, so the command adds no `engine-call` row to the run log it reads.

### Workflow and manager text

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists. Step 7 sub-step 2 holds the call.
- Change the sub-step's first line to ``Record the group's start commit once; show the `progressLine`:``.
- Remove `>/dev/null` from its `steps done` call. The call prints only `commit` and `progressLine`.
- The word count of the file stays the same.

#### [MODIFY] `.claude/commands/manage.md`

- **Existence Check:** this file and its four copies exist: `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`, `.opencode/commands/manage.md` and `.cursor/commands/manage.md`. They are kept by hand, and the changed lines are the same in all five.
- § Reports and finish, **Output format** item 3 holds the read, run from the main checkout just before the report:

  ```bash
  bkit status progress --file={STATUS} | grep -o 'Progress: .*'
  ```

- `grep -o` prints only the line, and still finds it once #945 moves it to the end of the output.
- The same item says: `{STATUS}` is the file in the worker's own worktree; copy the printed line word for word and never rebuild it. **If** the command prints nothing → the worker's last reported line, or `no progress line`.
- § Reports and finish item 2 (the status comment) points to that read.
- The worker's rule to append its latest `Progress:` line stays, for the fallback.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Progress Lines: the group start line, and what `bkit status progress` prints |
| `.bkit/core/.bkit/cli.md` | "Progress output": `status progress` prints the newest line and writes nothing; the verb row through `pnpm cli:sync` |
| `docs/observability.md` | The `[bkit-telemetry] journal write failed` bullet: `status progress` writes no row |
| `docs/testing.md` | The rows of `step-table.test.ts`, `status.test.ts` and `workflow-shape.test.ts` |
| `CHANGELOG.md` | One entry under `[Unreleased]` |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Newest progress line

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `bkit status progress`, which prints the newest progress line
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: optional rows before the step, and the function becomes an export
  - **CREATE:** `.bkit/core/engine/commands/workflow/latest-progress.ts`: the new export `latestProgress`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: the new verb `progress`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: `selfRecorded` covers `status progress`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: "Progress output", then `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines names the command and which step it shows
  - **UPDATE:** `docs/observability.md`: `status progress` writes no row
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: which steps are setup steps
  - **DONE WHEN:** the four tests pass, the existing progress tests pass unchanged, and `status progress` run from the main checkout on a worktree's log prints that run's group and leaves the log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress prints the line from before the stop, not the repeated setup steps` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress prints the step's own line from another checkout and writes nothing` fails on a missing verb
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status progress exits 2 with the reason when the plan is broken` fails on the reason being about a missing verb
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status progress prints nothing without a finished step` fails on a missing verb

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Show the group start line in build
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2, as in `Architecture & Component Changes`
  - **UPDATE:** `.bkit/instructions.md`: its copy of the changed line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the rendered text, through `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says that a task group's start shows a line, and that it counts Step 7 as done
  - **DONE WHEN:** the test passes, and `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start` fails on `>/dev/null` after the `build-group-start` call

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Have the manager read each worker's newest line, and refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: § Reports and finish, item 2 and **Output format** item 3
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.opencode/commands/manage.md`: the same text
  - **UPDATE:** `.cursor/commands/manage.md`: the same text
  - **UPDATE:** `docs/testing.md`: the three test rows
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the test passes; `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies; `node dist/cli.js check` passes; and the prompt's command, run on a real worktree's log, prints one line and leaves that log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line` fails on a `manage` file without the command

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** A paused build resumes after a plan or debug run of the same feature, and every manager report shows that other run's `100% · Step 8/8 Close Workflow` while the build is still working
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/latest-progress.ts:31` · **Round:** 1
  - **UPDATE:** `latestProgress` in `.bkit/core/engine/commands/workflow/latest-progress.ts`: take the run with the newest start or step row, instead of the run that started last; its doc comment says so
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: one more case, for a newer run that is still working. Its own line shows once it has a finished step, and nothing shows before that. The existing cases with a single run stay as they are
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says which run the line comes from
  - **UPDATE:** `docs/testing.md`: the row of `step-table.test.ts`
  - **DONE WHEN:** the planned test passes; the existing `status progress` tests pass unchanged; in every other order of events the line stays as it was; the code, the Edge Cases row and `.bkit/core/.bkit/workflows.md` § Progress Lines agree; and `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress follows a resumed build after another workflow ran in between` fails on the finished plan run's 100% line in place of the build's Step 7 line

<!-- bkit:task 4 end -->
<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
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
- [ ] **Test Synchronization:** the existing progress and resume tests pass without changes.
- [ ] **Run all tests:** the unit and integration suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In the next managed run, ask the manager for a report while a worker is deep in a step. The line should name the step that worker finished last.
