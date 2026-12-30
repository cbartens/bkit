Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **No task delivers the word-limit raise that Tasks 1, 2, 3 and 5 need.** The raise is only a sentence of runbook prose ("The orchestrator runs … after the code step"); no task holds an `UPDATE` line for `scripts/gate/bkit-text-ceiling.json`, and no step of `bkit-build.md` does it. The group verify runs straight after the code step and keeps "a task needing a raise with the file unchanged" as a gap, and `agent-text-ceiling.test.ts` then fails the next gate. Name the raise in a task's `READ` or `DONE WHEN`: the orchestrator runs it after the code step is committed and before the group verify (Step 8 sub-step 4), and the code helper never edits the file. Say also whether the owner's answer to Q2 lets the manager approve the exact counts (`docs/security.md` § Word ceiling update allows that for an earlier owner decision), so that the build does not stop a second time. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:519`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md` Step 7 sub-steps 7-9 and Step 8 sub-step 4; `.bkit/core/prompts/bkit-build-plan-verify.md:112-115`; `docs/security.md:149`; a text search for the ceiling file and script in `.bkit/core/**/*.md` finds only the verify prompt; `docs/plans/202612/1369-step-15-automatic-plan.md:724,729` carries the same raise inside a task
- **Q1 recommends a departure from an owner decision without naming it.** The active decision `1199-neon-defaults-preserve-explicit-pins` says "Use Neon by default on Antigravity, honor explicit model pins, and keep Carbon opt-in", and its description says the owner chose that scope. Option A makes Carbon the automatic replacement for a pinned model. Name the key in Q1 and in option A, say which part it would change, and weigh it under `Decision order` step 7, as Q3 already does for `maxturns-tiers-50-100-200-400`. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:191`
  **Confidence:** proven
  **Evidence:** `related-decisions.md:17803-17818` (status `ACTIVE`); a search of the plan for `1199-neon-defaults` finds nothing
- **The new sentence in the five `manage` prompts gives a command that cannot run.** It names only `--budget-ms=1200000`, but `bkit tests progress` also requires `--who`, `--checkout`, `--invocation` and `--snapshot`. The full command stands only in `bkit-build.md` § Helper fallback accounting, so a worker that runs design, plan or debug loses the flat timer and gets no usable replacement; the second success criterion then holds for build only. Put the full command in one place every host reads (for example `.bkit/core/.bkit/workflows.md` § Helper fallback accounting, which Task 2 already edits), point the `manage` sentence at it, and let the planned `manage` test check for that pointer or for all five flags. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:414`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:2610-2632` (five flags with `required: true`); a search for `Helper fallback accounting` in `.bkit/core/**/*.md` finds the command only at `.bkit/core/workflows/bkit-build.md:132-142`, and `.bkit/core/.bkit/workflows.md:45-47` names the verb without its flags
- **Four behaviours in the plan's own Edge Cases have no matrix row and no test.** They are: a load-wait note that goes stale after 30 seconds, a note that cannot be written or read, a checkout that is not a Git repository, and an Antigravity model list that cannot be read. The stale note matters most: it is all that keeps a killed run from earning credit for ever, which is the hazard the plan names when it rejects reading the machine's load. Add a row, a `TEST FIRST` entry and a task for each, or extend a named test and say so in its row. The caps leave room in the same test files: Task 2 has 6 of 10 tests and the group has 14 of 25. (plan edit)
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:99`
  **Confidence:** proven
  **Evidence:** Edge Cases at lines 99, 100, 102 and 105 compared with the Derived Test Matrix (lines 113-128) and the `TEST FIRST` lists of Tasks 2 and 4; the plan contract asks for one row per testable behaviour

## OPTIONAL

- **The claim that the group gate runs right after the code helper is wrong.** Verify runs first, and the last group gets no group gate at all: a one-group plan such as this one meets its first gate in Step 10, after the holistic verify. Correct the wording in the sensitive-file line the owner approves, in the Supersession Inventory and in the new prompt text ("the group gate follows" → "the workflow runs the gate"). Say also that format, prose and slop checks now surface only at that gate.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:164`
  **Confidence:** proven
  **Evidence:** `.bkit/core/workflows/bkit-build.md:888-898` (the gate runs only when a higher-numbered group exists) and `:1045-1048`; decision `build-group-gate-unit-tier-only` ("after every group but the last"); plan lines 448 and 485; `package.json:59`
- **Task 3 leaves out one existing assertion that its edit breaks.** Dropping the code helper's `GATE_CALLERS` row takes the filtered list from 4 to 3, but `every prompt that runs bkit tests changed routes exit 81 to a re-run of the command` expects `toHaveLength(4)`. Name that change in Task 3 and in the file's `Sensitive-file changes` line, because the code helper blocks a sensitive edit whose change is not named; the count of "three existing assertions" at line 29 changes too.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:589`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:443-445`; `.bkit/core/prompts/bkit-build-plan-tasks.md:106`
- **After Task 3 the timer sees none of the code helper's own runs.** Named test files take no tests lock, and a direct `bkit:test:file` call writes no load-wait note, so neither the `running` state nor the load credit of Task 2 reaches that helper. Only changed files keep it alive, although the issue names "a long test run of the helper's own". The plan accepts this in an assumption about one test file; widen that assumption to the whole closing step (all test files, lint and the project typecheck on a busy machine), or have the helper append a log line before each run, which counts as activity.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:188`
  **Confidence:** likely
  **Evidence:** `vitest.test-lock.ts:27-28`; `.bkit/core/.bkit/workflows.md:1374`; no load or lock code in `scripts/ci/bkit-test-file.mjs`; `plan-input-1.md:54`
- **A test run that hangs while it holds the lock restores the budget for ever.** Today that time is charged and the helper expires. The issue asks for a running test to count as progress, so the rule stands, but the risk is missing from the assumptions. Add it, and name what still ends such a run.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:434`
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:2486-2503`; in `junit.ts` a time limit is passed only in `runTestFile` (`:863`, `:915`)
- **The integration test must also set the runtime.** `waitForRoom` skips its check off the `LOCAL` runtime, so clearing `BKIT_LOAD_CHECKED` and `CI` is not enough on a cloud machine. Add `BKIT_RUNTIME=LOCAL` to the Verification bullet, as the existing load test does.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:664`
  **Confidence:** proven
  **Evidence:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:544,556,578`; decision `1225-load-check-local-runtime-only`
- **Related Issues leaves out the issue this plan extends.** #1052 brought in `tests progress` and the lock-wait credit, and the supplied related-issues file shows it closed. Add it, and correct the sentence that the input carries no issue states.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:38`
  **Confidence:** proven
  **Evidence:** `plan-related-issues.md:79`; `plan-input-1.md:291` ("#1052 fixed only the lock-wait part")
- **One existing test name stops matching what it checks.** Task 2 takes `running` out of `helper budget charges held places running work and unknown observations`. Rename the test in the same edit, or leave its running case in with the new expectation.
  **Location:** `docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md:565`
  **Confidence:** proven
  **Evidence:** the `UPDATE` line for `tests.test.ts` in Task 2

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

- Load waits credited in `tests progress` — source: `related-deferrals.md`, `1225-credit-load-waits-in-tests-progress` (`OPEN`) — already in the plan's list; agree: Task 2 delivers this part, so close it after the build and keep the timing-budget part deferred.
- `helperSnapshot` accepts a snapshot file that others can write, and creates folders before it checks its flags — source: `related-deferrals.md`, `1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2490` (`OPEN`, `LOW`) — already in the plan's list; agree: keep deferred.
- Context sizes of Antigravity helpers and swarm workers — source: `related-deferrals.md`, `1198-compaction-advice-antigravity-workers` (`OPEN`, `LOW`) — touches the same Antigravity helpers as Task 4 but not the same text; keep deferred.
