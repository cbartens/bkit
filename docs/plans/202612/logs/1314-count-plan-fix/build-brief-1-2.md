# Brief: group 1 — Fix-loop progress and plan path containment

Plan: Count a plan-only fix that cuts failures; contain paths Implementation Plan

## Why and what

### Context

Issue #1314 closes two gaps left by #1216: substantive fixes to the current plan do not count as loop progress, and verification inputs can escape the checkout. Two tasks in one group; caps are 5 tasks / 25 tests per group and 10 tests / 3 test files per task.

### Narrative

A build correcting its own plan continues when the next comparable verification reports fewer failures. A mistaken path into another checkout is refused before the command reads that input or changes files, status or commits.

### Success Criteria

- A verify or holistic fix round that edits only the run's plan file and lowers the next verification's failure count makes `bkit counters progress` and `bkit decisions counts --loop=verify|holistic` report `trend: "closing"`.
- `SOURCE_PATHS` stays as it is for `build.tests` and `decisions skip`: a `tasks tick` or Decision Pause plan edit still does not count as a source change.
- `steps finish --workflow=build --step=build-plan-verify` and `build-plan-verify-holistic` exit `EXIT.USAGE` (2) before reading an escaped input or causing effects when `--plan`, `--green` or `--decision` escapes the checkout. Outside files, the index, status rows and commit history stay unchanged.
- Unchanged or higher failure counts retain `stuck` / `worse`; tick-only edits and edits to another plan do not qualify. Existing source-based progress and unknown/comparability rules remain intact.
- Absolute file paths within the active checkout remain accepted.

### Out of Scope

Keep `SOURCE_PATHS`, the tests loop and `decisions skip` unchanged.

No new sandbox, repository-wide scan or race-proof filesystem layer.

Normal review, test and retry limits apply. Stop before any additional protected change.

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Fix-loop progress and plan path containment — this group
  - TASK 1: Count a non-tick plan edit as a change for verify and holistic loops — open
  - TASK 2: Refuse plan, green and decision paths outside the checkout — open
  - TASK 3: Commit the group verification rows in the temporary Git repository before checking source changes. — open
  - TASK 4: Commit whole-build verification rows in the same fixture before checking source changes. — open
  - TASK 5: Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation. — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Count a non-tick plan edit as a change for verify and holistic loops
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: for verify / holistic only, supplement source diff with substantive edits to the active run's plan when comparable failure counts drop; normalize checkbox-state-only changes, preserve latest-unchanged and unknown results, and fix affected existing tests.
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: retain SOURCE_PATHS and sourceChangedSinceVerify source-only behavior for build.tests and decisions skip; reuse checkoutOf.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: confirm counts consumes loopProgress without changing command contracts.
  - **READ:** `docs/architecture.md`: follow workflow-module placement and generated-output ownership.
  - **READ:** `docs/technology.md`: use existing Node/Git/Vitest tools and build output conventions.
  - **READ:** `docs/capabilities.md`: retain existing capability owners.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: land both task 1 matrix tests using real temporary Git history and command dispatch; retain regression controls.
  - **UPDATE:** `docs/testing.md`: document focused plan-progress and containment regression coverage within existing testing guidance.
  - **UPDATE:** `dist/commands/workflow/counters.js`: regenerate the matching engine output with the existing build.
  - **DONE WHEN:** both task 1 matrix tests pass; a plan-only round whose failures dropped reports closing through counters progress and decisions counts for verify/holistic, while a tick-only round does not; existing source-only, unknown and latest-round controls pass, and compiled output matches source.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on counters progress returning codeChanged false and trend stuck when only docs/plans/202610/1-x-plan.md changed between two verify rounds whose failures dropped from 5 to 2.
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` fails on a substantive current-plan fix with fewer holistic failures remaining stuck through loopProgress and both public commands.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Refuse plan, green and decision paths outside the checkout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.ts`: in readPlan and preparePlanTick, validate supplied plan/green/decision paths against ctx.cwd before any content read; refuse traversal, outside absolute paths, external file symlinks and symlinked parents using existing lexical/lstat/realpath patterns, while accepting absolute paths within this checkout; fix affected existing tests.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.ts`: prevalidate --plan, --green and --decision for build-plan-verify and build-plan-verify-holistic before escaped input reads, generation, staging, tick/status/commit effects; exit EXIT.USAGE on escape.
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: reuse the repository-relative and realpath containment pattern, adapting its absolute-path rule to this contract.
  - **READ:** `docs/testing.md`: preserve real filesystem/Git boundaries and isolated temporary fixtures.
  - **UPDATE:** `docs/security.md`: record contained inputs, accepted internal absolute paths and exit-2/no-effects behavior under Input validation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: land task 2 finish matrix coverage across both verification steps and all three flags, including a generation marker and outside-read observation without mocking containment.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: land task 2 task-command matrix coverage of plan reads and preparation before effects, including absolute internal success controls.
  - **UPDATE:** `dist/commands/workflow/tasks.js`: regenerate the matching engine output with the existing build.
  - **UPDATE:** `dist/commands/workflow/steps.js`: regenerate the matching engine output with the existing build.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** both task 2 matrix tests pass; every escape exits 2 before reading escaped content and leaves outside bytes, plan ticks, generation marker, index, status and HEAD unchanged; inside absolute paths work; compiled outputs match source and affected existing tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on the command exiting 0 and ticking an outside plan via traversal or symlink, or reading an outside Gaps: 0 green report, instead of exiting 2; cover decision escapes and both verification steps in the same matrix.
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks rejects escaped plan green and decision inputs before reading or ticking` fails on task commands reading or ticking an external plan or trusting an external green/decision file instead of rejecting it before content reads.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Commit the group verification rows in the temporary Git repository before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress reports trend closing when a plan-only fix reduces verify failures` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Commit whole-build verification rows in the same fixture before checking source changes.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** The full matrix runs through both commands and retains the false source-change assertion.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts only substantive current-plan fixes for holistic progress` fails on a substantive plan-only fix remaining stuck after failures drop, or missing verification history yielding null instead of false.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: in the tests step only. Retain every original criterion and assertion on supported behavior.
  - **DONE WHEN:** Both verification modes pass all escape and absolute path controls without adding a flag.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` fails on escaped plan or green input being used before refusal, or an unsupported decision flag in a success case.

<!-- bkit:task 5 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Focused test documentation | `docs/testing.md` | `.agents/docs.md` index; testing.md:25-80 | Existing tier and fixture guidance | EXTEND | Add only coverage for these two behaviors. |

Reuse Inventory rows left out: 8; Architecture entries left out: 0 — read them in docs/plans/202612/1314-count-plan-fix-plan.md § Reuse Inventory and § Architecture & Component Changes.

## Deviations

publish=false
