Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit workflows fail` after a prior finished run inherits the previous run's `workflow-started` timestamp and rows, fabricating cross-run durations/timings and overwriting the earlier failed outcome row
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:443` · **Goal:** in
  - **DONE WHEN:** `failState` (`workflows.ts:443-456`) and `appendFailedOutcome` (`workflows.ts:505-510`) inspect the `status.jsonl` rows preceding the newly appended `workflow-failed` row and only bind `startAt`/`runRowsOf`/`lastStep` when the latest run of `workflow` was `IN_PROGRESS` (no `workflow-done` or `workflow-failed` after its `workflow-started`); when no run of `workflow` is `IN_PROGRESS` (for example a retry failing in Step 1 after `locks acquire` and before `workflows start`), `workflow-failed` omits stale `lastStep` and `appendFailedOutcome` writes `time: null` with empty `runRowsOf` so prior runs' `steps`, `lines`, and `testsLock` are never double-counted and earlier `failed:<start>` outcome rows are never overwritten on fold (per `.bkit/core/.bkit/jsonl.md` § Identity / Dedup and `docs/observability.md` § `[bkit-telemetry]` prefix).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row` fails on `workflows fail` binding a post-lock, pre-start retry failure to the earlier failed run's `workflow-started` timestamp, copying its `lastStep`/`steps`/`testsLock`, and overwriting its folded outcome row in `.bkit/stats.jsonl`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `appendTestSpan` checks containment against `cwd` instead of the git checkout root, silently dropping `test-span` rows from subdirectory invocations (`bkit branches push`), and `pushOwnCommits` omits `rec.fid` on shared branches
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:176` · **Goal:** in
  - **DONE WHEN:** `appendTestSpan` (`junit.ts:159-178`) validates `publishTargetProblem` and `checkoutRelPath` against the resolved checkout root (`active.bookRoot` for implicit calls, or `git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd` for explicit calls) while still refusing leaf symlinks and paths outside that checkout root (per `docs/security.md` § Input validation), and `runPush` (`branches.ts:995-1018`) resolves `top = topLevel(cwd)` and accepts an optional `fid` that `pushOwnCommits` (`branches.ts:1356`) supplies as `rec.fid` so shared-branch `dev` pushes do not silently drop `branches-push` `test-span` rows when another `IN_PROGRESS` `status.jsonl` exists in the repo (per `docs/data-schema.md` § Checkout records).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root` fails on `appendTestSpan` returning `null` when `cwd` is a subdirectory of the git checkout containing an active `docs/plans/.../status.jsonl`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs` fails on `pushBranch` dropping the `branches-push` `test-span` row when called from a subdirectory or on `dev` with a second `IN_PROGRESS` status log

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Non-`tests` machine-lock status files contaminate `test-span` rows and overwrite `testsLock` slot counts and hold/wait/give-up totals
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:109` · **Goal:** in
  - **DONE WHEN:** `underTestsLock` (`junit.ts:107-110`), `resolveSpanTestMs` (`junit.ts:144-152`), `runTestFile` (`junit.ts:609-622`), `runPush` (`branches.ts:1007-1017`), and the test-runner span writers (`tests.ts:3360, 3968, 4213`, `tests-changed.ts:499`, `tests-base.ts:732, 1044`) gate `waitMs`, `heldMs`, `slots`, and `outcome` on `status?.lock === "tests"` (matching `classifyLockOutcome` in `lib.ts:247` and `.bkit/core/.bkit/templates.md` § Machine lock) so a status file written by another lock (`lock=database` or unnamed local stack lock `lock=`) never injects `slots: 1`, `waitMs`, `heldMs`, or `giveUps` into `test-span` or `testsLock` (`run-facts.ts:121-160`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files` fails on `underTestsLock` returning `lockWaitMs` and `slots: 1` and `resolveSpanTestMs` zeroing `testMs` when `LOCAL_STACK_LOCK_STATUS_FILE` records `lock=database`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `ending: "failed"` outcome rows with `time: null` fall through to the non-failed `parentSha` key in `bkit-harvest.mjs` `outcomeKey` and `runCheck`, overwriting `done` outcomes and corrupting `runCheck` counts
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:3901` · **Goal:** in
  - **DONE WHEN:** `outcomeKey` (`scripts/harvest/bkit-harvest.mjs:3366-3372`) and `checkKey` (`scripts/harvest/bkit-harvest.mjs:3900-3906`) always namespace `ending: "failed"` rows under `failed` using `row.time?.start ?? row.run?.parentSha` (matching `telemetry.ts:985`, `latestOutcomes` at `bkit-harvest.mjs:2417`, and `.bkit/core/.bkit/jsonl.md` § Identity / Dedup) so an `ending: "failed"` outcome row with `time: null` never collides with a `done` run/outcome sharing `run.parentSha`, never overwrites `done` outcomes in `outcomeBySha`, and never double-counts `both` or hides mismatches in `runCheck`.
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha` fails on `runCheck` double-counting `both` (and omitting the unmatched failed outcome from `outcomeOnly`) and `renderReport` overwriting the `done` outcome in `outcomeBySha` when a failed outcome with `time: null` shares `parentSha` with a `done` run

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `timeBlock` and `stepsBlock` leave run start/end unanchored in `splitTimeWindow`, misclassifying single-event Claude Code runs as 100% `idle` (`activeSpans: []`) and active start/close tails within `IDLE_GAP_MS` as `idle`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:94` · **Goal:** in
  - **DONE WHEN:** `splitTimeWindow` (`time-split.ts:329-349`), `timeBlock` (`run-facts.ts:94-101`), and `stepsBlock` (`run-facts.ts:267-274`) anchor the run's `[runStart, runEnd]` boundary points when `chatTimestamps` is non-empty (using the same run bounds across `timeBlock` and every step in `stepsBlock` to preserve step-to-run additivity), so a short Claude Code run with one inside-window timestamp and active start/close tails within `IDLE_GAP_MS` (5 min) are counted as `agentWork` (matching `bkit-harvest.mjs` full-transcript spans per `docs/observability.md` § Harvest — every repo, every chat) while start/end gaps exceeding `IDLE_GAP_MS` and empty `chatTimestamps: []` remain `idle`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps` fails on `timeBlock` recording `agentWork: 0`, `idle: 3`, and `activeSpans: []` for a 3-minute run with one inside-window chat timestamp and classifying 2-minute leading/trailing active tails as `idle`

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `validate()` accepts `testsLock.slots: 0`, and `computeTestsLockBusy` lets non-positive `slots` overwrite valid positive slot counts and emits a contradictory `adviceLine` when `activeWindowMinutes === 0` with `heldMinutes > 0`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/telemetry.ts:2200` · **Goal:** in
  - **DONE WHEN:** `validate()` (`telemetry.ts:2200`) rejects `testsLock.slots` values below `1` (requiring a positive integer `>= 1` or `null`, matching `lib.ts:230`, `run-facts.ts:131`, and `.bkit/core/.bkit/jsonl.md` § Per-Kind Fields), `computeTestsLockBusy` (`analysis.ts:852`) only updates `slots` when `Number.isInteger(lock.slots) && lock.slots >= 1`, and `computeTestsLockBusy` (`analysis.ts:891-905`) keeps `queueingStartsAtBuilds` and `adviceLine` consistent when `activeWindowMinutes <= 0` with `heldMinutes > 0` (either computing `adviceLine` from `testShare` without falsely claiming `"No tests-lock hold time recorded"`, or setting `queueingStartsAtBuilds = null` with an accurate active-window message).
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validate rejects outcome testsLock.slots equal to 0` fails on `validate()` returning `{ ok: true }` for an outcome row carrying `testsLock.slots: 0`
    - `.bkit/core/engine/commands/analysis.test.ts` `computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero` fails on a later row with `slots: 0` overwriting an earlier `slots: 2` and on `activeWindowMinutes === 0` with `heldMinutes > 0` returning a non-null `queueingStartsAtBuilds` alongside `"No tests-lock hold time recorded"`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `computeFailureStats` accumulates `cause` and `workflow` counts in plain `{}` objects, corrupting counts when an unvalidated ledger row carries a prototype property name
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/analysis.ts:158` · **Goal:** in
  - **DONE WHEN:** `computeFailureStats` (`analysis.ts:157-183`) tallies `causeCounts` and `workflowCounts` in `Map<string, number>` instances (matching `stepsBlock` in `run-facts.ts:253` and `runRows` in `bkit-harvest.mjs:1586`, per `docs/security.md` § Untrusted Content & Prompt Injection) so unvalidated ledger rows carrying `"toString"`, `"constructor"`, or `"__proto__"` never produce string-concatenated counts, `NaN` sort comparisons, or dropped `"__proto__"` entries where `byCause` totals diverge from `failedRuns`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computeFailureStats isolates prototype keys in cause and workflow counts` fails on `computeFailureStats` returning string counts (`"function toString() ...1"`) for `cause: "toString"` and dropping `cause: "__proto__"` from `byCause`

<!-- bkit:task 7 end -->
