# Brief: group 3 — Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync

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
- Group 3: Lock-wait status-file timings, workflow test-span emitters, machine-lock migration, and docs/dist sync — this group
  - TASK 7: Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus` — open
  - TASK 8: Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups — open
  - TASK 9: Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md` — open
  - TASK 10: Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md` — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Write `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` to `LOCAL_STACK_LOCK_STATUS_FILE` in `bkit-machine-lock.sh`, and parse them in `readLockStatus`
  - **READ:** `§ Shell Injection` in `docs/security.md`: safe argv handling in shell and subprocess wrappers
  - **READ:** `§ Test data` in `docs/testing.md`: use actual waiter/holder or command-entry signals for timing assertions rather than process-start order
  - **READ:** `§ Test data` in `docs/testing.md`: before any Group 3 tests run, the test writer prepares `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` as test data. Recover the exact release bytes using `git show v6.2.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve the output byte for byte, and verify SHA256 `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; do not copy the current working-tree template as this release fixture
  - **READ:** `§ Test data` in `docs/testing.md`: in the same test-writing step, prepare `tests/fixtures/machine-lock/machine-lock-6.3.0.sh` as test data. Recover the distinct release bytes using `git show v6.3.0:.bkit/templates/scripts/ci/bkit-machine-lock.sh`, preserve the output byte for byte, and verify SHA256 `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`; verify that the pre-change template and adopted repo copy match this released baseline before adding timing output
  - **UPDATE:** `_lsl_run_write_status` in `.bkit/templates/scripts/ci/bkit-machine-lock.sh`: record monotonic millisecond timestamps (`Time::HiRes::clock_gettime(CLOCK_MONOTONIC)`) guarded by `[ -x /usr/bin/perl ]` (defaulting `0` when `/usr/bin/perl` is unavailable so the missing-Perl refusal case still exits 73 cleanly) across `take_local_stack_lock` and command execution, hoist `_LOCAL_STACK_LOCK_SLOTS` (defaulted with `${_LOCAL_STACK_LOCK_SLOTS:-1}` for `bash -eu` source callers), keep deferred `TERM`/`INT`/`HUP` trap handling intact, and write `lock=<name>`, `outcome=<acquired|gave-up|refused|held-too-long>`, `holder=<note>` (empty `holder=` on `acquired` runs), `wait_ms=<ms>`, `held_ms=<ms>`, and `slots=<N>` atomically across both `acquired` exit paths (the deferred-trap cleanup and normal owned-lock release, gated on actually holding a lock so `CI=true` and reused-parent paths skip `outcome=acquired` emission) as well as exits `75`, `73`, and `124`
  - **UPDATE:** `_lsl_run_write_status` in `scripts/ci/bkit-machine-lock.sh`: keep the repository's adopted copy byte-identical to `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (`dogfood-templates.test.ts:399`)
  - **UPDATE:** `readLockStatus` in `.bkit/core/engine/commands/lib.ts`: parse optional non-negative integer `waitMs`, `heldMs`, and positive integer `slots` fields onto `LockStatus` while omitting absent keys on 3-line legacy status files (`lib.test.ts:1195, 1201, 1212`) and keeping `classifyLockOutcome` returning `"gate"` for `outcome === "acquired"`
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: unit test for `readLockStatus` and `classifyLockOutcome` with `acquired`, `gave-up`, `refused`, `held-too-long`, and legacy 3-line files
  - **UPDATE:** `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts`: change all three `expect(lines).toHaveLength(3)` assertions to `toHaveLength(6)` for give-up (line 1237), refusal (line 1256), and hold-limit stop (line 2403). Update the content assertions, including `holder=lone gate` and `holder=old awake gate`, and acquired-status cases, preserving nested-lock isolation by asserting outer `lock=tests` / `outcome=acquired` is not overwritten by the inner `other` lock; add integration assertions verifying `wait_ms`, `held_ms`, and `slots` across `acquired`, `gave-up` (exit 75), `refused` (exit 73), and `held-too-long` (exit 124) using actual waiter/holder or command-entry signals without tight millisecond thresholds, while preserving unset-state defaults, named-lock identity, partial FIFO replies, cancellation ownership, and process-group cleanup
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the two release fixtures match their tagged SHA256 values (`v6.2.0`: `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0`: `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`), both `bkit-machine-lock.sh` copies are byte-identical and write `outcome`, `wait_ms`, `held_ms`, and `slots` on owned-lock releases and the gave-up, refused, and held-too-long outcomes. CI bypass and reuse of a parent lock emit no acquired record. `readLockStatus` parses them cleanly without breaking legacy 3-line files, and `lib.test.ts` and `machine-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate` fails on `readLockStatus` dropping `waitMs`, `heldMs`, and `slots`
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs` fails on acquired runs writing no status file and gave-up, refused, and held-too-long status files omitting `wait_ms=`

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Emit `test-span` timing rows and enrich `test-run` rows across workflow test and push commands, including exit-75 lock-wait give-ups
  - **READ:** `§ Test reports` in `docs/testing.md`: `bkit:test:file` and `bkit:gate:*` runner boundaries
  - **READ:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: confirm `forwardStatusTo` already forwards `LOCAL_STACK_LOCK_STATUS_FILE` to `branches.ts` and keep `runPushGate` read-only on the working tree so `runWithReceipt` (`cleanHead`), `checkLanding`, and `gateMerged` never see a dirtied `status.jsonl`
  - **UPDATE:** `underTestsLock` in `.bkit/core/engine/commands/workflow/junit.ts`: importing only `../lib.js` and `../../ledgers/status.js`, capture `startedAt`, `endedAt`, `durationMs`, `lockWaitMs`, and `slots` on `LockedRun` and lock-free `runTestFile`, and export `appendTestSpan` writing a `type: "test-span"` mark row (`workflow`, `step`, `at`, `startedAt`, `endedAt`, `testMs`, `lockWaitMs`, `outcome`, `slots`) unconditionally when given an explicit `--file` (`status`) + `workflow` (matching `appendTestRun`), while implicit callers without `--file` (`tests changed`, `tests base`, `branches push`, implicit `tests run`) resolve via `resolveActiveRun` and no-op when no `IN_PROGRESS` run exists
  - **UPDATE:** `appendTestRun` in `.bkit/core/engine/commands/workflow/tests.ts`: add `startedAt`, `durationMs`, `lockWaitMs`, and `slots` to completed local `test-run` rows, and emit `test-span` rows from `tests run` (including exit-81 lock-wait give-ups while still writing no `test-run` row on lock-wait), `tests red`, and `tests green` (keeping `tests red` and `tests green` lock-free with `lockWaitMs: 0`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: emit `test-span` timing rows (including exit-81 lock-wait give-ups) when an active workflow run exists
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: emit `test-span` timing rows (`lockWaitMs: 0`) against the active feature worktree `top` (never the throwaway base checkout `tmp`) after `runTestFile` executes
  - **UPDATE:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: emit a single `test-span` timing row (`testMs = status.heldMs ?? 0`, `lockWaitMs = status.waitMs ?? 0`) when `status !== null` and an active workflow run exists, emitting nothing on lockless pushes (`status === null`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: update line `154` for `LockedRun` timing fields and add unit test verifying `appendTestSpan` is a silent no-op outside any `IN_PROGRESS` workflow run
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: update line `305` so exit-81 `tests run --file` asserts zero `test-run` rows plus one `gave-up` `test-span` row, and add integration tests verifying `test-span` and `test-run` rows across `tests run` (exit-81 give-up and acquired retry), `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` (confirming push receipts stay valid)
  - **DEPENDS ON:** 5, 7
  - **DONE WHEN:** every workflow test and push execution (`tests run`, `tests changed`, `tests red`, `tests green`, `tests base`, `branches push`) appends `test-span` start/end/wait rows — including exit-75 give-ups — without dirtying `runPushGate` receipts or circular imports (`pnpm build && node dist/cli.js help`), and `junit.test.ts` and `tests-lock.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists` fails on `appendTestSpan` missing or writing rows outside an active workflow run
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry` fails on exit-81 `bkit tests run` writing no `test-span` row to `status.jsonl`
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` fails on `tests changed`, `tests red`, `tests green`, `tests base`, and `branches push` leaving zero `test-span` rows in `status.jsonl`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Ship the idempotent `bkit-machine-lock.sh` upgrade migration in `core.ts` and register it in `docs/migrations.md`
  - **READ:** `§ Migrations` in `docs/migrations.md`: idempotency, dry-run writeset parity, old-shape test, and release-range registration
  - **READ:** `§ Test data` in `docs/testing.md`: use both tag-derived fixtures prepared by the Group 3 test writer before the group’s first test run. Retain older-release migration cases, byte-preservation checks, dry-run parity, and no-write second-run assertions
  - **UPDATE:** `migrateMachineLockCopy` in `.bkit/core/engine/install/modules/core.ts`: add both distinct shipped SHA256 values (`v6.2.0`: `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0`: `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) to `SHIPPED_MACHINE_LOCK_HASHES` so only exact-byte unedited `6.1.0`–`6.3.0` copies are replaced with the current template (`unhashed` write, dry-run identical). Preserve consumer-edited copies and warn when they lack `wait_ms=`, naming `.bkit/templates/scripts/ci/bkit-machine-lock.sh` to merge by hand and explaining that lock-wait and held-time durations stay 0 until merged. This is the already-approved named-script migration; no other migration joins the work
  - **UPDATE:** `§ Migrations` in `docs/migrations.md`: add the `Machine-lock copies without wait and hold times` row naming `migrateMachineLockCopy`, `SHIPPED_MACHINE_LOCK_HASHES`, `6.1.0-6.3.0`, and `core.integration.test.ts`, with both distinct tagged baselines and the exact-byte replacement rule
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: retain the existing v6.1.1 replacement case and warning tests. Add the two proposed cases below, each parameterized over v6.2.0 and v6.3.0. For each untouched fixture, dry-run must report `{ path: lock, action: "update", unhashed: true }` and preserve the old bytes. The first real upgrade must report the same update and write the new timing template. The second must report no lock-script write. For each edited fixture without `wait_ms=`, assert byte-for-byte preservation and the warning's named manual action. Verify each fixture's digest independently of the mutable current template
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `bkit install` / `bkit upgrade` replaces only exact-byte unedited `6.1.0`–`6.3.0` `bkit-machine-lock.sh` copies idempotently (with matching dry-run writeset), the first real upgrade reports a lock-script update for each tagged baseline, including v6.3.0, edited variants remain byte-identical and warn to merge the named template by hand when lacking `wait_ms=`, `docs/migrations.md` documents the row, and `core.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity` fails if either untouched release lacks a reported lock-script update, including when v6.3.0 matches the pre-change template and an empty writeset would otherwise pass parity
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning` fails on `migrateMachineLockCopy` overwriting an edited copy or omitting the named manual-merge action

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Update shipped reference docs, rebuild `dist/` and mirrors via `pnpm bkit:generate` plus working-tree graphify refresh, and refresh `.bkit/stats.md`
  - **READ:** `§ Repo Authoring` in `.agents/rules.md`: edit canonical `.bkit/core/*` sources, rebuild `dist/`, re-render mirrors via `bkit upgrade`, and dogfood on a scratch consumer
  - **READ:** `§ Area breakdown` in `docs/areas.md`: current responsibility map for Workflow analysis, stats and harvest
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `§ Ledgers & Writers` (adding `bkit workflows fail` to the `outcome` row while preserving `close`, `utility`, and `orchestrator` for `telemetry.test.ts:2277-2295`), `§ Shared Blocks` (`time.split`, `time.activeSpans`, `steps.total.split`, `steps.byStep[*].split`), `§ Per-Kind Fields` (`outcome`: `ending: "failed"`, `cause?`, `failedStep?`, `testsLock?`, preserving the leading `summary` column at `jsonl.md:152, 226`), and `§ Identity / Dedup` (`ending === "failed"` `time.start` identity rule)
  - **UPDATE:** `§ Machine lock` in `.bkit/core/.bkit/templates.md`: document `outcome=acquired`, `wait_ms`, `held_ms`, and `slots` in `LOCAL_STACK_LOCK_STATUS_FILE`
  - **UPDATE:** `docs/observability.md`: update `§ [bkit-telemetry] prefix` (`bkit workflows fail` best-effort `outcome` append) and `§ Harvest — every repo, every chat` (recorded `tests` / `lockWait` / `ownerWait` span exclusion from 5-minute idle gaps and failed-run `time.start` join)
  - **UPDATE:** `§ Where tests live` in `docs/testing.md`: ensure unit test conventions remain accurate with `time-split.test.ts`
  - **UPDATE:** `docs/capabilities.md`: run `pnpm bkit:generate` followed by working-tree `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (when `graphify` is installed, per `bkit-generate-graph-refresh-reads-index-not-worktree` since `bkit:graph:refresh` reads the staged index)
  - **UPDATE:** `.bkit/stats.md`: regenerate via `node dist/cli.js stats` after `dist/`, `.bkit/core/.bkit/cli.md`, and host mirrors are refreshed
  - **DEPENDS ON:** 6, 8, 9
  - **DONE WHEN:** `pnpm bkit:generate`, working-tree `bkit-graphify.sh build` + `register` + `pnpm bkit:graph:check` (when `graphify` is installed), `pnpm build && node dist/cli.js help`, `node dist/cli.js stats`, `node dist/cli.js check`, and a scratch-consumer dogfood run of `node dist/cli.js upgrade` and `node dist/cli.js stats` exit 0 with clean formatting and prose lint
  - **TEST FIRST:** n/a — pure documentation, compiled `dist/`, and generated mirror sync

<!-- bkit:task 10 end -->

### Earlier tasks this group depends on

- TASK 4 (group 2, done): Create the zero-import erasable-syntax `time-split.ts` leaf and enforce `TimeSplit` / `activeSpans` / `TestsLockBlock` validation in `telemetry.ts` — `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/engine/commands/workflow/time-split.test.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/ledgers/telemetry.test.ts`
- TASK 5 (group 2, done): Add Claude Code transcript idle reader in `run-facts.ts`, wire five-way splits into `workflows.ts`, and unify `bkit-harvest.mjs` onto `time-split.ts` and failed-outcome keys — `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `scripts/harvest/bkit-harvest.mjs`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`
- TASK 6 (group 2, done): Compute build per-kind median/p90 splits and `tests`-lock concurrency advice in `analysis.ts` and render them in `stats.ts` — `.bkit/core/engine/commands/analysis.ts`, `.bkit/core/engine/commands/stats.ts`, `.bkit/core/engine/commands/analysis.test.ts`, `.bkit/core/engine/commands/stats.test.ts`

Reuse Inventory rows left out: 3; Architecture entries left out: 3 — read them in docs/plans/202612/952-stats-split-build-plan.md § Reuse Inventory and § Architecture & Component Changes.
