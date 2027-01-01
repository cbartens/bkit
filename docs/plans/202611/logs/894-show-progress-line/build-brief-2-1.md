# Brief: group 2 — Challenge round 1 findings

Plan: Show the Group Start Line and Each Worker's Newest Progress Implementation Plan

## Why and what

### Context

Two gaps hide a build's progress from the owner, who reads only the manager's chat (the chat that runs several builds at once).

- When a task group starts, the engine prints a progress line, but `.bkit/core/workflows/bkit-build.md` Step 7 sends it to `/dev/null`.
- The manager repeats the last line a worker sent it. That line can be hours old. No command prints the current one.

**Related Issues:**

- #945 — Print a show-this instruction with every progress line (open) — https://github.com/cbartens/bkit/issues/945
- #948 — Show step progress and open questions as tracker labels (open) — https://github.com/cbartens/bkit/issues/948
- #1004 — Workflows: one start command for Step 1 of every workflow (open) — https://github.com/cbartens/bkit/issues/1004
- #1073 — Prepare and install /bkit-manage across all five hosts (open) — https://github.com/cbartens/bkit/issues/1073

---

### Narrative

When a build starts a task group, its chat shows the progress line for that group. When the manager reports, each worker's line is read from that worker's run log at that moment, so you see where the run is now.

### Success Criteria

- A build shows the engine's line when a task group starts, for example `Progress: ████░░░░░░ 37% · Step 7/16 Plan Execute · Group 1 of 2`.
- A new command, `bkit status progress --file={STATUS}`, prints `progressLine`: the line of the newest finished step, word for word as that step printed it. It is the same from the main checkout and from the worker's worktree.
- After a stop and restart, the command prints the percentage from before the stop, not the low percentage of the repeated Steps 1 and 2.
- The command writes nothing, so reading a worker's run log leaves it unchanged.
- The manager runs the command for every worker just before each owner report and each update of the status comment.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| The real percentage in the worker's own chat right after a restart, and no lines for its repeated Steps 1 and 2 | `Exempt`: the owner reads the manager's chat, and the manager's read gives the right percentage after a restart (third Success Criterion) | None planned |
| A start line before every numbered step or retry, and the command `bkit steps start` that would print it | `Exempt`: the manager's read shows the position without it | None planned |
| A `done` mark on a task group's last line | `Exempt`: the next group's start line shows the boundary | None planned |
| A percentage that does not count Step 7 as done at a group's start | `Exempt`: the engine counts every step this way | None planned |

## Where it fits

- Group 1: Newest progress line — done
  - TASK 1: Add `bkit status progress`, which prints the newest progress line — done
  - TASK 2: Show the group start line in build — done
  - TASK 3: Have the manager read each worker's newest line, and refresh the copies — done
- Group 2: Challenge round 1 findings — this group
  - TASK 4: A paused build resumes after a plan or debug run of the same feature, and every manager report shows that other run's `100% · Step 8/8 Close Workflow` while the build is still working — open

### Skills to read

None.

## The work

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A paused build resumes after a plan or debug run of the same feature, and every manager report shows that other run's `100% · Step 8/8 Close Workflow` while the build is still working
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/latest-progress.ts:31` · **Round:** 1
  - **UPDATE:** `latestProgress` in `.bkit/core/engine/commands/workflow/latest-progress.ts`: take the run with the newest start or step row, instead of the run that started last; its doc comment says so
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: one more case, for a newer run that is still working. Its own line shows once it has a finished step, and nothing shows before that. The existing cases with a single run stay as they are
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Progress Lines says which run the line comes from
  - **UPDATE:** `docs/testing.md`: the row of `step-table.test.ts`
  - **DONE WHEN:** the planned test passes; the existing `status progress` tests pass unchanged; in every other order of events the line stays as it was; the code, the Edge Cases row and `.bkit/core/.bkit/workflows.md` § Progress Lines agree; and `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `status progress follows a resumed build after another workflow ran in between` fails on the finished plan run's 100% line in place of the build's Step 7 line

<!-- bkit:task 4 end -->

### Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Progress Lines: the group start line, and what `bkit status progress` prints |
| `docs/testing.md` | The rows of `step-table.test.ts`, `status.test.ts` and `workflow-shape.test.ts` |

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Pick the newest finished step of a run log | `.bkit/core/engine/commands/workflow/latest-progress.ts` | `git grep -n latestProgress -- .bkit/core/engine`, the importers of `steps.ts` and `status.ts` | None — `resumePoint` names the next step, not the last finished one | NEW | In `steps.ts` it would make `status.ts` and `steps.ts` import each other |

### Architecture entries

#### [NEW] `.bkit/core/engine/commands/workflow/latest-progress.ts`

- **Existence Check:** no file of this name exists.
- It holds `latestProgress` apart from `steps.ts`, because `pnpm bkit:graph:check` and its clean-checkout form disagreed on the register while `status.ts` and `steps.ts` imported each other.
- It imports `stepProgress` from `steps.ts`. `steps.ts` never imports it.
- New export `latestProgress(file)` returns `string | null`:
  - Take the run in `file` that did something last, among those whose workflow is in `WORKFLOW_STEPS`, whatever its status: the run with the newest start or finished step. **If** there is none, or no file → `null`.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

## Deviations

- **Protected files:** exactly the plan's list `Sensitive-file changes`. Do not edit that list. **If** a task needs another protected file (such as `.bkit/core/engine/commands/lib.ts`, should the engine ask for it) → name it at the plan review.
- **The five `manage` files** are kept by hand, and their changed lines are the same in all five. **If** this machine refuses an edit under `.claude/` → do not try another way. Finish tasks 1 and 2, push, and report it. I finish task 3 on the owner's computer.
- **Overlap:** #1004 (one start command for Step 1 of every workflow) is in its last round on another branch. It changes Steps 1 and 2 of `bkit-build.md`, and parts of `status.ts`, `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md`. Change only the lines your tasks need, and add tests in blocks of their own. I merge both.
- The plan dates from before several landings. Check each symbol and line in it against the branch. A moved line or renamed helper is yours to correct. Anything that changes behaviour or a promise of the plan is a question.

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer. If a gate is red only because of the machine, start no repair round: commit, push, name the tests in a comment and stop.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

- Start each test run once. If a check is red only from timeouts, rerun it once before a fix round.
- Report any refusal word for word, and never try the refused thing another way.
- Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.

Later message from the manager, with the recorded owner answer to the plan review:

- **The three files you named are not protected edits:** `.bkit/core/engine/commands/lib.ts` (only `selfRecorded`, so that `status progress` adds no row to the run log), `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (new tests only, no existing test changes) and the regenerated snapshot `bkit-build.none.txt`. Change nothing else in them.
- **`docs/testing.md`:** yes, update the row of `progress.integration.test.ts` too.
- **If** a task needs a protected file that `Sensitive-file changes` does not list → stop and ask. Do not edit that list.
- Before you rebuild `dist/`, check that `git status --short` shows only your task's files.
- `.bkit/friction.jsonl` is almost empty on `dev` on purpose, because its old rows are stored in the harvest. Never bring old rows back.

Group 2 (manager's message, 1 January 2027, verbatim):

> What the owner approved, as the question described it:
> - The line comes from the run that did something last: the run with the newest started or finished step. In every other order of events the line stays as it is today.
> - Files: `.bkit/core/engine/commands/workflow/latest-progress.ts` and its tests, the matching Edge Cases row of the plan, and § Progress Lines in `.bkit/core/.bkit/workflows.md` with its copy (through `bkit upgrade`). Generator output may change. Anything else protected goes back to the owner.
>
> Test first: one failing case for build stops halfway, another workflow of the same feature finishes, build goes on. Keep cases that show an unchanged line for a single run, and for a newer run that is still working. Change no recorded red test. If one blocks the fix, stop and name it.
