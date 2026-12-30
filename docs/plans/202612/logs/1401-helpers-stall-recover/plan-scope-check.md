Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- **The word-limit raise has no runbook task.** The plan needs `scripts/gate/bkit-text-ceiling.json` raised, but it hands the edit to the orchestrator in a prose paragraph, with no task, no `DONE WHEN` and no build-workflow step that performs it. The changed-files gate runs the ceiling test whenever a workflow or prompt changes, so the group gate would go red with no task that owns the fix. Give the raise an `UPDATE:` line and a `DONE WHEN` (`pnpm bkit:text:ceiling check` passes) in the last task that changes counted text, and say when the owner approves the exact counts, because Q2 is answered at Gate 1, before those counts exist. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:519`
  **Confidence:** likely
  **Evidence:** Draft lines 155, 197-201, 519 and 665; `scripts/gate/bkit-gate-changed.mjs:272` and `:312-319` add the ceiling test to the `named` stage; a text search for `text:ceiling` in `.bkit/core/workflows/*.md` finds nothing.

- **New error and boundary behaviours have no test row and no planned test.** `Edge Cases` and Task 4's `DONE WHEN` promise behaviours that no `Derived Test Matrix` row names: a load-wait note that goes stale after 30 seconds, a note that cannot be written or read, a checkout that is not a Git repository, and an Antigravity model list that cannot be read. Add a matrix row for each, with its target file and task (2, 2, 2 and 4), and either a `TEST FIRST` entry or a named case inside an existing planned test. Task 2 holds 6 of 10 tests in 3 of 3 files, so there is room in the files it already names. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:112`
  **Confidence:** likely
  **Evidence:** Draft lines 99, 100, 102 and 105 against matrix lines 115-128 and `TEST FIRST` lines 570-576 and 607-609. The nearest row, line 119 ("only a verified waiter earns credit"), does not name a stale note.

## OPTIONAL

- **Three planned test names already exist in their files.** The plan check lists them as "reported only" and counts 0 problems, so they are not blocking. Say in each `TEST FIRST` entry that it updates an existing test.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:570` (TASK 2, `helper budget excludes only the same continuously verified waiter`) and `:623` (TASK 5, `currency matches a task on a moved symbol` and `currency emits no hunk outside the matched set`)
  **Confidence:** proven
  **Evidence:** `plan-generate-check.md:38-40`, message for each: "name the update to it in TEST FIRST, or give the new test a new name".

- **The code helper's own checks can still use up its budget.** The assumption covers one run of a single test file, but the new step runs every task test file, lint and a whole-project typecheck in a row, takes no lock and changes no file. Have the prompt append a log line before each run, which the timer counts as activity, or widen the assumption to the whole sequence.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:188`
  **Confidence:** likely
  **Evidence:** Draft lines 447-450; `.bkit/core/.bkit/workflows.md:1374` says `bkit:test:file` takes no tests lock, and `observeHelper` reads only the lock queue and holders.

- **The code helper's checks will skip the machine-load wait.** Today `bkit tests changed` waits for room before it starts. A direct `bkit:test:file` or `bkit:lint:file` call does not pass through `waitForRoom`. State this as an accepted effect or route the runs through a command that waits.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:448`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/junit.ts:473` and `:886` are the waits inside engine commands; `scripts/ci/bkit-test-file.mjs` starts the runner directly.

- **Task 3 does not update the helper's verdict rules.** The new step says all tests, lint and types must pass, but the prompt's `PASS` and `FAIL` lines name only lint and typecheck. Add the verdict lines to Task 3's `UPDATE:` for the prompt and its entry in `.bkit/instructions.md`.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:584`
  **Confidence:** likely
  **Evidence:** `.bkit/core/prompts/bkit-build-plan-tasks.md:135` and `:137`; `.bkit/instructions.md:12382-12384`.

- **The plan does not say whether an expired budget can come back.** Activity moves all charged time to `extendedMs`, so a changed file seen after `remainingMs` reached 0 could revive the helper. State which rule wins, and cover it in `progress extends the timer while the helper is active`.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:434`
  **Confidence:** possible
  **Evidence:** `helperProgressBudget` in `.bkit/core/engine/commands/workflow/tests.ts:2451-2504` has no separate expired state; it derives `remainingMs` from `chargedMs`.

- **A hung test that holds the lock keeps restoring the budget.** The assumptions mention only a helper that edits in circles. Add this case and name its bound, which is the lock's hold limit.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:186`
  **Confidence:** likely
  **Evidence:** Draft line 434 restores on `running`; `.bkit/core/.bkit/workflows.md:1371` gives a default hold limit of 3600 seconds.

- **Notes left by killed processes are never removed.** A stale note earns no credit, but its file stays in `load-wait/`. Have the next writer delete stale notes, and name that in Task 2.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:421`
  **Confidence:** likely
  **Evidence:** Draft lines 99 and 421 remove the note only when the wait ends; the sweep in `.bkit/core/engine/commands/workflow/disk.ts:204-214` removes only its own stamp files.

- **The case where the fallback model is missing too has no edge-case row.** Q1's recommendation says the step then stops and names both models. Add that row, and carry it into Task 4 if the owner picks A.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:195`
  **Confidence:** proven
  **Evidence:** Draft line 195 against the `Edge Cases` table, lines 94-106, and Task 4's `DONE WHEN`, line 606.

## OUT OF SCOPE

- Give `ship` the same **Provider stop** bullet. The issue names only build, debug, design and plan, and the draft already lists `ship` under `Suggested Scope Expansion`.
- Set a turn limit for helpers on the hosts that ignore `maxTurns`. The draft lists it, and it needs a design decision per host.
