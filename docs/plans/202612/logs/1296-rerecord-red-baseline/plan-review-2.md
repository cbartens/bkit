Verdict: CONCERNS
Failures: 4
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Traced by reading and text search. No test, build or command was run.

- **TASK 1 (high risk: exported type and three shared folds).**
  - Edits: `RedState` and `keepsEarlierProof` in `test-identity.ts`, `redEntries` and `lockBaselines` in `tests.ts`, the fold in `test-proof.ts`.
  - Consumers of `redEntries` / `RED_PROVEN`: `tests red`, `tests green`, `context brief --tests-only`, `steps finish` (planned-test lock), `tests replay`, `addTakeoverTasks` in `tasks.ts`, `summary.ts`.
  - The state value is additive. The replay's equivalence check rejects `set-aside` as an original state (`test-proof.ts:1151-1159`), and an older engine reads it as not proven.
- **TASK 2 (high risk: public CLI flags and a status-row writer).**
  - Edits: the `red` verb, `writeRedReport`, the new `groupCodeSign`.
  - Reads: `build-group-start` rows, `CODE_STEPS` rows, the code agent's log, `changedBetween`.
  - Consumers of the new row: every fold above, the attempt counter, `run-facts.ts:733`, `telemetry.ts:1709`, `scripts/harvest/bkit-harvest.mjs`. The step-hole check sees no hole.
- **TASK 3.**
  - Edits: `takeoverState` in `open-decision.ts` and `deriveFindingStatuses` in `review-findings.ts`.
  - Consumers: `pendingTakeoverGroups` → `bkit tasks takeover --pending` → `bkit-build.md` § Pending takeovers; the review-finding status shown to the owner.
- **TASK 4.**
  - Edits: the `green` verb's JSON output (additive `setAside`) and `writeAuditReport`.
  - Consumers: `bkit-build.md` Steps 7-9 and 15, and `@bkit-build-plan-verify` process step 8.
- **TASK 5 (high risk: workflow and prompts installed in every consumer repo).**
  - Edits: `bkit-build.md` Step 7 sub-steps 3, 4 and 6, two prompts, five docs, a render snapshot, the word ceiling.
  - Consumers: the workflow audits, the instruction store `.bkit/instructions.md` with its coverage test, and the rendered copies per host.
- **Schemas and design.** No database, policy or endpoint is touched. The input references no design artifact, so design-coverage does not apply.

## CRITICAL

- **TASK 5's `DONE WHEN` cannot pass, because its Step 7 text breaks existing audits that no task updates.** It requires the audits in `.bkit/core/engine/audits/workflows/` to pass, but one forbids `--task=` anywhere in Step 7 and another fixes the number of fenced `tests red` / `tests green` commands at 5, which the new command makes 6. New or reworded workflow and prompt lines also need entries in `.bkit/instructions.md`, and `pnpm instructions:sync` does not add new ones. Add `UPDATE:` lines to TASK 5 for `workflow-shape.test.ts` (allow `--task=` only on the `--set-aside` command), `local-gate-audit.test.ts` (count 6, with an exit 81 route) and `.bkit/instructions.md`, name the instruction tests in `DONE WHEN`, and list all three files under `Sensitive-file changes`. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:513`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1693`; `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts:544`; `.bkit/core/engine/tools/instructions.ts:1385-1395` and `:1682`, enforced by `.bkit/core/engine/tools/instructions-coverage.test.ts:347`

- **No `Derived Test Matrix` row covers the workflow and prompt changes, so the correction's only caller is untested.** TASK 5 has `TEST FIRST: n/a` because "the existing workflow audits check the command's flags and steps", but no audit knows `--set-aside`: dropping the **Wrong red** bullet, or the check before `WRITE_LEFT` = 0 routes to the code, would fail nothing. Add one Unit row and one new `TEST FIRST` test for TASK 5 in `workflow-shape.test.ts`. It should assert that Step 7 has a fenced `tests red` command with both flags, that the labelled **Wrong red** bullet exists, that its exit 0 returns to sub-step 3, and that sub-step 3 names the bullet before its `WRITE_LEFT` route. The group then holds 19 tests, under the cap of 25. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:514`
  **Confidence:** likely
  **Evidence:** plan lines 110-130 (no row targets a workflow or prompt); `docs/testing.md:368` (a command is pinned, and a labelled bullet's existence is what a prose guard asserts); `.bkit/core/engine/audits/workflows/workflow-shape.test.ts:1672-1694`

- **Every correction made inside § Pending takeovers is refused, although the plan says that section needs no edit.** It runs Step 7 sub-steps 3-6 only, while sub-step 2 is the only writer of `build-group-start`, so a new takeover group has no start commit and `groupCodeSign` refuses it. The group has no code, so this contradicts success criterion 1, and the exit 1 route can stop an unattended run at the Decision Pause where today it goes on. When no start row exists, compare from the `parentSha` of the group's first `build-plan-tests` row, and refuse only when neither exists. Add an Integration row for it to TASK 3, which then also depends on TASK 2 (TASK 2 is at its cap of 10 tests), and correct the "needs no edit" line and the matching edge case. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:370` (also lines 101 and 344)
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:754` (sub-steps 3-6) and `:785` (the only place that records the start row); `.bkit/core/engine/commands/workflow/tests.ts:1168-1182` (no row gives no sha); `.bkit/core/engine/commands/workflow/steps.ts:1020-1032` (each step row records `parentSha`)

- **Two known failures on touched surfaces are not acknowledged.** `Suggested Scope Expansion` lists two of the four supplied failures and omits `build-verify-no-route-for-wrong-planned-test` (#1316) and `takeover-cannot-rename-earlier-planned-test` (#1162). The first overlaps directly: a planned test with a wrong locator is recorded red for the wrong cause, and the new **Wrong red** route is its first way back to the test writer before code exists. Add one row for each, saying what this plan covers (the first, before code only) and what stays with its issue. (plan edit)
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:224-233`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/logs/1296-rerecord-red-baseline/related-failures.md:2-3` (they reference `tests.ts`, `steps.ts` and `bkit-build.md`)

## OPTIONAL

- **The replay test can pass before the change if its later run is a proven red.** A new proven red already replaces the old one today, so the test in TASK 1 fails first only when the run after the correction is unproven (for example, `vacuous`). Say so in its `fails on` text.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:433`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/test-proof.ts:1377-1383`

- **A test named by two tasks is set aside for only one of them.** `lockBaselines` carries the new state to every task that names the test, but `redEntries` is keyed by task, so the sibling task keeps the wrong red as its proof. Write a `set-aside` entry for every open task of the group that names the test, or state the limit.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:342`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:747-756` and `:900-912`

- **`addTakeoverTasks` still counts a set-aside test as recorded.** It checks only that an entry exists, while TASK 3 makes `takeoverState` ignore set-aside entries, so the two readers would disagree. Add it to TASK 3 as an `UPDATE:` or as a `READ:` that says why it is safe.
  **Location:** `.bkit/core/engine/commands/workflow/tasks.ts:393`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tasks.ts:444`

- **The correction's report can hide gaps the writer still has to fix.** When one red run has both gaps and a wrong red, holding the correction's log as `RED_REPORT` replaces the report that lists the gaps. Have the correction's report repeat the group's open gaps, or pass both files.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:367`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:793` and `:816`

- **The writer is told both to skip and to re-check a set-aside test.** Prompt step 4 skips any test already logged `WROTE`, and sub-step 4 says "rewrite only the tests it lists", while the plan wants the lines left alone when the cause is gone. Exempt `set-aside` tests from the skip and reword sub-step 4. After a resume `RED_REPORT` is not held, so the writer sees no reason at all.
  **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:82`
  **Confidence:** likely
  **Evidence:** `.bkit/core/workflows/bkit-build.md:793`

- **An old `PASSES` line can turn a passing test into an accepted one.** `tests red` takes the first matching `PASSES` line of the writer's log, and that log is kept across reruns, so a pass after a correction could be recorded as accepted instead of as a gap. Ignore lines older than the correction, or test the case.
  **Location:** `.bkit/core/engine/commands/workflow/tests.ts:3819`
  **Confidence:** possible
  **Evidence:** `.bkit/core/prompts/bkit-build-plan-tests.md:72` (a rerun keeps every log line)

- **The set-aside entry's blob must be stored in git.** `tests green` and `steps finish` read a recorded blob back later, so the entry needs `git hash-object -w`, as the red run uses. The plan says only "the file's current `blob`".
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:342`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:3719`

- **A correction is counted as a red run in the run facts.** The plan says the run facts need no change, but `redTests` counts every `build-tests-red` row, as do telemetry and the harvest script. Leave out rows whose entries are all `set-aside`, or record that the count includes corrections.
  **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:733`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/telemetry.ts:1709`; `scripts/harvest/bkit-harvest.mjs:1638`

- **The rebase note misses other planned work on the same code.** #927's approved plan also changes `RedState`, `RED_PROVEN` and `tests red`, and #1413 and #1316 plan changes to `tests red`, `tests green` and Step 7. Name them under `Prerequisite Plans`, and have TASK 1 check any state they add against `keepsEarlierProof`.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:252`
  **Confidence:** likely
  **Evidence:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-related-issues.md` (the #927, #1413 and #1316 sections)

- **Test fixtures need distinct times.** Status rows have one-second timestamps and identical rows are merged when folded, so two corrections or runs written in the same second could collapse into one. Give each fixture row its own `at`.
  **Location:** `docs/plans/202612/logs/1296-rerecord-red-baseline/plan-v1-draft.md:452`
  **Confidence:** possible
  **Evidence:** `.bkit/core/engine/ledgers/status.ts:1092`; `.bkit/core/engine/commands/workflow/tests.ts:955`

## OUT OF SCOPE

None
