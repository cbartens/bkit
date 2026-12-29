# Brief: group 1 — Failed-run outcome rows, closed-list causes, and failed-runs stats (tests)

Plan: Stats: Split Build Time Into Work, Tests, Lock Waits, Owner Waits and Idle Implementation Plan

## Why and what

### Narrative

Every build `outcome` row, and `bkit stats` / `.bkit/stats.md`, splits each run's wall clock into **agent work, tests, lock wait, owner wait and idle** so the five parts add up to the total per run and per step, while a machine-level view shows how busy the `tests` lock was, how long runs queued for it, and why failed runs stopped.

### Success Criteria

- An outcome row carries the five-way split, per run and per step, and the parts sum to `time.totalMinutes` (within rounding).
- Owner wait equals the sum of `owner-pause` → `owner-answer` gaps, and is no longer counted inside `build-decision`'s work time.
- Every test run inside a workflow step records its start, end and lock wait, including runs that gave up waiting (exit 75).
- A gap with no activity (laptop asleep, session closed) is counted as idle, not charged to the next step.
- `.bkit/stats.md` shows median and p90 per kind for build runs, plus the `tests` lock's busy share, total queue time, concurrency advice line, and failed-run counts and causes over the reporting window.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Measuring `idle` time from Codex, OpenCode, Cursor, and Antigravity transcripts (`952-idle-time-non-claude-hosts`) | Explicitly excluded by owner decision `952-idle-time-from-chat-transcripts-at-close` (2026-11-18); non-Claude hosts record `idle: null` and `bkit stats` states how many runs measured `idle`. | Follow-up [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) |
| Scheduled sub-30-day `pnpm harvest` execution and per-run token medians (`952-harvest-schedule-and-token-medians`) | Explicitly excluded by owner decision point 5 in `952-time-split-six-choices` (2026-11-17): "No harvest schedule is built here. It becomes its own issue." | Dedicated follow-up issue from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding T1) |
| Backfilling the five-way time split onto historical `outcome` rows (`952-backfill-older-outcome-rows`) | Explicitly excluded by owner decision point 4 in `952-time-split-six-choices` (2026-11-17): historical rows have no recorded lock-wait or test-span intervals and stay unsplit. | None — permanent historical boundary |
| Waiting time between separate workflow runs on one issue and issue-to-ship days (`952-between-run-wait-and-issue-to-ship-days`) | Explicitly excluded in `#952` `Constraints and non-goals`: `#952` splits wall clock within a single workflow run only. | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) |

## Where it fits

- Group 1: Failed-run outcome rows, closed-list causes, and failed-runs stats — this group
  - TASK 1: Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome` — open
  - TASK 2: Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md` — open
  - TASK 3: Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats` — open
- Group 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice — next
  - TASK 4: Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts` — open
  - TASK 5: Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — open
  - TASK 6: Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts` — open
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — later
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — open
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — open
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — open
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome`
  - **READ:** `§ Checkout records` in `docs/data-schema.md`: persistent ledger fold and identity contract
  - **READ:** `§ Per-Kind Fields` in `.bkit/core/.bkit/jsonl.md`: `outcome` row schema and `OUTCOME_ENDINGS`
  - **UPDATE:** `OUTCOME_ENDINGS` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` alongside `"done"`, `"close-failed"`, and `"held"`, and export `FAILURE_CAUSES` (`"max-attempts"`, `"rebase-conflict"`, `"deferred-blocked"`, `"ci-failed"`, `"lock-failed"`, `"summary-failed"`, `"step-error"`) and `FailureCause`
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` to `ending`, `cause?: FailureCause`, and `failedStep?: string`
  - **UPDATE:** `identity` in `.bkit/core/engine/ledgers/telemetry.ts`: key `ending === "failed"` outcome rows on `failed:${event.time?.start ?? anchor}` while keeping `done` / `close-failed` / `held` keyed on `anchor` (`run.parentSha`, fallback `pr` / `ts`)
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: require a valid `FAILURE_CAUSES` `cause` when `ending === "failed"`, reject `cause` or `failedStep` when `ending !== "failed"`, and require `failedStep` to be a non-empty string when present
  - **UPDATE:** `workflowTelemetry` in `.bkit/core/engine/ledgers/telemetry.ts`: filter `e.ending !== "failed"` so partial failed runs neither skew the 5-run rolling close median nor render as the closing run
  - **UPDATE:** `restateOutcome` in `.bkit/core/engine/commands/workflow/run-facts.ts`: filter `e.ending !== "failed"` when looking up the closed run's `outcome` row at `parentSha` so CI dispatch restatement never copies `cause` or `failedStep`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests (with required single-line `summary` on every `outcome` fixture) for `ending: "failed"` + `cause` validation, `time.start` dedup identity, and `workflowTelemetry` exclusion of failed outcome rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: unit test verifying `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run
  - **DONE WHEN:** `validate` accepts `ending: "failed"` iff `cause` is in `FAILURE_CAUSES`, `identity` keeps two pre-commit failed runs with distinct `time.start` values distinct while preserving `restateOutcome` supersession, `workflowTelemetry` and `restateOutcome` exclude `ending: "failed"` rows, and `.bkit/core/engine/ledgers/telemetry.test.ts` and `.bkit/core/engine/commands/workflow/run-facts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates failed outcome cause against FAILURE_CAUSES` fails on `ending: "failed"` being rejected by `OUTCOME_ENDINGS` and missing `cause` checks
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `keys failed outcome identity on time.start without changing done restatement` fails on two `ending: "failed"` rows at the same `parentSha` collapsing to one folded entry
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `workflowTelemetry excludes failed outcome rows from close baseline and current close row` fails on `workflowTelemetry` mixing `ending: "failed"` rows into `prev` medians or rendering a newer failed row as the close summary
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `restateOutcome ignores failed outcome rows sharing parentSha with a closed run` fails on `restateOutcome` selecting a later `ending: "failed"` row at the same `parentSha` and failing validation on `cause`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md`
  - **READ:** `§ Signals` in `docs/observability.md`: fail-open `[bkit-telemetry]` append rules
  - **READ:** `§ Input validation` in `docs/security.md`: flag validation before state mutation and failure-file scrubbing
  - **UPDATE:** `StatusEvent` in `.bkit/core/engine/ledgers/status.ts`: widen the `workflow-failed` union branch with optional `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: return resolved worktree `tree` and record `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep` (last `step-done` step of the active run) on the `workflow-failed` row in `status.jsonl`
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add optional `--cause` flag validated against `FAILURE_CAUSES` before writes (exit 2 on unknown values), derive `cause` in precedence order (`max-attempts` → `rebase-conflict` → `deferred-blocked` → `ci-failed` → `lock-failed` → `summary-failed` → `step-error`) when `--cause` is omitted, and append a best-effort `outcome` row under `state.tree` with a required non-empty single-line `summary` (matching `workflows.ts:1594`), `ending: "failed"`, `cause`, and `failedStep` to `.bkit/stats.jsonl` when `token` and `fid` are held and `status.jsonl` exists
  - **UPDATE:** `strayPaths` in `.bkit/core/engine/commands/workflow/workflows.ts`: exclude `SHARED_LEDGERS` (`.bkit/stats.jsonl`, `.bkit/friction.jsonl`, and `docs/{deferrals,failures,knowledge,decisions}.jsonl`) so `bkit workflows handover --list-stray` never flags `.bkit/stats.jsonl` after `workflows fail`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate via `pnpm cli:sync` so `.bkit/core/engine/tools/cli-doc.test.ts` stays green in Group 1 after adding `--cause` to `workflowsCommand`
  - **READ:** `carryOwnBook` in `.bkit/core/engine/commands/workflow/workflows.ts`: confirm shared-checkout `handover --push` and `--flush` carry the failed `outcome` row via `runShas`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: unit tests covering enriched `workflow-failed` rows, `ending: "failed"` outcome emission (including non-empty single-line `summary`) under `tree`, `handover --list-stray` shared-ledger exclusion, all seven `cause` derivations plus `--cause` override/rejection, pre-lock no-op safety, and `handover` carry
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows fail` writes step and `cause` on `workflow-failed` and appends a valid `ending: "failed"` outcome row (with non-empty single-line `summary`) under `tree` that `handover` carries without flagging `.bkit/stats.jsonl` in `--list-stray`, pre-lock calls write neither row, and `.bkit/core/engine/commands/workflow/workflows.test.ts` and `.bkit/core/engine/tools/cli-doc.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail writes cause and step on workflow-failed and appends a failed outcome row` fails on `workflow-failed` lacking `cause` and `.bkit/stats.jsonl` holding no failed `outcome` row
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail derives every closed-list cause and validates --cause` fails on `--cause` being unrecognized and derived `cause` missing from `failVerb` output
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows handover carries the failed outcome row from a shared checkout` fails on no `ending: "failed"` outcome row existing to carry to `dev`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats`
  - **READ:** `§ Log Format` in `docs/observability.md`: advisory fail-open `[bkit-stats]` report contract
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `failures: FailureStats` (`failedRuns`, `totalRuns`, `failureRate`, `byCause`, `byWorkflow`) to `RunFigures`, keep `elapsed` and `regression` scoped to non-failed outcome rows so partial failed runs do not skew completed-run durations, and add a failed-runs summary line to `runFigureLines`
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Failed runs` with the failed/total rate sentence and a `Cause | Failed runs` table under `Workflow runs` (and `Direct chats` when present)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: unit test for `computeRunFigures` failed-run counts, rates, `byCause` ranking, and `utility` separation
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: unit test for `buildRepoStats` rendering `### Failed runs` and the `Cause | Failed runs` table
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `runAnalysis` and `bkit stats` compute and render failed-run counts, failure rates, and `cause` breakdowns without mixing `utility` rows or skewing completed-run durations, and `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computes failed-run rate and cause breakdown separately from completed-run elapsed stats` fails on `RunFigures` having no `failures` field and `computeElapsedStats` mixing failed runs into completed durations
    - `.bkit/core/engine/commands/stats.test.ts` `renders Failed runs rate and cause table in .bkit/stats.md` fails on `buildRepoStats` omitting `### Failed runs`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` accepts `ending: "failed"` with a valid closed-list `cause` and rejects `ending: "failed"` with a missing or unknown `cause` or `cause` on non-failed endings | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `identity` keeps two `ending: "failed"` outcome rows at the same `parentSha` with distinct `time.start` values distinct while keeping `done` → `close-failed` restatement on one key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `workflowTelemetry` excludes `ending: "failed"` outcome rows from the rolling close baseline and current close summary | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl` (excluded from `handover --list-stray`), and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeRunFigures` and `runFigureLines` report failed workflow runs, failure rate, and breakdown by `cause` without mixing `utility` rows into workflow figures or skewing completed-run elapsed stats | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `buildRepoStats` renders the `### Failed runs` section and cause table in `.bkit/stats.md` when failed outcome rows exist | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| `validate` enforces `time.split`, `time.activeSpans`, `steps.total.split`, and `steps.byStep[*].split` part sums against `totalMinutes` (within rounding) and accepts `idle: null` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, `time.activeSpans`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `computeRunFigures` computes median and p90 per time kind over non-failed split build runs, counts runs measuring `idle`, leaves older unsplit rows out of split percentiles, and derives `tests`-lock busy share from `time.activeSpans`, queue minutes, and concurrency threshold across all split build runs | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `computeRunFigures` guards `testsLockBusy` against `slots === null` and `testShare <= 0` (`queueingStartsAtBuilds: null` with fallback advice, never `NaN` or `Infinity`) | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `bkit stats` renders the build five-way time-split table (median, p90, and `idle` measured count) and the `tests`-lock busy-share concurrency advice line in `.bkit/stats.md` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 6 |
