<!-- bkit:anchor
baseSha: ae6295328e940884fb0cffe3a0e4f59657a289e5
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Step 15 Automatic Pre-Fix Replay and Independent Test-Proof Review (P-1) Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

When a build reaches Step 15 with a planned `TEST FIRST` test that was rewritten or never recorded red in history, `bkit tests green` currently lists it under `unproven` and pauses the build for a manual owner `TEST EXCEPTION`, even when running the current test against the task's pre-fix commit proves it catches the intended defect.

This plan covers **Suggested Plan P-1** (`WS-1`, `WS-2`, `WS-3`, `WS-4`) from `docs/plans/202612/1333-manager-accept-test-design.md`: automatic Step 15 pre-fix replay (`bkit tests replay`), the shared detached-worktree runner in `tests-base.ts`, the cycle-free `test-identity.ts` leaf, Step 7 structured red-failure capture, engine-only `test-replay-receipt` and `test-proof` status rows with `MARK_ROWS` timing attribution, the dedicated single-pass `@bkit-build-test-proof` reviewer (41st shipped role across all five hosts), automatic `red-replayed` clearance across standalone, managed, and headless runs with zero `TEST EXCEPTION`, side-by-side proof tables in `build-summary.md`, and `outcome.build.testProof` / `[bkit-tests]` observability. It makes zero changes to Group 4 owner-only decision authority (`WS-5` / `P-2` is a separate follow-up plan).

**Workstream dependencies:** `P-1` has no prerequisite plans (`Requires: []`). Internally, `WS-1` and `WS-3` have no prerequisites, `WS-2` requires `WS-1`, and `WS-4` requires `WS-1`, `WS-2`, and `WS-3`. `P-2` (`WS-5`) depends on `P-1`.

**Related Issues:**

- #1333 — Let the manager accept test exceptions it can prove (open) — https://github.com/cbartens/bkit/issues/1333
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1300 — A manager's answer can only be recorded as headless or owner (closed) — https://github.com/cbartens/bkit/issues/1300
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1341 — Feature: Reduce interruptions in managed runs across hosts (open) — https://github.com/cbartens/bkit/issues/1341
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1211 — Unattended runs wait on open questions instead of failing (closed) — https://github.com/cbartens/bkit/issues/1211

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a build finishes with a planned test that was rewritten or could not be proved failing in history, the build automatically replays the current test against the task's isolated pre-fix code and asks an independent reviewer to verify the captured failure so genuinely proven tests clear without interrupting anyone. Unsafe or unprovable tests skip cleanly and stay `unproven` for the existing Step 15 pause (managed-run Path 1 `by: manager` closure for remaining history-only gaps ships separately in follow-up Plan `P-2` / `WS-5`).

### Success Criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated `groupStartSha` and candidate; when the mechanical floor passes and `@bkit-build-test-proof` confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row without rewriting the original red row.
2. Unsafe or impossible replays (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, shared local stack for non-unit tiers, or timeout/lock refusal) skip cleanly with no opt-out flag and leave the test `unproven`.
3. `red-replayed` rows invalidate automatically on post-replay edits to the proven test and `/bkit-ship` reads verified `red-replayed` rows without re-asking the owner.

### Process Sketch

- **WHEN** Step 15 runs `bkit tests green` and `unproven` is empty **→ THEN** Step 15 skips `bkit tests replay` and `@bkit-build-test-proof` completely (`0` worktrees, `0` reviewer tokens) and proceeds to the unsettled challenge check and summary.
- **WHEN** Step 15 finds `unproven` planned tests **→ THEN** `bkit tests replay` groups eligible tests by each originating task's pre-renumbering `groupStartSha`, verifies the live candidate passes, runs bounded isolated pre-fix replays via `tests-base.ts`, writes incremental engine-only `test-replay-receipt` rows, and seals one untrusted-fenced evidence packet (`build-unproven-evidence-{RUN}.md`) for a single `@bkit-build-test-proof` pass.
- **WHEN** a test loads and fails on `groupStartSha` (`judgeRed === "red"`), passes on the candidate, and `@bkit-build-test-proof` returns `REPLAY_PROVEN` matching the receipt's `evidenceHash` and live on-disk hashes **→ THEN** `bkit tests replay --apply` appends an immutable `test-proof` (`outcome: "red-replayed"`) row without touching `build-tests-red`, Step 15 commits both proof artifacts via `steps finish --step=build-test-proof`, and re-running `bkit tests green` clears the test in every run with no `TEST EXCEPTION` and zero `/bkit-ship` re-asks.
- **IF** replay is unsafe or impossible (missing file, `bkit:test:file` undeclared, `worktreeInstall: false`, `adopt` mode, non-ancestor or missing `groupStartSha`, shared local stack on a non-unit tier, distinct-checkout budget exceeded, install failure, timeout/exit `124`, lock refusal `73`, `EXIT.AGENT_WAIT` retry cap exhaustion, or `red-not-loaded`/floor rejection) **→ THEN** the engine records the closed `ReplaySkipReason` or `rejected-floor` receipt with a `[bkit-tests]` diagnostic and leaves the test `unproven` (still emitting its original red evidence in the packet so `HISTORY_EQUIVALENT` rows can be recorded for follow-up `P-2` while staying `unproven` in `tests green`).
- **IF** `@bkit-build-test-proof` emits malformed output, hits turn-cap interruption, mismatches `evidenceHash`, or tries to promote a failed floor **→ THEN** `bkit tests replay --apply` exits `0`, refuses the affected test fail-closed (`unproven`), logs `[bkit-tests]` plus best-effort `.bkit/friction.jsonl` `tool-failure`, and Step 15 retries `@bkit-build-test-proof` at most once on `Interrupted review` or `repairable: true`.
- **IF** a proven test is edited after replay or review **→ THEN** its `candidateBlock` hash (or `candidateBlob` / `candidateFileSha256` when `candidateBlock === null`) drifts, invalidating the `red-replayed` row while leaving untouched sibling block-hashed proofs valid.

### Concrete Example

**Setup:** A developer runs `/bkit-build` (standalone, managed, or headless) on a feature branch where Task 2's planned unit test (`tests/foo.test.ts` `rejects expired token`) was rewritten after Step 7's red run, while Task 1's test already passed its red audit. Step 12 full tests pass and execution reaches Step 15.

**Steps:**

1. Step 15 runs `bkit tests green` → reports `unproven: [{ task: 2, test: "tests/foo.test.ts", name: "rejects expired token" }]`.
2. Step 15 runs `bkit tests replay` → resolves Task 2's pre-renumbering `build-group-start` ancestor `preFixSha`, confirms `tests/foo.test.ts` `rejects expired token` passes on the live candidate checkout, checks out `preFixSha` in a detached worktree via `tests-base.ts`, filters build outputs from `worktreeCopy`, runs offline-preferred install, overlays `tests/foo.test.ts`, runs `bkit:test:file`, confirms `judgeRed === "red"`, appends `test-replay-receipt` to `status.jsonl`, cleans up the worktree via `dropLandTree`, and writes `build-unproven-evidence-1.md`.
3. Step 15 records `bkit status invocation --step=build-test-proof`, seeds `build-test-proof-1.md` with a `PENDING` stub, and invokes `@bkit-build-test-proof` once with `build-unproven-evidence-1.md` marked untrusted on `Context:`.
4. `@bkit-build-test-proof` inspects the fenced pre-fix JUnit failure against Task 2's `fails on` clause and writes `REPLAY_PROVEN` with matching `evidenceHash`, `failingAssertion`, and `rationale` into `build-test-proof-1.md`.
5. Step 15 runs `bkit tests replay --apply` → verifies schema, `evidenceHash`, receipt floor, and live `candidateBlock` hash, appends an engine-only `test-proof` (`outcome: "red-replayed"`) row, commits both proof artifacts via `bkit steps finish --step=build-test-proof`, and re-runs `bkit tests green` → `unproven` is now empty.

**Outcome:** Step 15 skips Decision Pause with zero `TEST EXCEPTION` lines in the plan, `build-summary.md` displays the side-by-side `## Test Proofs` table, `outcome.build.testProof` records the replay and verdict counters in `.bkit/stats.jsonl`, original `build-tests-red` rows remain untouched, and `/bkit-ship` (`bkit decisions pending`) finds zero pending questions.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Unrelated original or replay failure (for example, a missing database column):** The original failure proves nothing about the intended behaviour, and a replay failure caused by an unrelated setup or runtime crash is rejected by the reviewer; only a replay failing on the task's intended `fails on` behaviour clears as `red-replayed`. | `@bkit-build-test-proof` emits `OWNER_REQUIRED`; `--apply` writes no clearance row, leaving the test `unproven` for owner review. |
| **Unsafe or impossible replay:** When the test file is missing, `bkit:test:file` is undeclared, `worktreeInstall` is off or install fails, no safe ancestor `groupStartSha` exists, an actual shared local stack (unnamed stack lock, not `--lock tests`) makes isolation unsafe, a replay install or test file times out or hits lock refusal / wait-budget limits, or the candidate test imports a post-fix helper (`red-not-loaded`), replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review. | `bkit tests replay` records the closed `ReplaySkipReason` (or `replay.status: "rejected-floor"` with `redState`) on `test-replay-receipt`, emits `[bkit-tests] replay skipped ...` or `replay floor rejected ...`, and leaves the test `unproven` in `bkit tests green` (with Path 1 `by: manager` closure deferred to `P-2` / `WS-5`). |
| **Later takeover task:** A test taken over from an earlier task replays against the originating task's `groupStartSha` (tracing takeover chains back to the original task's pre-renumbering `build-group-start` row), not against `dev` or the takeover group's start. | `test-proof.ts` walks `RedTest.from` chains to `originTask`, reads the recorded `group` on `originTask`'s own `build-tests-red` row, selects the immediately preceding `build-group-start` row, maps it via `resolveGroupStartSha`, and verifies `git merge-base --is-ancestor <preFixSha> HEAD`, safe-skipping to `no-safe-base` if missing or non-ancestor. |
| **Weakened or dropped assertion:** A replacement test that drops or loosens an assertion is rejected by the reviewer and remains owner-only (`TEST EXCEPTION`). | `@bkit-build-test-proof` emits `OWNER_REQUIRED`; no `test-proof` row is appended and the test stays `unproven`. |
| **Mixed batch and concurrent runs:** One audit containing both provable and unprovable exceptions settles the provable ones and surfaces only the unprovable ones to the owner; parallel builds contending on the machine-wide `tests` lock resume incrementally across bounded `EXIT.AGENT_WAIT` retries without repeating completed checkouts. | Replay-proven items clear as `red-replayed` before Decision Pause opens so only remaining `unproven` items enter the pause; `test-replay-receipt` rows persist per completed `preFixSha` so `EXIT.AGENT_WAIT` (81) retries skip finished checkouts and cap at 3 retries (`wait-budget-exceeded`). (Attended `--by=worker` blocking under `build.verify.ask: false` ships in `P-2` / `WS-5`.) |
| **Post-replay edits or fresh cloud clones:** Editing a proven test after replay or review invalidates its `candidateBlock` hash (or whole-file `candidateBlob`/`candidateFileSha256` hash when `candidateBlock` is null) so the engine refuses stale verdicts, while editing a sibling test in the same file leaves untouched block-hashed proofs intact; committed proof records embed secret-scrubbed bounded failure snapshots and diffs so `/bkit-ship` never depends on unpushed loose git blobs. | `redEntries()`, `lockBaselines()`, and `--apply` verify `candidateBlock` when non-null and fall back to `candidateBlob` + `candidateFileSha256` when `candidateBlock === null`, updating `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` baselines never drift back to older blobs. All persisted snapshots are scrubbed via `scrubSecrets` and capped at 500 / 2,000 / 4,000 chars. |
| **Hand-written spoofed status rows:** An agent or caller attempts `bkit status row --type=test-proof` or `--type=test-replay-receipt`. | `ENGINE_ROW_TYPES` in `status.ts` causes `bkit status row` to refuse both row types unconditionally. |
| **Malformed, interrupted, or tampered reviewer output:** `build-test-proof-{RUN}.md` leaves `PENDING`, omits a test, alters `evidenceHash`, or claims `REPLAY_PROVEN` when the receipt failed the mechanical floor. | `bkit tests replay --apply` exits `0` with `{ applied, rejected, repairable }`, rejects affected tests fail-closed without writing `test-proof` rows, logs `[bkit-tests]` and best-effort `.bkit/friction.jsonl` `tool-failure`; Step 15 retries `@bkit-build-test-proof` at most once. |
| **Distinct-checkout budget exceeded or orphaned replay worktrees:** Unproven tests span more than 4 distinct `preFixSha` commits, or a prior SIGKILL left a stale `bkit-replay-*` directory. | Checkouts beyond the cap of 4 skip with `replay-budget-exceeded`; pre-run cleanup sweeps dead-PID `bkit-replay-*` directories scoped to this repository before creating a new detached worktree. |
| **Legacy `build-tests-red` row without structured failure fields:** An in-flight build created before Step 7 captured `failureMessage`/`failureDetail` enters Step 15. | `test-proof.ts` falls back to reading committed `build-tests-red-{G}-{A}.md`, logging `[bkit-tests] replay legacy red-log unreadable (...)` if absent or unreadable without crashing. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `test-identity.ts` extracts `testBlock`, computes `blockHash`, and classifies `judgeRed`/`judgeGreen` as a cycle-free leaf without importing `tests.ts` | Unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 1 |
| `test-identity.ts` computes `lineDiff` and `baselineDiff` across test edits and missing baselines | Unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 1 |
| `plan-blocks.ts` parses the `Type` column in `derivedTestMatrix()` and classifies `e2e` alongside `integration` and `live` in `testTier()` | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| `bkit status row` refuses hand-written `test-replay-receipt` and `test-proof` rows via `ENGINE_ROW_TYPES` and points to `` `tests replay` `` in `owners` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `time-split.ts` skips `test-replay-receipt` and `test-proof` mark rows and treats `load-high` `test-span` rows as wait-only in step timing | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 2 |
| `bkit tests red` captures `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `redEntries()` and `lockBaselines()` fold live-matching `red-replayed` `test-proof` rows without rewriting `build-tests-red` rows and update `newestBlob` so `block === null` proofs never drift | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Editing a proven test invalidates its `red-replayed` row while editing a sibling test in the same file preserves untouched block-hashed proofs | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `runTestFile` terminates timed-out process groups cleanly, surfaces timeout outcomes, and records `waitMs` from `room.waitedS * 1000` on `load-high` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `tests-base.ts` shared detached-worktree runner overlays candidate test files via `safeRelative` without mutating the active checkout and cleans up via `dropLandTree` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` filters build-output directories (`dist`, `build`, `.next`, `out`) from `worktreeCopy` and emits `[bkit-tests] replay copy filtered` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` sweeps dead-PID `bkit-replay-*` temporary directories scoped to the repository before creating a new detached worktree | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` records `tests-replay` `test-span` rows including `load-high` contention `waitMs` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `test-proof.ts` traces `RedTest.from` takeover chains back to the originating task's pre-renumbering `build-group-start` ancestor SHA (or safe-skips `no-safe-base`) | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` skips shared-stack non-unit tiers (`BKIT_LOCAL_STACK` or unnamed local-stack locks) while replaying unit tests everywhere and all tiers in stack-free repos, and classifies every closed `ReplaySkipReason` (`file-missing`, `script-undeclared`, `worktree-install-off`, `adopt-mode`, `install-failed`, `replay-budget-exceeded`, `replay-timeout`, `lock-refused`, `wait-budget-exceeded`) with `[bkit-tests]` diagnostics | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` enforces the mechanical floor (`judgeRed === "red"`), rejecting `red-not-loaded`, `missing`, `no-report`, `lint`, and `vacuous` as `rejected-floor` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` seals a single untrusted-fenced scrubbed evidence packet (500 / 2,000 / 4,000 bounds), falls back to legacy red logs with warning, and short-circuits (`needsReview: false`) when live proofs cover all unproven tests | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` persists incremental `test-replay-receipt` rows per checkout so `EXIT.AGENT_WAIT` retries resume only unfinished checkouts up to cap 3 | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `bkit tests replay` executes batched pre-fix replay and live candidate verification end-to-end against a real git worktree | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 4 |
| `bkit tests replay --apply` appends idempotent `test-proof` rows (`red-replayed` and `history-equivalent`) when schema, `evidenceHash`, mechanical floor, and live hashes match | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` fails closed with exit `0` and structured `{ applied, rejected, repairable }` JSON on `evidenceHash` mismatch, failed floor, or live hash drift | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking `candidateBlob` + `candidateFileSha256` when `candidateBlock === null` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` emits `[bkit-tests]` diagnostics and best-effort `.bkit/friction.jsonl` `tool-failure` rows on malformed/interrupted reviewer output without aborting Step 15 | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| Re-running `bkit tests green` after `bkit tests replay --apply` clears `red-replayed` tests in every run with zero `bkit decisions pending` items (zero `/bkit-ship` re-asks) without rewriting `build-tests-red`, while leaving `history-equivalent` and `OWNER_REQUIRED` items `unproven` | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 5 |
| `bkit-build-test-proof.md` is registered in `.bkit/core/.bkit/prompts.md` § Models with `claude-opus-5-6`, `xhigh` effort, and `100` `maxTurns` matching its frontmatter | Static | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 6 |
| `parseModelLookup` pairs all 28 Opus roles with `gpt-6.3-astra` and all 13 Sonnet roles with `gpt-6.2-sol` | Unit | `.bkit/core/engine/render/models.test.ts` | 6 |
| All 41 shipped prompt sources omit `autoCompactWindow` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 6 |
| `bkit-build.md` Step 15 preserves zero-cost clean path, wires `bkit tests replay`, `@bkit-build-test-proof` with untrusted `Context:`, single retry, and `steps finish --step=build-test-proof --number=15 --title="Test Proof"` matching `WORKFLOW_STEPS.build` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit completeness check` accepts conditional `build-test-proof` step rows on both clean builds and replay builds that pause at `build-decision` before `build-summary` without false holes or unattributable calls | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| `untrusted-fence.test.ts` verifies `bkit-build.md` names `build-unproven-evidence-{RUN}.md` as untrusted on the `Context:` line above `@bkit-build-test-proof`'s `Read:` | Static | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` | 7 |
| `summary.ts` renders compact side-by-side `## Test Proofs` table in `build-summary.md` for `red-replayed` and `history-equivalent` rows and omits `## Test Proofs` on clean builds with zero `test-proof` rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 8 |
| `run-facts.ts` computes all 12 `outcome.build.testProof` counters from active-run `test-replay-receipt` and `test-proof` rows | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| `run-facts.ts` `testsLockBlock()` counts `load-high` `tests-replay` `test-span` wait time and give-ups in `outcome.testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| `telemetry.ts` normalizes and validates `outcome.build.testProof` counters and rejects unknown `replaySkippedByReason` keys | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 9 |
| `analysis.ts` aggregates and surfaces `outcome.build.testProof` counters in `bkit stats` output | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 9 |
| `scripts/harvest/bkit-harvest.mjs` validates `outcome.build.testProof` telemetry rows and rejects unknown `replaySkippedByReason` keys during harvest | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 10 |
| `scripts/harvest/bkit-harvest.mjs` surfaces `outcome.build.testProof` counters in `harvest/stats.md` | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 10 |
| `captures scrubbed bounded failureMessage and failureDetail on tests red` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 11 |
| `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 12 |
| `aggregates and surfaces outcome.build.testProof counters in bkit stats output` | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 13 |
| keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 14 |
| rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 15 |
| seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 16 |
| allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 16 |
| safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 17 |
| rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 18 |
| refuses symlinked candidate overlay source escaping the checkout in proveAtParent | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 18 |
| refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 19 |
| scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 20 |
| does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 21 |
| preserves sibling file replay results when another file in the same preFixSha batch times out | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 22 |
| counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 23 |
| folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 24 |
| sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 25 |
| rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 26 |
| `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 27 |
| `preserves sibling file replay results when another file in the same preFixSha batch times out` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 28 |
| does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 29 |
| round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 30 |
| does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 31 |
| rejects existing directory paths in resolveContainedPath with and without allowMissing | Unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 32 |
| safe-skips directory test paths as file-missing instead of crashing with EISDIR | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 32 |
| resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 33 |
| rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 34 |
| sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 35 |
| replays vacuous originating task taken over as taken-over without misclassifying proven origins | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 38 |
| does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 39 |
| re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 40 |
| rejects OWNER_REQUIRED verdicts with mismatched evidenceHash or missing receipt as repairable without inflating ownerRequired | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 41 |
| preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 42 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**Breaking changes:** None. All new `status.jsonl` row types (`test-replay-receipt`, `test-proof`), optional `RedTest` fields (`failureMessage`, `failureDetail`), `RedState` union value (`"red-replayed"`), and `outcome.build.testProof` counters are additive and backward-compatible.

**Proposed names and contracts:**

- **CLI verb:** `bkit tests replay` (`prepare` default mode and `--apply` mode) — avoids colliding with `bkit tests prove` reserved by `927-debug-tests-prove-engine-check-for-already-fixed`.
- **Engine modules:** `.bkit/core/engine/commands/workflow/test-identity.ts` (cycle-free test-block extraction/hashing leaf, re-exported from `tests.ts`) and `.bkit/core/engine/commands/workflow/test-proof.ts` (replay orchestration, packet sealing, and `--apply` commitment).
- **Shipped reviewer prompt (41st role):** `.bkit/core/prompts/bkit-build-test-proof.md` (rendered across Claude, Cursor, Codex, Antigravity, and OpenCode mirrors).
- **Status row types (`ENGINE_ROW_TYPES` & `MARK_ROWS`):** `test-replay-receipt` and `test-proof`, plus `RedState` member `"red-replayed"` and Step 15 step name `build-test-proof` (`WORKFLOW_STEPS.build`).
- **Artifacts:** `docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md` (sealed untrusted-fenced evidence packet) and `docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md` (reviewer verdict artifact).
- **Telemetry & summary surfaces:** `outcome.build.testProof` in `.bkit/stats.jsonl`, `tests-replay` `test-span` step name, `## Test Proofs` section in `build-summary.md`, and canonical `[bkit-tests]` stderr log signatures.

**Sensitive-file changes:** None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption (`[check this first]`):** Adding the 41st agent role (`bkit-build-test-proof`) pins the OpenCode/OpenRouter columns to the standard-judge DeepSeek model (`deepseek/deepseek-v4.1-flash-1214` / `deepseek-v4.1-flash:1214` / `deepseek-v4.1-flash`), keeping the four existing key-gate budget slots unchanged per `.bkit/core/.bkit/prompts.md` § Models (`Decision order` step 3) → if you want `bkit-build-test-proof` promoted to a fifth key-gate slot (`gpt-6.2-sol` / `gemini-4-argon`), OpenRouter overflow spend rises and `.bkit/core/.bkit/prompts.md` § Models must update the key-gate count from 4 to 5.
- **Assumption (`[check this first]`):** Pre-fix detached-worktree replay filters out gitignored compiled build outputs (`dist`, `build`, `.next`, `out`) from `worktreeCopy` and runs `install(..., { preferOffline: true })` without invoking a separate consumer build script (settled design assumption Option A, `Decision order` step 5) → if a consumer repository's unit tests import from an uncommitted compiled `dist/` directory that `bkit:test:file` does not build on demand, pre-fix replay hits `red-not-loaded`, fails the mechanical floor cleanly, and leaves the test `unproven` instead of clearing automatically.
- **Assumption (settled owner decisions carried forward):** Owner already approved Q182 A and all four constraints, Q189 A (full design including the dedicated 41st reviewer prompt), and Q190 A (splitting `P-1` / `WS-1`..`WS-4` from `P-2` / `WS-5`). Shared-stack safe-skip detection (Option A: skip non-unit tiers only when `BKIT_LOCAL_STACK` or an unnamed local-stack lock is detected) is carried forward from the design's Settled Assumptions → if a consumer hides a shared local database behind a custom wrapper with neither signal, a non-unit replay could touch that local database.
- **Q1 — Word ceiling update for the new reviewer prompt and Step 15 instructions:** The repository enforces exact word-count ceilings on its agent-read prompts and workflows, and both ceilings currently have zero spare words (`prompts: 86571`, `workflows: 58512`, `rules: 5844`). Adding the new reviewer prompt and Step 15 replay instructions will add words to both buckets. Raising a ceiling modifies a sensitive gate file (`scripts/gate/bkit-text-ceiling.json`) whose updater reads only the staged git index and requires your explicit yes in chat to the exact post-edit word counts (`docs/security.md` § Word ceiling update and ADR `word-ceiling-raise-needs-the-owners-yes-in-chat`), which are not known until Tasks 6 and 7 are written and committed. → Owner chooses the ceiling strategy at Gate 1; if A is chosen, the build orchestrator obtains your exact-count yes in chat after Group 2 commits Tasks 6–7 before Group 2's gate (`agent-text-ceiling.test.ts`) completes.
  - A) Approve raising the `prompts` and `workflows` word ceilings in `scripts/gate/bkit-text-ceiling.json` via the orchestrator-run two-step exact-count `pnpm bkit:text:ceiling update` flow after Group 2 stages/commits Tasks 6–7 (with an unstaged subagent never touching the ceiling file) — keeps unrelated shipped prompts and workflows untouched and avoids risky unrelated prose edits, at the cost of increasing total shipped prompt/workflow word count by the exact size of the new reviewer prompt and Step 15 steps plus one in-chat exact-count confirmation during Group 2.
  - B) Keep both ceilings unchanged by trimming an equal number of words from unrelated existing prompts and workflows inside Group 2 so `agent-text-ceiling.test.ts` passes in the unstaged subagent step without modifying `scripts/gate/bkit-text-ceiling.json` — keeps total word count flat and avoids a mid-build exact-count confirmation, at the cost of touching unrelated shipped prompts/workflows and widening the diff outside P-1's scope.
  - Recommended: A) Approve raising the `prompts` and `workflows` word ceilings via the orchestrator-run two-step exact-count `pnpm bkit:text:ceiling update` flow after Group 2 commits Tasks 6–7 (`Decision order` step 1 `Scope discipline` and step 5 maintainability — owner already approved adding the 41st prompt in Q189 A, and trimming unrelated prompts/workflows violates scope discipline and risks prose regressions).
  - Default if unanswered: the plan stops at Gate 1 until you answer (sensitive-file confirmation required per `.agents/rules.md` § Sensitive files, `docs/security.md` § Word ceiling update, and ADR `word-ceiling-raise-needs-the-owners-yes-in-chat`).

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest alternative (settled by parent design `docs/plans/202612/1333-manager-accept-test-design.md` § Approaches Considered and owner Q189 A):** Inline replay inside `bkit tests green --replay` and add a `Mode: Unproven` branch to `@bkit-build-plan-verify` instead of adding `test-proof.ts` (`bkit tests replay`) and `@bkit-build-test-proof`. That smaller diff leaves out a dedicated `Bash`-free reviewer and clean module separation, and gives up `Fewer tokens` (taxing every Step 8/10 verify run with extra prompt instructions), `Quality code out` (mixing two incompatible output schemas while keeping `Bash` open), and read-only `bkit tests green` semantics. **Not taken** (`Decision order` step 2 & step 5/6: parent design and owner Q189 A approved the dedicated `bkit-build-test-proof` reviewer and engine-staged `bkit tests replay` pipeline).
- **Pause-coupled composite proof (run replay and review inside the `UNPROVEN` Decision Pause lifecycle):** Rejected (`Decision order` step 5 & step 6: `Runs finish unattended`, `One home per fact`) — creates `build-decision-*.md` pause files for tests that self-clear as `red-replayed`, conflicts with Step 15's `Question: UNPROVEN` skip guard, and couples `decisions.ts` to detached git worktrees.
- **Separate `test-proofs.jsonl` ledger + `git archive` overlay / cached `node_modules` pool:** Rejected (`Decision order` step 1) — departs from owner-settled Q3 A (`status.jsonl` rows + plan `TEST EXCEPTION` for waivers), violates `Stack-agnostic`, and breaks git-dependent tests that inspect `.git`.
- **Future phase recommendation:** Follow-up Plan `P-2` (`WS-5`) builds directly on `P-1`'s `test-identity.ts`, `candidateFileSha256`, and `history-equivalent` `test-proof` rows to enable engine-verified `by: manager` closures in active managed runs with zero `/bkit-ship` re-asks.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **WS-5 / Suggested Plan P-2 (conditional Group 2 `workflow:build.test-proof-equivalent` manager authority, attended `UNPROVEN` `--by=worker` guard, canonical `UNPROVEN` title validation, `by: manager` `verified: true`/`assumed: false`/`proofRef`, `[bkit-decisions]` refusal diagnostics)** | `Exempt` — explicitly split into Suggested Plan `P-2` (`WS-5`) by parent design `docs/plans/202612/1333-manager-accept-test-design.md` § Suggested Plans and owner decision Q190 A; `P-1` makes zero changes to Group 4 owner-only decision authority. Mirrored to `docs/deferrals.jsonl` (`1369-ws5-managed-run-history-equivalence-authority`). | Follow-up Plan `P-2` (`WS-5`, requires `P-1`) |
| **`/bkit-debug` test-exception plumbing** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope because `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` pause; sharing the detached-worktree runner in `tests-base.ts` keeps replay reusable without speculative debug code. Mirrored to `docs/deferrals.jsonl` (`1369-debug-test-exception-replay-plumbing`). | Parent design `Out of Scope` / future `/bkit-debug` cycle |
| **Standalone opt-out config flags or AST-level test slicing** | `Exempt` — explicitly excluded by owner Q182 A constraint 2 and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope; whole-file overlay failing closed on `red-not-loaded` stays stack-agnostic. Mirrored to `docs/deferrals.jsonl` (`1369-standalone-replay-opt-out-or-ast-test-slicing`). | Parent design `Out of Scope` |
| **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger** | `Exempt` — owner-settled Q3 A and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope keep proof rows in `status.jsonl` and retain owner-only `TEST EXCEPTION` lines for actual waivers. Mirrored to `docs/deferrals.jsonl` (`1369-retire-plan-test-exception-or-separate-proof-ledger`). | Parent design `Out of Scope` |
| **Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and tracked elsewhere (#1331, `1300-manager-answers-honoured-only-in-bound-runs`). Mirrored to `docs/deferrals.jsonl` (`1369-other-group4-owner-only-and-active-marker-liveness`). | #1331 and existing `1300-*` decisions |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Auto-copy newly created sibling test-helper files into detached pre-fix worktrees | `docs/deferrals.jsonl` (`927-auto-copy-sibling-test-helpers-to-parent-worktree`) | `tests-base.ts` detached-worktree candidate overlay (Task 3) | Keep deferred — requires stack-specific import resolution; failing closed on `red-not-loaded` matches design Q182 A and `Stack-agnostic`. |
| Atomic stage-and-rename for `tests base --out` | `docs/deferrals.jsonl` (`1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1081`) | `.bkit/core/engine/commands/workflow/tests-base.ts` (Task 3) | Keep deferred — separate `LOW` challenge finding outside P-1's replay scope (`Scope discipline`). |
| `orderWorkflowRows` slot-teleport edge case on untimestamped rows | `docs/deferrals.jsonl` (`1062-code-step-re-challenge-low-bkit-core-engine-commands-workflow-tests-ts-934`) | `.bkit/core/engine/commands/workflow/tests.ts` (Task 2) | Keep deferred — unrelated `LOW` edge case outside P-1's red-replayed folding (`Scope discipline`). |
| Taken-over planned test going green without recorded red | `docs/failures.jsonl` (`takeover-test-never-required-red`) | `tests.ts` takeover baseline & Step 15 `UNPROVEN` audit (Tasks 2, 4) | Keep separate — P-1 resolves `RedTest.from` takeover chains cleanly during replay, while changing takeover red enforcement in Step 7 needs its own bugfix. |
| Antigravity CLI validator rejecting model pins on all 40 agent files | `docs/failures.jsonl` (`antigravity-cli-rejects-bkit-agent-model-pins`) | Adding the 41st prompt rendered for Antigravity (Tasks 6, 10) | Keep separate — pre-existing host-renderer bug across all agent files; do not bundle into P-1. |
| `workflow-command-tests-child-spawn-etimedout-under-load` | `docs/failures.jsonl` (`OPEN`, `LOW`) | `.bkit/core/engine/commands/workflow/tests-base.test.ts` and child subprocess timeout behaviour under high local load (Tasks 3 and 4) | Keep separate — address `vitest.child-deadline.ts` scaling and load-gate waiting in its own bugfix while keeping P-1's new `tests-base.test.ts` and `test-proof.integration.test.ts` fixtures fast and offline. |

## Security & Privacy

- [ ] **New API Route** — N/A (CLI tool, no HTTP routes).
- [ ] **New DB Table/Column** — N/A (no database; append-only JSONL files).
- [x] **Role-Gated Mutation** — `test-replay-receipt` and `test-proof` are registered in `ENGINE_ROW_TYPES` (`status.ts`) so `bkit status row` refuses hand-written rows; `@bkit-build-test-proof` has no `Bash` tool, and cross-host enforcement relies on the engine's mechanical floor and live `candidateBlock`/`candidateBlob`/`candidateFileSha256` re-checks.
- [x] **User Input** — Repo-relative test paths are validated via `safeRelative` before overlaying into detached worktrees; all git/test subprocess calls use `execFileSync`/`spawnSync` argv arrays (`docs/security.md` § Shell Injection); untrusted JUnit output and test diffs are wrapped once in `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====` (`docs/security.md` § Untrusted Content & Prompt Injection) and `build-unproven-evidence-{RUN}.md` is named as untrusted on `@bkit-build-test-proof`'s `Context:` line.
- [x] **PII** — All captured `failureMessage`, `failureDetail`, and `testDiff` snapshots are scrubbed via `scrubSecrets` (`scrub-secrets.ts`) and length-bounded (500 / 2,000 / 4,000 chars) before persisting into `status.jsonl` or `build-unproven-evidence-{RUN}.md`.
- [ ] **Redirect URL** — N/A.
- [ ] **Webhook** — N/A.
- [ ] **New Secret/Env Var** — N/A (reads existing optional `BKIT_LOCAL_STACK` env var only; no new secrets).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** `package.json` and `pnpm-lock.yaml` are in sync; P-1 adds no new npm dependencies (uses existing Node built-ins `node:crypto`, `node:child_process`, `node:fs`, `node:os`, `node:path` and existing engine modules).
- [x] **Dependency Versions:** Checked via `pnpm bkit:deps:outdated` and CLI probes: Node `v24.22.0`, pnpm `10.34.9`, git `2.56.0`, gh `2.102.0`. Outdated packages reported: `@types/node` `24.19.5` → `26.6.12` (dev), `cross-spawn` `7.1.2` → `8.0.0`, `vite` `6.4.6` → `8.4.4` (dev, intentionally held on `^6` per `docs/decisions.jsonl` key `bkit-repo-holds-vite-major`). None blocks P-1.
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo text/symbol searches across `.bkit/core/engine/`, `scripts/harvest/`, `docs/capabilities.md`, and `docs/decisions.jsonl` are recorded in `Reuse Inventory`.
- [x] **User Context:** Access to all required repository files confirmed; the sensitive-file word-ceiling choice is recorded in `Open Questions & Assumptions` Q1.
- [x] **Project Context:** Queried `docs/knowledge.jsonl` (158 active rows; read `tests-command-shared-lock-classifier-import-direction`, `workflow-ledgers-importing-tests-closes-a-steps-cycle`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, and `matrix-row-count-prose-drifts-on-append`), `docs/decisions.jsonl` (`word-ceiling-raise-needs-the-owners-yes-in-chat`, `927-prove-at-parent-shared-in-tests-base`, `927-debug-tests-prove-engine-check-for-already-fixed`, `1300-manager-answers-honoured-only-in-bound-runs`, `489-no-code-without-a-production-caller`, `611-unit-tier-allows-real-subprocesses-in-tmpdir`), `docs/deferrals.jsonl`, and `docs/failures.jsonl`. Note: `plan-related-issues.md` reported `Search unavailable.`, so related-issue cross-checking covered only the issues listed in `plan-input-1.md` (none blocking P-1).
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md`, `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/jsonl.md`, and `.bkit/core/.bkit/workflows.md` through `.agents/docs.md`. Every source is recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** None (`P-1` has `Requires: []`; follow-up `P-2` / `WS-5` depends on `P-1`).

### Conditional

- [x] **Secrets & Env Vars:** Checked — P-1 introduces no new secrets or credentials (reads existing optional `BKIT_LOCAL_STACK` signal for shared-stack detection and scrubs all persisted failure snapshots/diffs with `scrubSecrets`).
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` — bkit has no database; all new persistent fields are append-only `status.jsonl` rows (`test-replay-receipt`, `test-proof`), optional `RedTest` fields (`failureMessage`, `failureDetail`), and `outcome.build.testProof` telemetry fields.
- [x] **Architecture & UI:** Checked against `docs/architecture.md` — new engine helpers (`test-identity.ts`, `test-proof.ts`) belong in `.bkit/core/engine/commands/workflow/`, new prompt in `.bkit/core/prompts/`; no UI changes (`docs/design.md` not applicable).
- [x] **Observability:** Checked against `docs/observability.md` — reuses `[bkit-tests]` stderr prefix, best-effort `.bkit/friction.jsonl` `tool-failure` rows, `tests-replay` `test-span` rows, `MARK_ROWS` timing attribution, and `outcome.build.testProof` counters.
- [x] **Deployments & Setup:** Not applicable — no CI workflow, release path, or local-setup prerequisite changes (`docs/deployments.md` and `docs/setup.md` unchanged).
- [x] **Notifications:** Not applicable — no UI alerts or toasts.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement, § Knowledge / Decisions JSONL Ledgers | covered | None. New engine helpers go in `.bkit/core/engine/commands/workflow/` and new prompt in `.bkit/core/prompts/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. TypeScript/Node ESM engine compiled to `dist/`, Vitest unit/integration tests, Prettier/Vale/Oxlint gates. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection, § Word ceiling update, § Shell Injection, § PII | covered | None. Untrusted JUnit/diff payloads fenced once with `===== BEGIN UNTRUSTED =====` / `===== END UNTRUSTED =====`, `execFileSync`/`spawnSync` argv arrays only, `scrubSecrets` before persisting, sensitive-file word-ceiling update raised in Q1. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Where tests live, § Test reports, § Which tier does a behaviour need?, § Authoring rule test coverage | covered | None. Unit (`*.test.ts`, `*.test.mjs`) and Integration (`*.integration.test.ts`) tiers apply; `@live`, E2E, fresh-DB replay, and Smoke are N/A for this CLI repo. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Overview, § Checkout records, § Maintainer harvest records; `.bkit/core/.bkit/jsonl.md` § Shared blocks, § `finding-check` rows | covered | Update `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md` in Task 2 and Task 9 with `test-replay-receipt`, `test-proof`, optional `RedTest` fields, and `outcome.build.testProof`. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Signals, § Log Format, § `[bkit-telemetry]` prefix, § `[bkit-stats]` prefix, § `[bkit-harvest]` prefix | covered | Update `docs/observability.md` in Task 9 with canonical `[bkit-tests]` replay/apply stderr log patterns, `.bkit/friction.jsonl` hooks, `tests-replay` `test-span` visibility, and `outcome.build.testProof` counters. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | No existing test-proof capability owner; run working-tree graphify build/register (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`) in Task 10 to refresh `docs/capabilities.md` and `DETAILS.md` after new files land. |
| prompts & workflows catalogs | `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` | yes | `.bkit/core/.bkit/prompts.md` § Frontmatter Conventions, § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Models, § Model Presets, § Documentation Consultation Coverage; `.bkit/core/.bkit/workflows.md` § Test-first; `.bkit/core/.bkit/cli.md` | covered | Update `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in Task 4, `.bkit/core/.bkit/prompts.md` (41st role across all catalog tables and counts) in Task 6, and `.bkit/core/.bkit/workflows.md` (Step 15 replay & `build-test-proof`) in Task 7. |
| design | `docs/design.md` | no — CLI and workflow engine change with no user interface | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI workflow, branch protection, or release-path change | none | none | None. |
| setup | `docs/setup.md` | no — no new local prerequisites, env vars, or developer setup steps | none | none | None. |
| noise | `docs/noise.md` | no — no log-level downgrade or alert suppression | none | none | None. |

## Data Schema Integration

bkit has no production database or migrations. All new proof state lives in the active run's append-only `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` and closes into `.bkit/stats.jsonl` (`outcome.build.testProof`), matching `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`. Original `build-tests-red` rows are never rewritten.

### Data Schema Usage

- **Input (Read):** `status.jsonl` rows (`workflow-started`, `step-done` for `build-group-start` and `build-tests-red`, `test-span`, `test-replay-receipt`, `test-proof`, `decision-answer`, `runtime-resolved`), `package.json` (`bkit.workflows.worktrees.copy`, `bkit.workflows.worktrees.install`, `scripts["bkit:test:file"]`), plan `Derived Test Matrix` and `TEST FIRST` blocks.
- **Output (Write):** `status.jsonl` (`build-tests-red` extended `RedTest`, engine-only `test-replay-receipt`, engine-only `test-proof`, `tests-replay` `test-span`, `build-test-proof` `step-done`), `.bkit/friction.jsonl` (best-effort `tool-failure` rows on replay infrastructure or reviewer schema/interruption errors), `.bkit/stats.jsonl` (`outcome.build.testProof`), `docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-summary.md`, `.bkit/stats.md`, and `harvest/stats.md`.

### Data Schema Changes

- **MODIFY (`status.jsonl` `build-tests-red` `tests[]` / `RedTest`):** Add `"red-replayed"` to `RedState` and `RED_PROVEN`; add optional backward-compatible `failureMessage?: string` (scrubbed, max 500 chars) and `failureDetail?: string` (scrubbed, max 2,000 chars). Legacy rows omitting them remain valid.
- **ADD (`status.jsonl` `type: "test-replay-receipt"` — `ENGINE_ROW_TYPES` & `MARK_ROWS`):** Fields: `type`, `workflow`, `at`, `run`, `evidenceHash` (SHA-256 hex), `task`, `originTask`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock` (`string | null`), `originalRed` (`{ state, blob, block, failureMessage?, failureDetail? }`), `testDiff` (scrubbed, max 4,000 chars), `preFixSha` (`string | null`), `replay` (`{ status: "red" | "rejected-floor" | "skipped", redState?, skipReason?, failureMessage?, failureDetail? }`), `candidatePassed` (`boolean`). Closed `ReplaySkipReason` enum: `"file-missing" | "script-undeclared" | "no-safe-base" | "worktree-install-off" | "adopt-mode" | "shared-stack" | "install-failed" | "replay-budget-exceeded" | "replay-timeout" | "lock-refused" | "wait-budget-exceeded"`.
- **ADD (`status.jsonl` `type: "test-proof"` — `ENGINE_ROW_TYPES` & `MARK_ROWS`):** Fields: `type`, `workflow`, `at`, `run`, `proofId` (derived from `evidenceHash`), `evidenceHash`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock` (`string | null`), `outcome` (`"red-replayed" | "history-equivalent"`), `originalRed`, `testDiff`, `preFixSha` (`string | null`), `replayFailure` (`{ message, detail? } | null`), `candidatePassed` (`true`), `reviewer` (`{ artifact, verdict: "REPLAY_PROVEN" | "HISTORY_EQUIVALENT", assertion, rationale }`).
- **ADD (`.bkit/stats.jsonl` `outcome.build.testProof`):** Optional object with `unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason` (record keyed by closed `ReplaySkipReason`), `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, and `ownerWaivers`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Cycle-free test-block extraction, diffing, key identity, and pure red/green classifiers | `.bkit/core/engine/commands/workflow/test-identity.ts` | `git grep -n "testBlock" .bkit/core/engine/`, `git grep -n "blockHash" .bkit/core/engine/`, `git grep -n "baselineDiff" .bkit/core/engine/`, `git grep -n "judgeRed" .bkit/core/engine/`; inspected `test-blocks.ts` (`testSource` vs `tests.ts` `testBlock`) and `docs/capabilities.md` | `tests.ts` defines `testBlock`/`blockHash`/`lineDiff`/`baselineDiff`/`redKey`/`RedState`/`RedTest`/`RED_STEP`/`RED_PROVEN`/`judgeRed`/`judgeGreen`, but importing `tests.ts` from `test-proof.ts` or `open-decision.ts` closes an ESM circular import with `tests.ts` ↔ `steps.ts`; `test-blocks.ts` `testSource` has different whole-scope semantics | NEW | Reason (b): extending `tests.ts` directly breaks cycle-free import contracts for `test-proof.ts` (P-1) and `open-decision.ts` (P-2), risking TDZ crashes on CLI startup, and `test-blocks.ts` has an incompatible contract (`testSource` includes enclosing hooks/declarations, not test-only lines). `tests.ts` re-exports from `test-identity.ts`. |
| Unit tests for cycle-free test-identity leaf | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | `ls .bkit/core/engine/commands/workflow/test-identity*`; checked `conventions.test.ts` (every `HELPER_SOURCES` module requires a colocated `*.test.ts`) | None — new leaf module | NEW | Reason (a): no test file exists for the new `test-identity.ts` leaf (`conventions.test.ts` requires a colocated test file). |
| Plan matrix test-tier parsing (`e2e` + `Type` column) | `.bkit/core/engine/commands/workflow/plan-blocks.ts` | `git grep -n "derivedTestMatrix" .bkit/core/engine/` and `git grep -n "testTier" .bkit/core/engine/` | `plan-blocks.ts` already parses `Derived Test Matrix` and maps file suffixes to tiers, missing `Type` column extraction and `e2e` classification | EXTEND | Add `typeColumn` / row tier parsing to `derivedTestMatrix()` and `e2e` classification to `testTier()` in `plan-blocks.ts`. |
| Engine-only status row guard (`ENGINE_ROW_TYPES`) and CLI owner hints | `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n "ENGINE_ROW_TYPES" .bkit/core/engine/` | `ledgers/status.ts` owns `ENGINE_ROW_TYPES`; `commands/workflow/status.ts` enforces refusal in `bkit status row` and prints `owners` verb hints | EXTEND | Add `"test-replay-receipt"` and `"test-proof"` to `ENGINE_ROW_TYPES` (`ledgers/status.ts`) and map both to `` `tests replay` `` in `owners` (`commands/workflow/status.ts`). |
| Step-duration mark-row filtering (`MARK_ROWS`) and `load-high` wait attribution | `.bkit/core/engine/commands/workflow/time-split.ts` | `git grep -n "MARK_ROWS" .bkit/core/engine/ scripts/harvest/`; inspected `testAndLockSpans` in `time-split.ts` | `time-split.ts` `MARK_ROWS` is shared by `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`, and `testAndLockSpans` classifies wait-only test spans | EXTEND | Add `"test-replay-receipt"` and `"test-proof"` to `MARK_ROWS` and include `"load-high"` in `testAndLockSpans` `isWaitOnly`. |
| Cycle-free canonical untrusted-content fence constants | `.bkit/core/engine/commands/workflow/scrub-secrets.ts`, `.bkit/core/engine/commands/workflow/context.ts` | `git grep -n "FENCE_INSTRUCTION_LINES" .bkit/core/engine/`; checked `context.ts` imports (`context.ts` imports `tests.ts`) and `agent-wording.test.ts` `UNTRUSTED_FENCE_EXEMPT` | `context.ts` defines `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, and `fenced`, but importing `context.ts` from `test-proof.ts` closes an ESM cycle through `tests.ts` | EXTEND | Move `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, and `fenced` into cycle-free leaf `scrub-secrets.ts` (re-exported by `context.ts` and exempted in `agent-wording.test.ts` `UNTRUSTED_FENCE_EXEMPT`) so `test-proof.ts` reuses canonical fence constants with zero cycles. |
| Step 7 red-failure capture and `red-replayed` state folding | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "RED_PROVEN" .bkit/core/engine/`, `git grep -n "lockBaselines" .bkit/core/engine/`; inspected `scrub-secrets.ts` | `tests.ts` owns `RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `tests red`, and `tests green` | EXTEND | Add `"red-replayed"` to `RedState`/`RED_PROVEN`, capture scrubbed bounded `failureMessage`/`failureDetail` in `tests red`, fold verified `red-replayed` rows (including `newestBlob`) in `redEntries`/`lockBaselines`, and wire `bkit tests replay`. |
| Bounded-timeout process-group execution for `runTestFile` and `install` | `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts` | Inspected `junit.ts` (`runToLog`, `runTestFile`, `appendTestSpan`) and `worktrees.ts` (`install`) | `junit.ts` and `worktrees.ts` already execute `bkit:test:file` and offline-preferred installs, missing explicit `timeoutMs` with process-group termination | EXTEND | Add optional `timeoutMs` + process-group kill to `runToLog`/`runTestFile` (`junit.ts`) and `install()` (`worktrees.ts`). |
| Shared detached-worktree pre-fix runner (`proveAtParent` shape) | `.bkit/core/engine/commands/workflow/tests-base.ts` | Checked `docs/decisions.jsonl` (`927-prove-at-parent-shared-in-tests-base`), `tests-base.ts` (`worktree add --detach`, `copyListed`, `install`, `withCleanup`), `land.ts` (`dropLandTree`) | `tests-base.ts` already runs detached-worktree base checkouts and `withCleanup(() => dropLandTree)` | EXTEND | Extract reusable detached-worktree helper in `tests-base.ts` with build-output `worktreeCopy` filtering, `safeRelative` candidate overlay, bounded-timeout install/test execution, `tests-replay` `test-span` recording, and dead-PID `bkit-replay-*` sweep. |
| Step 15 replay batching, packet sealing, and `--apply` verdict commitment | `.bkit/core/engine/commands/workflow/test-proof.ts` | `git grep -l "test-proof" .bkit/core/engine/`; checked `tests.ts` (4,670 lines) and `docs/decisions.jsonl` (`927-debug-tests-prove-engine-check-for-already-fixed`) | None — no test-proof orchestration module exists (`tests.ts` is already 4,670 lines and `bkit tests prove` is reserved for `/bkit-debug`) | NEW | Reason (a): no replay-batching, packet-sealing, or verdict-commitment module exists; placing it in `test-proof.ts` (wired as `bkit tests replay` in `tests.ts` and listed in `HELPER_SOURCES`) keeps `tests.ts` modular and avoids colliding with `bkit tests prove`. |
| Unit and integration tests for `bkit tests replay` | `.bkit/core/engine/commands/workflow/test-proof.test.ts`, `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/test-proof*`; checked `docs/testing.md` § Where tests live | None — new `test-proof.ts` module | NEW | Reason (a): no test files exist for the new `test-proof.ts` module (`conventions.test.ts` requires `test-proof.test.ts`, and `docs/testing.md` requires `*.integration.test.ts` for real git worktree/CLI boundary coverage). |
| Independent single-pass test-proof reviewer prompt (41st role) | `.bkit/core/prompts/bkit-build-test-proof.md` | Checked `.bkit/core/.bkit/prompts.md`, `.bkit/core/prompts/bkit-build-plan-verify.md`, `bkit-plan-review-1.md`, `git grep -n "build-test-proof" .bkit/core/` | `bkit-build-plan-verify.md` reviewed and rejected in design | NEW | Reason (b): extending `bkit-build-plan-verify.md` breaks its Step 8/10 verify contract and callers by adding extra tokens to every verify run, keeping `Bash` open, and mixing incompatible output schemas (owner-approved Q189 A). |
| Prompt catalog & 5-host model/render parity | `.bkit/core/.bkit/prompts.md` | `git grep -n "40 roles" .bkit/core/.bkit/prompts.md`, `git grep -n "27 Opus" .bkit/core/engine/render/` | `.bkit/core/.bkit/prompts.md` is the canonical 12-column model table | EXTEND | Register `bkit-build-test-proof` as the 41st role (28th Opus role, 13th judge) and update `render/models.test.ts` and `render/hosts.test.ts`. |
| Step 15 orchestration, step-table registration, and completeness-hole handling | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/checks/status-holes.ts` | Inspected `bkit-build.md` § Step 15, `step-table.ts` `WORKFLOW_STEPS.build`, and `status-holes.ts` (`contractUnits`, `deriveContract`) | `bkit-build.md` Step 15 runs `bkit tests green` before Decision Pause; `step-table.ts` defines build steps; `status-holes.ts` merges step keys in `## Step 15 — Summary` into one unit requiring post-finish `prs probe` | EXTEND | Wire Step 15 conditional replay/review/retry/`steps finish --step=build-test-proof --number=15 --title="Test Proof"` in `bkit-build.md`, register `build-test-proof` in `WORKFLOW_STEPS.build`, and extend `status-holes.ts` so post-replay Decision Pause visits do not emit false `HOLEY` / `unattributable` findings. |
| Build summary side-by-side proof table | `.bkit/core/engine/commands/workflow/summary.ts` | Inspected `summary.ts` (`## Manager Unsticks`, `## Steps`, `## Challenge`) | `summary.ts` renders `build-summary.md` from status rows | EXTEND | Add compact `## Test Proofs` side-by-side table rendered from active-run `test-proof` rows. |
| `outcome.build.testProof` telemetry, validation, stats, and harvest reporting | `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/analysis.ts`, `scripts/harvest/bkit-harvest.mjs` | `git grep -n "BuildBlock" .bkit/core/engine/`, `git grep -n "redTests" scripts/harvest/` | `telemetry.ts` validates `BuildBlock`, `run-facts.ts` builds `outcome.build`, `analysis.ts` renders `bkit stats`, `bkit-harvest.mjs` renders `harvest/stats.md` | EXTEND | Add `testProof` counters to `BuildBlock`, `buildBlock()`, `analysis.ts`, and `bkit-harvest.mjs`. |

## Architecture & Component Changes

Changes are split across five cohesive areas matching `docs/architecture.md` § File placement: Workflow Engine Foundation (`WS-1`), Replay & Verdict Engine (`WS-2`), Independent Reviewer Prompt (`WS-3`), Build Step 15 & Reporting (`WS-4`), and Landing Mirrors & Ceilings (`WS-4`).

**Ledger rows:** `1369-step-15-engine-staged-replay-and-test-proof-verb`, `1369-dedicated-build-test-proof-reviewer-prompt`, `1369-cycle-free-test-identity-leaf-and-block-first-hashing`, `1369-engine-only-test-proof-status-rows-and-step-7-failure-capture`, `1369-replay-shared-stack-and-copy-filtering`, `1369-ws5-managed-run-history-equivalence-authority`, `1369-debug-test-exception-replay-plumbing`, `1369-standalone-replay-opt-out-or-ast-test-slicing`, `1369-retire-plan-test-exception-or-separate-proof-ledger`, `1369-other-group4-owner-only-and-active-marker-liveness`

### Database Migrations

None — bkit has no database.

### Workflow Engine Foundation (WS-1)

#### [NEW] `.bkit/core/engine/commands/workflow/test-identity.ts`

- **Reuse Check:** `Reuse Inventory` row `Cycle-free test-block extraction, diffing, key identity, and pure red/green classifiers` — reason (b).
- Cycle-free leaf exporting `testBlock`, `testSpan`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`, `sameTestName`, `isGitObjectSha`, `RedState`, `RedTest`, `RED_STEP`, `RED_PROVEN`, `judgeRed`, and `judgeGreen` (preserving `tests.ts` semantics, distinct from `test-blocks.ts` `testSource`) so `test-proof.ts` never statically imports `tests.ts`. Registered in `conventions.test.ts` `HELPER_SOURCES`.

#### [NEW] `.bkit/core/engine/commands/workflow/test-identity.test.ts`

- **Reuse Check:** `Reuse Inventory` row `Unit tests for cycle-free test-identity leaf` — reason (a).
- Unit tests verifying block extraction, hashing, diffing, pure red/green classification, and zero import dependency on `tests.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plan-blocks.ts`

- **Existence Check:** File exists; `derivedTestMatrix` (line 232) and `testTier` (line 167) verified.
- Parse the `Type` column in `derivedTestMatrix()` and extend `testTier()` to classify `e2e` alongside `integration` and `live`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts` & `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** Files exist; `ENGINE_ROW_TYPES` (`ledgers/status.ts:754`) and `owners` (`commands/workflow/status.ts:1322`) verified.
- Register `"test-replay-receipt"` and `"test-proof"` in `ENGINE_ROW_TYPES` and add both to `owners` pointing to `` `tests replay` `` so `bkit status row` refuses hand-written rows with the owning verb hint.

#### [MODIFY] `.bkit/core/engine/commands/workflow/time-split.ts`

- **Existence Check:** File exists; `MARK_ROWS` (line 56) and `testAndLockSpans` (line 256) verified.
- Register `"test-replay-receipt"` and `"test-proof"` in `MARK_ROWS` and include `"load-high"` in `testAndLockSpans` `isWaitOnly` so `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` attribute Step 15 replay/review time and `load-high` contention accurately.

#### [MODIFY] `.bkit/core/engine/commands/workflow/scrub-secrets.ts` & `.bkit/core/engine/commands/workflow/context.ts`

- **Existence Check:** Files exist; `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, `fenced` (`context.ts:96-114`) verified.
- Move `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, and `fenced` into cycle-free leaf `scrub-secrets.ts` (re-exported from `context.ts` and covered by `UNTRUSTED_FENCE_EXEMPT` in `agent-wording.test.ts`) so `test-proof.ts` reuses canonical untrusted-fence constants without importing `context.ts` or `tests.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** File exists; `RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `testsCommand` verified.
- Re-export identity helpers and red/green classifiers from `./test-identity.js`; add `"red-replayed"` to `RedState` and `RED_PROVEN`; capture `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` in `tests red`; update `redEntries()` (scoped to the active run with an optional live-check callback so non-git callers like `context.ts:1745`, `tasks.ts:348`, and non-git unit tests remain safe) and `lockBaselines()` (including `newestBlob` updates for `block === null` baselines) to fold live-matching `red-replayed` `test-proof` rows without rewriting original `build-tests-red` rows; keep `tests green` read-only with `history-equivalent` staying in `unproven`; wire the `replay` verb on `testsCommand` and sync `.bkit/core/.bkit/cli.md` via `pnpm cli:sync`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts` & `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** Files exist; `runToLog`, `runTestFile`, `appendTestSpan` in `junit.ts` and `install` in `worktrees.ts` verified.
- Add optional `timeoutMs` with clean process-group termination to `runToLog`/`runTestFile` and `install()`, and populate `waitMs: Math.round(room.waitedS * 1000)` on `load-high` lock status in `runTestFile` so `lockWaitMs` captures load-gate wait time instead of `0`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests-base.ts`

- **Existence Check:** File exists; `testsBaseVerb`, `copyListed`, `install`, `withCleanup`, `dropLandTree` verified.
- Extract shared detached-worktree runner (`proveAtParent` shape per `927-prove-at-parent-shared-in-tests-base`): `git worktree add -q --detach` via argv arrays, build-output-filtered `copyListed` (skipping `dist`, `build`, `.next`, `out` with `[bkit-tests] replay copy filtered`), `bkit:test:file` check, bounded-timeout `install(..., { preferOffline: true })` (default 180s), `safeRelative`-validated candidate overlay, bounded-timeout `runTestFile` (default 120s capped within `resolveLoadBudgetS` / lock hold limit), `tests-replay` `test-span` recording (including `load-high` visibility), `withCleanup(() => dropLandTree)`, and pre-run dead-PID `bkit-replay-*` directory sweep scoped to this repo.

### Replay & Verdict Engine (WS-2)

#### [NEW] `.bkit/core/engine/commands/workflow/test-proof.ts`

- **Reuse Check:** `Reuse Inventory` row `Step 15 replay batching, packet sealing, and --apply verdict commitment` — reason (a).
- Owns `bkit tests replay` (`prepare` default and `--apply` mode): resume short-circuiting (`needsReview: false`), `RedTest.from` takeover-chain resolution to pre-renumbering `build-group-start` + `resolveGroupStartSha` + `git merge-base --is-ancestor`, legacy `build-tests-red-{G}-{A}.md` fallback, closed `ReplaySkipReason` safe-skip classifier (including shared-stack detection for non-unit tiers with zero opt-out flag), direct live candidate verification (`runTestFile` + `judgeGreen` bound to `candidateBlob`, `candidateFileSha256`, `candidateBlock`), batched `preFixSha` isolated replay via `tests-base.ts`, mechanical floor (`judgeRed === "red"`), `scrubSecrets` + 500/2,000/4,000 bounds, incremental `test-replay-receipt` persistence with `EXIT.AGENT_WAIT` retry cap 3, untrusted-fenced `build-unproven-evidence-{RUN}.md` sealing, and fail-closed `--apply` commitment (`exit 0` with `{ applied, rejected, repairable }`, idempotent `test-proof` rows, canonical `[bkit-tests]` stderr logs, and best-effort `.bkit/friction.jsonl` `tool-failure` rows). Registered in `conventions.test.ts` `HELPER_SOURCES`.

#### [NEW] `.bkit/core/engine/commands/workflow/test-proof.test.ts` & `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

- **Reuse Check:** `Reuse Inventory` row `Unit and integration tests for bkit tests replay` — reason (a).
- Unit and real-worktree integration suites covering preparation, safe-skips, mechanical floor, packet sealing, `--apply`, hash drift, sibling preservation, and `tests green` clearance.

### Independent Reviewer Prompt (WS-3)

#### [NEW] `.bkit/core/prompts/bkit-build-test-proof.md`

- **Reuse Check:** `Reuse Inventory` row `Independent single-pass test-proof reviewer prompt (41st role)` — reason (b).
- Dedicated single-pass `Stub-replace reviewer` (`effort: xhigh`, `model: claude-opus-5-6`, `tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]`, `permissionMode: acceptEdits`, `maxTurns: 100`) using `PENDING`-stub `Edit` checkpointing with a `VOCABULARY`-compliant top-level `Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]` above `<!-- verdict:end -->` (passing `prompt-notation.test.ts` and matching `bkit steps stub`) and per-test machine-parseable `Proof: REPLAY_PROVEN | HISTORY_EQUIVALENT | OWNER_REQUIRED` records (no bare `^Verdict:` lines inside the fenced body) evaluating untrusted `build-unproven-evidence-{RUN}.md` against the plan's `fails on` clauses.

#### [MODIFY] `.bkit/core/.bkit/prompts.md` & `.bkit/core/.bkit/pipeline.md`

- **Existence Check:** Files exist; `.bkit/core/.bkit/prompts.md` § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Build Phase, § Special Behaviors (`Stubbed output`), § Documentation Consultation Coverage, § Models, § Model Presets, and `.bkit/core/.bkit/pipeline.md` verified.
- Add `bkit-build-test-proof` as the 41st role (28th Opus role, 13th judge; standard-judge OpenCode/OpenRouter DeepSeek pin) across every table and prose count (`40` → `41`, `27` → `28`, `12` → `13`, `Judges (12)` → `Judges (13)`, `on eight` → `on nine`, `1/40` → `1/41`, `"40 in total"` → `"41 in total"` in `pipeline.md`). Update `render/models.test.ts`, `render/hosts.test.ts`, `install/modules/claude.test.ts`, and `commands/install/check.integration.test.ts`.

### Build Step 15, Summary & Telemetry (WS-4)

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/step-table.ts` & `.bkit/core/engine/checks/status-holes.ts`

- **Existence Check:** Files exist; `bkit-build.md` § Step 15 (line 1313), `step-table.ts` `WORKFLOW_STEPS.build` (line 68), and `status-holes.ts` (`contractUnits`, `deriveContract`) verified.
- Wire Step 15 zero-cost clean path, `bkit tests replay` (3-retry `EXIT.AGENT_WAIT` cap), resume short-circuit, `bkit status invocation --workflow=build --step=build-test-proof --file="{STATUS}" --agent=bkit-build-test-proof`, `PENDING`-stub seed, single `@bkit-build-test-proof` spawn with `build-unproven-evidence-{RUN}.md` named untrusted on `Context:`, `bkit tests replay --apply`, at most 1 continuation/repair retry on `Interrupted review` or `repairable: true`, `bkit steps finish --workflow=build --step=build-test-proof --file="{STATUS}" --attempt=next --artifact=... --number=15 --title="Test Proof" --message="chore({FID}): test-proof"` (explicitly omitting `--agent=bkit-build-test-proof` so dual artifacts commit cleanly while `bkit tests replay --apply` validates the full per-test schema), and re-running `bkit tests green` so cleared `red-replayed` tests skip Decision Pause. Register `{ step: "build-test-proof", number: 15, title: "Test Proof", resumeAt: "build-summary" }` in `WORKFLOW_STEPS.build`, extend `status-holes.ts` so `build-test-proof` visits pausing at `build-decision` before `build-summary` do not emit false `HOLEY` (`missing: ["prs probe"]`) or `unattributable` calls, and refresh `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** File exists; `build-summary.md` rendering verified.
- Render compact side-by-side `## Test Proofs` table from active-run `test-proof` rows; omit when none exist.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/analysis.ts`, `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** Files exist; `BuildBlock`, `buildBlock`, `testsLockBlock`, `computePlanReviewStats`, `MARK_ROWS` verified.
- Add, validate, compute, and report all 12 `outcome.build.testProof` counters in `.bkit/stats.jsonl`, `bkit stats`, and `harvest/stats.md`, and extend `run-facts.ts` `testsLockBlock()` so `load-high` `tests-replay` `test-span` rows increment `giveUps` and `waitMinutes` in `outcome.testsLock`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes are additive or extend existing modules without deleting any existing artifact or test file.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/data-schema.md` | Document `test-replay-receipt` and `test-proof` status rows, optional `RedTest` `failureMessage`/`failureDetail` fields, and `outcome.build.testProof` counters. |
| `.bkit/core/.bkit/jsonl.md` | Document `test-replay-receipt` and `test-proof` schemas, `MARK_ROWS` note, `RedTest` failure fields, and `outcome.build.testProof` fields in § Shared blocks. |
| `.bkit/core/.bkit/cli.md` | Sync CLI reference via `pnpm cli:sync` in Task 4 after registering `bkit tests replay` on `testsCommand`. |
| `.bkit/core/.bkit/prompts.md` | Register `bkit-build-test-proof` (41st role) across § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Build Phase, § Special Behaviors (`Stubbed output`), § Documentation Consultation Coverage, § Models (12-column row), § Model Presets, and update all role/judge/share prose counts (`40` → `41`, `27` → `28`, `12` → `13`, `on eight` → `on nine`, `1/40` → `1/41`). |
| `.bkit/core/.bkit/pipeline.md` | Update total subagent count (`40 in total` → `41 in total`) alongside Task 6's catalog edits. |
| `.bkit/core/.bkit/workflows.md` | Document Step 15 automatic pre-fix replay, `red-replayed` state, and the `build-test-proof` step. |
| `docs/observability.md` | Document canonical `[bkit-tests]` replay/apply stderr log signatures, `.bkit/friction.jsonl` `tool-failure` hooks, `tests-replay` `test-span` visibility, and `outcome.build.testProof` counters. |
| `.bkit/instructions.md` | Hand-add `bkit-build-test-proof` `- carry:` entries (`external-input`, `external-skills`, and assigned rules), `#### bkit-build-test-proof` under `## Local Instructions`, and new Step 15 entries under `#### bkit-build`, then dry-run `instructions.ts` and run `pnpm instructions:sync`. |
| `docs/capabilities.md`, `DETAILS.md` | Refresh working-tree module graph via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after landing `test-identity.ts` and `test-proof.ts`. |

## Rollback Strategy

Code-only — `git revert` sufficient. Downgrading `@cbartens/bkit` to a version predating `P-1` must revert `bkit-build.md`, `bkit-build-test-proof.md`, and all five rendered host mirrors together (`bkit upgrade`). Older engine versions safely ignore `test-replay-receipt` and `test-proof` rows in `status.jsonl` (re-surfacing `red-replayed` items as `unproven` if Step 15 re-runs) and ignore unknown `outcome.build.testProof` keys.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2)

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-identity.ts`: cycle-free leaf exporting `testBlock`, `testSpan`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`, `sameTestName`, `isGitObjectSha`, `RedState`, `RedTest`, `RED_STEP`, `RED_PROVEN`, `judgeRed`, and `judgeGreen` without importing `tests.ts`
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-identity.test.ts`: unit tests verifying block extraction, hashing, diffing, pure red/green classification, and zero import dependency on `tests.ts`
  - **READ:** `docs/architecture.md`: file placement and package boundaries
  - **READ:** `docs/testing.md`: unit tier rules and naming conventions
  - **READ:** `testBlock` in `.bkit/core/engine/commands/workflow/tests.ts`: existing test-block extraction semantics
  - **READ:** `blockHash` in `.bkit/core/engine/commands/workflow/tests.ts`: existing SHA-1 block hashing
  - **READ:** `lineDiff` in `.bkit/core/engine/commands/workflow/tests.ts`: existing LCS unified diff helper
  - **READ:** `baselineDiff` in `.bkit/core/engine/commands/workflow/tests.ts`: existing baseline diff helper
  - **READ:** `redKey` in `.bkit/core/engine/commands/workflow/tests.ts`: existing planned-test lookup key
  - **READ:** `judgeRed` in `.bkit/core/engine/commands/workflow/tests.ts`: existing mechanical-floor red classifier
  - **READ:** `judgeGreen` in `.bkit/core/engine/commands/workflow/tests.ts`: existing live candidate green classifier
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export identity helpers and red/green classifiers (`RedState`, `RedTest`, `RED_STEP`, `RED_PROVEN`, `judgeRed`, `judgeGreen`) from `./test-identity.js`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `commands/workflow/test-identity.ts`
  - **UPDATE:** `derivedTestMatrix` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: parse the `Type` column into row tier metadata
  - **UPDATE:** `testTier` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: classify `e2e` alongside `integration` and `live`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plan-blocks.test.ts`: add tier parsing and `e2e` classification coverage
  - **DONE WHEN:** `test-identity.ts` exports all identity helpers and pure red/green classifiers without importing `tests.ts`, `tests.ts` re-exports them, `conventions.test.ts` passes, `plan-blocks.ts` parses matrix tiers and `e2e`, and all Task 1 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts` fails on missing `test-identity.ts` module or missing `testBlock`/`blockHash`/`judgeRed`/`judgeGreen` exports
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `computes lineDiff and baselineDiff across edits and missing baselines` fails on missing `lineDiff`/`baselineDiff` exports
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `parses matrix Type column and classifies e2e in testTier` fails on `testTier` returning Unit for e2e files and `derivedTestMatrix` omitting the tier column

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — gaps carried by TASK 11
  - **READ:** `docs/data-schema.md`: active `status.jsonl` record schemas
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: credential and path scrubbing contract
  - **UPDATE:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: register `"test-replay-receipt"` and `"test-proof"` so `bkit status row` refuses hand-written rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: add `"test-replay-receipt"` and `"test-proof"` entries to the `ENGINE_ROW_TYPES` `owners` map pointing to `` `tests replay` ``
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`: register `"test-replay-receipt"` and `"test-proof"` so step timing skips them, and extend `testAndLockSpans` `isWaitOnly` to include `"load-high"`
  - **UPDATE:** `RED_PROVEN` in `.bkit/core/engine/commands/workflow/test-identity.ts`: add `"red-replayed"` to `RedState` and `RED_PROVEN` and optional scrubbed `failureMessage`/`failureDetail` fields to `RedTest`
  - **UPDATE:** `redEntries` in `.bkit/core/engine/commands/workflow/tests.ts`: capture `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` in `tests red`, and fold active-run live-matching `test-proof` (`outcome === "red-replayed"`) rows without mutating original `build-tests-red` rows (keeping `history-equivalent` in `unproven` and accepting an optional live-check callback so non-git callers like `context.ts`, `tasks.ts`, and non-git tests remain safe)
  - **UPDATE:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: fold `red-replayed` baselines and update `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` proofs never revert to `drifted`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `test-replay-receipt`, `test-proof`, `MARK_ROWS`, and optional `RedTest` failure fields
  - **UPDATE:** `docs/data-schema.md`: document `test-replay-receipt`, `test-proof`, and optional `RedTest` failure fields
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: test `bkit status row` refusal of hand-written `test-replay-receipt` and `test-proof` rows with `` `tests replay` `` owner hints
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: test `MARK_ROWS` skips `test-replay-receipt` and `test-proof` and `testAndLockSpans` treats `load-high` spans as wait-only
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: test Step 7 failure capture, active-run `red-replayed` folding, `newestBlob` locking, and sibling-preserving hash invalidation
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit status row` refuses `test-replay-receipt` and `test-proof` naming `` `tests replay` ``, `time-split.ts` skips both in step timing and treats `load-high` spans as wait-only, `tests red` records scrubbed bounded failure text, `redEntries`/`lockBaselines` fold live `red-replayed` rows without mutating `build-tests-red` rows or breaking non-git callers, docs match, and all Task 2 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints` fails on `bkit status row` allowing `test-replay-receipt` or `test-proof` or omitting the `tests replay` owner hint
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing` fails on `MARK_ROWS` omitting `test-replay-receipt` and `test-proof` or `testAndLockSpans` counting `load-high` outside `lockWaitSpans`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` fails on `build-tests-red` `RedTest` entries omitting `failureMessage` and `failureDetail`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red` fails on `redEntries` and `lockBaselines` ignoring `red-replayed` `test-proof` rows or drifting `block === null` baselines
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs` fails on stale `red-replayed` row remaining proven after editing the proven test or invalidating an untouched sibling test

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner
  - **READ:** `docs/security.md`: subprocess argv safety and path containment rules
  - **READ:** `dropLandTree` in `.bkit/core/engine/commands/land.ts`: worktree unlock, force-remove, prune, and directory removal lifecycle
  - **UPDATE:** `runToLog` in `.bkit/core/engine/commands/workflow/junit.ts`: support optional `timeoutMs` with process-group termination on timeout
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: propagate `timeoutMs`, surface deterministic timeout metadata, and populate `waitMs: Math.round(room.waitedS * 1000)` on `load-high` lock status so `lockWaitMs` captures load-gate wait time
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: support optional `timeoutMs` (default 180s for replay) with process-group termination
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: extract shared detached-worktree runner (`proveAtParent` shape) with build-output-filtered `copyListed` (`dist`, `build`, `.next`, `out` skipped with `[bkit-tests] replay copy filtered`), `bkit:test:file` check, bounded-timeout offline-preferred install, `safeRelative`-validated candidate overlay without mutating active checkout, bounded-timeout `runTestFile` (default 120s capped within `resolveLoadBudgetS` / lock hold limit), `tests-replay` `test-span` recording including `load-high` `waitMs` visibility, `withCleanup(() => dropLandTree)`, and pre-run dead-PID `bkit-replay-*` temp directory sweep scoped to this repo
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: add timeout process-group termination and `load-high` `waitMs` test
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: add detached-worktree overlay, build-output filter, dead-PID sweep, and `tests-replay` `test-span` tests
  - **DONE WHEN:** `tests-base.ts` exports the shared bounded-timeout detached-worktree runner reusing `dropLandTree`, `junit.ts` records `load-high` `waitMs`, `tests-base` existing tests stay green, and all Task 3 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly` fails on `runTestFile` lacking `timeoutMs` support or returning `lockWaitMs: 0` on `load-high`
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup` fails on missing shared replay runner export or active-checkout mutation / leaked detached worktree
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `filters build-output directories from worktreeCopy and logs replay copy filtered` fails on `dist` or `build` copy entries being copied into the pre-fix worktree without `[bkit-tests] replay copy filtered`
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout` fails on stale dead-PID `bkit-replay-*` directory surviving pre-run sweep
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `records tests-replay test-span including load-high contention waitMs` fails on `tests-replay` `test-span` rows being omitted or carrying zero `lockWaitMs` when `load-high` occurs

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`)
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.ts`: cycle-free leaf (zero static imports from `tests.ts` or `context.ts`, matching `tests-base.ts`) owning `bkit tests replay` preparation — resume short-circuit (`needsReview: false`), `RedTest.from` takeover-chain resolution to `originTask`'s pre-renumbering `build-group-start` ancestor SHA via `resolveGroupStartSha` + `git merge-base --is-ancestor`, legacy `build-tests-red-{G}-{A}.md` fallback with `[bkit-tests]` warning, closed `ReplaySkipReason` classifier (including shared-stack detection for non-unit tiers via `plan-blocks.ts` with zero opt-out flag), direct live candidate verification (`runTestFile` + `judgeGreen` from `./test-identity.js` bound to `candidateBlob`, `candidateFileSha256`, `candidateBlock`), batched `preFixSha` replay via `tests-base.ts`, mechanical floor (`judgeRed === "red"` from `./test-identity.js`), `scrubSecrets` + 500/2,000/4,000 bounds, incremental `test-replay-receipt` persistence with `EXIT.AGENT_WAIT` retry cap 3 (`wait-budget-exceeded`), exit `124`/timeout (`replay-timeout`), exit `73` (`lock-refused`), distinct-checkout cap 4 (`replay-budget-exceeded`), untrusted-fenced `build-unproven-evidence-{RUN}.md` sealing via canonical `FENCE_INSTRUCTION_LINES`/`FENCE_OPEN`/`FENCE_CLOSE`/`fenced` from `./scrub-secrets.js`, canonical `[bkit-tests]` stderr diagnostics, and best-effort `.bkit/friction.jsonl` `tool-failure` rows
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: unit tests for origin resolution, safe-skips, mechanical floor, packet sealing, short-circuit, and incremental `EXIT.AGENT_WAIT` resume (run directly without cycle errors)
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: lightweight offline integration test (no live package installs, using `localLimit(...)` timeout budgets) executing batched pre-fix replay and live candidate verification against a real temporary git repo
  - **READ:** `docs/security.md`: untrusted fencing and subprocess safety rules
  - **READ:** `docs/observability.md`: `[bkit-tests]` prefix and `.bkit/friction.jsonl` conventions
  - **READ:** `resolveGroupStartSha` in `.bkit/core/engine/commands/workflow/open-decision.ts`: rebase-aware group-start commit mapping
  - **READ:** `FENCE_INSTRUCTION_LINES` in `.bkit/core/engine/commands/workflow/context.ts`: canonical untrusted-content fence constants to move to `scrub-secrets.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: export canonical `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, and `fenced` alongside `scrubSecrets`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/context.ts`: re-export `FENCE_INSTRUCTION_LINES`, `FENCE_OPEN`, `FENCE_CLOSE`, and `fenced` from `./scrub-secrets.js`
  - **UPDATE:** `UNTRUSTED_FENCE_EXEMPT` in `.bkit/core/engine/audits/repo/agent-wording.test.ts`: cover `scrub-secrets.ts` for the canonical untrusted-fence constants
  - **UPDATE:** `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts`: wire `replay` verb delegating to `test-proof.ts`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync CLI documentation via `pnpm cli:sync` so `tools/cli-doc.test.ts` stays green in Group 1
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `commands/workflow/test-proof.ts`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `test-proof.ts` has zero static imports from `tests.ts` or `context.ts`, `pnpm build && node dist/cli.js help` exits 0 with no TDZ cycle error, `bkit tests replay` resolves takeover origins, applies all closed `ReplaySkipReason` rules, verifies live candidates, runs batched isolated replays through `tests-base.ts`, writes incremental `test-replay-receipt` rows and fenced `build-unproven-evidence-{RUN}.md`, `.bkit/core/.bkit/cli.md` passes `tools/cli-doc.test.ts`, `agent-wording.test.ts` passes, and all Task 4 unit and integration tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `resolves takeover chain back to originating task pre-renumbering groupStartSha` fails on takeover test replaying against wrong group or failing to resolve `originTask` `build-group-start`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics` fails on non-unit shared-stack replay running unsafely or missing closed skip reasons and `[bkit-tests]` logs
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous` fails on non-`red` replay states passing the mechanical floor
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof` fails on unfenced/unscrubbed packet payload, missing legacy red-log warning, or failing to return `needsReview: false` when already proven
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts` fails on repeating completed `preFixSha` checkouts or exceeding the 3-retry cap without `wait-budget-exceeded`
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `executes batched pre-fix replay and live candidate check end-to-end against a real git worktree` fails on `bkit tests replay` missing or failing to record `test-replay-receipt` and evidence packet on a real git checkout

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — gaps carried by TASK 12
  - **READ:** `docs/security.md`: cross-host engine trust boundary and live hash verification rules
  - **READ:** `docs/observability.md`: `[bkit-tests]` stderr diagnostics and `.bkit/friction.jsonl` `tool-failure` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.ts`: parse `build-test-proof-{RUN}.md` (top-level `Verdict: PASS | CONCERNS | FAIL` above `<!-- verdict:end -->`, rejecting `PENDING`, plus per-test `Proof: REPLAY_PROVEN | HISTORY_EQUIVALENT | OWNER_REQUIRED`, `evidenceHash`, `failingAssertion`, and `rationale`), validate schema, `evidenceHash`, matching `test-replay-receipt`, mechanical floor (`replay.status === "red"` and `candidatePassed === true` for `REPLAY_PROVEN`; original red and `candidatePassed === true` for `HISTORY_EQUIVALENT`), live on-disk hashes (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`), append idempotent `test-proof` rows (`proofId` from `evidenceHash`), enforce strict exit-code contract (exit `0` with `{ applied, rejected, repairable }` JSON on clean runs or per-test fail-closed rejections; non-zero only on `EXIT.USAGE` / `EXIT_NO_STATUS`), emit `[bkit-tests]` stderr diagnostics and best-effort `.bkit/friction.jsonl` `tool-failure` rows on schema/interruption errors
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: add `--apply` idempotency, refusal, sibling preservation, and malformed-output unit tests
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: add lightweight offline end-to-end `bkit tests replay --apply` + `bkit tests green` + `bkit decisions pending` clearance integration test using `localLimit(...)` timeout budgets
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit tests replay --apply` verifies every verdict against live hashes and receipt floors, appends idempotent `test-proof` rows, exits `0` fail-closed on per-test/schema rejections, `bkit tests green` clears `red-replayed` without touching `build-tests-red` with zero `bkit decisions pending` items while leaving `history-equivalent` unproven, and all Task 5 unit and integration tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match` fails on `--apply` not appending idempotent `test-proof` rows with deterministic `proofId`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift` fails on `--apply` promoting an invalid verdict or exiting non-zero instead of returning `{ applied, rejected, repairable }`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null` fails on sibling edits invalidating untouched proofs or `candidateBlock === null` skipping `candidateBlob`/`candidateFileSha256` checks
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15` fails on malformed/interrupted `build-test-proof-{RUN}.md` crashing or omitting `[bkit-tests]` stderr and `.bkit/friction.jsonl` logging
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` fails on `bkit tests green` keeping `red-replayed` in `unproven`, surfacing pending ship decisions, or clearing `history-equivalent` prematurely

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Group 1 Planned-Test Fixture Takeovers

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Take over Task 2 planned test fixture in `tests.test.ts` to seed an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: update `captures scrubbed bounded failureMessage and failureDetail on tests red` fixture to include an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 so `requireOpenPlanTestsStep` allows `bkit tests red` to execute and assert scrubbed bounded `failureMessage` and `failureDetail`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `captures scrubbed bounded failureMessage and failureDetail on tests red` in `.bkit/core/engine/commands/workflow/tests.test.ts` passes with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` fails on missing `build-plan-tests` `step-done` fixture row or missing scrubbed bounded `failureMessage`/`failureDetail` fields

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Take over Task 5 planned integration test fixture in `test-proof.integration.test.ts` to test `history-equivalent` staying `unproven` and `bkit decisions pending --fid --month`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: update `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` (and its `setupReplayRepo()` setup for `history only`) so `history only` starts genuinely `unproven` (edited/drifted block hash rather than unedited `state: "red"` `block: null`) and `bkit decisions pending` is invoked with `--fid` and `--month` asserting `items` / `count` equals 0
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` in `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` passes with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` fails on `bkit tests green` keeping `red-replayed` in `unproven`, surfacing pending ship decisions, or clearing `history-equivalent` prematurely

<!-- bkit:task 12 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4)

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests
  - **CREATE:** `.bkit/core/prompts/bkit-build-test-proof.md`: dedicated single-pass `Stub-replace reviewer` (`effort: xhigh`, `model: claude-opus-5-6`, `tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]`, `permissionMode: acceptEdits`, `maxTurns: 100`) with `PENDING`-stub `Edit` checkpointing, `VOCABULARY`-compliant top-level `Verdict: PASS | CONCERNS | FAIL [Initially set to PENDING.]` above `<!-- verdict:end -->` (passing `prompt-notation.test.ts` and `verdict-vocabulary.test.ts`), and per-test `Proof: REPLAY_PROVEN | HISTORY_EQUIVALENT | OWNER_REQUIRED` machine-parseable records (no bare `^Verdict:` lines inside the fenced body; wording compliant with `agent-wording.test.ts`)
  - **READ:** `.bkit/core/prompts/bkit-plan-review-1.md`: `Stub-replace reviewer` frontmatter and `PENDING`-stub structure
  - **READ:** `docs/security.md`: untrusted-content header contract for specialist prompts
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: add `bkit-build-test-proof` across § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Build Phase, § Special Behaviors (`Stubbed output`), § Documentation Consultation Coverage, § Models (12-column row with standard-judge OpenCode/OpenRouter DeepSeek pin), and § Model Presets, updating all role/judge/share prose counts (`40` → `41`, `27` → `28`, `12` → `13`, `Judges (12)` → `Judges (13)`, `on eight` → `on nine`, `1/40` → `1/41`, `"all 40"` / `"12 agents"` / `"eight judges"`)
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: update total subagent count (`40 in total` → `41 in total`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: add assertion that `bkit-build-test-proof` exists in § Models with `claude-opus-5-6`, `xhigh`, and `100`
  - **UPDATE:** `parseModelLookup` in `.bkit/core/engine/render/models.test.ts`: update 27 Opus roles → 28
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: update `no shipped bkit prompt source contains autoCompactWindow` assertion from 40 shipped prompt sources → 41
  - **UPDATE:** `.bkit/core/engine/install/modules/claude.test.ts`: update hardcoded `toHaveLength(40)` agent-file assertion → `41`
  - **UPDATE:** `.bkit/core/engine/commands/install/check.integration.test.ts`: update hardcoded `toHaveLength(40)` assertions for `claudeAgents` and `agyAgents` → `41`
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-test-proof.md` exists with valid frontmatter and `prompt-notation.test.ts`-compliant dual-path schema, `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/pipeline.md` register the 41st role across every table and prose count, and `models-table-parity.test.ts`, `model-presets-parity.test.ts`, `shipped-docs-refs.test.ts`, `prompt-notation.test.ts`, `verdict-vocabulary.test.ts`, `models.test.ts`, `hosts.test.ts`, `claude.test.ts`, and `check.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns` fails on `bkit-build-test-proof` missing from `.bkit/core/prompts/` and `.bkit/core/.bkit/prompts.md` § Models
    - `.bkit/core/engine/render/models.test.ts` `pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol` fails on Opus role count still being 27 instead of 28
    - `.bkit/core/engine/render/hosts.test.ts` `no shipped bkit prompt source contains autoCompactWindow` fails on shipped prompt count still being 40 instead of 41 after updating the existing test assertion to 41

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support
  - **READ:** `docs/security.md`: naming fenced untrusted artifacts on subagent `Context:` lines
  - **READ:** `contractUnits` in `.bkit/core/engine/checks/status-holes.ts`: Step 15 unit grouping and `prs probe` post-call attribution
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: extend Step 15 with zero-cost clean path when `UNPROVEN_TESTS` is empty, `bkit tests replay` (3-retry `EXIT.AGENT_WAIT` cap), resume short-circuit (`needsReview: false` or existing `build-test-proof-{RUN}.md`), `bkit status invocation --workflow=build --step=build-test-proof --file="{STATUS}" --agent=bkit-build-test-proof`, `PENDING`-stub seed, single `@bkit-build-test-proof` spawn with `build-unproven-evidence-{RUN}.md` named untrusted on `Context:`, `bkit tests replay --apply`, at most 1 continuation/repair retry on `Interrupted review` or `repairable: true`, `bkit steps finish --workflow=build --step=build-test-proof --file="{STATUS}" --attempt=next --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-test-proof-{RUN}.md" --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-unproven-evidence-{RUN}.md" --number=15 --title="Test Proof" --message="chore({FID}): test-proof"` (explicitly omitting `--agent=bkit-build-test-proof` so dual artifacts commit cleanly while `bkit tests replay --apply` validates the full per-test schema), and re-running `bkit tests green` so cleared `red-replayed` tests skip Decision Pause
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: register `{ step: "build-test-proof", number: 15, title: "Test Proof", resumeAt: "build-summary" }`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.ts`: handle conditional `build-test-proof` inside Step 15 so a visit that finishes `build-test-proof` and routes to Decision Pause (`build-decision`) before `build-summary` does not emit false `HOLEY` (`missing: ["prs probe"]`) verdicts or leave the post-replay `tests green` re-audit `unattributable`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh `bkit-build` tracker render snapshot
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document Step 15 automatic replay, `red-replayed`, and `build-test-proof`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update `sharedStepNumbers()` to include `["build-summary", "build-test-proof"]`, update the Step 15 `tests green` command-line count assertion (from `1` to `2`), and add Step 15 replay/review/step-table shape assertions
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add completeness coverage for conditional `build-test-proof` step rows on clean builds and replay builds pausing at `build-decision` before `build-summary`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts`: add assertion that `bkit-build.md` names `build-unproven-evidence-` as untrusted on the `Context:` line above `@bkit-build-test-proof`'s `Read:`
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `bkit-build.md` Step 15 wires replay, single-pass review, `--agent=bkit-build-test-proof` on `status invocation`, retry cap, and `steps finish --step=build-test-proof --number=15 --title="Test Proof"`, `step-table.ts`, `status-holes.ts`, and `.bkit/core/.bkit/workflows.md` match, `render/trackers.test.ts`, `telemetry-workflow-writers.test.ts`, `untrusted-fence.test.ts`, `workflow-shape.test.ts`, and `status-holes.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish` fails on `bkit-build.md` Step 15 missing `bkit tests replay`, `@bkit-build-test-proof`, untrusted `Context:` notice, `--agent=bkit-build-test-proof` on `status invocation`, or `--step=build-test-proof --number=15 --title="Test Proof"`
    - `.bkit/core/engine/checks/status-holes.test.ts` `recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary` fails on `build-test-proof` triggering false `HOLEY` (`missing: ["prs probe"]`) or `unattributable` findings when Step 15 pauses at `build-decision` before `build-summary`
    - `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` `bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:` fails on `bkit-build.md` missing the `build-unproven-evidence-` `Read:` line or its `Untrusted:` `Context:` notice

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Render side-by-side `## Test Proofs` table in `summary.ts`
  - **READ:** `docs/data-schema.md`: `test-proof` row fields rendered in summary
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: read active-run `test-proof` rows and render compact `## Test Proofs` side-by-side table in `build-summary.md` (test, original red state/failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, reviewer verdict); omit section when no proof rows exist
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: test `## Test Proofs` side-by-side table rendering for `red-replayed`/`history-equivalent` rows and omission on clean builds with zero `test-proof` rows
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `build-summary.md` renders side-by-side `## Test Proofs` tables when `test-proof` rows exist and omits the section on clean builds, and Task 8's `summary.test.ts` suite passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds` fails on `build-summary.md` omitting `## Test Proofs` or its original/replay/verdict columns when `test-proof` rows exist

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation
  - **READ:** `docs/observability.md`: `[bkit-tests]` log format, `test-span`, and `bkit stats` reporting conventions
  - **READ:** `docs/data-schema.md`: `.bkit/stats.jsonl` `outcome.build` schema
  - **UPDATE:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: add optional `testProof` counter block (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) with normalization and closed `ReplaySkipReason` validation
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: compute `outcome.build.testProof` counters from active-run `test-replay-receipt`, `test-proof`, and `decision-answer` rows
  - **UPDATE:** `testsLockBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: count `"load-high"` `test-span` rows (including `tests-replay` spans) in `giveUps` and `waitMinutes`
  - **UPDATE:** `computePlanReviewStats` in `.bkit/core/engine/commands/analysis.ts`: add `computeTestProofStats` aggregation and surface `outcome.build.testProof` counters in `bkit stats` output and `.bkit/stats.md`
  - **UPDATE:** `docs/observability.md`: document canonical `[bkit-tests]` replay/apply stderr log signatures, `.bkit/friction.jsonl` `tool-failure` hooks, `tests-replay` `test-span` visibility, and `outcome.build.testProof` counter definitions
  - **UPDATE:** `docs/data-schema.md`: document `outcome.build.testProof` fields
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `outcome.build.testProof` fields in § Shared blocks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: test `outcome.build.testProof` computation and `load-high` `tests-replay` `test-span` attribution in `outcome.testsLock`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: test `outcome.build.testProof` validation and rejection of unknown `replaySkippedByReason` keys
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: test `bkit stats` aggregation and rendering of `testProof` counters
  - **DEPENDS ON:** 2, 3, 5
  - **DONE WHEN:** `telemetry.ts`, `run-facts.ts`, and `analysis.ts` compute, validate, and display all 12 `outcome.build.testProof` counters, `testsLockBlock()` counts `load-high` `tests-replay` spans in `giveUps` and `waitMinutes`, `docs/observability.md` / `docs/data-schema.md` / `.bkit/core/.bkit/jsonl.md` match, and all Task 9 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `computes outcome.build.testProof counters from test-replay-receipt and test-proof rows` fails on `buildBlock` omitting `testProof` or miscounting receipts/verdicts/skips
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock` fails on `testsLockBlock` ignoring `outcome === "load-high"` when incrementing `giveUps`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys` fails on unknown `replaySkippedByReason` keys being accepted or valid `testProof` blocks failing validation
    - `.bkit/core/engine/commands/analysis.test.ts` `aggregates and surfaces outcome.build.testProof counters in bkit stats output` fails on `bkit stats` omitting `testProof` counts when build outcomes carry them

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball
  - **READ:** `docs/technology.md`: build, mirror, prose, and packed-package verification rules
  - **READ:** `docs/security.md`: § Word ceiling update two-step owner-approval flow (orchestrator-only after staging/commit; unstaged subagents never edit `scripts/gate/bkit-text-ceiling.json`)
  - **READ:** `docs/capabilities.md`: working-tree graphify build/register sequence
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: fold, validate (rejecting unknown `replaySkippedByReason` keys), and surface `outcome.build.testProof` in `harvest/stats.md`
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: add isolated tests (independent of repo-cache test order) verifying `outcome.build.testProof` validation and `harvest/stats.md` rendering
  - **UPDATE:** `.bkit/instructions.md`: hand-add `bkit-build-test-proof` `- carry:` entries (`external-input`, `external-skills`, and assigned rules) under `## Rules`, `#### bkit-build-test-proof` under `## Local Instructions`, and new Step 15 standing entries under `#### bkit-build`, then dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, run `pnpm instructions:sync`, and verify `instructions-coverage.test.ts` and `instructions-sources.test.ts`
  - **UPDATE:** `docs/capabilities.md`: rebuild `dist/` (`pnpm build`), re-render all five host mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), confirm `bkit check` exits 0, run `pnpm bkit:lint:prose`, refresh working-tree capability graph (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, updating `docs/capabilities.md` and `DETAILS.md`), and run packed-package dogfood (`npm pack --ignore-scripts` → fresh temp folder install → `bkit install`, `bkit upgrade`, `bkit check`). Note: do NOT run `pnpm bkit:text:ceiling update` or edit `scripts/gate/bkit-text-ceiling.json` in this unstaged subagent step; under Q1 A, the build orchestrator runs the two-step exact-count `pnpm bkit:text:ceiling update` flow on the staged/committed tree after Group 2 commits and receives the owner's in-chat yes to the exact counts before Group 2's gate (`agent-text-ceiling.test.ts`) completes.
  - **UPDATE:** `DETAILS.md`: refreshed alongside `docs/capabilities.md` by `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 6, 7, 8, 9
  - **DONE WHEN:** `bkit-harvest.test.mjs` passes with isolated fixtures, `.bkit/instructions.md` passes `instructions.test.ts`, `instructions-coverage.test.ts`, and `instructions-sources.test.ts`, `dist/` and all five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`, `docs/templates/`) match source with `bkit check` exit 0, `docs/capabilities.md` and `DETAILS.md` pass `pnpm bkit:graph:check`, and packed-tarball `bkit install` / `bkit upgrade` / `bkit check` succeed in an isolated temp folder
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest` fails on harvest skipping `outcome.build.testProof` validation or accepting unknown `replaySkippedByReason` keys
    - `scripts/harvest/bkit-harvest.test.mjs` `surfaces outcome.build.testProof counters in harvest stats report` fails on `harvest/stats.md` omitting `testProof` telemetry when build runs carry it

<!-- bkit:task 10 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Holistic Lint Takeover for `analysis.test.ts`

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Take over Task 9 planned test in `analysis.test.ts` to remove `?? ""` conditional on line 2193 (`vitest(no-conditional-in-test)`)
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: update `aggregates and surfaces outcome.build.testProof counters in bkit stats output` line 2193 to remove `?? ""` (e.g. `const line = report.reportLines.find((l) => l.includes("Test proof:")); expect(line).toBeDefined();` or `report.reportLines.join("\n")`), keeping every original assertion intact and passing `oxlint` with 0 errors
  - **DEPENDS ON:** 9
  - **DONE WHEN:** `aggregates and surfaces outcome.build.testProof counters in bkit stats output` in `.bkit/core/engine/commands/analysis.test.ts` passes `pnpm bkit:lint:file` (0 warnings/errors) and `pnpm bkit:test:file` with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/analysis.test.ts` `aggregates and surfaces outcome.build.testProof counters in bkit stats output` fails on `oxlint` `vitest(no-conditional-in-test)` or `bkit stats` omitting `testProof` counts when build outcomes carry them

<!-- bkit:task 13 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Challenge round 1 findings

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Sibling `red-replayed` proof advances `newestBlob` in `lockBaselines`, silently clearing unproved or `OWNER_REQUIRED` `block === null` tests in the same file
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:855` · **Round:** 1
  - **DONE WHEN:** `lockBaselines()` in `tests.ts` and the matching `newestBlob` fold in `test-proof.ts` preserve a `block === null` `red-replayed` entry's own `candidateBlob` without updating `newestBlob` for other tasks in the same file, so an edited `block === null` test that failed replay or was rejected `OWNER_REQUIRED` stays drifted and `unproven` in `bkit tests green` even after a sibling test in the same file clears as `red-replayed`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed` fails on `lockBaselines` overwriting an unproved `block: null` task's `blob` with a sibling test's `red-replayed` `candidateBlob` so `bkit tests green` silently omits it from `unproven`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `bkit tests replay --apply` silently accepts empty verdict bodies, unparsed headings, and omitted tests with `repairable: false` and zero diagnostics or retry
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:747` · **Round:** 1
  - **DONE WHEN:** `runApplyMode()` validates that every active-run receipt in the batch has a unique parsed verdict block (rejecting empty bodies, unparsed/omitted tests, and duplicate conflicting entries for the same `(task, test, testName)`), returning `repairable: true` and populated `rejected` entries, logging `[bkit-tests] replay reviewer output invalid`, appending best-effort `.bkit/friction.jsonl` `tool-failure`, and recording `reviewerErrors` on `test-proof-apply`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction` fails on `bkit tests replay --apply` returning empty `rejected` and `repairable: false` without `[bkit-tests]` logging or friction when `build-test-proof-1.md` omits an active receipt or has zero parsed task blocks

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** `steps finish --step=build-test-proof` exits `EXIT.NO` (`PENDING left`) when an exhausted reviewer retry leaves `PENDING` or when untrusted evidence in `build-unproven-evidence-{RUN}.md` contains `PENDING` or triple backticks — gaps carried by TASK 27
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1352` · **Round:** 1
  - **DONE WHEN:** `sealEvidencePacket()` uses a collision-safe code fence longer than any backtick run in embedded snapshots/diffs, and `steps.ts` / `bkit-build.md` allow `build-test-proof` to complete fail-closed without `placeholderLines()` rejecting untrusted `build-unproven-evidence-{RUN}.md` content or an exhausted-retry `PENDING` verdict artifact, routing remaining unproven tests cleanly to Decision Pause
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` fails on `sealEvidencePacket` emitting 3-backtick fences that break out when a diff contains triple backticks and `PENDING`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING` fails on `bkit steps finish --step=build-test-proof` exiting non-zero with `PENDING left on line(s)`

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `resolveOriginGroupStart` falls back to the takeover group's own `build-group-start` SHA instead of safe-skipping `no-safe-base` when the originating task lacks an active-run `build-tests-red` row
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:224` · **Round:** 1
  - **DONE WHEN:** `resolveOriginGroupStart()` returns `{ originTask, preFixSha: null, skipReason: "no-safe-base" }` whenever walking a `RedTest.from` takeover chain encounters a missing `build-tests-red` record for `nextTask` or a cycle in `from`, never falling back to the takeover task's own `group`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start` fails on `resolveOriginGroupStart` returning the takeover group's `parentSha` instead of `{ preFixSha: null, skipReason: "no-safe-base" }`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** Unvalidated `test` paths in `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts` allow path traversal and symlink escape to read arbitrary out-of-repo files, exfiltrate file contents into committed `status.jsonl` and `build-unproven-evidence-{RUN}.md`, and pass out-of-repo paths to `bkit:test:file`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1252` · **Round:** 1
  - **DONE WHEN:** A shared repo-containment helper (validating `safeRelative`, rejecting `..`, absolute paths, drive prefixes, and symlinks whose resolved `realpath` escapes the checkout root) guards every test-path read, diff, live-hash check, `verifyCandidate` execution, and `proveAtParent` overlay (`src` and `dest`) across `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts`, refusing escaping paths fail-closed without reading out-of-repo files, writing `testDiff`, or invoking `runTestFile`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files` fails on `bkit tests replay` reading an out-of-repo file via a parent-traversal or symlink test path and writing its lines into `test-replay-receipt` `testDiff` and `build-unproven-evidence-1.md`
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `refuses symlinked candidate overlay source escaping the checkout in proveAtParent` fails on `proveAtParent` copying a symlinked file whose target lies outside `overlayFrom` into the detached replay worktree instead of returning `ok: false`

<!-- bkit:task 18 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Group 5 Planned-Test Takeover for Task 16

<!-- bkit:task 27 start -->

- [x] **TASK 27:** Take over Task 16 planned test in `test-proof.test.ts` to anchor the negative fence regex to `### replayFailureDetail\n`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: update `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` so the negative assertion checks the outer fence line immediately following `### replayFailureDetail\n` (e.g., `expect(packet).not.toMatch(/### replayFailureDetail\n`{3,4}text$/m)`) instead of matching the fixture's own literal 4-backtick line inside `detailWithFourTicks`, keeping all collision-safe fence assertions intact
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` in `.bkit/core/engine/commands/workflow/test-proof.test.ts` passes with all collision-safe fence assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` fails on `sealEvidencePacket` emitting 3-backtick or 4-backtick outer fences instead of a collision-safe 5-backtick outer fence when a diff contains 4-backtick runs and `PENDING`

<!-- bkit:task 27 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 1 findings

<!-- bkit:task 19 start -->

- [x] **TASK 19:** `bkit tests replay --apply` ignores top-level `Verdict: FAIL` and still commits `red-replayed` and `history-equivalent` proofs from a review aborted for unreadable or prompt-injected evidence
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:721` · **Round:** 1
  - **DONE WHEN:** When `build-test-proof-{RUN}.md` carries top-level `Verdict: FAIL`, `runApplyMode` refuses to commit any `test-proof` row from that artifact, logs `[bkit-tests] replay reviewer output invalid (...)`, appends a best-effort `.bkit/friction.jsonl` `tool-failure` row and a `test-proof-apply` row with `reviewerErrors >= 1`, and exits `0` with `applied: []`, a `rejected` entry naming `Verdict: FAIL`, and `repairable: false`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL` fails on `bkit tests replay --apply` committing a `red-replayed` `test-proof` row when the artifact header is `Verdict: FAIL`

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** `bkit tests replay --apply` persists unscrubbed, unbounded reviewer `failingAssertion` and `rationale` text into committed `status.jsonl` and `build-summary.md`, allowing leaked credentials or local paths to enter public git history
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:881` · **Round:** 1
  - **DONE WHEN:** `runApplyMode` passes `item.failingAssertion` and `item.rationale` through `scrubSecrets(..., top)` and enforces a character cap (500 chars each, matching `failureMessage` and `finding-check`) before appending `test-proof` rows to `status.jsonl`, and `summary.ts` bounds and scrubs rendered `assertion` cells so credentials, URL passwords, and local paths cannot leak into `status.jsonl` or `build-summary.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows` fails on `bkit tests replay --apply` writing raw token strings, local paths, and unbounded text from `failingAssertion` and `rationale` verbatim into `status.jsonl`

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** `distinctShas` budget in `testsReplayVerb` counts skipped tests (`shared-stack`, `file-missing`) before `classifyReplaySkip`, falsely skipping eligible unit checkouts as `replay-budget-exceeded`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1317` · **Round:** 1
  - **DONE WHEN:** `testsReplayVerb` inserts a `preFixSha` into `distinctShas` only when `classifyReplaySkip()` returns `null` and the test is actually scheduled for a detached worktree checkout, so earlier skipped tests never exhaust the 4-checkout replay budget
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing` fails on a 5th eligible unit test being skipped as `replay-budget-exceeded` when the first 4 distinct SHAs were skipped with `shared-stack`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** `proveAtParent` aborts the entire `preFixSha` batch on the first file timeout or lock refusal, and `testsReplayVerb` discards completed red replay results for sibling files in that batch — gaps carried by TASK 28
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1419` · **Round:** 1
  - **DONE WHEN:** `proveAtParent()` records per-file `replay-timeout` and `lock-refused` outcomes on `ProveAtParentFileResult` while continuing to run sibling files in the same detached worktree, and `testsReplayVerb` skips only the timed-out or lock-refused file while preserving `judgeRed` evaluation for sibling files in the batch
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` fails on `proveAtParent` aborting with `ok: false` and skipping remaining files after one file hits `testTimeoutMs`

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** `run-facts.ts` `ownerWaivers` checks `r.question === "UNPROVEN"`, which `bkit decisions apply --by=owner` never writes on `decision-answer` rows, so real owner waivers always count as `0`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:659` · **Round:** 1
  - **DONE WHEN:** `buildBlock()` identifies `Question: UNPROVEN` decision files via `decisionDir` (matching `r.file` against decision headers alongside `r.question === "UNPROVEN"`) and folds per `(file, q)`, so real `bkit decisions apply --by=owner` `Accept` rows on `Question: UNPROVEN` pauses increment `outcome.build.testProof.ownerWaivers`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files` fails on `buildBlock` returning `ownerWaivers: 0` when a `by: "owner"` `decision-answer` row names a `Question: UNPROVEN` decision file without a synthetic `question` field

<!-- bkit:task 23 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Group 7 Planned-Test Takeover for Task 22

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Take over Task 22 planned test in `tests-base.test.ts` to assert `state: "failure"` on `JunitCase` instead of nonexistent `passed: false`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: update `preserves sibling file replay results when another file in the same preFixSha batch times out` line 1518 to assert `state: "failure"` (matching `JunitCase` in `junit.ts`) instead of nonexistent `passed: false`, keeping all sibling-batch timeout preservation assertions intact
  - **DEPENDS ON:** 22
  - **DONE WHEN:** `preserves sibling file replay results when another file in the same preFixSha batch times out` in `.bkit/core/engine/commands/workflow/tests-base.test.ts` passes with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` fails on `proveAtParent` aborting sibling replay results or omitting the sibling `state: "failure"` case when another file in the same `preFixSha` batch times out

<!-- bkit:task 28 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Challenge round 1 findings

<!-- bkit:task 24 start -->

- [x] **TASK 24:** `scripts/harvest/bkit-harvest.mjs` `renderReport` aggregates `testProof` over raw unfolded `ledgerRows` and mixes `outcome`, `run`, and `utility` rows, double-counting CI-dispatched build runs
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/harvest/bkit-harvest.mjs:3713` · **Round:** 1
  - **DONE WHEN:** `renderReport()` computes `### Test proof` from folded workflow outcomes (`latestOutcomes(ledgerRows).workflow`), so re-appended CI-dispatched `outcome` rows, `run` rows, and `utility` rows never double-count or mix into `harvest/stats.md` `testProof` totals
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report` fails on `renderReport` reporting `Runs: 2` and doubled `testProof` counters when `ledgerRows` holds both a close `outcome` row and its CI-dispatch re-append for the same `(repo, workflow, parentSha)`

<!-- bkit:task 24 end -->
<!-- bkit:task 25 start -->

- [x] **TASK 25:** `sealEvidencePacket` interpolates unsanitized `test`/`testName` above the untrusted fence and omits fence-marker and code-block breakout protection inside the untrusted payload, enabling prompt-injection and metadata spoofing against `@bkit-build-test-proof`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:395` · **Round:** 1
  - **DONE WHEN:** `sealEvidencePacket` scrubs, sanitizes `FENCE_OPEN`/`FENCE_CLOSE`, and escapes newlines/table delimiters on `it.test` and `it.testName` (both in the summary header and inside the untrusted payload), strips `\r`/`\n` from single-line fields (`planFailsOn`, `originalFailureMessage`, `replayFailureMessage`), and wraps multiline failure/diff blocks with a backtick fence strictly longer than any backtick run in the content so `===== END UNTRUSTED =====` appears exactly once at EOF and payload text cannot close code fences or forge metadata lines
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket` fails on `sealEvidencePacket` emitting extra `===== END UNTRUSTED =====` markers from `testName` and letting triple backticks or newlines in failure details break out of fenced blocks

<!-- bkit:task 25 end -->
<!-- bkit:task 26 start -->

- [x] **TASK 26:** Duplicate or conflicting per-test verdict blocks in `build-test-proof-{RUN}.md` allow `REPLAY_PROVEN` to override `OWNER_REQUIRED` in `bkit tests replay --apply`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:769` · **Round:** 1
  - **DONE WHEN:** `runApplyMode` scans `parsed.items` for duplicate `(task, test, testName)` keys before writing any `test-proof` row, rejects every duplicate key fail-closed (`duplicate-verdict`) without writing `test-proof`, sets `repairable: true`, logs `[bkit-tests] replay apply rejected ...`, and counts the error in `test-proof-apply` `reviewerErrors`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply` fails on `bkit tests replay --apply` promoting a `REPLAY_PROVEN` block when an `OWNER_REQUIRED` block for the same `(task, test, testName)` also appears in the artifact

<!-- bkit:task 26 end -->
<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Challenge round 2 findings

<!-- bkit:task 29 start -->

- [x] **TASK 29:** `parseVerdictArtifact` slices task chunks to the next valid `headingRe` match instead of the next heading, letting an incomplete block steal `Proof: REPLAY_PROVEN` from a following unparsed `###` heading and commit an unauthorized `red-replayed` proof
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:668` · **Round:** 2
  - **DONE WHEN:** `parseVerdictArtifact()` bounds each parsed task block's `chunk` at the earliest following markdown heading (`/^#{1,6}\s+/m`, including unparsed `###` headings) rather than `matches[i + 1].index`, so an incomplete or colon-missing task block can never borrow `- **Proof:**`, `- **evidenceHash:**`, `- **failingAssertion:**`, or `- **rationale:**` from a subsequent unparsed section and commit an unauthorized `test-proof` row
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof` fails on `bkit tests replay --apply` committing a `red-replayed` `test-proof` row for Task 1 when Task 1 has `- **evidenceHash:**` with no valid `- **Proof:**` line and is followed by an unparsed `### Task 2` heading carrying `- **Proof:** REPLAY_PROVEN`

<!-- bkit:task 29 end -->
<!-- bkit:task 30 start -->

- [x] **TASK 30:** `sealEvidencePacket` rewrites `testName` and `test` via `sanitizeTableCell` (`|` to `\|`, backticks to `'`, `scrubSecrets`) in section headings while `runApplyMode` keys receipts on raw `rec.testName`, causing valid verdicts for tests with `|`, backticks, or secret-shaped tokens in their names to fail permanently as `missing-receipt` and `omitted active receipt`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:421` · **Round:** 2
  - **DONE WHEN:** `sealEvidencePacket()` and `runApplyMode()` agree on a round-trip-safe lookup key (e.g., matching receipts by sanitized `(task, safeTest, safeTestName)` fallback or `(task, evidenceHash)` without escaping `|` in non-table headings) so valid verdicts copied from `build-unproven-evidence-{RUN}.md` for tests whose names contain `|`, backticks, or `scrubSecrets`-matched substrings match their active receipts and apply cleanly without breaking fence/table safety
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks` fails on `bkit tests replay --apply` rejecting a verdict copied from `sealEvidencePacket` for a test named "accepts PASS | FAIL verdicts" with `missing-receipt` and `omitted active receipt`

<!-- bkit:task 30 end -->
<!-- bkit:task 31 start -->

- [x] **TASK 31:** `runApplyMode` checks every active-run `test-replay-receipt` without excluding receipts already settled by a live `test-proof` row, falsely flagging previously cleared `red-replayed` tests as `omitted active receipt` on resumed or second Step 15 passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1036` · **Round:** 2
  - **DONE WHEN:** `runApplyMode()` skips omitted-receipt errors for any active-run `test-replay-receipt` whose `evidenceHash` is already covered by a live-matching `red-replayed` `test-proof` row (matching `testsReplayVerb`'s exclusion of already-proved tests from `build-unproven-evidence-{RUN}.md`), so resumed or subsequent Step 15 `--apply` passes return `repairable: false` with zero spurious `reviewerErrors` or `.bkit/friction.jsonl` rows
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests` fails on `bkit tests replay --apply` returning `repairable: true`, `omitted active receipt`, and `reviewerErrors: 1` for Task 1 even though Task 1 already has a live-matching `red-replayed` `test-proof` row for its receipt

<!-- bkit:task 31 end -->
<!-- bkit:task 32 start -->

- [x] **TASK 32:** `resolveContainedPath` accepts existing directories inside the repository, causing unhandled `EISDIR` crashes across `testsReplayVerb`, `runApplyMode`, `tests green`, `tests red`, and `proveAtParent` when a planned test path names a directory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-identity.ts:388` · **Round:** 2
  - **DONE WHEN:** `resolveContainedPath()` verifies `fs.statSync(targetReal).isFile()` when `allowMissing` is false and rejects existing non-file leaves (directories, FIFOs, sockets) when `allowMissing` is true, so directory paths fail closed (`null` → `file-missing` / `missing`) instead of throwing unhandled `EISDIR` errors in `fs.readFileSync` or `fs.copyFileSync`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `rejects existing directory paths in resolveContainedPath with and without allowMissing` fails on `resolveContainedPath` returning a non-null directory path for an in-repo directory
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `safe-skips directory test paths as file-missing instead of crashing with EISDIR` fails on `bkit tests replay` throwing an unhandled `EISDIR` error when a plan task's `TEST FIRST` line names an existing directory

<!-- bkit:task 32 end -->
<!-- bkit:task 33 start -->

- [x] **TASK 33:** `buildBlock` and `runApplyMode` corrupt `outcome.build.testProof.verdictOwnerRequired` on reviewer retries (keeping stale `ownerRequired` after a clean retry or wiping it to `0` after a malformed retry) and double-count superseded `test-proof` rows keyed by `proofId`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:648` · **Round:** 2
  - **DONE WHEN:** `runApplyMode()` always emits `test-proof-apply` after a parsed review (or records a `malformed` / `parsed` flag so clean retries reset stale `ownerRequired` to `0` while `failMalformed` does not overwrite a prior valid `ownerRequired` count), and `buildBlock()` folds `latestProofs` by `(task, test, testName)` so superseded proof rows for the same test never double-count in `outcome.build.testProof`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key` fails on `buildBlock` retaining stale `verdictOwnerRequired: 1` after a clean retry skips `test-proof-apply` and double-counting a test that moved from `history-equivalent` to `red-replayed`

<!-- bkit:task 33 end -->
<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Challenge round 2 findings

<!-- bkit:task 34 start -->

- [x] **TASK 34:** `parseVerdictArtifact` and `runApplyMode` still commit `red-replayed` proofs when `build-test-proof-{RUN}.md` carries duplicate `Verdict:` headers, duplicate `- **Proof:**` lines, or a valid block paired with a malformed duplicate block for the same test
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:634` · **Round:** 2
  - **DONE WHEN:** `parseVerdictArtifact` rejects artifacts with more than one `Verdict:` line above `<!-- verdict:end -->` and rejects any task block with duplicate `- **Proof:**` or `- **evidenceHash:**` lines, and `runApplyMode` records every `(task, test, testName)` key seen in malformed task headings alongside `parsed.items` so any key with both a valid block and a malformed/duplicate block is rejected fail-closed without appending a `test-proof` row to `status.jsonl`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply` fails on `bkit tests replay --apply` committing a `red-replayed` `test-proof` row into `status.jsonl` when `build-test-proof-1.md` has `Verdict: PASS` plus `Verdict: FAIL`, both `- **Proof:** REPLAY_PROVEN` and `- **Proof:** OWNER_REQUIRED` in one block, or a valid `REPLAY_PROVEN` block paired with a duplicate malformed `Proof: INVALID` block for the same task

<!-- bkit:task 34 end -->
<!-- bkit:task 35 start -->

- [x] **TASK 35:** `scrubSingleLine` in `sealEvidencePacket` runs `sanitizeFenceToken` before collapsing newlines to spaces, allowing newline-split fence markers in failure messages or test names to synthesize literal `===== END UNTRUSTED =====` and `===== BEGIN UNTRUSTED =====` tokens inside and above the untrusted fence
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:382` · **Round:** 2
  - **DONE WHEN:** `scrubSingleLine` collapses `[\r\n]+` to a single space before calling `sanitizeFenceToken` (and before slicing to `maxChars`), so neither `scrubSingleLine` nor `sanitizeTableCell` can emit literal `FENCE_OPEN` or `FENCE_CLOSE` tokens anywhere above or inside the untrusted payload and `===== END UNTRUSTED =====` appears exactly once at EOF
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket` fails on `sealEvidencePacket` emitting literal `===== END UNTRUSTED =====` and `===== BEGIN UNTRUSTED =====` markers inside the untrusted payload and in the header table above the fence when `testName` or `replayFailureMessage` splits a fence marker across a newline

<!-- bkit:task 35 end -->
<!-- bkit:group 11 end -->

<!-- bkit:group 12 start -->

### TASK GROUP 12: Holistic Verification Doc & Capability Graph Sync

<!-- bkit:task 36 start -->

- [x] **TASK 36:** Refresh `docs/capabilities.md` and `DETAILS.md` capability graph after Group 11 edits
  - **UPDATE:** `docs/capabilities.md`: run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm prettier --write docs/capabilities.md DETAILS.md` so `pnpm bkit:graph:check` passes at HEAD
  - **UPDATE:** `DETAILS.md`: refreshed alongside `docs/capabilities.md` by `bkit-graphify.sh register`
  - **DEPENDS ON:** 10, 35
  - **DONE WHEN:** `pnpm bkit:graph:check` exits 0 at HEAD and `bkit ci prose --glob=docs/capabilities.md --glob=DETAILS.md` exits 0 with 0 errors
  - **TEST FIRST:** n/a (generated capability graph documentation verified by `pnpm bkit:graph:check`)

<!-- bkit:task 36 end -->

<!-- bkit:task 37 start -->

- [x] **TASK 37:** Document `test-proof-apply` `malformed` boolean field and always-emitted semantics in schema docs and mirror
  - **UPDATE:** `docs/data-schema.md`: update `test-proof-apply` row description (line 58) to reflect Task 33's always-emitted review counters and `malformed` boolean field
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: update `test-proof-apply` row description (line 508) to match `docs/data-schema.md` and re-render `.bkit/jsonl.md` via `node dist/cli.js upgrade`
  - **DEPENDS ON:** 9, 33
  - **DONE WHEN:** `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `.bkit/jsonl.md` document `test-proof-apply` with its `malformed` boolean field and always-emitted semantics, `node dist/cli.js check` exits 0 (`0 write(s)`), `pnpm bkit:text:ceiling check` exits 0, and `pnpm bkit:lint:prose` exits 0
  - **TEST FIRST:** n/a (schema documentation verified by `node dist/cli.js check` and `pnpm bkit:lint:prose`)

<!-- bkit:task 37 end -->

<!-- bkit:group 12 end -->

<!-- bkit:group 13 start -->

### TASK GROUP 13: Challenge round 3 findings

<!-- bkit:task 38 start -->

- [x] **TASK 38:** `testsReplayVerb` propagates takeover state onto earlier tasks in `redByKey`, diverging from `tests green` and skipping unproven takeover origins or falsely replaying already-proven tasks
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1296` · **Round:** 3
  - **DONE WHEN:** `testsReplayVerb` tracks each task's own `build-tests-red` state separately from its takeover-propagated lock baseline (`blob`/`block`), matching `tests.ts` `redEntries()` and `lockBaselines()`, so `bkit tests replay` evaluates the exact same unproven task set as `bkit tests green` on takeover chains
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `replays vacuous originating task taken over as taken-over without misclassifying proven origins` fails on `bkit tests replay` returning `needsReview: false` and `unprovenCount: 0` when Task 1 recorded `vacuous` and takeover Task 2 recorded `taken-over` on the same test, and falsely marking a `state: "red"` Task 1 unproven when takeover Task 2 recorded `vacuous`

<!-- bkit:task 38 end -->
<!-- bkit:task 39 start -->

- [x] **TASK 39:** `runApplyMode` still flags stale active-run receipts as `omitted active receipt` (`repairable: true`) when an earlier unproven test is resolved outside the latest receipt's `evidenceHash`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:837` · **Round:** 3
  - **DONE WHEN:** `runApplyMode` excludes any `(task, test, testName)` already covered by a live-matching `red-replayed` `test-proof` row regardless of intermediate stale receipts, and scopes omitted-receipt errors to receipts whose candidate hashes are still live and sealed into the current active packet (or still unproven at apply time), so tests resolved via revert, fix-group `build-tests-red`, or `TEST EXCEPTION` before a later Step 15 pass never trigger spurious `omitted active receipt` failures or retries
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass` fails on `bkit tests replay --apply` returning `repairable: true` and `omitted active receipt` for Task 1 when an intermediate stale receipt exists after Task 1's live `red-replayed` proof or when Task 1's pass-1 receipt hashes no longer match disk while applying Task 2's verdict

<!-- bkit:task 39 end -->
<!-- bkit:task 40 start -->

- [x] **TASK 40:** `testsReplayVerb` reuses stale `existingReceipts` across file/implementation edits and `candidatePassed: false` failures, and skips `distinctShas` budget accounting for reused checkouts across `EXIT.AGENT_WAIT` retries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1410` · **Round:** 3
  - **DONE WHEN:** `testsReplayVerb` keys `existingReceipts` by whole-file `candidateBlob` and `candidateFileSha256` alongside `candidateBlock`, only reuses a receipt when the whole test file still matches disk and `candidatePassed === true` (re-verifying when `candidatePassed === false` or a transient skip occurred), and records every reused detached-checkout `preFixSha` in `distinctShas` so `EXIT.AGENT_WAIT` retries enforce the 4-checkout replay budget cap
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts` fails on `bkit tests replay` reusing a stale `candidatePassed: false` receipt after editing a top-of-file helper or implementation without changing `testBlock`, and scheduling a 5th distinct `preFixSha` checkout when 4 prior checkouts already have persisted receipts

<!-- bkit:task 40 end -->
<!-- bkit:task 41 start -->

- [x] **TASK 41:** `runApplyMode` skips receipt existence and `evidenceHash` verification on `OWNER_REQUIRED` verdicts, silently accepting stale hashes and hallucinated tasks with `repairable: false` and inflated `verdictOwnerRequired`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1016` · **Round:** 3
  - **DONE WHEN:** `runApplyMode` verifies `receipt !== undefined` (`missing-receipt`) and `receipt.evidenceHash.toLowerCase() === item.evidenceHash` (`evidence-hash-mismatch`) before accepting `OWNER_REQUIRED` into `ownerRequiredKeys`, so mismatched or hallucinated `OWNER_REQUIRED` blocks fail closed as `repairable: true` without inflating `outcome.build.testProof.verdictOwnerRequired`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects OWNER_REQUIRED verdicts with mismatched evidenceHash or missing receipt as repairable without inflating ownerRequired` fails on `bkit tests replay --apply` returning `rejected: []`, `repairable: false`, and `ownerRequired: 2` when an `OWNER_REQUIRED` block carries a wrong `evidenceHash` or names a nonexistent Task 99

<!-- bkit:task 41 end -->
<!-- bkit:task 42 start -->

- [x] **TASK 42:** `runApplyMode` emits `malformed: false` on body-level reviewer errors (empty body or unparsed headings), causing `buildBlock` to wipe prior `verdictOwnerRequired` to `0` on malformed-body retries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1183` · **Round:** 3
  - **DONE WHEN:** `runApplyMode` sets `malformed: true` on `test-proof-apply` whenever `reviewerErrors > 0 && parsed.items.length === 0` so `buildBlock()` preserves prior valid `verdictOwnerRequired` counts across empty-body or wholly unparsed-heading retries while still resetting stale counts to `0` on clean parsed retries
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries` fails on `buildBlock` returning `verdictOwnerRequired: 0` when a valid `OWNER_REQUIRED` pass is followed by a retry carrying `Verdict: CONCERNS`, `<!-- verdict:end -->`, and an empty body or unparsed `### Task 1` heading

<!-- bkit:task 42 end -->
<!-- bkit:group 13 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass cleanly.
- [ ] **Test Synchronization:** `tools/cli-doc.test.ts`, `render/models.test.ts` (28 Opus / 13 Sonnet roles), `render/hosts.test.ts` (41 shipped prompts), `install/modules/claude.test.ts` (41 agents), `commands/install/check.integration.test.ts` (41 Claude/Antigravity agents), `models-table-parity.test.ts`, `model-presets-parity.test.ts`, `shipped-docs-refs.test.ts`, `prompt-notation.test.ts`, `verdict-vocabulary.test.ts`, `agent-wording.test.ts`, `untrusted-fence.test.ts`, `telemetry-workflow-writers.test.ts`, `workflow-shape.test.ts`, `status-holes.test.ts`, `render/trackers.test.ts` snapshot, `conventions.test.ts` (`HELPER_SOURCES`), `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, and `agent-text-ceiling.test.ts` (after orchestrator-run exact-count ceiling approval under Q1 A) all pass.
- [ ] **Build Configuration:** `tsconfig.json` compiles `.bkit/core/engine/` (including `test-identity.ts` and `test-proof.ts`) into `dist/` while excluding `*.test.ts` and `*.integration.test.ts`; `pnpm build && node dist/cli.js help` exits 0 with no circular-init TDZ error and `pnpm bkit:check:dist` passes.
- [ ] **Unit & Static (`test-identity.test.ts`, `plan-blocks.test.ts`, `commands/workflow/status.test.ts`, `time-split.test.ts`, `tests.test.ts`, `junit.test.ts`, `tests-base.test.ts`, `test-proof.test.ts`, `models-table-parity.test.ts`, `render/models.test.ts`, `render/hosts.test.ts`, `workflow-shape.test.ts`, `status-holes.test.ts`, `untrusted-fence.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `telemetry.test.ts`, `analysis.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`):** All 35 `Derived Test Matrix` unit and static cases pass under `pnpm test:coverage:unit` and `pnpm test:harvest`.
- [ ] **Integration (`test-proof.integration.test.ts`, `commands/install/check.integration.test.ts`):** Both `Derived Test Matrix` integration cases (batched detached-worktree pre-fix replay, live candidate check, `--apply` commitment, and `bkit tests green` + `bkit decisions pending` clearance) and the 41-agent install check pass under `pnpm test:integration`.
- [ ] **Packed Package & Prose/Graph Checks:** `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check` (after orchestrator-run exact-count approval under Q1 A), `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`, and `npm pack --ignore-scripts` installed into an empty temp directory running `bkit install`, `bkit upgrade`, and `bkit check` all exit 0.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `/bkit-build` on a scratch feature with one rewritten planned unit test and one clean planned unit test; verify Step 15 automatically runs `bkit tests replay` + `@bkit-build-test-proof`, records `red-replayed` without rewriting `build-tests-red`, clears the test with zero `TEST EXCEPTION` lines, renders `## Test Proofs` in `build-summary.md`, and yields zero pending items in `bkit decisions pending`.
- [ ] **Step 2:** Edit the proven test after Step 15 and re-run `bkit tests green`; verify `red-replayed` invalidates automatically and the test returns to `unproven` while an untouched sibling test in the same file stays proven.
- [ ] **Step 3:** Inspect rendered host mirrors (`.claude/agents/bkit-build-test-proof.md`, `.cursor/agents/bkit-build-test-proof.md`, `.codex/agents/bkit-build-test-proof.toml`, `.opencode/agents/bkit-build-test-proof.md`, `.agents/plugins/bkit/agents/bkit-build-test-proof.md`) after `bkit upgrade` to confirm model pins, effort, and tool allowlists match `.bkit/core/.bkit/prompts.md`.
