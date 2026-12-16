# Brief: group 5 — Challenge round 1 findings (tests)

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

- Group 1: Failed-run outcome rows, closed-list causes, and failed-runs stats — done
  - TASK 1: Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, `time.start` failed-outcome dedup identity, and failed-row exclusions in `workflowTelemetry` and `restateOutcome` — done
  - TASK 2: Record failing step and closed-list `cause` on `workflow-failed`, emit `ending: "failed"` outcome rows in `bkit workflows fail`, and sync `.bkit/core/.bkit/cli.md` — done
  - TASK 3: Aggregate failed runs and `cause` counts in `analysis.ts` and render `### Failed runs` in `bkit stats` — done
- Group 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice — done
  - TASK 4: Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts` — done
  - TASK 5: Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — done
  - TASK 6: Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts` — done
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — done
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — done
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — done
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — done
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — done
  - TASK 11: Take over and fix the fixture setup in `tests-lock.integration.test.ts` so `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` test-span coverage runs end to end — done
- Group 4: Challenge round 1 findings — done
  - TASK 12: `stepsBlock` computes `steps.total.split` from unrounded raw ms against rounded `steps.total.totalMinutes`, causing `validate()` to reject engine-written `outcome` rows across many short steps and drop run telemetry — done
  - TASK 13: `claudeChatTimestamps` returns `[]` instead of `null` when Claude transcript files are unreadable, malformed, or lack `timestamp` fields, misclassifying 100% of remaining run wall clock as `idle` with `agentWork: 0` and empty `activeSpans` — done
  - TASK 14: `testsLockBlock` counts lock-free (`slots: null`) and `refused` `test-span` rows into `testsLock.heldMinutes`, inflating `busyShare` and distorting `tests`-lock concurrency advice on every build with lock-free file or static gates — done
  - TASK 15: `bkit branches push` omits `fid` when calling `appendTestSpan`, silently dropping all push `test-span` rows in any checkout with more than one `IN_PROGRESS` `status.jsonl` — done
  - TASK 16: `bkit tests base` omits `file` when calling `appendTestSpan`, silently dropping all `tests-base` `test-span` rows whenever more than one `IN_PROGRESS` `status.jsonl` exists in the repo — done
- Group 5: Challenge round 1 findings — this group
  - TASK 17: Symlinked or traversal `--file` target lets `appendTestSpan` create or append to arbitrary files outside the repository — open
  - TASK 18: Path-traversal `--fid` in `bkit workflows fail` escapes `.worktrees/` and writes `.bkit/stats.jsonl` outside the repository — open
  - TASK 19: Crafted `step-done` row with `step: "__proto__"` in `status.jsonl` pollutes `Object.prototype` in `stepsBlock` — open
  - TASK 20: Crafted `step-done` row with `step: "__proto__"` in a harvested repo's `status.jsonl` pollutes `Object.prototype` across `bkit-harvest.mjs` — open
  - TASK 21: `splitTimeWindow` builds idle-anchoring `boundaries` from window-clipped spans instead of unclipped input spans, attributing active work across a `step-done` boundary to phantom `idle` — open
- Group 6: Challenge round 1 findings — next
  - TASK 22: `tests red`, `tests green`, and `tests base` hardcode `lockWaitMs: 0` and `testMs: ran.durationMs` after `runTestFile`, dropping lock-wait timings on lock-wrapped file runners, and `tests run` / `tests changed` charge `durationMs` to `testMs` on legacy `refused` exits — open

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** Symlinked or traversal `--file` target lets `appendTestSpan` create or append to arbitrary files outside the repository
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:145` · **Round:** 1
  - **DONE WHEN:** `appendTestSpan` rejects any target failing `publishTargetProblem(cwd, targetFile, "file")` or resolving outside `cwd` (`checkoutRelPath(cwd, targetFile) === null`) and refuses leaf symlinks (including dangling symlinks) via `O_NOFOLLOW` without creating directories or writing, returning `null` when unsafe; `tests red` (`tests.ts:3957`) and `tests green` (`tests.ts:4202`) cannot create or append to symlinked or out-of-checkout targets (per `docs/security.md` § Input validation and `junit.ts:358`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets` fails on `appendTestSpan` following dangling and existing leaf symlinks and creating directories outside `cwd`

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** Path-traversal `--fid` in `bkit workflows fail` escapes `.worktrees/` and writes `.bkit/stats.jsonl` outside the repository
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:380` · **Round:** 1
  - **DONE WHEN:** `failVerb` validates non-empty `--fid` against the slug allowlist `/^[a-z0-9][a-z0-9-]*$/` (per `docs/security.md` § CI Auto-Route Trust and `lib.ts:575`) before `scrubFailureFiles` and `failState`, exiting `EXIT.USAGE` (2) before touching `.worktrees/`, running `abortRebase`, deleting sentinels, or calling `appendFailedOutcome` outside the repository
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo` fails on `--fid=../..` resolving `state.tree` to the repository's parent directory and creating `.bkit/stats.jsonl` outside the repo

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** Crafted `step-done` row with `step: "__proto__"` in `status.jsonl` pollutes `Object.prototype` in `stepsBlock`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:241` · **Round:** 1
  - **DONE WHEN:** `stepsBlock` accumulates per-step timings in a `Map` (or null-prototype object) instead of a plain `{}` so untrusted `status.jsonl` `step-done` rows (per `docs/security.md` § Untrusted Content & Prompt Injection) carrying `"__proto__"`, `"constructor"`, or `"toString"` never mutate `Object.prototype` (`n`, `ms`, `raw`) or `Object.prototype.toString`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `stepsBlock isolates Object.prototype from __proto__ and constructor step names` fails on `stepsBlock` mutating `Object.prototype.n`, `Object.prototype.ms`, and `Object.prototype.raw` when a `step-done` row names `"__proto__"`

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** Crafted `step-done` row with `step: "__proto__"` in a harvested repo's `status.jsonl` pollutes `Object.prototype` across `bkit-harvest.mjs`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:1586` · **Round:** 1
  - **DONE WHEN:** `runRows` accumulates `stepMs` in a `Map` (or null-prototype object) instead of a plain `{}` so an untrusted repo's `status.jsonl` (scanned across checkouts per `docs/observability.md` § Harvest and `docs/security.md` § Untrusted Content & Prompt Injection) with `step: "__proto__"` or `"constructor"` never mutates `Object.prototype` (`n`, `ms`, `active`)
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `runRows isolates Object.prototype from __proto__ and constructor step names` fails on `runRows` polluting `Object.prototype.n`, `Object.prototype.ms`, and `Object.prototype.active` and dropping the step count when `step` is `"__proto__"`

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** `splitTimeWindow` builds idle-anchoring `boundaries` from window-clipped spans instead of unclipped input spans, attributing active work across a `step-done` boundary to phantom `idle`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/time-split.ts:330` · **Round:** 1
  - **DONE WHEN:** `splitTimeWindow` seeds `boundaries` from the valid unclipped `input.ownerWait`, `input.lockWait`, and `input.tests` intervals before calling `activeSpans` (then intersects `seededActive` with the clipped `remaining` intervals), so per-step splits remain additive with `time.split` and post-test or pre-test bookend work within 5 minutes of a span boundary in an adjacent step is counted as `agentWork` rather than `idle`, per Plan Edge Case 2 and `docs/observability.md` § Harvest — every repo, every chat.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event` fails on Step 2 classifying the 2-minute post-test bookend as `idle: 2` while the full-run split classifies the same window as `idle: 0`.

<!-- bkit:task 21 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `restateOutcome` ignores `ending: "failed"` outcome rows sharing `parentSha` with a closed run so CI restatement never copies `cause` or `failedStep` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl` (excluded from `handover --list-stray`), and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| Shared `splitTimeWindow` partitions run and step windows into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle` plus `activeIntervals`, subtracting `owner-pause` → `owner-answer` from `build-decision` work time and summing to `totalMinutes` | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| Shared `splitTimeWindow` excludes recorded `tests`, `lockWait`, and `ownerWait` spans (and their immediate boundaries) from 5-minute chat-gap idle detection, and sets `idle: null` when transcripts are unmeasured | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `timeBlock`, `stepsBlock` (opt-in `split` preserving single-argument callers), and `testsLockBlock` populate `time.split`, `time.activeSpans`, `steps.byStep[*].split`, and `testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, `time.activeSpans`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `scripts/harvest/bkit-harvest.mjs` computes active spans and run step/owner splits via the shared engine `time-split.ts` module (`splitTimeWindow`, `ownerStops`, `MARK_ROWS`) with identical results, excluding >5-minute test/lock spans from idle | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `latestOutcomes`, `outcomeBySha`, and `runCheck` in `scripts/harvest/bkit-harvest.mjs` key `ending: "failed"` outcome rows by `time.start` without overwriting closed runs or reporting false `Outcome only` mismatches | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run and `underTestsLock` captures lock/wall timings without breaking lockless callers | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 8 |
| stepsBlock produces validate-clean total.split across many short steps without rounding drift | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 12 |
| claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 13 |
| testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 14 |
| appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 17 |
| workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 18 |
| stepsBlock isolates Object.prototype from __proto__ and constructor step names | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 19 |
| runRows isolates Object.prototype from __proto__ and constructor step names | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 20 |
| keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 21 |
