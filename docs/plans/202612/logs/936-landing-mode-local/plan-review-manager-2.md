Verdict: FAIL
Failures: 1
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: One gap found while the first review was applied, with the manager's decision on it. Tasks 10 and 11, the number of tasks and the number of planned tests stay as they are.

## CRITICAL

- **Task 9: a run that stops before its setup finished can still push.** `worktrees setup` runs before `workflows start` and `runtime row`. When a run stops in between, for example because the resume rebase fails, no row of its own holds a mode. The code that saves the failed run then reads the mode of an earlier run, and pushes when that was `"pr"`.
  - The status rows alone cannot show this case. A run that fails after its own close leaves the same rows: `workflow-started`, `runtime-resolved`, `workflow-done`, `workflow-failed`. That is the normal end of a local design or plan until #937, and its saved mode must keep counting.
  - **Change in `failState` (`.bkit/core/engine/commands/workflow/workflows.ts`):** read the workflow lock before `releaseLock` removes it. If this run owns the lock, and the workflow's newest `runtime-resolved` row is older than the time in the lock line, or there is no such row, write `setupDone: false` on the `workflow-failed` row. An equal time counts as "setup finished". Without a lock of its own, the run marks nothing.
  - `readHolder` and `owns` in `.bkit/core/engine/commands/workflow/locks.ts` already read the lock and decide who owns it. The lock line starts with the time the lock was taken.
  - **Change where the saved mode is read:** when the workflow's newest end row carries `setupDone: false` and no start follows it, the run counts as a run with no saved mode. The existing rules for "no saved mode" then apply: a build pushes nothing, a design or plan pushes nothing when its branch carries unpushed `dev` commits.
  - A saved `"local"` keeps counting in that case, and only a saved `"pr"` stops counting. Otherwise an interrupted local design that is started again and fails in setup would push its branch when the branch carries no unpushed `dev` commits.
  - List `setupDone` in the table of new names that the owner confirms.
  - The rule that a saved `coerced` mode does not count on a `LOCAL` run applies in the handover too. `landingRoute` and the handover share one function for it.
  - **Field name:** `setupDone`, written only with the value `false`. #1193 settles the names of hand-written rows and leaves the names in engine-written rows such as `workflow-failed` alone. It has no name or pattern for this meaning, and its field names are camelCase like this one.
  - Name the field in `Data Schema Changes`, in the type of the `workflow-failed` row in `.bkit/core/engine/ledgers/status.ts`, and in the row table of `.bkit/core/.bkit/workflows.md` that lists `workflow-failed` (the docs task).
  - **Test:** add no test case. Extend `a design that fails before its mode is saved keeps unpushed dev commits off the remote` with an earlier finished `"pr"` run on the same branch, followed by a run that fails in setup: nothing is pushed. In the same case, a local run that fails after its own close pushes nothing, also when its branch carries no unpushed `dev` commits, and a published run that fails after its close still pushes its record. The first check must be red without the rule. The second must be red when any `workflow-failed` row without a start of its own counts as "setup did not finish".
  - Make the edge-case row "A run fails before its mode is saved", the matching `Process Sketch` line, the matrix row of that test, `DONE WHEN` of Task 9 and the architecture section say the same thing. Say too that a setup that refuses prints no `worktreePath`, so the Failure Path skips the handover, and that the case is about a setup that printed its output.
  - The `branches.ts` / `workflows.ts` entry of `Sensitive-file changes` names the rule and the field in one sentence, and stays **NOT YET APPROVED**.

## OPTIONAL

None

## OUT OF SCOPE

None
