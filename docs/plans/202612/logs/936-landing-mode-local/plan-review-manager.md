Verdict: FAIL
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Independent review for the manager of managed run #1147. The worker checked each point against the code on `dev` 9a5d38fda. The design, the task order, the number of tasks and the recommendations on Q1 to Q5 stay as they are.

## CRITICAL

- **HIGH — Tasks 3 and 6: a cloud build that is finished on the owner's computer would push.** In the cloud, `landing=local` is turned into `"pr"` and saved with the source `coerced`. The run stays open, a local resume writes no new start row, and the saved value wins over the token. Today `publishRoute` resolves again on each resume, and the token wins.
  - **Change:** `landingRoute` ignores a saved mode whose source is `coerced` when the runtime is `LOCAL`, and resolves the token, then the setting. A cloud or CI run always gets `"pr"`, also when `"local"` was saved.
  - Extend the existing planned test `landingRoute keeps the saved mode and names both values when they differ` with both cases. Its name may stay.
  - Task 13 says that the brief for a cloud build carries `landing=local` too, so that the source is `coerced` and the local resume holds the work.
  - Correct every other statement that says that the saved mode always wins: `Edge Cases`, `Architecture & Component Changes`, `Process Sketch` and the decision row `936-landing-mode-resolved-once-in-worktree-setup`.
  - **Evidence:** `publishRoute` in `.bkit/core/engine/commands/workflow/status.ts`.

- **MEDIUM — Task 6 and the `Mixed modes` row: a published build has no refusal today.** `worktrees setup` checks only design and plan for unpushed `dev` commits. A branch from a local run that is started again with `"pr"` is rebased onto `origin/dev`. The owner's unpushed commits then get new SHAs, which ship's check does not recognise, and they go out.
  - **Change:** before the resume rebase, a published build refuses when two things are true: the newest run on the branch saved `"local"`, whichever workflow it was, because a local design or plan leaves the same branch; and `inheritedDevCommits` is not empty. The message names both ways out: push `dev`, or use `landing=local`. A repo that never uses local mode sees no change.
  - Correct the `Mixed modes` row: today's refusal covers design and plan, and the one for build is new.
  - Add this refusal to the `worktrees.ts` entry of `Sensitive-file changes` and to the matrix. Task 6 already has 10 planned tests, which is the limit, so extend an existing one, for example `the refusal of unpushed dev work names landing=local`.
  - Say how the newest run on the branch is found, because `savedLanding(rows, workflow)` reads one workflow only.
  - **Evidence:** the block under the comment "A docs-only branch cannot land while it carries unpushed dev work" in `.bkit/core/engine/commands/workflow/worktrees.ts`, and the resume rebase after it.

- **MEDIUM — Task 9: existing tests turn red that no task names.** The rule "no saved mode, so a build pushes nothing" breaks the cases that run `handover build --push` without a `runtime-resolved` row.
  - **Change:** name each case under Task 9 as an `UPDATE` line for `.bkit/core/engine/commands/workflow/workflows.test.ts`, and in the sensitive-file entry of that file. Each case gets a `runtime-resolved` row with `landing: "pr"` in its status file, which three of them do not write yet. No assertion changes. The six cases are:
    1. `--push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not`
    2. `handover --push commits the record when a copy entry points outside the checkout`
    3. `--push commits the aborted subject, pushes, and links the handover in the comment`
    4. `exit 0, pushed → route stop, no message`
    5. `exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route`
    6. `--push on dev refused keeps the record in the checkout and exits 10`
  - Two cases stay as they are, because they exit 2 for a flag combination before any mode is read: `--list-stray on dev reports shared: true; it refuses --push alongside` and `rejects --push with --flush, and --flush outside ship`.
  - Check the three design and plan cases as well: `--push commits and pushes the record on the feature branch without a handover`, `abort-mode --push on a feature branch emits localDev null` and `--push commits in the named worktree, not the checkout it runs from`. They stay green only when their branch carries no unpushed `dev` commits. Name each one that does not.
  - No other test file runs `workflows handover` for a build, design or plan with `--push` through the command.

## OPTIONAL

- **LOW — Q1 and the `branches.ts` / `workflows.ts` entry of `Sensitive-file changes`:** "the commands refuse to push" is true for `branches land` and the handover only. Say that a build's other pushes (`branches push`, `roadmap mirror`, `prs open`, `runs dispatch`) stay guarded by the workflow text, as today. Correct other places that promise more, for example `Security & Privacy` and Task 9.

- **LOW — `Process Sketch`:** a local design or plan whose setup fails before the mode is saved can still put its branch on GitHub, without unpushed `dev` work. Make the sketch say what the edge-case table says.

- **LOW — Word limit:** write "the value after the merge of `dev`" instead of 59100, because #1374 and #1316 change the number.

- **LOW — "Twelve engine files" name `origin/dev`:** the number is wrong. A count of the non-test `.ts` files under `.bkit/core/engine` finds the text outside comment lines in 15 files, all under `commands/`. With comments it is 21 files. Use 15 and say how it was counted, in Q3, in the table under `Context` and in the deferral row `936-oos-origin-dev-literal-audit`.

- **LOW — Task 9 and #1374:** #1374 writes a `failure-handover` row before the push decision. Task 9 keeps that row, also for a local run that pushes nothing.

- **LOW — Upgrade Notes (Task 12, `Breaking Changes`):** a repo converted to `"local"` also changes design, plan and debug, not only ship. Say what each workflow does in such a repo until #937 and #938 have landed, and once they have.

## OUT OF SCOPE

None
