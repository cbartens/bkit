# Brief: group 1 — Newest progress line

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

- Group 1: Newest progress line — this group
  - TASK 1: Add `bkit status progress`, which prints the newest progress line — open
  - TASK 2: Show the group start line in build — open
  - TASK 3: Have the manager read each worker's newest line, and refresh the copies — open

### Skills to read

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
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit status progress`, which prints the newest progress line
  - **UPDATE:** `stepProgress` in `.bkit/core/engine/commands/workflow/steps.ts`: optional rows before the step, and the new export `latestProgress` beside it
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
  - **UPDATE:** `docs/testing.md`: the three test rows
  - **UPDATE:** `CHANGELOG.md`: one entry under `[Unreleased]`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the test passes; `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` refreshed `dist/` and the installed copies; `node dist/cli.js check` passes; and the prompt's command, run on a real worktree's log, prints one line and leaves that log unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts read each worker's newest progress line` fails on a `manage` file without the command

<!-- bkit:task 3 end -->

### Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Progress Lines: the group start line, and what `bkit status progress` prints |
| `.bkit/core/.bkit/cli.md` | "Progress output": `status progress` prints the newest line and writes nothing; the verb row through `pnpm cli:sync` |
| `docs/observability.md` | The `[bkit-telemetry] journal write failed` bullet: `status progress` writes no row |
| `docs/testing.md` | The rows of `step-table.test.ts`, `status.test.ts` and `workflow-shape.test.ts` |
| `CHANGELOG.md` | One entry under `[Unreleased]` |

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Print the current progress line without writing anything | `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n progressLine -- .bkit/core/engine`, `docs/capabilities.md` | `status resume` reads the same run but prints no line; `steps done` and `steps finish` print the line but write a row | EXTEND | Add the verb `progress` to `bkit status`, by the owner's answer to Q1 |
| Work out the line of a step already in the log | `.bkit/core/engine/commands/workflow/steps.ts` | the callers of `stepProgress` and `runProgress` | `stepProgress` covers a step being recorded now, and counts attempts from every row in the log | EXTEND | Let it count only the rows before the step |
| Keep one command out of the run log | `.bkit/core/engine/commands/lib.ts` | `git grep -n selfRecorded -- .bkit/core/engine` | the rule that keeps `status invocation` from adding a row | EXTEND | Let the rule cover `status progress` too |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists, and `stepProgress` is in it.
- `stepProgress` takes an optional list of the rows before the step. Without it, it behaves as today.
- New export `latestProgress(file)` returns `string | null`:
  - Take the last run in `file` whose workflow is in `WORKFLOW_STEPS`, whatever its status. **If** there is none, or no file → `null`.
  - Pick the newest `DONE` row found in `WORKFLOW_STEPS` that is not a setup step. **If** there is none → the newest `DONE` setup row. **If** there is none → `null`.
  - Call `stepProgress` with the rows before it, and with the checkout that holds `file` as the working folder. From any other checkout, `containedPlanInput` refuses the plan and the line says `Group 1 of 1`.
  - Build a real `StepRow`; use no type cast.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists, and holds the `status` verbs. None is called `progress`.
- New verb `progress`, `use: "by-hand"`, with the flag `--file` and the exit code `EXIT_NO_STATUS`. It prints `progressLine` from `latestProgress`. **If** that is `null` → print nothing and exit 0.
- Never take the line from `resumePoint`: that names the next step, not the last finished one.
- Load `latestProgress` with `await import("./steps.js")`, because `steps.ts` already imports `status.ts`.
- Let a `CommandError` through: the command then prints the reason on stderr and exits 2 for a broken plan, or 3 for a run log that is not valid.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`

- **Existence Check:** the file exists, and `selfRecorded` is in it.
- `selfRecorded` also covers `status progress`, so the command adds no `engine-call` row to the run log it reads.

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists. Step 7 sub-step 2 holds the call.
- Change the sub-step's first line to ``Record the group's start commit once; show the `progressLine`:``.
- Remove `>/dev/null` from its `steps done` call. The call prints only `commit` and `progressLine`.
- The word count of the file stays the same.

Reuse Inventory rows left out: 0; Architecture entries left out: 1 — read them in docs/plans/202611/894-show-progress-line-plan.md § Reuse Inventory and § Architecture & Component Changes.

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
