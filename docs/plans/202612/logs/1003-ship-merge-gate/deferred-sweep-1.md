Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Judged on `22a2e25c7` against the plan, issue #1003 and its comment "Spec corrections before the build". The ten test files the plan names were run by file name with `pnpm bkit:test:file`: 10 files and 1001 tests passed, none failed.

### Success criteria

- `Delivered` — **1. The three commands apply `ship.merge` and print the route.**
  - `runs gate`: `gateRoute` (`.bkit/core/engine/commands/workflow/runs.ts:2409`), used at `:2878`, with the early returns at `:2600` (exit 80) and `:2616` (unreadable PR head).
  - `runs revalidate`: exit 21 calls `shipMergeRoute`, and all three exit 80 paths print `next: null` (`runs.ts:2913`, `:2980`).
  - `prs merge --ship-retry --file`: `mergeRoute` (`.bkit/core/engine/commands/workflow/prs.ts:762`), used at `:1443`, with the early exit 80 at `:1415`.
  - The diff against `dev` adds printed fields, help text and the `--file` flag only. No exit code or gate condition changes.
- `Delivered` — **2. Tests cover every `next` value and boundary.** `runs.test.ts:2028`, `:2128`, `:2182` and `:3905`; `prs.test.ts:1021`, `:1064` and `:1083`. The two files cover this between them: headless runs are tested through `runs gate` and `runs revalidate`, and `allowance-granted` rows through `prs merge`. All three commands use the same `shipMergeRoute`, and `counters.test.ts:4463` tests both cases on the shared helper. A hand run of `runs gate` with an `allowance-granted` row printed `next: "step-9"`, `mergeRounds: 3` and `mergeMax: 4`.
- `Delivered` — **3. No pasted routing block is left, and Step 10 is shorter.** `counters route --name=MERGE_ATTEMPT` occurs 0 times in the source, `.bkit/instructions.md`, the snapshot and all five host copies. The same search finds `counters grant --name=MERGE_ATTEMPT` once in the source, the snapshot and each host copy, so the search works. Step 10 has 23 condition lines, and had 34 at `028a97089`.
- `Delivered` — **4. Docs, tests, snapshot, `dist/` and mirrors are updated.** Evidence is under Tasks 3, 4 and 5. The full gate this criterion also names is a build process step, recorded under Exempt Deferrals.

### Tasks

- `Delivered` — **TASK 1:** `routeShipMergeAttempt` (`.bkit/core/engine/commands/workflow/counters.ts:1167`) counts `ship-merge-pr` and `ship-gate-refusal` rows of the active run. `counters.test.ts:4463` compares it with `counters route` within the limit, past it and after a grant.
- `Delivered` — **TASK 2:** every route in the plan's Edge Cases table matches the code read in `gateRoute`, `runRevalidate` and `mergeRoute`. The clause about an unreadable status file has no test, so it was run by hand with `dist/cli.js`: a malformed log and a folder both kept exit 10, printed no `next` and logged `cannot count merge attempts in …`.
- `Delivered` — **TASK 3:** Step 9 routes on `next` at `.bkit/core/workflows/bkit-ship.md:700-702`, Step 10 at `:732-756` and `:787-790`. Docs: `docs/observability.md:278`, `docs/testing.md:850`, `:889`, `:894` and `:991`, `.bkit/core/.bkit/workflows.md:132` and `:848`, `.bkit/core/.bkit/cli.md:290`, `:340` and `:341`. `bkit-text-ceiling.mjs check` passes with `workflows` 58851, lowered from 59100.
- `Delivered` — **TASK 4:** `ship-invariants.test.ts` (84), `counter-prose-audit.test.ts` (84), `ci-dispatch-gate-alignment.test.ts` (38), `owner-wait-rows.test.ts` (29) and `render/trackers.test.ts` (110) pass. Each removed assertion is checked under Test Coverage Review.
- `Delivered` — **TASK 5:** the `dist/` diff of `counters.js`, `prs.js` and `runs.js` was read against the source diff and carries the same changes; it was not recompiled here. `bkit check` reported `0 write(s) would occur` on `6af82fe87` (`run-tests-1.md:5579`), and no source or mirror file has changed since. The `.claude`, `.cursor` and `.opencode` ship copies, `.bkit/cli.md` and `.bkit/workflows.md` match their hashes in `.bkit/version`.
- `Delivered` — **TASK 6:** both corrected tests pass (`runs.test.ts:2182`, `ci-dispatch-gate-alignment.test.ts:280`), and so does F5 (`ship-invariants.test.ts:845`). The Step 10 line opens with `next` (`bkit-ship.md:734`) and appears once in the source, `.bkit/instructions.md`, the snapshot and each host copy.
- `Delivered` — **TASK 7:** `bkit-ship.md:769` fails a merge result only on a missing `next`, `verdict` or `failures`. `mergeRoute` returns `merged` before it reads the status file, so a merged PR reaches Step 11. `ship-invariants.test.ts:904` passes. Whether the plan may have a seventh task is Q9 on #1003. It is an open owner question, and this report does not decide it.

### `BLOCKED` lines in `build-summary.md`

- **TASK 2 and Gap 1 (exit 80 test):** settled by TASK 6. The test passes within a full run of `runs.test.ts` (239 passed).
- **TASK 4 and Gap 2 (`runs gate` count):** settled by TASK 6. The whole file passes (38).
- **`bkit:generate`:** its outputs are in sync, but it never finished as one command. See Exempt Deferrals.
- **TASK 5 and Gap 3 (full gate):** the two failing tests that blocked it are fixed, but the named gate has still not run. See Exempt Deferrals.

## Blocking Deferrals

None

## Test Coverage Review

`bkit branches scan-diff --disabled-tests --base=dev` completed with `found: true` and 5 hits. All 5 are removed assertions; none is a skip marker. All test paths below are in `.bkit/core/engine/audits/workflows/` or `.bkit/core/engine/commands/workflow/`. Runner entry point for every cited test: `vitest.config.ts:27` includes `.bkit/core/engine/**/*.test.ts`, and each file was run here with `pnpm bkit:test:file`.

### Scanner hits

1. `Preserved` — `ci-dispatch-gate-alignment.test.ts:272` (on `dev`: `:260-262`). Removed: the workflow holds a `counters route --name=MERGE_ATTEMPT … --continue=step-9` call.
   - `ci-dispatch-gate-alignment.test.ts:272`, `bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value`: needs a `step-9` arm and an `ask` arm, and no local count.
   - `runs.test.ts:2028` and `:2128`: exits 10, 11 and 14 print `step-9` within the limit, and `ask` with `limitNext: "step-9"` past it.
2. `Preserved` — `ci-dispatch-gate-alignment.test.ts:285` (on `dev`: `:274`). Removed: exactly 7 routing blocks.
   - `ci-dispatch-gate-alignment.test.ts:280`, `one count covers refusals and failed merges: the workflow holds no routing block of its own`: needs 0 blocks, and exactly 1 `runs revalidate`, 2 Step 10 `runs gate` and 2 `prs merge` calls that each name the status log.
3. `Preserved` — `ci-dispatch-gate-alignment.test.ts:285` (on `dev`: `:276`). Removed: each block counts `ship-merge-pr` and `ship-gate-refusal` rows.
   - `counters.test.ts:4463`, `routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression`: one row of each kind gives `value: 2`, equal to what `counters route` returns for the same log.
   - `prs.test.ts:1064`: a merge row, a refusal row and the pending attempt give `mergeRounds: 3`.
4. `Preserved` — `ci-dispatch-gate-alignment.test.ts:285` (on `dev`: `:277`). Removed: no block sets `MERGE_ATTEMPT=` or uses `jq`.
   - `ci-dispatch-gate-alignment.test.ts:277` and `:304` refuse both in the whole workflow file.
   - `counter-prose-audit.test.ts:559`, `real corpus: no counter is derived by raw jq over status.jsonl`, covers every workflow.
5. `Preserved` — `ship-invariants.test.ts:275` (on `dev`: `:261-264`). Removed: each `step-3` and `step-9` route names the counter, both row types and `--exceeded=failure-path`.
   - `ship-invariants.test.ts:270`, `routes stale bases and refused merges through the bounded integration or validation loop`: each `step-3` and `step-9` arm reaches its step and never the Failure Path.
   - `counters.test.ts:4463` holds the two row types. `runs.test.ts:2128` and `prs.test.ts:1021` hold the used-up limit.

### Removed assertions the scan did not list

Found by reading every removed line of the changed test files. Each has an equal check now:

- `Preserved` — `ci-dispatch-gate-alignment.test.ts` (`dev:239`, `gate-refusal` → Step 9): now `:251-252`, with the printed `revalidateReason` in `runs.test.ts:2028`.
- `Preserved` — `counter-prose-audit.test.ts` (`dev:532-536`, `counters route` over both row types): now `:532`, which needs `counters grant` over both row types, no routing block, and the status log on all three commands.
- `Preserved` — `owner-wait-rows.test.ts` (`dev:330`, a used-up limit reaches the **Merge Question**): now `:328`, on the printed `ask`. Its other checks are unchanged.
- `Preserved` — `ship-invariants.test.ts` (`dev:285-294`, exits 17 and 21 go to reconciliation): now `:293`, with `reconcileRequired` and the limit in `runs.test.ts:2028`, `:2128` and `:3905`.
- `Preserved` — `ship-invariants.test.ts` (`dev:836-838`, codes 10, 11 and 14 go to Step 9): now `:845`.
- `Preserved` — `ship-invariants.test.ts` (`dev:1068-1084`, `NEXT_STEP` on red-run routes only): now `:1149`, with `nextStep` pinned per exit code in `runs.test.ts:2028` and `:2128`.

The test files changed under the plan or `1003-tests-pinned-to-removed-merge-text-approved` are `ship-invariants.test.ts`, `counter-prose-audit.test.ts`, `ci-dispatch-gate-alignment.test.ts` and `owner-wait-rows.test.ts`. That decision asks the landing report to name them. `counters.test.ts`, `runs.test.ts` and `prs.test.ts` gain tests and lose none.

## Exempt Deferrals

### Declared out of scope

Declared in the plan's § Out of Scope, before the build:

- `Exempt` — Red CI on the base commit (`fix dev first` route). The owner excluded it in `1003-ship-merge-gate-keeps-existing-routes`.
- `Exempt` — Deciding whether an earlier Step 5 or 6 check can be reused. Tracked in #982.
- `Exempt` — A PR merged into the wrong base still reads as merged. The spec comment, § Routes item 7, keeps today's behaviour.
- `Exempt` — Changes to exit codes, gate conditions, CI workflows or hooks. The branch changes no CI workflow or hook file.

### Build process steps and merge conditions

These are advisory and do not block:

- `Exempt` — **`pnpm bkit:gate:static-unit-integration` has not run** (TASK 5 `DONE WHEN`, Success Criterion 4). `run-tests-1.md` records a different command, `pnpm bkit:gate:changed (31 changed files)`, and so does every other `test-run` row in `status.jsonl`. That run passed on `6af82fe87` with 157 test files, 11365 tests passed and 3 skipped. It covers tests related to the changed files, not the whole suite or the coverage thresholds. The `Local tests` rule leaves the full gate to the pre-push hook and CI.
- `Exempt` — **`bkit:generate` never finished as one command** (`build-plan-tasks-1-log.md`). Its parts ran one by one, and the outputs are in sync, as shown under TASK 5.
- `Exempt` — **Landing condition on the branch history.** The closed row on a consumer's name says the branch must land as one squashed commit, and that the old commit is never pushed. Four commits still hold the old log text: `c54a40e7a`, `b9c58f119`, `bd155e96f` and `4df69d3f3`. The current files are clean, and the branch is not on `origin`. `/bkit-ship` pushes the feature branch with its history (`bkit-ship.md:321`, `:345`, `:447`), so an ordinary ship run would publish those four commits.
- `Exempt` — **The plan's Human Confirmation box is not ticked.** The owner's `Accept` is recorded in `build-decision-1-2.md`.

### Ledger rows

`bkit ledgers triage` matched 6 rows, put all 6 in `Exempt` and wrote none:

- `Exempt` — `1003-ship-merge-gate-challenge-low-bkit-core-engine-commands-workflow-runs-ts-2426-c048fa7f`, `low-severity`, open, from build challenge round 1. `runs gate --file` without `--record` leaves its own refusal out of the count. Both routed calls in `bkit-ship.md` pass `--record`, so ship does not reach it.
- `Exempt` — `1003-ship-merge-gate-step-10-routes-without-a-failing-test`, `low-severity`, open, from the landing review. No test fails if Step 10 sub-step 4 sends `ask` to the Failure Path, or if the `**Else** (no next printed…)` line is deleted. The text itself is right (`bkit-ship.md:756`, `:790`), and the tests on `dev` have the same gap for the used-up route.
- `Exempt` — `1003-ship-merge-gate-unreadable-merge-count-without-an-engine-test`, `low-severity`, open, from the landing review. No test covers an unreadable status log. The hand run under TASK 2 confirms the behaviour for `runs gate`.
- `Exempt` — `1003-ship-merge-gate-challenge-out-of-goal-docs-plans-202612-logs-1003-ship-merge-gate-build-holistic-gate-1-1-md-21-88fff6d7`, `out-of-goal`, closed. All 15 lines now read `a consumer checkout`. Its landing condition is listed above.
- `Exempt` — `891-ship-base-red-notice`, `scope-declared`, closed. It was handed to #1003 as an idea, and the owner then excluded it.
- `Exempt` — `1005-stateless-close-driver`, `own-cycle`, open. It belongs to #1005 and matched only because it names #1003.

## Lazy Deferrals

None

## Handover Notes

None
