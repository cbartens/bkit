# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Fix-loop progress and plan path containment — done
  - TASK 1: Count a non-tick plan edit as a change for verify and holistic loops — done
  - TASK 2: Refuse plan, green and decision paths outside the checkout — done
  - TASK 3: Commit the group verification rows in the temporary Git repository before checking source changes. — done
  - TASK 4: Commit whole-build verification rows in the same fixture before checking source changes. — done
  - TASK 5: Use supported plan and green paths for both successful finish calls. Keep the unsupported decision flag rejection and verify decision containment through task preparation. — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: containedPlanInput lets main-checkout callers read or tick files in nested linked worktrees under .worktrees/ or .git/ metadata — open
  - TASK 7: `containedPlanInput` rejects valid absolute paths inside the active checkout when accessed via a symlinked checkout path (such as macOS `/tmp`, `/var/folders`, or a symlinked workspace `$PWD`) or case variant on APFS/NTFS — open
  - TASK 8: `loopProgress` misclassifies substantive plan-only fixes as `stuck` in nested subdirectory checkouts and on Windows because `git show <sha>:<plan>` uses an OS-native path relative to `checkoutOf` instead of a POSIX path relative to the Git toplevel — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** containedPlanInput lets main-checkout callers read or tick files in nested linked worktrees under .worktrees/ or .git/ metadata
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:68` · **Round:** 1
  - **DONE WHEN:** `containedPlanInput` in `.bkit/core/engine/commands/workflow/tasks.ts` rejects any target whose resolved path enters `.git` or crosses a strict descendant directory containing a `.git` file or directory (nested linked worktree under `.worktrees/` or submodule) with `EXIT.USAGE` (2) before any input read or plan tick, and `dist/commands/workflow/tasks.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout` fails on `containedPlanInput` accepting a linked worktree's plan under `.worktrees/` and `.git/HEAD` from the main checkout, allowing `tasks tick` to exit 0 and tick the linked worktree's plan file instead of exiting 2 without reading or modifying it.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout` fails on `steps finish --workflow=build --step=build-plan-verify` accepting `--plan` or `--green` inside a linked `.worktrees/` checkout from the main checkout instead of exiting 2 before input reads or side effects.
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `containedPlanInput` rejects valid absolute paths inside the active checkout when accessed via a symlinked checkout path (such as macOS `/tmp`, `/var/folders`, or a symlinked workspace `$PWD`) or case variant on APFS/NTFS
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:77` · **Round:** 1
  - **DONE WHEN:** `containedPlanInput` in `.bkit/core/engine/commands/workflow/tasks.ts` accepts absolute paths that canonicalize inside the active checkout's canonical root (using `fs.realpathSync.native ?? fs.realpathSync`) even when `cwd` or the absolute input uses a symlinked checkout prefix or case variant, while continuing to reject relative lexical traversals, outside absolute paths, external file symlinks and external symlinked parents with exit `2` before any content read; `dist/commands/workflow/tasks.js` is regenerated and both tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `tasks accepts absolute plan green and decision paths through a symlinked checkout root` fails on `tasks tick` exiting `2` when invoked from a checkout reached via a directory symlink with `--plan`, `--green` and `--decision` passed as absolute paths under that symlinked checkout path (or with canonical realpath inputs against a symlinked `cwd`).
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root` fails on `steps finish --workflow=build --step=build-plan-verify` exiting `2` when `--plan` and `--green` use the checkout's symlinked absolute path.
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `loopProgress` misclassifies substantive plan-only fixes as `stuck` in nested subdirectory checkouts and on Windows because `git show <sha>:<plan>` uses an OS-native path relative to `checkoutOf` instead of a POSIX path relative to the Git toplevel
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:808` · **Round:** 1
  - **DONE WHEN:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts` resolves the plan's Git tree path with POSIX `/` separators against the repository toplevel (or cwd-relative `./` prefix) so `git show` reads historical plan blobs in root checkouts, nested subdirectory checkouts and Windows checkouts alike while keeping absent/unreadable historical plans returning `false`; `dist/commands/workflow/counters.js` is regenerated and the regression test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress counts substantive current-plan fixes in a nested subdirectory checkout` fails on `loopProgress` and `bkit counters progress` returning `codeChanged: false` and `trend: "stuck"` when `docs/plans/202610/1-x-plan.md` sits inside a subdirectory of a Git repository (`packages/app/docs/plans/202610/1-x-plan.md`) and a substantive plan-only fix reduces verify failures from `5` to `2`.
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loopProgress reports trend closing when a plan-only fix reduces verify failures` — real Git fixture with only `docs/plans/202610/1-x-plan.md` changed, failures 5 to 2; assert direct result, counters progress and decisions counts; include unchanged/higher counts, tick-only/other-plan and tests-loop controls | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `loopProgress counts only substantive current-plan fixes for holistic progress` — real Git fixture through both commands, checkbox controls, latest-unchanged round, unknown SHA and comparability controls; decisions skip remains source-only | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 1 |
| `steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd` — both verification steps and all three flags, real filesystem/Git, traversal/outside absolute/file symlink/parent symlink; no outside content read, generation, tick, index/status/commit effect; inside absolute positive controls | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 2 |
| `tasks rejects escaped plan green and decision inputs before reading or ticking` — real filesystem across task plan-reading commands and preparePlanTick consumers, each escape form and inside absolute positive controls; bytes unchanged on refusal | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 2 |
| loopProgress reports trend closing when a plan-only fix reduces verify failures | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 3 |
| loopProgress counts only substantive current-plan fixes for holistic progress | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 4 |
| steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 5 |
| containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 6 |
| tasks accepts absolute plan green and decision paths through a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 7 |
| steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 7 |
| loopProgress counts substantive current-plan fixes in a nested subdirectory checkout | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 8 |
