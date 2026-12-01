# Stats: Split Build Time Into Work, Tests, Lock Waits, Owner Waits and Idle Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

`.bkit/stats.jsonl` and `bkit stats` currently report only total wall-clock minutes per workflow run (`outcome.time.totalMinutes`) and per step (`outcome.steps.byStep[*].totalMinutes`), mixing agent work, test execution, `tests`-lock queue waits, owner waits at decision pauses, and idle gaps (such as a sleeping laptop or a closed session resumed hours later). In addition, failed workflow runs (`bkit workflows fail`) write a bare `{ type: "workflow-failed", workflow, at }` status row with no step, no failure cause, and no `outcome` row in `.bkit/stats.jsonl`, leaving failure rates and failure causes invisible in `bkit stats`.

Per the settled owner decisions (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, and `966-tests-lock-outcome-by-status-file`), this plan delivers `#952` in three cohesive task groups:

- **Group 1 — Failed-run outcomes and causes:** Record the failing step and a closed-list `cause` on `workflow-failed` status rows, append an `outcome` row with `ending: "failed"` and `cause` to `.bkit/stats.jsonl`, and report failed-run counts, rates, and causes in `bkit stats`.
- **Group 2 — Five-way time split, Claude transcript idle reader, and concurrency advice:** Split per-run and per-step wall-clock minutes into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle` using one shared time-split module called by both the engine and `scripts/harvest/bkit-harvest.mjs`; read Claude Code chat and subagent transcripts at run end (`IDLE_GAP_MS = 5 min`, recording `idle: null` on other hosts); and add build per-kind median/p90 tables plus a measured `tests`-lock busy-share, queue-time, and concurrency advice line to `bkit stats`. Older rows stay unsplit, and no harvest schedule is built here.
- **Group 3 — Lock-wait status-file timings and machine-lock migration:** Extend `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` to write wait duration, hold duration, and slot count to `LOCAL_STACK_LOCK_STATUS_FILE` on acquired, gave-up (exit 75), refused (exit 73), and held-too-long (exit 124) runs; emit `test-span` timing status rows from every engine test and push lock wrapper inside workflow steps; and ship an idempotent `bkit install` / `bkit upgrade` migration replacing unedited shipped copies, keeping and warning on edited copies, testing on old shapes, and registering the migration in `docs/migrations.md`.

**Workstream Dependencies:** None (`952-single-issue-plan-with-three-task-groups` plans the whole issue in build order: Group 1 → Group 2 → Group 3).

**Related Issues:**

- #952 — Stats: split build time into work, tests, lock waits and owner waits (open) — https://github.com/cbartens/bkit/issues/952
- #951 — Build: repeat whole-feature checks re-check everything, costing hours (referenced) — https://github.com/cbartens/bkit/issues/951
- #942 — Harvest report: show waiting time and issue-to-ship days per issue (open) — https://github.com/cbartens/bkit/issues/942
- #845 — Stats review (referenced) — https://github.com/cbartens/bkit/issues/845
- #688 — Stats: per-run tokens, context, plan reads, owner waits (referenced) — https://github.com/cbartens/bkit/issues/688
- #928 — Tests lock: a hung run holds it forever, so every push waits (closed) — https://github.com/cbartens/bkit/issues/928
- #750 — Workflow optimisation (referenced) — https://github.com/cbartens/bkit/issues/750
- #1012 — Project Goals audit: where bkit falls short, and what to change (referenced) — https://github.com/cbartens/bkit/issues/1012
- #1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs (open) — https://github.com/cbartens/bkit/issues/1046
- #1083 — Area: Progress and project memory (referenced) — https://github.com/cbartens/bkit/issues/1083
- #1080 — How to organise work in the tracker (referenced) — https://github.com/cbartens/bkit/issues/1080
- #754 — Workflow stats, harvest, audits and documentation (open) — https://github.com/cbartens/bkit/issues/754
- #1095 — Area ownership decisions and research (referenced) — https://github.com/cbartens/bkit/issues/1095

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

Every build `outcome` row, and `bkit stats` / `.bkit/stats.md`, splits each run's wall clock into **agent work, tests, lock wait, owner wait and idle** so the five parts add up to the total per run and per step, while a machine-level view shows how busy the `tests` lock was, how long runs queued for it, and why failed runs stopped.

### Success Criteria

- An outcome row carries the five-way split, per run and per step, and the parts sum to `time.totalMinutes` (within rounding).
- Owner wait equals the sum of `owner-pause` → `owner-answer` gaps, and is no longer counted inside `build-decision`'s work time.
- Every test run inside a workflow step records its start, end and lock wait, including runs that gave up waiting (exit 75).
- A gap with no activity (laptop asleep, session closed) is counted as idle, not charged to the next step.
- `.bkit/stats.md` shows median and p90 per kind for build runs, plus the `tests` lock's busy share, total queue time, concurrency advice line, and failed-run counts and causes over the reporting window.

### Process Sketch

- **WHEN** a workflow enters its Failure Path after taking the workflow lock **→ THEN** `bkit workflows fail` records the step and a closed-list `cause` on the `workflow-failed` status row and appends an `outcome` row with `ending: "failed"` and `cause` to `.bkit/stats.jsonl`.
- **WHEN** a workflow step executes a gate, test file, or pre-push hook under the `tests` lock **→ THEN** `bkit-machine-lock.sh` writes wait duration, hold duration, and slot count to `LOCAL_STACK_LOCK_STATUS_FILE` and the engine appends a `test-span` timing row to `status.jsonl`, including when the lock wait gives up at exit 75 (CLI exit 81).
- **WHEN** an owner pause occurs (`owner-pause` followed by `owner-answer`) **→ THEN** the pause interval is attributed to `ownerWait` rather than `build-decision`'s `agentWork`.
- **WHEN** a workflow closes on Claude Code **→ THEN** the engine reads the session and subagent transcripts, counts chat-event gaps over 5 minutes outside recorded `tests`, `lockWait`, and `ownerWait` spans as `idle`, and writes the five-way split per run and per step so the parts sum to `totalMinutes`.
- **IF** a workflow runs on a host other than Claude Code (or has no readable Claude transcript) **→ THEN** `idle` is recorded as `null` (`"not measured"`), never `0`, while `agentWork + tests + lockWait + ownerWait` still equals `totalMinutes`.
- **WHEN** `bkit stats` runs **→ THEN** `.bkit/stats.md` renders the failed-runs summary by `cause`, the build per-kind median and p90 table (stating how many runs measured `idle`), and the `tests`-lock busy share, total queue time, and concurrency advice line, while older unsplit `outcome` rows remain intact and excluded from split-only aggregates.
- **IF** a consumer runs `bkit upgrade` with an old `scripts/ci/bkit-machine-lock.sh` **→ THEN** an unedited shipped copy is replaced with the current template, while a consumer-edited copy lacking wait/hold timing fields is preserved with a manual-merge warning.

### Concrete Example

**Setup:** An owner runs two concurrent `/bkit-build` workflows on Claude Code with 2 `tests` lock slots (`BKIT_TEST_SLOTS=2`), while a third build fails at `build-tests-red` after exhausting its retry allowance (`--max-exceeded`). During build 1 (60.0 min wall clock), tests run for 12.0 min, waiting on the `tests` lock takes 4.0 min (including one initial exit-75 give-up of 1.0 min and a second wait of 3.0 min before acquiring), a Decision Pause waits 20.0 min for `owner-answer`, the laptop sleeps for 10.0 min with no chat events, and agents work for 14.0 min.

**Steps:**

1. Build 3 hits its retry cap and runs `bkit workflows fail --max-exceeded --step-number=6 --step-title="Tests Red"` → System writes `workflow-failed` with `cause: "max-attempts"` and `stepNumber: 6` to `status.jsonl` and appends an `outcome` row with `ending: "failed"` and `cause: "max-attempts"` to `.bkit/stats.jsonl`.
2. Build 1 runs `bkit tests run`, `bkit tests changed`, `bkit tests red`, `bkit tests green`, and `bkit branches push` → `bkit-machine-lock.sh` writes `wait_ms`, `held_ms`, and `slots=2` to `LOCAL_STACK_LOCK_STATUS_FILE`, and each engine command appends a `test-span` row to `status.jsonl` (including the 1.0 min exit-75 give-up).
3. Build 1 closes via `bkit workflows close` on Claude Code → Engine reads the run's `status.jsonl` and Claude transcripts (`IDLE_GAP_MS = 300000`), computes `time.split` = `{ agentWork: 14.0, tests: 12.0, lockWait: 4.0, ownerWait: 20.0, idle: 10.0 }` (sum `60.0 = time.totalMinutes`) plus per-step splits (with the 20.0 min pause in `ownerWait`, not `build-decision`'s `agentWork`), and appends the `outcome` row.
4. Owner runs `bkit stats` → System writes `.bkit/stats.md` with the failed-runs line (`1 failed of 3 workflow runs (33.3%): max-attempts=1`), the build five-way split table showing median and p90 per kind and `idle measured on 2 of 2 build runs`, and the `tests`-lock busy share, total queue time (`4.0 min`), and concurrency advice line.

**Outcome:** `.bkit/stats.jsonl` holds valid schema-3 `outcome` rows for both completed and failed runs, every split sums to `totalMinutes` per run and per step, and `.bkit/stats.md` displays failure causes, per-kind build medians/p90s, and `tests`-lock concurrency guidance without reading `status.jsonl` by hand.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A build runs on Antigravity, Codex, Cursor, or OpenCode (or on Claude Code when transcript files are missing or unreadable) | `time.split.idle` and every `steps.byStep[*].split.idle` are `null` (never `0`); `agentWork + tests + lockWait + ownerWait` sums to `totalMinutes`; `bkit stats` states how many build runs measured `idle`. |
| A single tool call (test gate or `tests`-lock wait) runs longer than 5 minutes with no chat events until `tool_result` | Recorded `tests`, `lockWait`, and `ownerWait` spans are subtracted before idle detection and their boundaries anchor adjacent chat turns, so neither the tool run nor its immediate bookends are miscounted as `idle`. |
| `bkit tests run`, `bkit tests changed`, or `bkit branches push` gives up waiting on the `tests` lock (exit 75 → CLI exit 81) and is re-run | The gave-up attempt writes `outcome=gave-up` and `wait_ms` to `LOCAL_STACK_LOCK_STATUS_FILE`, appends a `test-span` status row with `outcome: "gave-up"` and `lockWaitMs` (while keeping `test-run` absent so `status-holes` stays unchanged), and both waits sum into `lockWait`. |
| Multiple `owner-pause` rows appear before one `owner-answer`, or a failed run ends while an `owner-pause` is still unanswered | Consecutive `owner-pause` rows before an `owner-answer` merge into one pause span from the first `owner-pause`, and an open `owner-pause` at `workflow-failed` closes at the failure timestamp; `build-decision` `agentWork` excludes the pause. |
| Two failed runs of the same workflow occur at the same `HEAD` SHA before making any commit | Outcome `identity()` keys `ending: "failed"` rows on `time.start` (falling back to `parentSha` / `ts`) so separate failed attempts do not overwrite one another in `fold()`, while `done` / `close-failed` / `held` rows keep their `parentSha` identity for `restateOutcome`. |
| `bkit workflows fail` runs before Step 1 acquires the workflow lock (`--token` or `--fid` absent, or `status.jsonl` missing) | Matches existing pre-lock safety: writes no `workflow-failed` row and no `outcome` row, leaving foreign run state untouched. |
| `.bkit/stats.jsonl` contains historical pre-split `outcome` rows alongside new split `outcome` rows | Pre-split rows remain valid and untouched; `bkit stats` includes them in overall run counts and durations, and computes five-way split percentiles and `tests`-lock busy share over split-carrying build rows only (reporting the split sample count). |
| Consumer runs `bkit upgrade` with an adopted `scripts/ci/bkit-machine-lock.sh` | Byte-identical old shipped copy is replaced with the current template (`unhashed` update, dry-run parity); consumer-edited copy without `wait_ms=` status-file output is kept unchanged with a warning naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh`. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `validate` accepts `ending: "failed"` with a valid closed-list `cause` and rejects `ending: "failed"` with a missing or unknown `cause` or `cause` on non-failed endings | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `identity` keeps two `ending: "failed"` outcome rows at the same `parentSha` with distinct `time.start` values distinct while keeping `done` → `close-failed` restatement on one key | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 1 |
| `bkit workflows fail` records `cause`, `parentSha`, `stepNumber`, `stepTitle`, and `lastStep` on `workflow-failed`, appends an `ending: "failed"` outcome row to `.bkit/stats.jsonl`, and skips both when `--token` is absent | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows fail` derives each closed-list `cause` (`max-attempts`, `rebase-conflict`, `deferred-blocked`, `ci-failed`, `lock-failed`, `summary-failed`, `step-error`) and honours an explicit `--cause` override while rejecting an unknown `--cause` with exit 2 | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit workflows handover --push` and `--flush` carry the failed run's `ending: "failed"` outcome row from a shared checkout into `.bkit/stats.jsonl` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `computeRunFigures` and `renderStatsMarkdown` report failed workflow runs, failure rate, and breakdown by `cause` without mixing `utility` rows into workflow figures | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 3 |
| `buildRepoStats` renders the `### Failed runs` section and cause table in `.bkit/stats.md` when failed outcome rows exist | Unit | `.bkit/core/engine/commands/stats.test.ts` | 3 |
| Shared `splitTimeWindow` partitions run and step windows into `agentWork`, `tests`, `lockWait`, `ownerWait`, and `idle`, subtracting `owner-pause` → `owner-answer` from `build-decision` work time and summing to `totalMinutes` | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| Shared `splitTimeWindow` excludes recorded `tests`, `lockWait`, and `ownerWait` spans (and their immediate boundaries) from 5-minute chat-gap idle detection, and sets `idle: null` when transcripts are unmeasured | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 4 |
| `validate` enforces `time.split`, `steps.total.split`, and `steps.byStep[*].split` part sums against `totalMinutes` (within rounding) and accepts `idle: null` | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 4 |
| Claude transcript idle reader collects main-session (`<session>.jsonl`) and subagent (`subagents/*.jsonl`) event timestamps for Claude Code runs and returns `null` on Antigravity or when transcripts are absent | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `bkit workflows close` and `bkit workflows fail` populate per-run `time.split`, per-step `steps.byStep[*].split`, and `testsLock` summary on outcome rows, and `bkit-harvest.mjs` imports the same `IDLE_GAP_MS`, `activeSpans`, and `splitTimeWindow` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 5 |
| `scripts/harvest/bkit-harvest.mjs` computes active spans and run step/owner splits via the shared engine time-split module with identical results | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 5 |
| `computeRunFigures` computes median and p90 per time kind over split build runs, counts runs measuring `idle`, leaves older unsplit rows out of split percentiles, and derives `tests`-lock busy share, queue minutes, and concurrency threshold | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 6 |
| `bkit stats` renders the build five-way time-split table (median, p90, and `idle` measured count) and the `tests`-lock busy-share concurrency advice line in `.bkit/stats.md` | Unit | `.bkit/core/engine/commands/stats.test.ts` | 6 |
| `bkit-machine-lock.sh` writes `outcome=acquired` (and `gave-up`, `refused`, `held-too-long`), `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` across acquired runs, exit-75 give-ups, exit-73 refusals, and exit-124 hold-limit stops | Integration | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` | 7 |
| `readLockStatus` parses `waitMs`, `heldMs`, and `slots` from the lock status file while remaining backwards-compatible with 3-line status files | Unit | `.bkit/core/engine/commands/lib.test.ts` | 7 |
| `bkit tests run`, `bkit tests changed`, `bkit tests red`, `bkit tests green`, and `bkit branches push` append `test-span` timing rows (start, end, `testMs`, `lockWaitMs`, `slots`, `outcome`) to the active run's `status.jsonl`, including exit-75 lock-wait give-ups (exit 81) | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 8 |
| `bkit install` / `bkit upgrade` (`migrateMachineLockCopy`) replaces an unedited pre-952 `scripts/ci/bkit-machine-lock.sh` copy (including dry-run writeset parity), preserves and warns on a consumer-edited copy lacking `wait_ms=`, and matches `docs/migrations.md` | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 9 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking Changes:** None in the JSONL ledger schema (`schema: 3` gains optional additive fields `cause`, `failedStep`, `time.split`, `steps.*.split`, `testsLock`, and `"failed"` in `OUTCOME_ENDINGS`; historical pre-split rows continue to parse and fold unchanged). For consumers with an adopted `scripts/ci/bkit-machine-lock.sh`, `bkit install` / `bkit upgrade` automatically replaces unedited `v6.1.0`–`v6.2.0` copies (`migrateMachineLockCopy`) and keeps edited copies intact with a manual-merge warning; an older unmerged copy continues to gate and report exit-81 lock waits cleanly while recording `0` lock-wait milliseconds until merged.

**Naming Review:**

- **New module & test:** `.bkit/core/engine/commands/workflow/time-split.ts` and `.bkit/core/engine/commands/workflow/time-split.test.ts` (engine internal leaf; no `bkit-` prefix per `.agents/rules.md` § Branding).
- **CLI flag:** `--cause=<max-attempts|rebase-conflict|deferred-blocked|ci-failed|lock-failed|summary-failed|step-error>` on `bkit workflows fail` (optional override; auto-derived when omitted).
- **Status event & fields:** `type: "test-span"` in `status.jsonl` (`MARK_ROWS`); `cause`, `parentSha`, `stepNumber`, `stepTitle`, `subStep`, `lastStep` on `workflow-failed`; `startedAt`, `durationMs`, `lockWaitMs`, `slots` on `test-run`.
- **Outcome telemetry fields:** `ending: "failed"`, `cause`, `failedStep`, `time.split` (`{ agentWork, tests, lockWait, ownerWait, idle }`), `steps.total.split`, `steps.byStep[<step>].split`, `testsLock` (`{ slots, heldMinutes, waitMinutes, giveUps }`).
- **Lock status file keys (`LOCAL_STACK_LOCK_STATUS_FILE`):** `outcome=acquired` (added alongside `gave-up`, `refused`, `held-too-long`), `wait_ms=<ms>`, `held_ms=<ms>`, `slots=<N>`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

All six design questions from `#952` were settled by the owner on 2026-11-17, 2026-11-18, and 2026-12-01 (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, `966-tests-lock-outcome-by-status-file`). No unresolved questions remain.

- **Assumption:** Claude Code continues to write main-session transcripts at `<claudeDir>/projects/<project>/<session>.jsonl` and subagent transcripts at `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl` with ISO `timestamp` fields → if Claude Code changes its local transcript layout, the close reader finds no readable transcript and records `idle: null` (`"not measured"`) instead of silently reporting `0` idle minutes.
- **Assumption:** Consumer test gates run under `scripts/ci/bkit-machine-lock.sh run --lock tests -- <command>` so `LOCAL_STACK_LOCK_STATUS_FILE` receives `wait_ms`, `held_ms`, and `slots` → if a consumer gate runs without the machine-lock wrapper, `test-span` still records wall-clock `testMs` around the runner while `lockWaitMs` reads `0`.
- **Assumption:** `pnpm test:harvest` executes `scripts/harvest/bkit-harvest.test.mjs` directly under Node 24 (`node`, without `tsx`) → if the shared time-split module imported `.js`-mapped sibling `.ts` files, plain `node` module resolution would fail, so `.bkit/core/engine/commands/workflow/time-split.ts` is kept a zero-import pure leaf that Node 24's built-in TypeScript stripping, `tsx`, Vitest, and `tsc` all load natively.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Session resume marks vs. chat-transcript gaps for `idle`:** Measuring `idle` from `session` status rows was considered and rejected (`952-idle-time-from-chat-transcripts-at-close`). `recordChat` writes a `session` row only when `bkit workflows start` runs in a different session than the previous `session` row, missing laptop sleep and same-chat pauses across almost all runs. Reading Claude Code chat and subagent transcripts at close with `IDLE_GAP_MS = 5 min` — while excluding recorded `tests`, `lockWait`, and `ownerWait` spans — matches the harvest's definition and relies on transcripts `run-facts.ts` already opens for context peaks.
- **Gap threshold over `engine-call` status rows vs. chat transcripts:** Subagents make no `bkit` CLI calls while editing or reviewing code, so an engine-call gap threshold misclassifies long subagent turns as `idle`. Rejected.
- **Machine-wide lock ledger in `~/.cache/bkit/machine-lock/` vs. `LOCAL_STACK_LOCK_STATUS_FILE`:** Writing a separate machine-wide lock ledger beside `.lock` files would keep queue waits outside git-tracked run logs and make `.bkit/stats.md` non-deterministic across machines. Extending `LOCAL_STACK_LOCK_STATUS_FILE` (`966-tests-lock-outcome-by-status-file`) with `wait_ms`, `held_ms`, and `slots` keeps lock communication in one atomic file handoff and stores all run facts in `status.jsonl` and `.bkit/stats.jsonl`.
- **Importing `run-facts.ts` from `bkit-harvest.mjs` vs. a zero-import `time-split.ts` leaf:** `pnpm test:harvest` executes `bkit-harvest.test.mjs` under plain Node 24 (`node`), which cannot resolve `run-facts.ts`'s `.js`-aliased sibling TypeScript imports (`./ledgers.js`, `./status.js`). Extracting a pure zero-import leaf `.bkit/core/engine/commands/workflow/time-split.ts` lets Node 24 native TypeScript stripping, `tsx`, Vitest, and `tsc` execute one shared implementation (`952-shared-time-split-leaf-and-test-span-row`).
- **Keying `ending: "failed"` outcome rows on `parentSha` alone vs. `time.start`:** Two failed runs before any commit share the same `HEAD` SHA, so `parentSha` dedup would overwrite earlier failures in `fold()`. Keying `ending: "failed"` rows on `time.start` (falling back to `parentSha`, then `ts`) preserves every failed run while leaving `done` / `close-failed` / `held` keyed on `parentSha` for `restateOutcome` (`952-failed-outcome-cause-enum-and-identity`).
- **Future phase recommendation:** Once `#1046` adds session-id discovery and transcript event readers for Codex, OpenCode, Cursor, and Antigravity, plug their timestamp streams into `splitTimeWindow` without changing the `OutcomePayload` schema or `bkit stats` tables.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Measuring `idle` time from Codex, OpenCode, Cursor, and Antigravity transcripts (`952-idle-time-non-claude-hosts`) | Explicitly excluded by owner decision `952-idle-time-from-chat-transcripts-at-close` (2026-11-18); non-Claude hosts record `idle: null` and `bkit stats` states how many runs measured `idle`. | Follow-up [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) |
| Scheduled sub-30-day `pnpm harvest` execution and per-run token medians (`952-harvest-schedule-and-token-medians`) | Explicitly excluded by owner decision point 5 in `952-time-split-six-choices` (2026-11-17): "No harvest schedule is built here. It becomes its own issue." | Dedicated follow-up issue from [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012) (finding T1) |
| Backfilling the five-way time split onto historical `outcome` rows (`952-backfill-older-outcome-rows`) | Explicitly excluded by owner decision point 4 in `952-time-split-six-choices` (2026-11-17): historical rows have no recorded lock-wait or test-span intervals and stay unsplit. | None — permanent historical boundary |
| Waiting time between separate workflow runs on one issue and issue-to-ship days (`952-between-run-wait-and-issue-to-ship-days`) | Explicitly excluded in `#952` `Constraints and non-goals`: `#952` splits wall clock within a single workflow run only. | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Between-run waiting time and issue-to-ship days in the harvest report | [#942 — Harvest report: show waiting time and issue-to-ship days per issue](https://github.com/cbartens/bkit/issues/942) | `scripts/harvest/bkit-harvest.mjs` `ownerBlock` and `time-split.ts` | Keep deferred to `#942` (`#952` explicitly scopes out between-run waits). |
| Non-Claude host transcript idle readers | [#1046 — Stats: measure idle time on Codex, OpenCode, Cursor and Antigravity runs](https://github.com/cbartens/bkit/issues/1046) | `.bkit/core/engine/commands/workflow/run-facts.ts` and `time-split.ts` | Keep deferred to `#1046` per owner decision `952-idle-time-from-chat-transcripts-at-close`. |
| Broader stats report cleanup and per-run context/owner-wait review | [#845 — Stats review](https://github.com/cbartens/bkit/issues/845), [#688 — Stats: per-run tokens, context, plan reads, owner waits](https://github.com/cbartens/bkit/issues/688) | `.bkit/core/engine/commands/analysis.ts` and `stats.ts` | Keep in `#845` / `#688`; `#952` lands the failed-runs, five-way split, and `tests`-lock concurrency sections. |
| Host-level hook routing raw `npx vitest` invocations through the `tests` lock | `docs/deferrals.jsonl` (`724-host-hook-catches-raw-test-runners`) | `scripts/ci/bkit-machine-lock.sh` and `tests` lock coverage | Keep deferred — requires hook-policy design across hosts. |
| Retuning `vitest.timeout-budget.ts` once `tests`-lock concurrency guidance settles | `docs/deferrals.jsonl` (`724-timeout-budget-and-ci-serialisation-unchanged`) | `tests` lock slot sizing and `bkit stats` busy-share data | Keep deferred until `bkit stats` collects split build runs in production. |
| Timing flakes under heavy machine load in `machine-lock.integration.test.ts` | `docs/failures.jsonl` (`machine-lock-waiting-run-gave-up-before-holder-finished`, `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load`) | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (touched in Task 7) | Keep separate unless reproduced directly while adding Task 7 status-file timing tests; avoid Tight-ms assertions in new Task 7 tests. |

## Security & Privacy

- [x] **User Input** — `--cause` on `bkit workflows fail` is validated against the closed `FAILURE_CAUSES` set before any write (exit 2 on unknown values), and `telemetry.ts` `validate()` enforces `FAILURE_CAUSES`, `OUTCOME_ENDINGS`, and numeric `TimeSplit` / `TestsLockBlock` invariants on every appended row.
- [x] **PII** — Claude Code transcript reading in `run-facts.ts` extracts numeric ISO `timestamp` values only (never prompt text, file paths, branch names, or consumer names) and writes only aggregate minute counts to `.bkit/stats.jsonl`; `bkit workflows fail` continues to scrub secrets and local paths from `{workflow}-error.md` and `{workflow}-stderr.md` before quoting.

No new HTTP routes, database tables, webhooks, redirects, or secrets are introduced.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; zero new dependencies are required.
- [ ] **Dependency Versions:** Node `v24.16.0` (satisfies `>=24`), `pnpm` `10.34.9`, and `git` `2.56.0` verified. `pnpm bkit:deps:outdated` checked: minor/patch updates exist on devDependencies (`vitest` `5.1.0` → `5.1.1`, `@vitest/coverage-v8` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint` `1.92.0` → `1.95.0`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `prettier` `3.9.10` → `3.10.1`) plus major updates on `@types/node` (`24.19.2` → `26.6.6`, kept on Node 24) and `vite` (`6.4.5` → `8.3.8`); none blocks this build.
- [ ] **Existing-Solution Search (reuse over duplicate):** in-repo symbol/text searches and Node/POSIX built-in checks are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all engine, template, harvest, test, and documentation files confirmed; all owner decisions are recorded in `plan-input-1.md` and `docs/decisions.jsonl`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` rows (`554-red-green-judged-by-junit-named-test`, `467-workflows-fail-needs-lock-token`, `test-suite-guard-reasons`, `detector-and-analysis-signal-rules`) and `docs/decisions.jsonl` rows (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, `966-tests-lock-outcome-by-status-file`, `724-tests-lock-fixed-slots-not-live-load`) read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, and `docs/testing.md` assessed through `.agents/docs.md`, alongside `docs/data-schema.md`, `docs/observability.md`, `docs/deployments.md`, `docs/migrations.md`, `docs/components.md`, and `docs/capabilities.md`. Recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#928 — Tests lock: a hung run holds it forever, so every push waits` has already merged and landed in `scripts/ci/bkit-machine-lock.sh` and `docs/migrations.md`).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, credentials, or service-account roles; `LOCAL_STACK_LOCK_STATUS_FILE` is an existing per-invocation local temp-file env var.
- [ ] **Schema State:** persistent JSONL and status-log schemas confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` (no SQL database).
- [ ] **Architecture & UI:** package and file-placement boundaries confirmed against `docs/architecture.md` (`ledgers/` imports no `commands/` module; no UI surface).
- [ ] **Observability:** `[bkit-telemetry]`, `[bkit-analysis]`, and `[bkit-stats]` log prefixes and fail-open telemetry rules confirmed against `docs/observability.md`.
- [ ] **Deployments & Setup:** engine build (`dist/`), CLI/mirror regeneration (`pnpm bkit:generate`), and file-upgrade migration rules confirmed against `docs/deployments.md` and `docs/migrations.md`.
- [ ] **Notifications:** Not applicable — no alerts or toast notifications.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None — new shared leaf `.bkit/core/engine/commands/workflow/time-split.ts` sits under `.bkit/core/engine/commands/workflow/` and respects `ledgers/` → `commands/` non-dependency. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — uses TypeScript, Vitest, Node test runner (`test:harvest`), Bash 3.2+, and `/usr/bin/perl` `Time::HiRes` already required by `bkit-machine-lock.sh`. |
| security | `docs/security.md` | yes | `docs/security.md` § Input validation, § PII, § Public repo content | covered | None — transcript reader extracts numeric event timestamps only (never prompt text, paths, or consumer names), and `bkit workflows fail` scrubs error/stderr files as today. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need? | covered | Add `time-split.test.ts` to the unit inventory if listed; covered by `test:coverage:unit`, `test:harvest`, and `test:integration`. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/core/.bkit/jsonl.md` § Shared Blocks & § Per-Kind Fields | covered | Update `.bkit/core/.bkit/jsonl.md` for `ending: "failed"`, `cause`, `time.split`, `steps.*.split`, and `testsLock`. |
| design | `docs/design.md` | no — CLI and markdown telemetry report only; no UI | `none` | none | None. Not applicable. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § `[bkit-telemetry]` prefix, § `[bkit-stats]` prefix | covered | Update `docs/observability.md` if any telemetry/stats signal line description changes; keep all appends fail-open (`exit 0`). |
| deployments | `docs/deployments.md` | yes | `docs/deployments.md` § Release path, § Dev rollback runbook | covered | Rebuild `dist/` and re-render mirrors via `pnpm bkit:generate` so shipped CLI and docs stay in sync. |
| migrations | `docs/migrations.md` | yes | `docs/migrations.md` § Migrations (machine-lock rows, lines 41-43) | covered | Add a row in `docs/migrations.md` for the machine-lock status-file timing migration in Task 9. |
| components & capabilities | `docs/components.md`, `docs/capabilities.md` | yes | `docs/components.md` § Component breakdown (`Area #754`), `docs/capabilities.md` § Register & § Architecture — packages | covered | Refresh capability graph via `pnpm bkit:generate` when adding `time-split.ts`. |
| workflows & CLI | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/core/.bkit/templates.md` | yes | `.bkit/core/.bkit/workflows.md` § Rationale, `.bkit/core/.bkit/cli.md` § Contract, `.bkit/core/.bkit/templates.md` § Machine lock | covered | Update `.bkit/core/.bkit/templates.md` / `.bkit/core/.bkit/jsonl.md` and run `pnpm cli:sync` + `bkit upgrade` in Group 3. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no SQL database (`docs/data-schema.md` § Overview); workflow state and run telemetry live in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `.bkit/stats.jsonl`, and the local Claude Code transcript directory read at workflow close.

### Data Schema Usage

- **Input (Read):**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-started`, `step-done`, `session`, `owner-pause`, `owner-answer`, `test-run`, `test-span`, `workflow-done`, `workflow-failed`)
  - `<claudeDir>/projects/<project>/<session>.jsonl` and `<session>/subagents/agent-*.jsonl` (`timestamp` fields on chat events within `[startMs, endMs]`, read-only at close/fail on Claude Code)
  - `LOCAL_STACK_LOCK_STATUS_FILE` (ephemeral temp file written by `bkit-machine-lock.sh`: `lock`, `outcome`, `holder`, `wait_ms`, `held_ms`, `slots`)
  - `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl` (read folded by `bkit stats` / `runAnalysis`)
- **Output (Write):**
  - `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`workflow-failed` enriched with `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, `lastStep`; new `test-span` mark rows; `test-run` enriched with `startedAt`, `durationMs`, `lockWaitMs`, `slots`)
  - `.bkit/stats.jsonl` (`outcome` rows with `ending: "failed"` + `cause` + `failedStep`, `time.split`, `steps.total.split`, `steps.byStep[*].split`, and `testsLock`)
  - `.bkit/stats.md` (rendered by `bkit stats`)

### Data Schema Changes

- **MODIFY (`status.jsonl` `workflow-failed` event):** adds `parentSha: string`, `cause: FailureCause`, and optional `stepNumber: number`, `stepTitle: string`, `subStep: string`, `lastStep: string`.
- **ADD (`status.jsonl` `test-span` mark event, in `MARK_ROWS`):** `{ type: "test-span", workflow, step?, at, startedAt, endedAt, testMs, lockWaitMs, outcome: "ran" | "gave-up" | "refused" | "held-too-long", slots? }`.
- **MODIFY (`status.jsonl` `test-run` mark event):** adds optional `startedAt: string`, `durationMs: number`, `lockWaitMs: number`, `slots: number`.
- **MODIFY (`.bkit/stats.jsonl` `outcome` payload, `schema: 3`, additive fields):**
  - `ending`: widens `"done" | "close-failed" | "held"` to `"done" | "close-failed" | "held" | "failed"`.
  - `cause?: "max-attempts" | "rebase-conflict" | "deferred-blocked" | "ci-failed" | "lock-failed" | "summary-failed" | "step-error"` (required when `ending === "failed"`, absent otherwise).
  - `failedStep?: string` (optional on `ending === "failed"`: `lastStep` or `stepTitle`).
  - `time.split?: { agentWork: number, tests: number, lockWait: number, ownerWait: number, idle: number | null }`.
  - `steps.total.split?: TimeSplit` and `steps.byStep[<step>].split?: TimeSplit`.
  - `testsLock?: { slots: number | null, heldMinutes: number, waitMinutes: number, giveUps: number }`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Outcome schema, `ending: "failed"` + `cause` validation, `identity` dedup, and `totalsProblem` split sum check | `.bkit/core/engine/ledgers/telemetry.ts` | `git grep` for `OUTCOME_ENDINGS`, `OutcomePayload`, `totalsProblem` in `.bkit/core/engine/ledgers/`; `docs/capabilities.md` | `OutcomePayload`, `OUTCOME_ENDINGS`, `identity`, `totalsProblem`, `validate` in `telemetry.ts` — owns all `.bkit/stats.jsonl` validation and dedup | EXTEND | Add `"failed"` to `OUTCOME_ENDINGS`, closed `FAILURE_CAUSES` set, `TimeSplit` / `TestsLockBlock` types, `ending === "failed"` `time.start` identity anchor, and `totalsProblem` split-sum check (0.1 min tolerance per part). |
| Failed-run `cause` classification, enriched `workflow-failed` status row, `ending: "failed"` outcome emission, and close-time split wiring | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep` for `failState`, `failVerb`, `closeWorkflow` in `.bkit/core/engine/commands/workflow/` | `failState`, `failVerb`, `closeWorkflow` in `workflows.ts` — owns `workflow-failed` and `outcome` writes | EXTEND | Derive closed-list `cause` (with optional `--cause` flag override), enrich `workflow-failed` row, emit `outcome` row with `ending: "failed"` when lock token is held, and populate `time.split`, `steps.*.split`, and `testsLock` in both `closeWorkflow` and `failVerb`. |
| Pure five-way interval partition (`IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs`, `ownerStops`, `splitTimeWindow`) shared by engine and harvest | `.bkit/core/engine/commands/workflow/time-split.ts` | `git grep` for `activeSpans`, `IDLE_GAP_MS`, `stepsBlock`, `MARK_ROWS` in `.bkit/core/engine/` and `scripts/harvest/`; checked `package.json` `test:harvest` (`node` without `tsx`) | `run-facts.ts` (`stepsBlock`, `MARK_ROWS`) and `bkit-harvest.mjs` (`IDLE_GAP_MS`, `activeSpans`, `ownerBlock`) | NEW | Reason (b): extending `run-facts.ts` breaks `scripts/harvest/bkit-harvest.mjs` and `bkit-harvest.test.mjs` under `pnpm test:harvest` (`node` without `tsx`), because `run-facts.ts` imports `.js`-aliased TypeScript siblings (`./ledgers.js`, `./status.js`) that plain Node 24 cannot resolve. A zero-import `.ts` leaf loads natively in both `node` and `tsc`. |
| Unit test suite for the pure five-way time-split module | `.bkit/core/engine/commands/workflow/time-split.test.ts` | `ls .bkit/core/engine/commands/workflow/*.test.ts`; `docs/testing.md` § Where tests live (colocated `*.test.ts`) | `run-facts.test.ts` — tests `run-facts.ts` I/O and git/transcript helpers | NEW | Reason (a): no colocated unit test file exists yet for the new `time-split.ts` module (`docs/testing.md` § Conventions colocates `*.test.ts` beside its module). |
| Claude Code main + subagent chat transcript timestamp reader and `stepsBlock` / `testsLockBlock` builders | `.bkit/core/engine/commands/workflow/run-facts.ts` | `git grep` for `claudeContextBlock`, `subagentCalls`, `stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts` | `claudeTranscripts`, `claudeContextBlock`, `stepsBlock` in `run-facts.ts` — already walks `<claudeDir>/projects/<project>/<session>` at close | EXTEND | Reuse `<claudeDir>/projects` session matching to read event timestamps from `<session>.jsonl` plus `<session>/subagents/*.jsonl`, and compute `time.split`, `steps.*.split`, and `testsLock` via `time-split.ts`. |
| Harvest parity with engine time-split definitions | `scripts/harvest/bkit-harvest.mjs` | `git grep` for `IDLE_GAP_MS`, `activeSpans`, `MARK_ROWS`, `ownerBlock` in `scripts/harvest/` | `bkit-harvest.mjs` — currently duplicates `MARK_ROWS` and owns `IDLE_GAP_MS` / `activeSpans` | EXTEND | Import `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs`, and `splitTimeWindow` from `../../.bkit/core/engine/commands/workflow/time-split.ts` ("One runner, two callers"). |
| Failed-runs aggregation, per-kind build median/p90, and `tests`-lock busy-share + concurrency advice computation | `.bkit/core/engine/commands/analysis.ts` | `git grep` for `computeElapsedStats` and `computeRunFigures` in `.bkit/core/engine/commands/` | `computeElapsedStats`, `computeRunFigures`, `runAnalysis` in `analysis.ts` — computes all stats report figures | EXTEND | Add `computeFailureStats`, `computeBuildTimeSplit` (p50 + p90 per kind, `idleMeasuredRuns`), and `computeTestsLockBusy` (active window union, busy share, queue minutes, concurrency threshold `N`). |
| Markdown rendering for failed runs, five-way build time split, and `tests`-lock concurrency advice in `.bkit/stats.md` | `.bkit/core/engine/commands/stats.ts` | `git grep` for `runFigureSections` and `renderStatsMarkdown` in `.bkit/core/engine/commands/stats.ts` | `runFigureSections`, `renderStatsMarkdown` in `stats.ts` | EXTEND | Render the failed-runs summary and cause table, the build five-way split median/p90 table (with `idle` measured count), and the `tests`-lock busy-share and concurrency advice line. |
| Machine-lock status-file timing output (`outcome=acquired`, `wait_ms`, `held_ms`, `slots`) | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` | `git grep` for `_lsl_run_write_status` and `LOCAL_STACK_LOCK_STATUS_FILE` in `.bkit/templates/` and `scripts/ci/` | `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (and repo copy `scripts/ci/bkit-machine-lock.sh`) — already writes `lock`, `outcome`, `holder` on exits 73/75/124 | EXTEND | Measure monotonic wait and hold milliseconds (`Time::HiRes` / Node / Perl) and write `outcome=acquired` (plus `gave-up`, `refused`, `held-too-long`), `wait_ms`, `held_ms`, and `slots` atomically to `LOCAL_STACK_LOCK_STATUS_FILE` on every `run`. |
| Lock status parser and `test-span` timing emitter across `tests` and `branches push` commands | `.bkit/core/engine/commands/lib.ts` | `git grep` for `readLockStatus`, `underTestsLock`, `runTestFile` in `.bkit/core/engine/commands/` | `readLockStatus` (`lib.ts`), `underTestsLock` & `runTestFile` (`junit.ts`), `tests.ts`, `tests-changed.ts`, `branches.ts`, `push-gate.ts` | EXTEND | Parse optional `waitMs`, `heldMs`, and `slots` in `readLockStatus` (preserving `outcome=acquired` as `"gate"` in `classifyLockOutcome`), return wall-clock + lock timings from `underTestsLock` / `runTestFile`, and append `test-span` mark rows to the active run's `status.jsonl` across `tests run` (including exit-81 give-ups), `tests changed`, `tests red`, `tests green`, and `branches push`. |
| Idempotent `bkit-machine-lock.sh` upgrade migration for status-file wait/hold timings | `.bkit/core/engine/install/modules/core.ts` | `git grep` for `migrateMachineLockCopy` and `SHIPPED_MACHINE_LOCK_HASHES` in `.bkit/core/engine/install/` | `migrateMachineLockCopy` and `SHIPPED_MACHINE_LOCK_HASHES` in `core.ts` — already upgrades unedited shipped copies and warns on edited ones | EXTEND | Add `v6.2.0`'s shipped sha256 (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) to `SHIPPED_MACHINE_LOCK_HASHES`, warn on edited copies missing `wait_ms=`, and add the migration row in `docs/migrations.md`. |

## Architecture & Component Changes

Changes span three areas: **Ledger & Telemetry Codec** (`.bkit/core/engine/ledgers/`), **Workflow Engine, Stats & Harvest** (`.bkit/core/engine/commands/`, `scripts/harvest/`), and **Machine Lock Template & Upgrade Migration** (`.bkit/templates/scripts/ci/`, `scripts/ci/`, `.bkit/core/engine/install/`, `docs/`).

**Ledger rows:** `952-failed-outcome-cause-enum-and-identity`, `952-shared-time-split-leaf-and-test-span-row`, `952-idle-time-non-claude-hosts`, `952-harvest-schedule-and-token-medians`, `952-backfill-older-outcome-rows`, `952-between-run-wait-and-issue-to-ship-days`

### Database Migrations

None — bkit has no SQL database. File-upgrade migration for `scripts/ci/bkit-machine-lock.sh` is detailed under **Machine Lock Template & Upgrade Migration** below and registered in `docs/migrations.md`.

### Ledger & Telemetry Codec

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`

- **Existence Check:** `.bkit/core/engine/ledgers/telemetry.ts` exists (`OUTCOME_ENDINGS` at line 637, `OutcomePayload` at line 641, `identity` at line 870, `totalsProblem` at line 1354, `validate` at line 1540).
- Add `"failed"` to `OUTCOME_ENDINGS` and export `FAILURE_CAUSES` (`"max-attempts" | "rebase-conflict" | "deferred-blocked" | "ci-failed" | "lock-failed" | "summary-failed" | "step-error"`).
- Export `TimeSplit` (`{ agentWork: number; tests: number; lockWait: number; ownerWait: number; idle: number | null }`) and `TestsLockBlock` (`{ slots: number | null; heldMinutes: number; waitMinutes: number; giveUps: number }`), adding optional `split?: TimeSplit` to `TimeBlock` and `StepTime`, and `cause?: FailureCause`, `failedStep?: string`, and `testsLock?: TestsLockBlock` to `OutcomePayload`.
- Update `identity()` so `ending === "failed"` outcome rows anchor on `failed:${event.time?.start ?? anchor}` while `done` / `close-failed` / `held` keep `anchor` (`run.parentSha` fallback `pr` / `ts`).
- Update `validate()` and `totalsProblem()` to require a valid `cause` iff `ending === "failed"`, validate `testsLock` numeric fields when present, and enforce `agentWork + tests + lockWait + ownerWait + (idle ?? 0) === totalMinutes` within `0.5` min (`0.1` min per part) on `time.split`, `steps.total.split`, and `steps.byStep[*].split`, plus `steps.total.split` summing `byStep[*].split` (`idle` is `null` iff any part's `idle` is `null`).

### Workflow Engine, Stats & Harvest

#### [NEW] `.bkit/core/engine/commands/workflow/time-split.ts`

- **Reuse Check:** `Reuse Inventory` row 3, reason (b) — extending `run-facts.ts` breaks `scripts/harvest/bkit-harvest.mjs` and `bkit-harvest.test.mjs` under `pnpm test:harvest` (`node` without `tsx`) because `run-facts.ts` imports `.js`-aliased TypeScript siblings.
- Pure zero-import TypeScript leaf exporting `IDLE_GAP_MS` (`5 * 60_000`), `MARK_ROWS` (adding `"test-span"`), `activeSpans`, `mergeSpans`, `subtractSpans`, `overlapMs`, `ownerWaitSpans`, `testAndLockSpans`, and `splitTimeWindow`.
- Disjoint interval hierarchy over `[fromMs, toMs]`: (1) `ownerWait` from `owner-pause` → `owner-answer` (closing an unanswered pause at `workflow-failed` `endMs`), (2) `lockWait` from `test-span` / `test-run` wait intervals minus `ownerWait`, (3) `tests` from `test-span` / `test-run` execution intervals minus (`ownerWait` ∪ `lockWait`), and (4) remaining `R`: when `chatTimestamps !== null`, seed `activeSpans` with `chatTimestamps` plus the start/end timestamps of (`ownerWait` ∪ `lockWait` ∪ `tests`), set `idle = |R| - overlapMs(activeSpans, R)`, and `agentWork = |R| - idle`; when `chatTimestamps === null`, set `idle = null` and `agentWork = |R|`. Round parts so numeric parts sum cleanly to `minutesOf(toMs - fromMs)` within rounding.

#### [NEW] `.bkit/core/engine/commands/workflow/time-split.test.ts`

- **Reuse Check:** `Reuse Inventory` row 4, reason (a) — colocated Vitest unit suite for the new `time-split.ts` module (`docs/testing.md` § Where tests live).
- Covers five-way partition math, `owner-pause` subtraction from `build-decision`, >5-minute tool-call immunity from `idle`, `idle: null` on non-Claude hosts, consecutive `owner-pause` coalescing, unanswered `owner-pause` on failed runs, and rounding invariants.

#### [MODIFY] `.bkit/core/engine/commands/workflow/run-facts.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/run-facts.ts` exists (`timeBlock` at line 38, `stepsBlock` at line 116, `MARK_ROWS` at line 367, `claudeContextBlock` at line 436).
- Re-export `MARK_ROWS` from `./time-split.js`.
- Add `claudeChatTimestamps(startMs, endMs, src, chats)` walking matching `<claudeDir>/projects/<project>/<session>.jsonl` and `<session>/subagents/*.jsonl` files (returning `number[] | null`: `null` when host is not Claude Code or no matching session transcript can be read).
- Extend `timeBlock` and `stepsBlock` to accept status rows and optional `chatTimestamps` (`number[] | null`) and populate `split` per run and per step, plus `testsLockBlock(rows)` computing `{ slots, heldMinutes, waitMinutes, giveUps }`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** `.bkit/core/engine/commands/workflow/workflows.ts` exists (`failState` at line 305, `failVerb` at line 545, `closeWorkflow` at line 1491).
- Add `--cause` flag (`FAILURE_CAUSES` enum, exit 2 on invalid value) and `deriveFailureCause` helper to `failVerb` / `failState`.
- Enrich `workflow-failed` status row with `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep`, and when `token` and `fid` are held and `status.jsonl` exists, append a best-effort `outcome` row with `ending: "failed"`, `cause`, `failedStep`, `time` (with `split`), `steps` (with `split`), `testsLock`, `ledgers`, `plan`, `build`, and `context`.
- Update `closeWorkflow` to pass `runRowsOf` and `claudeChatTimestamps` into `timeBlock`, `stepsBlock`, and `testsLockBlock` so every closed run writes `time.split`, `steps.*.split`, and `testsLock`.

#### [MODIFY] `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** `scripts/harvest/bkit-harvest.mjs` exists (`IDLE_GAP_MS` at line 1100, `activeSpans` at line 1105, `MARK_ROWS` at line 1535).
- Replace local `IDLE_GAP_MS`, `activeSpans`, `mergeSpans`, `overlapMs`, and `MARK_ROWS` definitions with imports (and re-exports for existing callers) from `../../.bkit/core/engine/commands/workflow/time-split.ts`.

#### [MODIFY] `.bkit/core/engine/commands/analysis.ts`

- **Existence Check:** `.bkit/core/engine/commands/analysis.ts` exists (`computeElapsedStats` at line 101, `computeRunFigures` at line 489, `runAnalysis` at line 568).
- Add `FailureStats` (`failedRuns`, `totalRuns`, `failureRate`, `byCause`, `byWorkflow`), `BuildTimeSplitStats` (`runs`, `idleMeasuredRuns`, per-kind `{ p50, p90 }` for `agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`), and `TestsLockBusyStats` (`runs`, `slots`, `activeWindowMinutes`, `heldMinutes`, `busyShare`, `queueMinutes`, `giveUps`, `peakConcurrentBuilds`, `queueingStartsAtBuilds`, `adviceLine`) to `RunFigures`.
- Exclude `ending === "failed"` rows from completed-run `elapsed` / size-regression denominators or report them distinctly in `FailureStats`, and compute `BuildTimeSplitStats` and `TestsLockBusyStats` over build `outcome` rows carrying `time.split`.

#### [MODIFY] `.bkit/core/engine/commands/stats.ts`

- **Existence Check:** `.bkit/core/engine/commands/stats.ts` exists (`runFigureSections` at line 77, `renderStatsMarkdown` at line 181).
- Render `### Failed runs` (failed/total rate + cause breakdown), `### Build time split` (median and p90 per kind + `idle measured on M of N build runs`), and `### Tests lock & concurrency` (busy share, total queue time, give-ups, and the computed concurrency advice line).

### Machine Lock Template & Upgrade Migration

#### [MODIFY] `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh`

- **Existence Check:** both files exist and are currently byte-identical (`4d6ace20…`).
- Record millisecond timestamps before `take_local_stack_lock`, on lock acquisition, and on release/exit via `/usr/bin/perl -MTime::HiRes=time -e 'printf "%.0f\n", time() * 1000'`.
- Extend `_lsl_run_write_status` to write `lock=<name>`, `outcome=<acquired|gave-up|refused|held-too-long>`, `holder=<note>`, `wait_ms=<ms>`, `held_ms=<ms>`, and `slots=<N>` on every `run` invocation when `LOCAL_STACK_LOCK_STATUS_FILE` is set — including normal `acquired` completion as well as exits `75`, `73`, and `124`. Keep both files byte-identical.

#### [MODIFY] `.bkit/core/engine/commands/lib.ts`, `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, and `.bkit/core/engine/commands/ci/push-gate.ts`

- **Existence Check:** all six files exist and were read this session.
- Extend `LockStatus` / `readLockStatus` (`lib.ts`) with optional numeric `waitMs`, `heldMs`, and `slots`; keep `classifyLockOutcome` returning `"gate"` for `outcome === "acquired"`.
- Extend `LockedRun` / `underTestsLock` and `runTestFile` (`junit.ts`) with `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots`, plus `appendTestSpan` helper writing `type: "test-span"` mark rows to the active workflow run's `status.jsonl` when one is active.
- Wire `tests run` (including exit-81 lock-wait give-ups, while keeping `test-run` unwritten on lock-wait), `tests changed`, `tests red`, `tests green`, and `branches push` / `push-gate` to record `test-span` rows (and `startedAt`, `durationMs`, `lockWaitMs`, `slots` on completed local `test-run` rows).

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts` and `docs/migrations.md`

- **Existence Check:** `.bkit/core/engine/install/modules/core.ts` (`migrateMachineLockCopy` at line 838) and `docs/migrations.md` exist.
- Add `"4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72"` (`v6.2.0` shipped template) to `SHIPPED_MACHINE_LOCK_HASHES` so unedited `6.1.0`–`6.2.0` copies auto-upgrade (`unhashed` write, dry-run identical).
- Add a check `if (!text.includes("wait_ms="))` in `migrateMachineLockCopy` warning on consumer-edited copies that lack wait/hold timing fields in `LOCAL_STACK_LOCK_STATUS_FILE`.
- Add the corresponding row to `docs/migrations.md` § Migrations.

### Cron Jobs & Scheduled Tasks

None (owner decision point 5 explicitly excluded a harvest schedule from `#952`).

## Supersession Inventory

None — `IDLE_GAP_MS`, `activeSpans`, `mergeSpans`, `overlapMs`, and `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs` and `.bkit/core/engine/commands/workflow/run-facts.ts` are consolidated into `.bkit/core/engine/commands/workflow/time-split.ts` and re-exported at both call sites so existing callers and tests stay intact, with no file deleted.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Architecture decisions `952-failed-outcome-cause-enum-and-identity` and `952-shared-time-split-leaf-and-test-span-row` appended during planning. |
| `docs/deferrals.jsonl` | Scope-declared deferrals `952-idle-time-non-claude-hosts`, `952-harvest-schedule-and-token-medians`, `952-backfill-older-outcome-rows`, and `952-between-run-wait-and-issue-to-ship-days` appended during planning. |
| `.bkit/core/.bkit/jsonl.md` | Document `ending: "failed"`, closed-list `cause`, `failedStep`, `time.split`, `steps.total.split`, `steps.byStep[*].split`, `testsLock`, and the `ending === "failed"` `time.start` identity rule (mirrored to `.bkit/jsonl.md` via `bkit upgrade`). |
| `.bkit/core/.bkit/templates.md` | Document `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE` under § Machine lock (mirrored to `.bkit/templates.md` via `bkit upgrade`). |
| `.bkit/core/.bkit/cli.md` | Regenerate via `pnpm cli:sync` (and `pnpm bkit:generate`) so `bkit workflows fail --cause` and updated `tests run` output/help stay synchronized. |
| `docs/migrations.md` | Add a row in § Migrations for `Machine-lock copies without wait and hold times` (`migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, covering `6.1.0`–`6.2.0`). |
| `docs/testing.md` | Note `.bkit/core/engine/commands/workflow/time-split.test.ts` if individual workflow unit test files are enumerated; keep tier rules unchanged. |
| `docs/capabilities.md` | Refresh via `pnpm bkit:generate` (`bkit:graph:refresh` when `graphify` is installed) so module symbol/file counts under `.bkit/core/engine/commands` stay current. |
| `.bkit/stats.md` | Regenerate via `node dist/cli.js stats` once the new sections (`Failed runs`, `Build time split`, `Tests lock & concurrency`) land. |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **Code & `dist/`** | `git revert {COMMIT}` on a branch from `dev` (including compiled `dist/` and rendered mirrors) | All new `.bkit/stats.jsonl` and `status.jsonl` fields are additive (`parse()` and `fold()` ignore unknown fields); reverting leaves any already-appended rows readable, except `ending: "failed"` rows which an older `validate()` checks only on new writes, never on `parse()` / `fold()`. |
| **Consumer `bkit-machine-lock.sh`** | Consumers keep a backwards-compatible `LOCAL_STACK_LOCK_STATUS_FILE` (`lock=`, `outcome=`, `holder=` lines stay unchanged) | Older engine versions ignore extra `key=value` lines in `readLockStatus` and classify `outcome=acquired` with exit 0 as `"gate"`, so an upgraded `bkit-machine-lock.sh` works safely even against an older `bkit` binary. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Failed-run outcome rows, closed-list causes, and failed-runs stats

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `ending: "failed"`, closed-list `FAILURE_CAUSES`, and `time.start` failed-outcome dedup identity to `telemetry.ts`
  - **READ:** `§ Checkout records` in `docs/data-schema.md`: persistent ledger fold and identity contract
  - **READ:** `§ Per-Kind Fields` in `.bkit/core/.bkit/jsonl.md`: `outcome` row schema and `OUTCOME_ENDINGS`
  - **UPDATE:** `OUTCOME_ENDINGS` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` alongside `"done"`, `"close-failed"`, and `"held"`, and export `FAILURE_CAUSES` (`"max-attempts"`, `"rebase-conflict"`, `"deferred-blocked"`, `"ci-failed"`, `"lock-failed"`, `"summary-failed"`, `"step-error"`) and `FailureCause`
  - **UPDATE:** `OutcomePayload` in `.bkit/core/engine/ledgers/telemetry.ts`: add `"failed"` to `ending`, `cause?: FailureCause`, and `failedStep?: string`
  - **UPDATE:** `identity` in `.bkit/core/engine/ledgers/telemetry.ts`: key `ending === "failed"` outcome rows on `failed:${event.time?.start ?? anchor}` while keeping `done` / `close-failed` / `held` keyed on `anchor` (`run.parentSha`, fallback `pr` / `ts`)
  - **UPDATE:** `validate` in `.bkit/core/engine/ledgers/telemetry.ts`: require a valid `FAILURE_CAUSES` `cause` when `ending === "failed"`, reject `cause` or `failedStep` when `ending !== "failed"`, and require `failedStep` to be a non-empty string when present
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests for `ending: "failed"` + `cause` validation and `time.start` dedup identity
  - **DONE WHEN:** `validate` accepts `ending: "failed"` iff `cause` is in `FAILURE_CAUSES`, `identity` keeps two pre-commit failed runs with distinct `time.start` values distinct while preserving `restateOutcome` supersession, and `.bkit/core/engine/ledgers/telemetry.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates failed outcome cause against FAILURE_CAUSES` fails on `ending: "failed"` being rejected by `OUTCOME_ENDINGS` and missing `cause` checks
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `keys failed outcome identity on time.start without changing done restatement` fails on two `ending: "failed"` rows at the same `parentSha` collapsing to one folded entry

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Record failing step and closed-list `cause` on `workflow-failed` and emit `ending: "failed"` outcome rows in `bkit workflows fail`
  - **READ:** `§ Signals` in `docs/observability.md`: fail-open `[bkit-telemetry]` append rules
  - **READ:** `§ Input validation` in `docs/security.md`: flag validation before state mutation and failure-file scrubbing
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: record `parentSha`, `cause`, `stepNumber`, `stepTitle`, `subStep`, and `lastStep` (last `step-done` step of the active run) on the `workflow-failed` row in `status.jsonl`
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: add optional `--cause` flag validated against `FAILURE_CAUSES` before writes (exit 2 on unknown values), derive `cause` in precedence order (`max-attempts` → `rebase-conflict` → `deferred-blocked` → `ci-failed` → `lock-failed` → `summary-failed` → `step-error`) when `--cause` is omitted, and append a best-effort `outcome` row with `ending: "failed"`, `cause`, and `failedStep` to `.bkit/stats.jsonl` when `token` and `fid` are held and `status.jsonl` exists
  - **READ:** `carryOwnBook` in `.bkit/core/engine/commands/workflow/workflows.ts`: confirm shared-checkout `handover --push` and `--flush` carry the failed `outcome` row via `runShas`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: unit tests covering enriched `workflow-failed` rows, `ending: "failed"` outcome emission, all seven `cause` derivations plus `--cause` override/rejection, pre-lock no-op safety, and `handover` carry
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit workflows fail` writes step and `cause` on `workflow-failed` and appends a valid `ending: "failed"` outcome row that `handover` carries, pre-lock calls write neither row, and `.bkit/core/engine/commands/workflow/workflows.test.ts` passes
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Five-way time split, Claude transcript idle reader, harvest parity, and concurrency advice

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Create the zero-import `time-split.ts` leaf and enforce `TimeSplit` / `TestsLockBlock` validation in `telemetry.ts`
  - **READ:** `§ Package boundaries` in `docs/architecture.md`: leaf placement and `ledgers/` vs `commands/` import rules
  - **READ:** `§ Where tests live` in `docs/testing.md`: colocated `*.test.ts` unit convention
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.ts`: zero-import pure leaf exporting `IDLE_GAP_MS` (`5 * 60_000`), `MARK_ROWS` (including `"test-span"`), `activeSpans`, `mergeSpans`, `subtractSpans`, `overlapMs`, `ownerWaitSpans`, `testAndLockSpans`, and `splitTimeWindow` (`agentWork`, `tests`, `lockWait`, `ownerWait`, `idle`)
  - **CREATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: unit tests for five-way run and step partitioning, `owner-pause` subtraction from `build-decision`, >5-minute tool-call immunity from `idle`, `idle: null` when transcripts are unmeasured, and rounding invariants
  - **UPDATE:** `TimeBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: export `TimeSplit` and `TestsLockBlock`, add optional `split?: TimeSplit` to `TimeBlock` and `StepTime`, and add `testsLock?: TestsLockBlock` to `OutcomePayload`
  - **UPDATE:** `totalsProblem` in `.bkit/core/engine/ledgers/telemetry.ts`: check `agentWork + tests + lockWait + ownerWait + (idle ?? 0) === totalMinutes` within `0.5` min on `time.split`, `steps.total.split`, and `steps.byStep[*].split`, check `steps.total.split` sums `byStep[*].split`, and validate `testsLock` numeric fields in `validate`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: unit tests for `time.split`, `steps.*.split`, and `testsLock` validation and sum checks
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `time-split.ts` has zero imports (loads under plain `node`, `tsx`, Vitest, and `tsc`), partitions any run or step window into the five parts summing to `totalMinutes`, `telemetry.ts` enforces split totals, and `time-split.test.ts` and `telemetry.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `partitions run and step windows into five parts and removes owner-pause from build-decision work` fails on `time-split.ts` not existing or leaving `owner-pause` inside `agentWork`
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `keeps long test and lock-wait spans out of idle and sets idle null when unmeasured` fails on >5-minute test or lock-wait tool calls counting as `idle` or unmeasured transcripts returning `0`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `enforces time.split and steps.split totals against totalMinutes and accepts idle null` fails on `totalsProblem` accepting mismatched split sums

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts`
  - **READ:** `§ PII` in `docs/security.md`: read numeric transcript timestamps only, never prompt text or paths
  - **UPDATE:** `stepsBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: re-export `MARK_ROWS` from `./time-split.js`, add `claudeChatTimestamps` reading event timestamps from `<claudeDir>/projects/<project>/<session>.jsonl` plus `<session>/subagents/*.jsonl` (`null` on non-Claude hosts or missing transcripts), add `testsLockBlock`, and populate `time.split` and `steps.*.split`
  - **UPDATE:** `closeWorkflow` in `.bkit/core/engine/commands/workflow/workflows.ts`: compute `claudeChatTimestamps`, `time.split`, `steps.*.split`, and `testsLock` on both closed and failed (`failVerb`) outcome rows
  - **UPDATE:** `activeSpans` in `scripts/harvest/bkit-harvest.mjs`: replace duplicated `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, and `overlapMs` with imports and re-exports from `../../.bkit/core/engine/commands/workflow/time-split.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: unit tests for `claudeChatTimestamps` (Claude main + subagents vs Antigravity/absent `idle: null`) and `closeWorkflow` / `failVerb` five-way split emission
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: test asserting `bkit-harvest.mjs` shares `time-split.ts` with `run-facts.ts` and produces matching `activeSpans` and `MARK_ROWS`
  - **DEPENDS ON:** 2, 4
  - **DONE WHEN:** `bkit workflows close` and `bkit workflows fail` write `time.split`, `steps.*.split`, and `testsLock` (`idle` numeric on Claude Code transcripts, `null` otherwise), `bkit-harvest.mjs` imports `time-split.ts` directly, and `run-facts.test.ts` and `pnpm test:harvest` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `reads Claude main and subagent chat timestamps for idle and records null on other hosts` fails on `claudeChatTimestamps` missing and non-Claude runs lacking `idle: null`
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `populates run and per-step five-way splits and testsLock on outcome rows` fails on `timeBlock` and `stepsBlock` omitting `split`
    - `scripts/harvest/bkit-harvest.test.mjs` `shares IDLE_GAP_MS, MARK_ROWS and splitTimeWindow with the engine time-split module` fails on `MARK_ROWS` missing `"test-span"` and `bkit-harvest.mjs` keeping a separate local copy

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts`
  - **READ:** `§ Technology` in `docs/technology.md`: formatting and compact-table conventions (`markdownTable` under `<!-- prettier-ignore -->`)
  - **UPDATE:** `computeRunFigures` in `.bkit/core/engine/commands/analysis.ts`: add `buildTimeSplit: BuildTimeSplitStats` (median `p50` and `p90` per kind across split-carrying build outcome rows, `runs`, `idleMeasuredRuns`, leaving older unsplit rows out) and `testsLockBusy: TestsLockBusyStats` (active build window union excluding `ownerWait` and `idle`, `heldMinutes`, `busyShare`, `queueMinutes`, `giveUps`, `peakConcurrentBuilds`, `queueingStartsAtBuilds = Math.max(1, Math.floor(slots / testShare))`, and plain-English `adviceLine`)
  - **UPDATE:** `runFigureSections` in `.bkit/core/engine/commands/stats.ts`: render `### Build time split` (`Kind | Median (min) | p90 (min)` table + `Idle measured on M of N split build runs`) and `### Tests lock & concurrency` (busy-share, queue-time, give-ups table + computed concurrency advice line)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: unit test verifying p50/p90 per kind, exclusion of pre-split build rows, `idleMeasuredRuns` count, busy share, queue total, and concurrency threshold math
  - **UPDATE:** `.bkit/core/engine/commands/stats.test.ts`: unit test verifying `.bkit/stats.md` renders `### Build time split` and `### Tests lock & concurrency` with the concurrency advice line
  - **DEPENDS ON:** 3, 4, 5
  - **DONE WHEN:** `bkit stats` computes and renders build per-kind median/p90, `idle` measured run counts, `tests`-lock busy share, total queue time, and concurrency advice line while keeping older unsplit rows out of split percentiles, and `analysis.test.ts` and `stats.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice` fails on `RunFigures` lacking `buildTimeSplit` and `testsLockBusy`
    - `.bkit/core/engine/commands/stats.test.ts` `renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md` fails on `buildRepoStats` omitting `### Build time split` and `queueing starts at about`

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh` and parse them in `readLockStatus`
  - **READ:** `§ Shell Injection` in `docs/security.md`: safe argv handling in shell and subprocess wrappers
  - **UPDATE:** `_lsl_run_write_status` in `.bkit/templates/scripts/ci/bkit-machine-lock.sh`: record monotonic millisecond timestamps (`Time::HiRes::time`) across `take_local_stack_lock` and command execution, and write `lock=<name>`, `outcome=<acquired|gave-up|refused|held-too-long>`, `holder=<note>`, `wait_ms=<ms>`, `held_ms=<ms>`, and `slots=<N>` atomically to `LOCAL_STACK_LOCK_STATUS_FILE` on acquired runs as well as exits `75`, `73`, and `124`
  - **UPDATE:** `_lsl_run_write_status` in `scripts/ci/bkit-machine-lock.sh`: keep the repository's adopted copy byte-identical to `.bkit/templates/scripts/ci/bkit-machine-lock.sh`
  - **UPDATE:** `readLockStatus` in `.bkit/core/engine/commands/lib.ts`: parse optional non-negative integer `waitMs`, `heldMs`, and positive integer `slots` fields onto `LockStatus`, while keeping `classifyLockOutcome` returning `"gate"` for `outcome === "acquired"` and remaining backwards-compatible with 3-line status files
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: unit test for `readLockStatus` and `classifyLockOutcome` with `acquired`, `gave-up`, `refused`, `held-too-long`, and legacy 3-line files
  - **UPDATE:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: integration test running real `bkit-machine-lock.sh` contention to verify `outcome=acquired`, `outcome=gave-up`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** both `bkit-machine-lock.sh` copies are byte-identical and write `outcome`, `wait_ms`, `held_ms`, and `slots` on every `run` path, `readLockStatus` parses them cleanly without breaking legacy 3-line files, and `lib.test.ts` and `machine-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate` fails on `readLockStatus` dropping `waitMs`, `heldMs`, and `slots`
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE on acquired and gave-up runs` fails on acquired runs writing no status file and gave-up status files omitting `wait_ms=`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups
  - **READ:** `§ Test reports` in `docs/testing.md`: `bkit:test:file` and `bkit:gate:*` runner boundaries
  - **UPDATE:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: capture `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots` on `LockedRun` and `runTestFile`, and export `appendTestSpan` writing a `type: "test-span"` mark row (`workflow`, `step`, `at`, `startedAt`, `endedAt`, `testMs`, `lockWaitMs`, `outcome`, `slots`) to an explicit `status.jsonl` or `resolveActiveRun` when an `IN_PROGRESS` run exists
  - **UPDATE:** `appendTestRun` in `.bkit/core/engine/commands/workflow/tests.ts`: add `startedAt`, `durationMs`, `lockWaitMs`, and `slots` to completed local `test-run` rows, and emit `test-span` rows from `tests run` (including exit-81 lock-wait give-ups while still writing no `test-run` row on lock-wait), `tests red`, and `tests green`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: emit `test-span` timing rows (including exit-81 lock-wait give-ups) when an active workflow run exists
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: forward lock timing status and emit `test-span` timing rows during `pushBranch` (`branches.ts`) when a pre-push hook or landing gate runs under the `tests` lock (including exit-81 give-ups)
  - **UPDATE:** `pushBranch` in `.bkit/core/engine/commands/workflow/branches.ts`: record `test-span` timing rows from `underTestsLock` around `git push` when an active workflow run exists
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: integration tests verifying `test-span` and `test-run` start/end/wait/slots rows across `tests run` (both exit-81 give-up and subsequent acquired pass), `tests changed`, `tests red`, and `branches push`
  - **DEPENDS ON:** 5, 7
  - **DONE WHEN:** every workflow test and push lock execution (`tests run`, `tests changed`, `tests red`, `tests green`, `branches push`) appends `test-span` start/end/wait rows — including exit-75 give-ups — and feeds `splitTimeWindow` end-to-end, and `tests-lock.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry` fails on exit-81 `bkit tests run` writing no `test-span` row to `status.jsonl`
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red and branches push` fails on `tests changed`, `tests red`, and `branches push` leaving zero `test-span` rows in `status.jsonl`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md`
  - **READ:** `§ Migrations` in `docs/migrations.md`: idempotency, dry-run writeset parity, old-shape test, and release-range registration
  - **UPDATE:** `migrateMachineLockCopy` in `.bkit/core/engine/install/modules/core.ts`: add `v6.2.0`'s shipped sha256 (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) to `SHIPPED_MACHINE_LOCK_HASHES` so unedited `6.1.0`–`6.2.0` copies are replaced with the current template (`unhashed` write, dry-run identical), and warn when a consumer-edited copy lacks `wait_ms=` (`lock-wait and held-time durations stay 0 in workflow stats until merged by hand`)
  - **UPDATE:** `§ Migrations` in `docs/migrations.md`: add the `Machine-lock copies without wait and hold times` row naming `migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `6.1.0-6.2.0`, and `core.integration.test.ts`
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: integration tests seeding the exact `v6.2.0` `bkit-machine-lock.sh` shape (verifying replacement, second-run idempotency, and dry-run writeset parity) and a consumer-edited `v6.2.0` copy without `wait_ms=` (verifying preservation and warning text)
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `bkit install` / `bkit upgrade` replaces unedited `6.1.0`–`6.2.0` `bkit-machine-lock.sh` copies idempotently (with matching dry-run writeset), keeps and warns on edited copies lacking `wait_ms=`, `docs/migrations.md` documents the row, and `core.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces an unedited v6.2.0 bkit-machine-lock.sh copy idempotently with dry-run parity` fails on `SHIPPED_MACHINE_LOCK_HASHES` lacking the `v6.2.0` digest and leaving the old copy unchanged
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps a consumer-edited v6.2.0 bkit-machine-lock.sh lacking wait_ms= and prints the merge warning` fails on `migrateMachineLockCopy` emitting no `wait_ms` warning for an edited `v6.2.0` copy

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate`, and refresh `.bkit/stats.md`
  - **READ:** `§ Repo Authoring` in `.agents/rules.md`: edit canonical `.bkit/core/*` sources, rebuild `dist/`, re-render mirrors via `bkit upgrade`, and dogfood on a scratch consumer
  - **UPDATE:** `§ Shared Blocks` in `.bkit/core/.bkit/jsonl.md`: document `time.split`, `steps.total.split`, `steps.byStep[*].split`, `ending: "failed"`, closed-list `cause`, `failedStep`, `testsLock`, and the `ending === "failed"` `time.start` identity rule
  - **UPDATE:** `§ Machine lock` in `.bkit/core/.bkit/templates.md`: document `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE`
  - **UPDATE:** `§ Where tests live` in `docs/testing.md`: ensure unit test conventions remain accurate with `time-split.test.ts`
  - **UPDATE:** `.bkit/stats.md`: regenerate via `node dist/cli.js stats` after `pnpm bkit:generate` refreshes `dist/`, `.bkit/core/.bkit/cli.md`, host mirrors, and `docs/capabilities.md`
  - **DEPENDS ON:** 6, 8, 9
  - **DONE WHEN:** `pnpm bkit:generate`, `node dist/cli.js stats`, `node dist/cli.js check`, `pnpm bkit:check:dist`, and a scratch-consumer dogfood run of `node dist/cli.js upgrade` and `node dist/cli.js stats` exit 0 with clean formatting and prose lint
  - **TEST FIRST:** n/a — pure documentation, compiled `dist/`, and generated mirror sync

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass.
- [ ] **Test Synchronization:** `pnpm test:harvest` (`node scripts/harvest/bkit-harvest.test.mjs`) passes alongside Vitest, confirming Node 24 loads `.bkit/core/engine/commands/workflow/time-split.ts` directly without `tsx`.
- [ ] **Build Configuration:** `tsconfig.json` excludes `*.test.ts` and `*.integration.test.ts` from `dist/` (`pnpm build && pnpm bkit:check:dist` exits 0).
- [ ] **Unit (`telemetry.test.ts`, `time-split.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `lib.test.ts`):** all new unit suites pass in isolated temp directories with no real `~/.claude` or `~/.cache/bkit` mutation.
- [ ] **Integration (`machine-lock.integration.test.ts`, `tests-lock.integration.test.ts`, `core.integration.test.ts`):** real `bash` + `/usr/bin/perl` flock contention tests and `v6.2.0` upgrade migration tests pass with isolated `XDG_CACHE_HOME` temp directories.
- [ ] **Apply local migrations:** Not applicable — no SQL database; file-upgrade migration verified against a fresh scratch consumer checkout via `node dist/cli.js upgrade`.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, `pnpm bkit:test:awake`, `pnpm test:harvest`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `node dist/cli.js stats` in the repository root and inspect `.bkit/stats.md` to confirm `### Failed runs`, `### Build time split`, and `### Tests lock & concurrency` render cleanly alongside existing pre-split historical rows.
- [ ] **Step 2:** In a temporary consumer directory containing a copy of `v6.2.0`'s `scripts/ci/bkit-machine-lock.sh`, run `node /path/to/dist/cli.js upgrade --dry-run` followed by `node /path/to/dist/cli.js upgrade` and verify `scripts/ci/bkit-machine-lock.sh` updates to the new template with `wait_ms=` support.
