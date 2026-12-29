Verdict: PASS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

PASS

- No unresolved finding, failing check, open task, accepted limitation or open deferral.

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-input-2.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-v1-draft.md`, `docs/plans/202612/logs/952-stats-split-build/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/952-stats-split-build/related-deferrals.md`, `docs/plans/202612/logs/952-stats-split-build/related-failures.md`, `docs/plans/202612/logs/952-stats-split-build/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-review-1.md`, `docs/plans/202612/logs/952-stats-split-build/plan-review-2.md`, `docs/plans/202612/logs/952-stats-split-build/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-v2-reviewed.md`, `docs/plans/202612/logs/952-stats-split-build/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/952-stats-split-build/plan-input-2.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-v1-draft.md`, `docs/plans/202612/logs/952-stats-split-build/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/952-stats-split-build/related-deferrals.md`, `docs/plans/202612/logs/952-stats-split-build/related-failures.md`, `docs/plans/202612/logs/952-stats-split-build/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-review-1.md`, `docs/plans/202612/logs/952-stats-split-build/plan-review-2.md`, `docs/plans/202612/logs/952-stats-split-build/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/952-stats-split-build/plan-v2-reviewed.md`, `docs/plans/202612/logs/952-stats-split-build/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

All six design questions from `#952` were settled by the owner on 2026-11-17, 2026-11-18, and 2026-12-01 (`952-single-issue-plan-with-three-task-groups`, `952-idle-time-from-chat-transcripts-at-close`, `966-tests-lock-outcome-by-status-file`). No unresolved questions remain.

- **Assumption:** Claude Code continues to write main-session transcripts at `<claudeDir>/projects/<project>/<session>.jsonl` and subagent transcripts at `<claudeDir>/projects/<project>/<session>/subagents/agent-*.jsonl` with ISO `timestamp` fields → if Claude Code changes its local transcript layout, the close reader finds no readable transcript and records `idle: null` (`"not measured"`) instead of silently reporting `0` idle minutes.
- **Assumption:** Consumer test gates run under `scripts/ci/bkit-machine-lock.sh run --lock tests -- <command>` so `LOCAL_STACK_LOCK_STATUS_FILE` receives `wait_ms`, `held_ms`, and `slots` → if a consumer gate runs without the machine-lock wrapper, `test-span` still records wall-clock `testMs` around the runner while `lockWaitMs` reads `0`.
- **Assumption:** `pnpm test:harvest` executes `scripts/harvest/bkit-harvest.test.mjs` directly under Node 24 (`node`, without `tsx`) → if the shared time-split module imported `.js`-mapped sibling `.ts` files or used non-erasable TypeScript syntax (`enum`, `namespace`, parameter properties), plain `node` module resolution or type stripping would fail, so `.bkit/core/engine/commands/workflow/time-split.ts` is kept a zero-import pure leaf using erasable TypeScript syntax only that Node 24's built-in TypeScript stripping, `tsx`, Vitest, and `tsc` all load natively.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #952
```
