Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

All checks were text reads and searches. No test, build or command was run. No design artifact exists for this issue, so design coverage does not apply.

- **Task 1 (provider stop):** four workflow sources, the clause store `.bkit/instructions.md` and the index `.bkit/core/.bkit/workflows.md`.
  - Consumers: the five host copies and `workflow-shape.test.ts`. An index row before **Finish** keeps the order test at `workflow-shape.test.ts:430-442` passing.
  - Risk: shared agent text. Covered by one matrix row.
- **Task 2 (timer):** `cacheDir` (`disk.ts` to `lib.ts`), `waitForRoom` in `junit.ts`, and `observeHelper`, `helperProgressBudget`, `progressSnapshot` and the `progress` verb in `tests.ts`; the budget sentence in `bkit-build.md`; the five `manage` prompts.
  - Consumers of `waitForRoom`: `runGateUnderLock` (`junit.ts:473`), `runTestFile` (`junit.ts:886`) and the lint in `tests red` (`tests.ts:3728`). Every locked gate and every single-file test run therefore passes through it.
  - Consumers of `tests progress`: § Helper fallback accounting in `bkit-build.md:132-144`, and the `manage` prompts after this task.
  - Risk: high (a shared utility, and a private file format that moves from schema 1 to 2). The plan states that old snapshots expire.
- **Task 3 (code helper, reviewer turns):** `bkit-build-plan-tasks.md`, `bkit-plan-review-2.md`, two clauses, the prompt and workflow indexes, `GATE_CALLERS` and `ordered`.
  - Consumers: the five host copies, `local-gate-audit.test.ts` and `models-table-parity.test.ts`. The group gate still runs the wider checks after the helper.
- **Task 4 (Antigravity):** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `hosts.ts:638-640`, injected into the build, debug, design, plan and ship skills.
  - Consumers: `hosts.test.ts:1224-1341`. The words those tests check stay in the planned text.
- **Task 5 (`tasks currency`):** the public output `tasks[].hunks` becomes `files[].hunks`.
  - Consumers: `bkit-build-plan-current.md:57,60` and its host copies, plus `tasks.test.ts:926,955,1005`. No other reader was found.
  - Risk: a breaking output change, with its one reader changed in the same task.

## CRITICAL

- **Three `TEST FIRST` entries name existing tests that pass today, and the tests step may not rewrite them as planned.** Task 2 names `helper budget excludes only the same continuously verified waiter`, and Task 5 names `currency matches a task on a moved symbol` and `currency emits no hunk outside the matched set`. Each must replace an old expectation (`chargedMs: 200` and `500`; `tasks[0].hunks`), but the tests prompt lets an existing test only gain expectations. If the old lines stay, the test cannot pass once the code changes, and the code step may not edit a planned test. Give each behaviour a new test name in `TEST FIRST` (for example `a running test restores the helper budget`), and name the three old tests on the `UPDATE` line of the same test file, so the code step corrects them. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:574`, `:625` and `:626`
  **Confidence:** likely
  **Evidence:** The current code satisfies the tests: `.bkit/core/engine/commands/workflow/tests.ts:2494-2502` for `tests.test.ts:458-467`, and `.bkit/core/engine/commands/workflow/tasks.ts:1008-1016` for `tasks.test.ts:912-927` and `:943-958`. The add-only rule is at `.bkit/core/prompts/bkit-build-plan-tests.md:100`, and the freedom to fix unplanned tests is at `.bkit/core/prompts/bkit-build-plan-tasks.md:115`. A replaced line that fails on the current code would be recorded `red`, not `updated` (`tests.ts:3795-3837`), so the audit's `Updated tests` section would not list it.
- **The load-wait note repeats a known fault: a status file written in place while another process reads it.** The plan says `waitForRoom` "writes the note, refreshes it at each poll", and never says how. The closed failure `helper-progress-holder-record-partial-publication` had this cause: the lock publisher wrote its holder note in place, and `tests progress` read half of it. A half-written note is ignored as malformed, so the wait is charged and the credit is lost at random. State in Task 2 that the note is written to a temporary file in the same folder and renamed into place, that a refresh changes only the modification time or uses the same rename, and name the earlier failure. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:421` and `:551`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/logs/1401-helpers-stall-recover/related-failures.md:3` (`rootCause` and `remediation`). A search of the plan for "atomic", "rename", "partial" and "temporary file" finds nothing. `helperSnapshot` already uses the rename (`.bkit/core/engine/commands/workflow/tests.ts:2585-2590`).
- **No matrix row covers a stale load-wait note or a note that cannot be written.** Both are stated edge cases. If staleness is wrong, a killed waiter earns credit and its helper is not stopped on time. If a write failure escapes, it breaks every gate and single-file test run that waits for load, because they all go through `waitForRoom`. Add a row and a new Task 2 test for each: a note older than 30 seconds earns no credit, and an unwritable cache folder leaves the result of `waitForRoom` unchanged. Task 2 already uses its three test files, so put both in `tests.test.ts` or `tests-lock.integration.test.ts`; that gives 8 of 10 tests. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:99-100` against `:113-128`
  **Confidence:** likely
  **Evidence:** The five Task 2 timer rows (`plan-v1-draft.md:116-120`) cover only a live wait, activity and a running test. The shared callers are `.bkit/core/engine/commands/workflow/junit.ts:473` and `:886`, and `tests.ts:3728`.
- **The only reader of the changed `tasks currency` output has no test.** Task 5 removes `tasks[].hunks` and changes `bkit-build-plan-current.md`, but every Task 5 row tests the command alone. If the prompt or a host copy keeps the old wording, the plan-currency helper looks for hunks under a task, finds none, and can pass a broken plan, while all planned tests stay green. Add a row and a test that the prompt reads the diff from `files` by path and no longer asks for hunks under a task. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:126-128` and `:618`
  **Confidence:** likely
  **Evidence:** The prompt reads the old shape at `.bkit/core/prompts/bkit-build-plan-current.md:57` and `:60`. The engine tests that name this prompt (`workflow-shape.test.ts:1625`, `steps.test.ts:6491`, `:6597`, `:6613`) do not check how it reads the output.

## OPTIONAL

- **Task 3 breaks a count in `local-gate-audit.test.ts` that it does not name.** `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command` expects 4 callers, and dropping the code helper's `GATE_CALLERS` row leaves 3. Name this change in Task 3 and on the file's `Sensitive-file changes` line, because the code helper logs `BLOCKED` for a sensitive edit that the plan does not name.
  **Location:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:445`; `plan-v1-draft.md:169` and `:589-590`
  **Confidence:** likely
  **Evidence:** The filter at `local-gate-audit.test.ts:444` counts rows that start with `--fallback=bkit:gate:`; the blocking rule is at `.bkit/core/prompts/bkit-build-plan-tasks.md:106`.
- **The new `manage` sentence names one of five required flags.** It gives only `--budget-ms=1200000`, while `tests progress` also requires `--who`, `--checkout`, `--invocation` and `--snapshot`. A manager's worker that follows the sentence gets a usage error and has no timer. Point the sentence to § Helper fallback accounting, or give the whole command.
  **Location:** `plan-v1-draft.md:414`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:2610-2632`.
- **A hung test run can keep a helper alive without limit.** The state `running` restores the whole budget at each check, so a run that holds the tests lock and never ends keeps the helper from expiring; today that time is charged. Name what bounds such a run, or cap how long `running` alone restores the budget.
  **Location:** `plan-v1-draft.md:434`
  **Confidence:** possible
  **Evidence:** `tests.ts:2496` charges running time today. Whether another limit ends a hung locked run was not checked.
- **The note's checkout must match the resolved path that `tests progress` compares.** The verb resolves links with `realpathSync`, and `observeHelper` compares the text exactly. State that the note stores the resolved checkout top; otherwise a linked path (macOS `/var`) or a run from a subfolder never earns credit.
  **Location:** `plan-v1-draft.md:331` and `:421`
  **Confidence:** possible
  **Evidence:** `tests.ts:2658-2661` and `:2534`.
- **A killed waiter and its retry count as two live waiters for up to 30 seconds.** Both notes are fresh and carry the same name, so the state is `ambiguous` and the time is charged. Also ignore a note whose process is gone; `pidAlive` already exists.
  **Location:** `plan-v1-draft.md:432`
  **Confidence:** likely
  **Evidence:** `tests.ts:2535`; `.bkit/core/engine/commands/workflow/disk.ts:217-224`.
- **Existing tests may write notes into the developer's real cache folder.** `cacheDir` reads `process.env`, while `waitForRoom` takes its environment as an argument. During a build the helper's name is set, and the `runTestFile` tests pass `process.env` on. Set a temporary `XDG_CACHE_HOME` or clear the name in those tests, and resolve the folder from the same environment as the run.
  **Location:** `.bkit/core/engine/commands/workflow/junit.test.ts:821-1124`
  **Confidence:** possible
  **Evidence:** `disk.ts:57-58`; `junit.ts:48-52` says the load check never reads `process.env` directly.
- **Three more stated edge cases have no matrix row.** These are a schema 1 snapshot that expires under schema 2, a checkout that is not a Git repository, and an unreadable Antigravity model list. The existing damaged-snapshot test uses `schema: "damaged"`, so it does not show that a real schema 1 file expires. Add an assertion for each to the nearest new test.
  **Location:** `plan-v1-draft.md:102`, `:104` and `:105`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:113-128`; `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:697-710`.
- **The second Antigravity test needs a phrase that only the new text holds.** Under the default answer C it checks for a reported model and a role left pending, and the current text already says both for an unavailable `swarm` route. Put the new phrase about a model missing from the list in double quotes in `TEST FIRST`, so the test cannot pass on the old text.
  **Location:** `plan-v1-draft.md:609`
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/render/hosts.ts:639`; `.bkit/core/engine/render/hosts.test.ts:1260-1264`.
- **One catalogue line may go stale after Task 3.** It says that, without `bkit:gate:changed`, agents run the whole `bkit:gate:static` or `bkit:gate:static-unit`. After Task 3 the code helper, which used the first, runs neither. Add the line to Task 3 and to `Documentation Updates`.
  **Location:** `.bkit/core/.bkit/templates.md:210`
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:384` says the remaining callers use only `bkit:gate:static-unit`.

## OUT OF SCOPE

None. The plan's own `Suggested Scope Expansion` already offers the **Provider stop** bullet for `ship`.
