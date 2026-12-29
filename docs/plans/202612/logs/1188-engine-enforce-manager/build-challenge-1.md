Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Managed `/bkit-ship` Failure Path invoked from the main checkout ignores `.worktrees/{FID}/.../status.jsonl`, silently bypassing the `maxEscalate` hand-off gate and tearing down the lock, session folder, and worktree
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:603` · **Goal:** in
  - **DONE WHEN:** In `failVerb` (`.bkit/core/engine/commands/workflow/workflows.ts:601-607`), when `--file` is omitted and `workflow === "ship"`, status resolution checks the feature worktree's `.worktrees/{fid}/docs/plans/{month}/logs/{fid}/status.jsonl` when present (mirroring `tree` on lines 608–611 and `statusLocation` for the other four phase workflows) before falling back to `statusLocation`, so invoking `bkit-ship.md` Failure Path step 1 from the main checkout (default on non-persistent-`cd` hosts) detects the active `IN_PROGRESS` `ship` run and exits 8 (`handoff: "manager"` / `"owner"`) or 17 instead of silently bypassing the hand-off gate and tearing down the run (Plan § Success Criteria #1 & #5, `.agents/rules.md` § Provider parity, `docs/data-schema.md` § Checkout records).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree` fails on `workflows fail --workflow=ship --fid=<fid> --month=<month> --token=<token>` invoked from the main checkout (without `--file`, matching `bkit-ship.md:98`) skipping the hand-off gate, exiting 0, and releasing the lock instead of exiting 8 with `handoff: "manager"` and preserving the lock

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `grantCommand` emitted by `workflows fail` in worktree runs (and `counters escalate` from subdirectories) formats `--file` relative to `checkoutRoot(tree)` instead of the caller's `ctx.cwd`, causing `bkit counters grant` to fail (`EXIT_NO_STATUS`) or target the wrong `status.jsonl`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:261` · **Goal:** in
  - **DONE WHEN:** `checkEscalateCap` accepts the caller's display working directory (passed as `ctx.cwd` by `workflows fail` at `.bkit/core/engine/commands/workflow/workflows.ts:614`, while keeping `cwd: tree` for reading `package.json` on the feature branch) and `grantCommandFilePath` (`.bkit/core/engine/commands/workflow/counters.ts:261-275`) verifies that the status file sits inside the repository's main checkout or active worktree (checking `rel !== ".." && !rel.startsWith("../") && !rel.startsWith("..\\")`) and emits `--file` relative to the caller's working directory in POSIX format (e.g. `.worktrees/{fid}/docs/plans/.../status.jsonl` from the main checkout, `../docs/plans/.../status.jsonl` from a subdirectory, and `docs/plans/.../status.jsonl` when `.worktrees/{fid}` exists before `status.jsonl` moves there), so executing `grantCommand` from the caller's shell hits the exact `status.jsonl` without leaking absolute local paths (Plan § Success Criteria #2 & Concrete Example, `docs/security.md` § PII & § Input validation, `docs/data-schema.md` § Checkout records).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree` fails on `workflows fail` invoked from the main checkout emitting `--file='docs/plans/.../status.jsonl'` (stripping `.worktrees/<fid>/`), causing `counters grant` run from the main checkout to exit 3 (`EXIT_NO_STATUS`) or read a stale main-checkout log instead of granting on `.worktrees/<fid>/docs/plans/.../status.jsonl`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory` fails on `counters escalate` invoked from a checkout subdirectory emitting `--file='docs/plans/...'` relative to `checkoutRoot` instead of `'../docs/plans/...'`, causing `counters grant` run from that subdirectory to exit 3 (`EXIT_NO_STATUS`)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Non-transitive sort comparators in `activeRunStatusRows`, `managerUnstickEpisodes`, and `tsCompare` leave out-of-order `merge=union` rows unsorted whenever any row lacks `at` or carries an unparseable timestamp, bypassing `continuedByOwnerEscalate` and inverting unstick transitions
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:625` · **Goal:** in
  - **DONE WHEN:** `tsCompare` (`.bkit/core/engine/ledgers/status.ts:553-560`) defines a strict weak ordering (partitioning finite `Date.parse` timestamps from unparseable values consistently instead of mixing `Date.parse` and `localeCompare` into comparison cycles), `activeRunStatusRows` (`status.ts:621-628`) uses `startedIdx` rather than lexical fallback for unparseable `at` strings, and both `activeRunStatusRows` (`status.ts:625-628`) and `managerUnstickEpisodes` (`status.ts:644-647`) compare timestamped rows with a transitive total preorder (instead of returning `0` against rows lacking a string `at`, which causes TimSort to skip swapping `[later_row, no_at_row, earlier_row]`) so out-of-order `owner-answer` rows cannot slip past newer `owner-pause` rows in `continuedByOwnerEscalate` and multi-commit `effortBefore`/`effortAfter` transitions stay chronological (Plan § Security & Privacy Role-Gated Mutation, `docs/data-schema.md` § Checkout records, `docs/security.md` § Input validation).
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps` fails on `[later_directed_fix (10:02Z), row_without_at, earlier_directed_fix (10:01Z)]` remaining unsorted (inverting `effortBefore`/`effortAfter`) and on a prior-run row with an unparseable `at` string leaking past `startAt`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer` fails on `counters grant --point=build.escalate` returning `granted: true` (exit 0) when `[owner-pause (escalate, 10:05Z), row_without_at, owner-answer (owner, 10:02Z)]` is left unsorted by `activeRunStatusRows`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Same-second prior-run rows leak across `workflow-started` boundaries in `activeRunStatusRows`, and `closeWorkflow` / `summaryVerb` still choose `workflow-started` via lexicographic `lastOfType`, leaking prior-run unsticks into Run 2
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/ledgers/status.ts:621` · **Goal:** in
  - **DONE WHEN:** `activeRunStatusRows` (`.bkit/core/engine/ledgers/status.ts:619-623`) excludes rows at `idx < startedIdx` when `tsCompare(r.at, startAt) === 0` (matching `workflows.ts:1430` `runRowsOf` so prior-run rows sharing the same whole-second `statusTimestamp()` as a new `workflow-started` stay with the prior run), and `lastOfType` (`.bkit/core/engine/commands/workflow/workflows.ts:1408-1413`, feeding `startAt` into `closeWorkflow:1663` and `summaryVerb:2383`) sorts by `tsCompare(a.at, b.at)` instead of lexicographic `a.at < b.at` so Run 1 `workflow-started` rows with positive timezone offsets or whole-second timestamps never beat a later Run 2 `workflow-started` row (Plan § Success Criteria #2 & #4 & Edge Cases, `docs/data-schema.md` § Checkout records, `docs/observability.md` § Signals & § `[bkit-telemetry]` prefix).
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started` fails on a Run 1 `directed-fix` at `10:00:00Z` followed by Run 1 `workflow-failed` and Run 2 `workflow-started` at `10:00:00Z` leaking Run 1's `directed-fix` into Run 2
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` fails on a Run 1 `workflow-started` at `2026-12-08T11:00:00+02:00` (`09:00Z`) with a Run 1 `directed-fix` at `09:30:00Z` beating Run 2 `workflow-started` at `2026-12-08T10:00:00Z` and leaking Run 1's episode into Run 2's `## Manager Unsticks` and `outcome.unsticks`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `continuedByOwnerEscalate` slices `run` at `lastOwnerAnswer`, ignoring any subsequent non-escalate `owner-pause` (unanswered or answered by `by: "manager"`) so a stale ungranted escalate answer still authorizes `counters grant`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:422` · **Goal:** in
  - **DONE WHEN:** `continuedByOwnerEscalate` (`.bkit/core/engine/commands/workflow/counters.ts:402-427`) inspects the latest `owner-pause` for `workflow` across the entire active run (`lastIndex(run, ...)` rather than `run.slice(0, lastOwnerAnswer)`) and returns `true` only when that latest `owner-pause` occurs strictly after `lastGrant`, carries `reason === "escalate"`, and is strictly preceded by no later pause before `lastOwnerAnswer` (i.e. `lastOwnerAnswer > lastAnyPause`), refusing grants once any newer non-escalate `owner-pause` has occurred (Plan § Security & Privacy Role-Gated Mutation, `docs/security.md` § Authorization & § Input validation, `.bkit/core/.bkit/workflows.md` § Ask points).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred` fails on `[owner-pause (escalate, 10:01Z), owner-answer (owner, 10:02Z), owner-pause (decision, 10:03Z), owner-answer (manager, 10:04Z)]` (and with the `decision` pause unanswered) returning `granted: true` (exit 0) instead of refusing with `owner-answer-required` (exit 1)

<!-- bkit:task 5 end -->
