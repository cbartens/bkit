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
- `bkit status resume` prints `progressLine`: the line of the newest finished step, word for word as that step printed it. It is the same from the main checkout and from the worker's worktree.
- After a stop and restart, `progressLine` shows the percentage from before the stop, not the low percentage of the repeated Steps 1 and 2.
- The manager reads that line for every worker just before each owner report and each update of the status comment, and the read writes nothing to the worker's run log.

### Process Sketch

- **WHEN** a build starts a task group **→ THEN** its chat shows the line with `Group {g} of {G}`
- **WHEN** the manager is about to report **→ THEN** it reads every worker's `progressLine` and copies it word for word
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
| New run | `progressLine: null` and exit 0 until a step finishes, or while there is no run log. Then that step's line, Steps 1 and 2 included. |
| Finished, failed or paused run | The line of the last step that finished; 100% for a finished run. |
| Retry loop | The newest finished step with its `Attempt {a}`. The percentage can go down when a run goes back a step. |
| Ship Steps 3 and 9, which write no row | The line of the step before them, until the next step finishes. |
| Cloud worker | The position as of the last push that the manager brought into `.worktrees/{FID}`. |
| The plan file is broken | `progressLine: null`, the reason on stderr, and every other field and the exit code as today. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| After a restart, `status resume` prints the line from before the stop, not that of the repeated setup steps | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 1 |
| From the main checkout, `status resume` prints the line the step itself printed in its worktree, with `Group 2 of 2` | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| A broken plan gives `progressLine: null` and leaves the rest of `status resume` working | Integration | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | 1 |
| Build does not discard the group start line, and says to show it | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 2 |
| All five `manage` prompts hold the read command, with the log switch off | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **New output field:** `progressLine` on `bkit status resume`. The name is the one every other command uses for this line. No field is renamed or removed, and no row in `status.jsonl` changes.

**Sensitive-file changes:** None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** #1073 has not landed when this is built, so the manager's text is in five `manage` files. → **If** it has landed, Task 3 changes `.bkit/core/workflows/bkit-manage.md` instead. Neither issue waits for the other.
- **Assumption:** The manager can read each worker's run log on this machine. → For a cloud worker the line is as old as the last push.
- **Q1 — Where the current line is printed:** #948 records your decision of 10 December 2026 to add a command for this, `bkit status progress`. This plan uses a new field on the existing `bkit status resume` instead. Is that all right? → The owner decides.
  - A) A field on `bkit status resume` — no new command. #948 then drops its Task 3, which builds that command.
  - B) Build `bkit status progress` here — a clearer name, but one more command to keep, test and document.
  - Recommended: A) — `Decision order` step 6: it gives the same line with fewer parts to maintain. It changes an earlier answer of yours, so you decide.
  - Default if unanswered: the plan assumes A

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach, taken:** show the group start line and have the manager read the newest line. It leaves out a line at the start of every other step. It gives up seeing which step a worker is starting: a report names the last step that finished. `Decision order` step 1: the owner's scope decision of 1 January 2027, `894-group-start-line-and-manager-progress-read`.
- **Only change the `manage` prompts, and have the manager work the line out from the log:** rejected. Step 4, goal `Engine over agents`: the line has one right answer, and the prompts forbid rebuilding it.
- **Ask each worker for its line:** rejected. Step 3: a worker cannot answer while one of its agents runs.
- **Stop `status resume` from logging itself:** rejected. Step 6: the workers' own calls are evidence for `bkit completeness check`. The existing switch `BKIT_ENGINE_JOURNAL=off` keeps only the manager's read out of the log.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The real percentage in the worker's own chat right after a restart, and no lines for its repeated Steps 1 and 2 | `Exempt`: the owner reads the manager's chat, and the manager's read gives the right percentage after a restart (third Success Criterion) | None planned |
| A start line before every numbered step or retry, and a command that prints it | `Exempt`: the manager's read shows the position without it | None planned |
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
- [ ] **User Context:** Q1 is the only open point, and it has a default.
- [ ] **Project Context:** the ACTIVE decision `894-group-start-line-and-manager-progress-read` is read.
- [ ] **Project Documents:** assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. #1004 changes how Steps 1 and 2 start, which this plan does not touch.

### Conditional

- [ ] **Observability:** the one new log line follows `docs/observability.md`.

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
| testing | `docs/testing.md` | yes — five tests | the test file table | covered | Task 3 extends two rows. |
| observability | `docs/observability.md` | yes — the log switch and one log line | the `BKIT_ENGINE_JOURNAL` paragraph, the `[bkit-status]` lines | covered | Task 1 adds the line. |
| workflows | `.bkit/workflows.md` | yes | § Progress Lines, and the `bkit status resume` bullet | covered | Tasks 1 and 2 extend both. |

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
| Print the current progress line without writing a step row | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n progressLine -- .bkit/core/engine`, `docs/capabilities.md` | `status resume` reads the same run but prints no line; `steps done` and `steps finish` print the line but write a row | EXTEND | Add the field to `status resume` |
| Work out the line of a step already in the log | `.bkit/core/engine/commands/workflow/steps.ts` | the callers of `stepProgress` and `runProgress` | `stepProgress` covers a step being recorded now, and counts attempts from every row in the log | EXTEND | Let it count only the rows before the step |

## Architecture & Component Changes

**Ledger rows:** `894-group-start-line-and-manager-progress-read`

### Engine

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists, and `stepProgress` is in it.
- `stepProgress` takes an optional list of the rows before the step. Without it, it behaves as today.
- New export `latestProgress(file, workflow)` returns `string | null`:
  - Take the last run of `workflow` in `file`, whatever its status.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists, and holds the `resume` verb.
- `resume` prints `progressLine` in its existing `ctx.emit` call, which runs before debug's exit 4.
- Never take the line from `resumePoint`: that names the next step, not the last finished one.
- Load `latestProgress` with `await import("./steps.js")`, because `steps.ts` already imports `status.ts`.
- **If** `latestProgress` throws a `CommandError` → print `progressLine: null` and log `[bkit-status] progress line not read: {reason}`.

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
  BKIT_ENGINE_JOURNAL=off bkit status resume --workflow={WORKFLOW} --file={STATUS} | grep -o 'Progress: .*'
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
| `.bkit/core/.bkit/workflows.md` | § Progress Lines: the group start line, and what `status resume` prints as `progressLine`. The bullet that lists the fields of `bkit status resume`: the new field |
| `.bkit/core/.bkit/cli.md` | "Progress output": `status resume` prints the newest line; the verb row through `pnpm cli:sync` |
| `docs/observability.md` | The new `[bkit-status]` line |
| `docs/testing.md` | The rows of `step-table.test.ts` and `workflow-shape.test.ts` |
| `CHANGELOG.md` | One entry under `[Unreleased]` |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: Newest progress line

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Print the newest progress line from `bkit status resume`
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: optional rows before the step, and the new export `latestProgress` beside it
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: `resume` prints `progressLine`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: "Progress output", then `pnpm cli:sync`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines and the `bkit status resume` bullet name the field and which step it shows
  - **UPDATE:** `docs/observability.md`: the new `[bkit-status]` line
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: which steps are setup steps
  - **DONE WHEN:** the three tests pass, the existing progress tests pass unchanged, and `status resume` run from the main checkout on a worktree's log prints that run's group
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status resume prints the line from before the stop, not the repeated setup steps` fails on `progressLine` being absent, or showing Step 2
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status resume prints the step's own line from another checkout` fails on a line that says `Group 1 of 1`
    - `.bkit/core/engine/commands/workflow/progress.integration.test.ts` `status resume prints a null progressLine when the plan is broken` fails on the field being absent, or the command failing

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Show the group start line in build
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: Step 7 sub-step 2, as in `Architecture & Component Changes`
  - **UPDATE:** `.bkit/instructions.md`: its copy of the changed line, through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the rendered text, through `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says that a task group's start shows a line, and that it counts Step 7 as done
  - **DONE WHEN:** the test passes, and `pnpm bkit:text:ceiling check` passes with `scripts/gate/bkit-text-ceiling.json` unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build shows the progress line of a task group's start` fails on `>/dev/null` after the `build-group-start` call

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Have the manager read each worker's newest line, and refresh the copies
  - **UPDATE:** `.claude/commands/manage.md`: § Reports and finish, item 2 and **Output format** item 3
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same text
  - **UPDATE:** `.opencode/commands/manage.md`: the same text
  - **UPDATE:** `.cursor/commands/manage.md`: the same text
  - **UPDATE:** `docs/testing.md`: the two test rows
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the test passes; `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies; `node dist/cli.js check` passes; and the prompt's command, run on a real worktree's log, prints one line and leaves that log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line without logging` fails on a `manage` file without the command, or without `BKIT_ENGINE_JOURNAL=off`

<!-- bkit:task 3 end -->

<!-- bkit:group 1 end -->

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
