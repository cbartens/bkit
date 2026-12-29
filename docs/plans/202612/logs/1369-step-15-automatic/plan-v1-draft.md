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
| `test-identity.ts` extracts `testBlock` and computes `blockHash` as a cycle-free leaf without importing `tests.ts` | Unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 1 |
| `test-identity.ts` computes `lineDiff` and `baselineDiff` across test edits and missing baselines | Unit | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | 1 |
| `plan-blocks.ts` parses the `Type` column in `derivedTestMatrix()` and classifies `e2e` alongside `integration` and `live` in `testTier()` | Unit | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` | 1 |
| `status.ts` refuses hand-written `test-replay-receipt` and `test-proof` rows via `ENGINE_ROW_TYPES` | Unit | `.bkit/core/engine/ledgers/status.test.ts` | 2 |
| `time-split.ts` skips `test-replay-receipt` and `test-proof` mark rows when attributing step minutes | Unit | `.bkit/core/engine/commands/workflow/time-split.test.ts` | 2 |
| `bkit tests red` captures `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `redEntries()` and `lockBaselines()` fold live-matching `red-replayed` `test-proof` rows without rewriting `build-tests-red` rows and update `newestBlob` so `block === null` proofs never drift | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Editing a proven test invalidates its `red-replayed` row while editing a sibling test in the same file preserves untouched block-hashed proofs | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `runTestFile` terminates timed-out process groups cleanly and surfaces timeout outcomes for replay classification | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `tests-base.ts` shared detached-worktree runner overlays candidate test files via `safeRelative` without mutating the active checkout and cleans up via `dropLandTree` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` filters build-output directories (`dist`, `build`, `.next`, `out`) from `worktreeCopy` and emits `[bkit-tests] replay copy filtered` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` sweeps dead-PID `bkit-replay-*` temporary directories scoped to the repository before creating a new detached worktree | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` records `tests-replay` `test-span` rows including `load-high` waits | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `bkit-build-test-proof.md` is registered in `.bkit/core/.bkit/prompts.md` § Models with `claude-opus-5-6`, `xhigh` effort, and `100` `maxTurns` matching its frontmatter | Static | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` | 6 |
| `parseModelLookup` pairs all 28 Opus roles with `gpt-6.3-astra` and all 13 Sonnet roles with `gpt-6.2-sol` | Unit | `.bkit/core/engine/render/models.test.ts` | 6 |
| All 41 shipped prompt sources omit `autoCompactWindow` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 6 |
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
| Re-running `bkit tests green` after `bkit tests replay --apply` clears `red-replayed` tests in every run without rewriting `build-tests-red` while leaving `history-equivalent` and `OWNER_REQUIRED` items `unproven` | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 5 |
| `bkit-build.md` Step 15 preserves zero-cost clean path, wires `bkit tests replay`, `@bkit-build-test-proof` with untrusted `Context:`, single retry, and `steps finish --step=build-test-proof` matching `WORKFLOW_STEPS.build` | Static | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit completeness check` accepts conditional `build-test-proof` step rows in build runs without false holes | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 7 |
| `summary.ts` renders compact side-by-side `## Test Proofs` table in `build-summary.md` for `red-replayed` and `history-equivalent` rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 8 |
| `summary.ts` omits `## Test Proofs` on clean builds with zero `test-proof` rows | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 8 |
| `bkit decisions pending` returns zero pending items for builds whose unproven tests cleared solely via `red-replayed` (zero `/bkit-ship` re-asks) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 8 |
| `run-facts.ts` computes all 12 `outcome.build.testProof` counters from active-run `test-replay-receipt` and `test-proof` rows and attributes `tests-replay` `test-span` rows into `outcome.testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| `telemetry.ts` normalizes and validates `outcome.build.testProof` counters and rejects unknown `replaySkippedByReason` keys | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 9 |
| `analysis.ts` aggregates and surfaces `outcome.build.testProof` counters in `bkit stats` output | Unit | `.bkit/core/engine/commands/analysis.test.ts` | 9 |
| `scripts/harvest/bkit-harvest.mjs` skips `test-replay-receipt` and `test-proof` rows via `MARK_ROWS` in step timing and surfaces `outcome.build.testProof` in `harvest/stats.md` | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 10 |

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

**Sensitive-file changes:**

- `scripts/gate/bkit-text-ceiling.json`: raise the `prompts` and `workflows` word ceilings via `pnpm bkit:text:ceiling update` (owner-approved counts per `docs/security.md` § Word ceiling update and Q1 A) to accommodate the new `.bkit/core/prompts/bkit-build-test-proof.md` reviewer prompt and `.bkit/core/workflows/bkit-build.md` Step 15 additions. (No `.github/workflows/*`, hook, or permission files are modified in `P-1`.)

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
- **Q1 — Word ceiling update for the new reviewer prompt and Step 15 instructions:** The repository enforces exact word-count ceilings on its agent-read prompts and workflows, and both ceilings currently have zero spare words (`prompts: 86571`, `workflows: 58512`, `rules: 5844`). Adding the new reviewer prompt and Step 15 replay instructions will add words to both buckets, and raising a ceiling modifies a sensitive gate file (`scripts/gate/bkit-text-ceiling.json`) that requires your explicit approval. → Owner confirms in Gate 1 (or at build time via `pnpm bkit:text:ceiling update --approved ...`).
  - A) Approve raising the `prompts` and `workflows` word ceilings in `scripts/gate/bkit-text-ceiling.json` during build via the two-step `pnpm bkit:text:ceiling update` confirmation flow — keeps existing prompts and workflows untouched and avoids risky unrelated prose edits, at the cost of increasing total shipped prompt/workflow word count by the exact size of the new reviewer prompt and Step 15 steps.
  - B) Keep both ceilings unchanged by trimming an equal number of words from unrelated existing prompts and workflows during build — keeps total word count flat, at the cost of touching unrelated shipped prompts/workflows and widening the diff outside P-1's scope.
  - Recommended: A) Approve raising the `prompts` and `workflows` word ceilings via `pnpm bkit:text:ceiling update` (`Decision order` step 1 `Scope discipline` and step 5 maintainability — owner already approved adding the 41st prompt in Q189 A, and trimming unrelated prompts/workflows violates scope discipline and risks prose regressions).
  - Default if unanswered: the plan stops at Gate 1 until you answer (sensitive-file confirmation required per `.agents/rules.md` § Sensitive files and `docs/security.md` § Word ceiling update).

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
| **Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and tracked elsewhere (#1331, `1300-manager-answers-honoured-only-in-bound-runs`). | #1331 and existing `1300-*` decisions |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Auto-copy newly created sibling test-helper files into detached pre-fix worktrees | `docs/deferrals.jsonl` (`927-auto-copy-sibling-test-helpers-to-parent-worktree`) | `tests-base.ts` detached-worktree candidate overlay (Task 3) | Keep deferred — requires stack-specific import resolution; failing closed on `red-not-loaded` matches design Q182 A and `Stack-agnostic`. |
| Atomic stage-and-rename for `tests base --out` | `docs/deferrals.jsonl` (`1052-helper-timers-build-challenge-low-bkit-core-engine-commands-workflow-tests-base-ts-1081`) | `.bkit/core/engine/commands/workflow/tests-base.ts` (Task 3) | Keep deferred — separate `LOW` challenge finding outside P-1's replay scope (`Scope discipline`). |
| `orderWorkflowRows` slot-teleport edge case on untimestamped rows | `docs/deferrals.jsonl` (`1062-code-step-re-challenge-low-bkit-core-engine-commands-workflow-tests-ts-934`) | `.bkit/core/engine/commands/workflow/tests.ts` (Task 2) | Keep deferred — unrelated `LOW` edge case outside P-1's red-replayed folding (`Scope discipline`). |
| Taken-over planned test going green without recorded red | `docs/failures.jsonl` (`takeover-test-never-required-red`) | `tests.ts` takeover baseline & Step 15 `UNPROVEN` audit (Tasks 2, 4) | Keep separate — P-1 resolves `RedTest.from` takeover chains cleanly during replay, while changing takeover red enforcement in Step 7 needs its own bugfix. |
| Antigravity CLI validator rejecting model pins on all 40 agent files | `docs/failures.jsonl` (`antigravity-cli-rejects-bkit-agent-model-pins`) | Adding the 41st prompt rendered for Antigravity (Tasks 6, 10) | Keep separate — pre-existing host-renderer bug across all agent files; do not bundle into P-1. |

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
- [x] **Project Context:** Queried `docs/knowledge.jsonl` (158 active rows; read `tests-command-shared-lock-classifier-import-direction` and `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`), `docs/decisions.jsonl` (`927-prove-at-parent-shared-in-tests-base`, `927-debug-tests-prove-engine-check-for-already-fixed`, `1300-manager-answers-honoured-only-in-bound-runs`, `489-no-code-without-a-production-caller`, `611-unit-tier-allows-real-subprocesses-in-tmpdir`), `docs/deferrals.jsonl`, and `docs/failures.jsonl`.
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
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | No existing test-proof capability owner; run `pnpm bkit:graph:refresh` in Task 11 to refresh module graph after new files land. |
| prompts & workflows catalogs | `.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/prompts.md` § Frontmatter Conventions, § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Models; `.bkit/core/.bkit/workflows.md` § Test-first | covered | Update `.bkit/core/.bkit/prompts.md` (41st role) in Task 4 and `.bkit/core/.bkit/workflows.md` (Step 15 replay & `build-test-proof`) in Task 7. |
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
| Cycle-free test-block extraction, diffing, and key identity | `.bkit/core/engine/commands/workflow/test-identity.ts` | `git grep -n "testBlock" .bkit/core/engine/`, `git grep -n "blockHash" .bkit/core/engine/`, `git grep -n "baselineDiff" .bkit/core/engine/`; inspected `test-blocks.ts` (`testSource` vs `tests.ts` `testBlock`) and `docs/capabilities.md` | `tests.ts` defines `testBlock`/`blockHash`/`lineDiff`/`baselineDiff`/`redKey`, but importing `tests.ts` from `test-proof.ts` or `open-decision.ts` creates circular imports (`tests.ts` imports `open-decision.ts` and `test-proof.ts`); `test-blocks.ts` `testSource` has different whole-scope semantics | NEW | Reason (b): extending `tests.ts` directly breaks cycle-free import contracts for `test-proof.ts` (P-1) and `open-decision.ts` (P-2), and `test-blocks.ts` has an incompatible contract (`testSource` includes enclosing hooks/declarations, not test-only lines). `tests.ts` re-exports from `test-identity.ts`. |
| Unit tests for cycle-free test-identity leaf | `.bkit/core/engine/commands/workflow/test-identity.test.ts` | `ls .bkit/core/engine/commands/workflow/test-identity*`; checked `conventions.test.ts` (every `HELPER_SOURCES` module requires a colocated `*.test.ts`) | None — new leaf module | NEW | Reason (a): no test file exists for the new `test-identity.ts` leaf (`conventions.test.ts` requires a colocated test file). |
| Plan matrix test-tier parsing (`e2e` + `Type` column) | `.bkit/core/engine/commands/workflow/plan-blocks.ts` | `git grep -n "derivedTestMatrix" .bkit/core/engine/` and `git grep -n "testTier" .bkit/core/engine/` | `plan-blocks.ts` already parses `Derived Test Matrix` and maps file suffixes to tiers, missing `Type` column extraction and `e2e` classification | EXTEND | Add `typeColumn` / row tier parsing to `derivedTestMatrix()` and `e2e` classification to `testTier()` in `plan-blocks.ts`. |
| Engine-only status row guard (`ENGINE_ROW_TYPES`) | `.bkit/core/engine/ledgers/status.ts` | `git grep -n "ENGINE_ROW_TYPES" .bkit/core/engine/` | `status.ts` `ENGINE_ROW_TYPES` enforces refusal in `bkit status row` | EXTEND | Add `"test-replay-receipt"` and `"test-proof"` to `ENGINE_ROW_TYPES`. |
| Step-duration mark-row filtering (`MARK_ROWS`) | `.bkit/core/engine/commands/workflow/time-split.ts` | `git grep -n "MARK_ROWS" .bkit/core/engine/ scripts/harvest/` | `time-split.ts` `MARK_ROWS` is shared by `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` | EXTEND | Add `"test-replay-receipt"` and `"test-proof"` to `MARK_ROWS`. |
| Step 7 red-failure capture and `red-replayed` state folding | `.bkit/core/engine/commands/workflow/tests.ts` | `git grep -n "RED_PROVEN" .bkit/core/engine/`, `git grep -n "lockBaselines" .bkit/core/engine/`; inspected `scrub-secrets.ts` | `tests.ts` owns `RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `tests red`, and `tests green` | EXTEND | Add `"red-replayed"` to `RedState`/`RED_PROVEN`, capture scrubbed bounded `failureMessage`/`failureDetail` in `tests red`, fold verified `red-replayed` rows (including `newestBlob`) in `redEntries`/`lockBaselines`, and wire `bkit tests replay`. |
| Bounded-timeout process-group execution for `runTestFile` and `install` | `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts` | Inspected `junit.ts` (`runToLog`, `runTestFile`, `appendTestSpan`) and `worktrees.ts` (`install`) | `junit.ts` and `worktrees.ts` already execute `bkit:test:file` and offline-preferred installs, missing explicit `timeoutMs` with process-group termination | EXTEND | Add optional `timeoutMs` + process-group kill to `runToLog`/`runTestFile` (`junit.ts`) and `install()` (`worktrees.ts`). |
| Shared detached-worktree pre-fix runner (`proveAtParent` shape) | `.bkit/core/engine/commands/workflow/tests-base.ts` | Checked `docs/decisions.jsonl` (`927-prove-at-parent-shared-in-tests-base`), `tests-base.ts` (`worktree add --detach`, `copyListed`, `install`, `withCleanup`), `land.ts` (`dropLandTree`) | `tests-base.ts` already runs detached-worktree base checkouts and `withCleanup(() => dropLandTree)` | EXTEND | Extract reusable detached-worktree helper in `tests-base.ts` with build-output `worktreeCopy` filtering, `safeRelative` candidate overlay, bounded-timeout install/test execution, `tests-replay` `test-span` recording, and dead-PID `bkit-replay-*` sweep. |
| Step 15 replay batching, packet sealing, and `--apply` verdict commitment | `.bkit/core/engine/commands/workflow/test-proof.ts` | `git grep -l "test-proof" .bkit/core/engine/`; checked `tests.ts` (4,670 lines) and `docs/decisions.jsonl` (`927-debug-tests-prove-engine-check-for-already-fixed`) | None — no test-proof orchestration module exists (`tests.ts` is already 4,670 lines and `bkit tests prove` is reserved for `/bkit-debug`) | NEW | Reason (a): no replay-batching, packet-sealing, or verdict-commitment module exists; placing it in `test-proof.ts` (wired as `bkit tests replay` in `tests.ts` and listed in `HELPER_SOURCES`) keeps `tests.ts` modular and avoids colliding with `bkit tests prove`. |
| Unit and integration tests for `bkit tests replay` | `.bkit/core/engine/commands/workflow/test-proof.test.ts`, `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | `ls .bkit/core/engine/commands/workflow/test-proof*`; checked `docs/testing.md` § Where tests live | None — new `test-proof.ts` module | NEW | Reason (a): no test files exist for the new `test-proof.ts` module (`conventions.test.ts` requires `test-proof.test.ts`, and `docs/testing.md` requires `*.integration.test.ts` for real git worktree/CLI boundary coverage). |
| Independent single-pass test-proof reviewer prompt (41st role) | `.bkit/core/prompts/bkit-build-test-proof.md` | Checked `.bkit/core/.bkit/prompts.md`, `.bkit/core/prompts/bkit-build-plan-verify.md`, `bkit-plan-review-1.md`, `git grep -n "build-test-proof" .bkit/core/` | `bkit-build-plan-verify.md` reviewed and rejected in design | NEW | Reason (b): extending `bkit-build-plan-verify.md` breaks its Step 8/10 verify contract and callers by adding extra tokens to every verify run, keeping `Bash` open, and mixing incompatible output schemas (owner-approved Q189 A). |
| Prompt catalog & 5-host model/render parity | `.bkit/core/.bkit/prompts.md` | `git grep -n "40 roles" .bkit/core/.bkit/prompts.md`, `git grep -n "27 Opus" .bkit/core/engine/render/` | `.bkit/core/.bkit/prompts.md` is the canonical 12-column model table | EXTEND | Register `bkit-build-test-proof` as the 41st role (28th Opus role, 13th judge) and update `render/models.test.ts` and `render/hosts.test.ts`. |
| Step 15 orchestration and step-table registration | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/engine/commands/workflow/step-table.ts` | Inspected `bkit-build.md` § Step 15 and `step-table.ts` `WORKFLOW_STEPS.build` | `bkit-build.md` Step 15 runs `bkit tests green` before Decision Pause; `step-table.ts` defines build steps for `status resume` and `status-holes.ts` | EXTEND | Wire Step 15 conditional replay/review/retry/`steps finish --step=build-test-proof` in `bkit-build.md` and register `build-test-proof` in `WORKFLOW_STEPS.build`. |
| Build summary side-by-side proof table | `.bkit/core/engine/commands/workflow/summary.ts` | Inspected `summary.ts` (`## Manager Unsticks`, `## Steps`, `## Challenge`) | `summary.ts` renders `build-summary.md` from status rows | EXTEND | Add compact `## Test Proofs` side-by-side table rendered from active-run `test-proof` rows. |
| `outcome.build.testProof` telemetry, validation, stats, and harvest reporting | `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/analysis.ts`, `scripts/harvest/bkit-harvest.mjs` | `git grep -n "BuildBlock" .bkit/core/engine/`, `git grep -n "redTests" scripts/harvest/` | `telemetry.ts` validates `BuildBlock`, `run-facts.ts` builds `outcome.build`, `analysis.ts` renders `bkit stats`, `bkit-harvest.mjs` renders `harvest/stats.md` | EXTEND | Add `testProof` counters to `BuildBlock`, `buildBlock()`, `analysis.ts`, and `bkit-harvest.mjs`. |

## Architecture & Component Changes

Changes are split across five cohesive areas matching `docs/architecture.md` § File placement: Workflow Engine Foundation (`WS-1`), Replay & Verdict Engine (`WS-2`), Independent Reviewer Prompt (`WS-3`), Build Step 15 & Reporting (`WS-4`), and Landing Mirrors & Ceilings (`WS-4`).

**Ledger rows:** `1369-step-15-engine-staged-replay-and-test-proof-verb`, `1369-dedicated-build-test-proof-reviewer-prompt`, `1369-cycle-free-test-identity-leaf-and-block-first-hashing`, `1369-engine-only-test-proof-status-rows-and-step-7-failure-capture`, `1369-replay-shared-stack-and-copy-filtering`, `1369-ws5-managed-run-history-equivalence-authority`, `1369-debug-test-exception-replay-plumbing`, `1369-standalone-replay-opt-out-or-ast-test-slicing`, `1369-retire-plan-test-exception-or-separate-proof-ledger`

### Database Migrations

None — bkit has no database.

### Workflow Engine Foundation (WS-1)

#### [NEW] `.bkit/core/engine/commands/workflow/test-identity.ts`

- **Reuse Check:** `Reuse Inventory` row `Cycle-free test-block extraction, diffing, and key identity` — reason (b).
- Cycle-free leaf exporting `testBlock`, `testSpan`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`, `sameTestName`, and `isGitObjectSha` (preserving `tests.ts` semantics, distinct from `test-blocks.ts` `testSource`). Registered in `conventions.test.ts` `HELPER_SOURCES`.

#### [NEW] `.bkit/core/engine/commands/workflow/test-identity.test.ts`

- **Reuse Check:** `Reuse Inventory` row `Unit tests for cycle-free test-identity leaf` — reason (a).
- Unit tests verifying block extraction, hashing, diffing, and zero import dependency on `tests.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/plan-blocks.ts`

- **Existence Check:** File exists; `derivedTestMatrix` (line 232) and `testTier` (line 167) verified.
- Parse the `Type` column in `derivedTestMatrix()` and extend `testTier()` to classify `e2e` alongside `integration` and `live`.

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** File exists; `ENGINE_ROW_TYPES` (line 754) verified.
- Register `"test-replay-receipt"` and `"test-proof"` in `ENGINE_ROW_TYPES` so `bkit status row` refuses hand-written rows.

#### [MODIFY] `.bkit/core/engine/commands/workflow/time-split.ts`

- **Existence Check:** File exists; `MARK_ROWS` (line 56) verified.
- Register `"test-replay-receipt"` and `"test-proof"` in `MARK_ROWS` so `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs` attribute Step 15 replay/review time accurately.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tests.ts`

- **Existence Check:** File exists; `RedState`, `RedTest`, `RED_PROVEN`, `redEntries`, `lockBaselines`, `testsCommand` verified.
- Re-export identity helpers from `./test-identity.js`; add `"red-replayed"` to `RedState` and `RED_PROVEN`; capture `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` in `tests red`; update `redEntries()` and `lockBaselines()` (including `newestBlob` updates for `block === null` baselines) to fold live-matching `red-replayed` `test-proof` rows without rewriting original `build-tests-red` rows; keep `tests green` read-only with `history-equivalent` staying in `unproven`; wire the `replay` verb on `testsCommand`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/junit.ts` & `.bkit/core/engine/commands/workflow/worktrees.ts`

- **Existence Check:** Files exist; `runToLog`, `runTestFile`, `appendTestSpan` in `junit.ts` and `install` in `worktrees.ts` verified.
- Add optional `timeoutMs` with clean process-group termination to `runToLog`/`runTestFile` and `install()`.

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
- Dedicated single-pass `Stub-replace reviewer` (`effort: xhigh`, `model: claude-opus-5-6`, `tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]`, `permissionMode: acceptEdits`, `maxTurns: 100`) using `PENDING`-stub `Edit` checkpointing and evaluating both Path 2 (`REPLAY_PROVEN`) and Path 1 (`HISTORY_EQUIVALENT`) vs `OWNER_REQUIRED` against untrusted `build-unproven-evidence-{RUN}.md` and the plan's `fails on` clauses.

#### [MODIFY] `.bkit/core/.bkit/prompts.md`

- **Existence Check:** File exists; § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Models verified.
- Add `bkit-build-test-proof` as the 41st role (28th Opus role, 13th judge; standard-judge OpenCode/OpenRouter DeepSeek pin) and update counts (`40` → `41`, `27` → `28`, `12` → `13`, `1/40` → `1/41`). Update `render/models.test.ts` and `render/hosts.test.ts`.

### Build Step 15, Summary & Telemetry (WS-4)

#### [MODIFY] `.bkit/core/workflows/bkit-build.md` & `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** Files exist; `bkit-build.md` § Step 15 (line 1313) and `step-table.ts` `WORKFLOW_STEPS.build` (line 68) verified.
- Wire Step 15 zero-cost clean path, `bkit tests replay` (3-retry `EXIT.AGENT_WAIT` cap), resume short-circuit, `status invocation --step=build-test-proof`, `PENDING` stub seed, single `@bkit-build-test-proof` spawn with untrusted `Context:`, `bkit tests replay --apply`, at most 1 continuation/repair retry, `steps finish --step=build-test-proof --artifact=...`, and `bkit tests green` re-audit. Register `build-test-proof` in `WORKFLOW_STEPS.build` and refresh `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** File exists; `build-summary.md` rendering verified.
- Render compact side-by-side `## Test Proofs` table from active-run `test-proof` rows; omit when none exist.

#### [MODIFY] `.bkit/core/engine/ledgers/telemetry.ts`, `.bkit/core/engine/commands/workflow/run-facts.ts`, `.bkit/core/engine/commands/analysis.ts`, `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** Files exist; `BuildBlock`, `buildBlock`, `computePlanReviewStats`, `MARK_ROWS` verified.
- Add, validate, compute, and report all 12 `outcome.build.testProof` counters in `.bkit/stats.jsonl`, `bkit stats`, and `harvest/stats.md`, verifying `MARK_ROWS` timing attribution and `tests-replay` `test-span` visibility in `outcome.testsLock`.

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
| `.bkit/core/.bkit/prompts.md` | Register `bkit-build-test-proof` (41st role) across § Effort tiers, § Tool set patterns, § `maxTurns` calibration, § Models (12-column row), and update role/judge counts. |
| `.bkit/core/.bkit/workflows.md` | Document Step 15 automatic pre-fix replay, `red-replayed` state, and the `build-test-proof` step. |
| `docs/observability.md` | Document canonical `[bkit-tests]` replay/apply stderr log signatures, `.bkit/friction.jsonl` `tool-failure` hooks, `tests-replay` `test-span` visibility, and `outcome.build.testProof` counters. |
| `.bkit/instructions.md` | Sync shared instruction registry via `pnpm instructions:sync` after prompt and workflow edits. |
| `docs/capabilities.md` | Refresh module graph via `pnpm bkit:graph:refresh` after landing `test-identity.ts` and `test-proof.ts`. |

## Rollback Strategy

Code-only — `git revert` sufficient. Downgrading `@cbartens/bkit` to a version predating `P-1` must revert `bkit-build.md`, `bkit-build-test-proof.md`, and all five rendered host mirrors together (`bkit upgrade`). Older engine versions safely ignore `test-replay-receipt` and `test-proof` rows in `status.jsonl` (re-surfacing `red-replayed` items as `unproven` if Step 15 re-runs) and ignore unknown `outcome.build.testProof` keys.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2)

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract cycle-free `test-identity.ts` leaf and extend `plan-blocks.ts` test-tier parsing
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-identity.ts`: cycle-free leaf exporting `testBlock`, `testSpan`, `blockHash`, `lineDiff`, `baselineDiff`, `redKey`, `sameTestName`, and `isGitObjectSha`
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-identity.test.ts`: unit tests verifying block extraction, hashing, diffing, and zero import dependency on `tests.ts`
  - **READ:** `docs/architecture.md`: file placement and package boundaries
  - **READ:** `docs/testing.md`: unit tier rules and naming conventions
  - **READ:** `testBlock` in `.bkit/core/engine/commands/workflow/tests.ts`: existing test-block extraction semantics
  - **READ:** `blockHash` in `.bkit/core/engine/commands/workflow/tests.ts`: existing SHA-1 block hashing
  - **READ:** `lineDiff` in `.bkit/core/engine/commands/workflow/tests.ts`: existing LCS unified diff helper
  - **READ:** `baselineDiff` in `.bkit/core/engine/commands/workflow/tests.ts`: existing baseline diff helper
  - **READ:** `redKey` in `.bkit/core/engine/commands/workflow/tests.ts`: existing planned-test lookup key
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export identity helpers from `./test-identity.js`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `commands/workflow/test-identity.ts`
  - **UPDATE:** `derivedTestMatrix` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: parse the `Type` column into row tier metadata
  - **UPDATE:** `testTier` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: classify `e2e` alongside `integration` and `live`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plan-blocks.test.ts`: add tier parsing and `e2e` classification coverage
  - **DONE WHEN:** `test-identity.ts` exports all identity helpers without importing `tests.ts`, `tests.ts` re-exports them, `conventions.test.ts` passes, `plan-blocks.ts` parses matrix tiers and `e2e`, and all Task 1 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `extracts testBlock and computes blockHash without importing tests.ts` fails on missing `test-identity.ts` module or missing `testBlock`/`blockHash` exports
    - `.bkit/core/engine/commands/workflow/test-identity.test.ts` `computes lineDiff and baselineDiff across edits and missing baselines` fails on missing `lineDiff`/`baselineDiff` exports
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `parses matrix Type column and classifies e2e in testTier` fails on `testTier` returning Unit for e2e files and `derivedTestMatrix` omitting the tier column

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `MARK_ROWS`), capture Step 7 red failures, and fold `red-replayed` in `tests.ts`
  - **READ:** `docs/data-schema.md`: active `status.jsonl` record schemas
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: credential and path scrubbing contract
  - **UPDATE:** `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts`: register `"test-replay-receipt"` and `"test-proof"` so `bkit status row` refuses hand-written rows
  - **UPDATE:** `MARK_ROWS` in `.bkit/core/engine/commands/workflow/time-split.ts`: register `"test-replay-receipt"` and `"test-proof"` so step timing skips them
  - **UPDATE:** `RED_PROVEN` in `.bkit/core/engine/commands/workflow/tests.ts`: add `"red-replayed"` to `RedState` and `RED_PROVEN`; capture `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` in `tests red`
  - **UPDATE:** `redEntries` in `.bkit/core/engine/commands/workflow/tests.ts`: fold live-matching `test-proof` (`outcome === "red-replayed"`) rows without mutating original `build-tests-red` rows and keep `history-equivalent` in `unproven`
  - **UPDATE:** `lockBaselines` in `.bkit/core/engine/commands/workflow/tests.ts`: fold `red-replayed` baselines and update `newestBlob` alongside `build-tests-red` rows so `block === null` `red-replayed` proofs never revert to `drifted`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `test-replay-receipt`, `test-proof`, `MARK_ROWS`, and optional `RedTest` failure fields
  - **UPDATE:** `docs/data-schema.md`: document `test-replay-receipt`, `test-proof`, and optional `RedTest` failure fields
  - **UPDATE:** `.bkit/core/engine/ledgers/status.test.ts`: test refusal of hand-written `test-replay-receipt` and `test-proof` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/time-split.test.ts`: test `MARK_ROWS` skips `test-replay-receipt` and `test-proof`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: test Step 7 failure capture, `red-replayed` folding, `newestBlob` locking, and sibling-preserving hash invalidation
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit status row` refuses `test-replay-receipt` and `test-proof`, `time-split.ts` skips both in step timing, `tests red` records scrubbed bounded failure text, `redEntries`/`lockBaselines` fold live `red-replayed` rows without mutating `build-tests-red` rows, docs match, and all Task 2 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/ledgers/status.test.ts` `refuses hand-written test-replay-receipt and test-proof rows via ENGINE_ROW_TYPES` fails on `ENGINE_ROW_TYPES` allowing hand-written `test-replay-receipt` or `test-proof` rows
    - `.bkit/core/engine/commands/workflow/time-split.test.ts` `skips test-replay-receipt and test-proof mark rows in step timing` fails on `MARK_ROWS` omitting `test-replay-receipt` and `test-proof`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` fails on `build-tests-red` `RedTest` entries omitting `failureMessage` and `failureDetail`
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red` fails on `redEntries` and `lockBaselines` ignoring `red-replayed` `test-proof` rows or drifting `block === null` baselines
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs` fails on stale `red-replayed` row remaining proven after editing the proven test or invalidating an untouched sibling test

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner
  - **READ:** `docs/security.md`: subprocess argv safety and path containment rules
  - **READ:** `dropLandTree` in `.bkit/core/engine/commands/land.ts`: worktree unlock, force-remove, prune, and directory removal lifecycle
  - **UPDATE:** `runToLog` in `.bkit/core/engine/commands/workflow/junit.ts`: support optional `timeoutMs` with process-group termination on timeout
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: propagate `timeoutMs` and surface deterministic timeout metadata
  - **UPDATE:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: support optional `timeoutMs` (default 180s for replay) with process-group termination
  - **UPDATE:** `testsBaseVerb` in `.bkit/core/engine/commands/workflow/tests-base.ts`: extract shared detached-worktree runner (`proveAtParent` shape) with build-output-filtered `copyListed` (`dist`, `build`, `.next`, `out` skipped with `[bkit-tests] replay copy filtered`), `bkit:test:file` check, bounded-timeout offline-preferred install, `safeRelative`-validated candidate overlay without mutating active checkout, bounded-timeout `runTestFile` (default 120s capped within `resolveLoadBudgetS` / lock hold limit), `tests-replay` `test-span` recording including `load-high` visibility, `withCleanup(() => dropLandTree)`, and pre-run dead-PID `bkit-replay-*` temp directory sweep scoped to this repo
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: add timeout and process-group termination test
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: add detached-worktree overlay, build-output filter, dead-PID sweep, and `tests-replay` `test-span` tests
  - **DONE WHEN:** `tests-base.ts` exports the shared bounded-timeout detached-worktree runner reusing `dropLandTree`, `tests-base` existing tests stay green, and all Task 3 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `terminates timed-out runTestFile process group and maps timeout cleanly` fails on `runTestFile` lacking `timeoutMs` support and letting a hanging child run past the budget
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup` fails on missing shared replay runner export or active-checkout mutation / leaked detached worktree
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `filters build-output directories from worktreeCopy and logs replay copy filtered` fails on `dist` or `build` copy entries being copied into the pre-fix worktree without `[bkit-tests] replay copy filtered`
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout` fails on stale dead-PID `bkit-replay-*` directory surviving pre-run sweep
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `records tests-replay test-span including load-high contention` fails on `tests-replay` `test-span` rows being omitted when `load-high` occurs

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Create `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, and evidence packet sealing (`bkit tests replay`)
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.ts`: `bkit tests replay` preparation — resume short-circuit (`needsReview: false`), `RedTest.from` takeover-chain resolution to `originTask`'s pre-renumbering `build-group-start` ancestor SHA via `resolveGroupStartSha` + `git merge-base --is-ancestor`, legacy `build-tests-red-{G}-{A}.md` fallback with `[bkit-tests]` warning, closed `ReplaySkipReason` classifier (including shared-stack detection for non-unit tiers via `plan-blocks.ts` with zero opt-out flag), direct live candidate verification (`runTestFile` + `judgeGreen` bound to `candidateBlob`, `candidateFileSha256`, `candidateBlock`), batched `preFixSha` replay via `tests-base.ts`, mechanical floor (`judgeRed === "red"`), `scrubSecrets` + 500/2,000/4,000 bounds, incremental `test-replay-receipt` persistence with `EXIT.AGENT_WAIT` retry cap 3 (`wait-budget-exceeded`), exit `124`/timeout (`replay-timeout`), exit `73` (`lock-refused`), distinct-checkout cap 4 (`replay-budget-exceeded`), untrusted-fenced `build-unproven-evidence-{RUN}.md` sealing, canonical `[bkit-tests]` stderr diagnostics, and best-effort `.bkit/friction.jsonl` `tool-failure` rows
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: unit tests for origin resolution, safe-skips, mechanical floor, packet sealing, short-circuit, and incremental `EXIT.AGENT_WAIT` resume
  - **CREATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: integration test executing batched pre-fix replay and live candidate verification against a real temporary git repo
  - **READ:** `docs/security.md`: untrusted fencing and subprocess safety rules
  - **READ:** `docs/observability.md`: `[bkit-tests]` prefix and `.bkit/friction.jsonl` conventions
  - **READ:** `resolveGroupStartSha` in `.bkit/core/engine/commands/workflow/open-decision.ts`: rebase-aware group-start commit mapping
  - **READ:** `scrubSecrets` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts`: secret and path redaction
  - **READ:** `judgeRed` in `.bkit/core/engine/commands/workflow/tests.ts`: mechanical-floor red classifier
  - **READ:** `judgeGreen` in `.bkit/core/engine/commands/workflow/tests.ts`: live candidate green classifier
  - **UPDATE:** `testsCommand` in `.bkit/core/engine/commands/workflow/tests.ts`: wire `replay` verb delegating to `test-proof.ts`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: register `commands/workflow/test-proof.ts`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit tests replay` resolves takeover origins, applies all closed `ReplaySkipReason` rules, verifies live candidates, runs batched isolated replays through `tests-base.ts`, writes incremental `test-replay-receipt` rows and fenced `build-unproven-evidence-{RUN}.md`, and all Task 4 unit and integration tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `resolves takeover chain back to originating task pre-renumbering groupStartSha` fails on takeover test replaying against wrong group or failing to resolve `originTask` `build-group-start`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics` fails on non-unit shared-stack replay running unsafely or missing closed skip reasons and `[bkit-tests]` logs
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous` fails on non-`red` replay states passing the mechanical floor
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof` fails on unfenced/unscrubbed packet payload, missing legacy red-log warning, or failing to return `needsReview: false` when already proven
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts` fails on repeating completed `preFixSha` checkouts or exceeding the 3-retry cap without `wait-budget-exceeded`
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `executes batched pre-fix replay and live candidate check end-to-end against a real git worktree` fails on `bkit tests replay` missing or failing to record `test-replay-receipt` and evidence packet on a real git checkout

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract
  - **READ:** `docs/security.md`: cross-host engine trust boundary and live hash verification rules
  - **READ:** `docs/observability.md`: `[bkit-tests]` stderr diagnostics and `.bkit/friction.jsonl` `tool-failure` rows
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.ts`: parse `build-test-proof-{RUN}.md`, validate schema, `evidenceHash`, matching `test-replay-receipt`, mechanical floor (`replay.status === "red"` and `candidatePassed === true` for `REPLAY_PROVEN`; original red and `candidatePassed === true` for `HISTORY_EQUIVALENT`), live on-disk hashes (`candidateBlock` when non-null, else `candidateBlob` + `candidateFileSha256`), append idempotent `test-proof` rows (`proofId` from `evidenceHash`), enforce strict exit-code contract (exit `0` with `{ applied, rejected, repairable }` JSON on clean runs or per-test fail-closed rejections; non-zero only on `EXIT.USAGE` / `EXIT_NO_STATUS`), emit `[bkit-tests]` stderr diagnostics and best-effort `.bkit/friction.jsonl` `tool-failure` rows on schema/interruption errors
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.test.ts`: add `--apply` idempotency, refusal, sibling preservation, and malformed-output unit tests
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: add end-to-end `bkit tests replay --apply` + `bkit tests green` clearance integration test
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit tests replay --apply` verifies every verdict against live hashes and receipt floors, appends idempotent `test-proof` rows, exits `0` fail-closed on per-test/schema rejections, `bkit tests green` clears `red-replayed` without touching `build-tests-red` while leaving `history-equivalent` unproven, and all Task 5 unit and integration tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match` fails on `--apply` not appending idempotent `test-proof` rows with deterministic `proofId`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift` fails on `--apply` promoting an invalid verdict or exiting non-zero instead of returning `{ applied, rejected, repairable }`
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null` fails on sibling edits invalidating untouched proofs or `candidateBlock === null` skipping `candidateBlob`/`candidateFileSha256` checks
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15` fails on malformed/interrupted `build-test-proof-{RUN}.md` crashing or omitting `[bkit-tests]` stderr and `.bkit/friction.jsonl` logging
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green without rewriting build-tests-red and leaves history-equivalent unproven` fails on `bkit tests green` keeping `red-replayed` in `unproven` or clearing `history-equivalent` prematurely

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4)

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog and render parity tests
  - **CREATE:** `.bkit/core/prompts/bkit-build-test-proof.md`: dedicated single-pass `Stub-replace reviewer` (`effort: xhigh`, `model: claude-opus-5-6`, `tools: [Read, Grep, Glob, mcp__serena__*, Write, Edit]`, `permissionMode: acceptEdits`, `maxTurns: 100`) with `PENDING`-stub `Edit` checkpointing and dual-path `REPLAY_PROVEN` | `HISTORY_EQUIVALENT` | `OWNER_REQUIRED` machine-parseable per-test schema
  - **READ:** `.bkit/core/prompts/bkit-plan-review-1.md`: `Stub-replace reviewer` frontmatter and `PENDING`-stub structure
  - **READ:** `docs/security.md`: untrusted-content header contract for specialist prompts
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: add `bkit-build-test-proof` to § Effort tiers, § Tool set patterns, § `maxTurns` calibration, and § Models 12-column table (standard-judge OpenCode/OpenRouter DeepSeek pin) and update counts (`40` → `41`, `27` → `28`, `12` → `13`, `1/40` → `1/41`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/models-table-parity.test.ts`: add assertion that `bkit-build-test-proof` exists in § Models with `claude-opus-5-6`, `xhigh`, and `100`
  - **UPDATE:** `parseModelLookup` in `.bkit/core/engine/render/models.test.ts`: update 27 Opus roles → 28
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: update 40 shipped prompt count → 41
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-test-proof.md` exists with valid frontmatter and dual-path schema, `.bkit/core/.bkit/prompts.md` registers the 41st role cleanly, and `models-table-parity.test.ts`, `models.test.ts`, and `hosts.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` `registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns` fails on `bkit-build-test-proof` missing from `.bkit/core/prompts/` and `.bkit/core/.bkit/prompts.md` § Models
    - `.bkit/core/engine/render/models.test.ts` `pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol` fails on Opus role count still being 27 instead of 28
    - `.bkit/core/engine/render/hosts.test.ts` `no shipped bkit prompt source contains autoCompactWindow` fails on shipped prompt count still being 40 instead of 41

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, and `build-test-proof` step registration in `bkit-build.md` and `step-table.ts`
  - **READ:** `docs/security.md`: naming fenced untrusted artifacts on subagent `Context:` lines
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: extend Step 15 with zero-cost clean path when `UNPROVEN_TESTS` is empty, `bkit tests replay` (3-retry `EXIT.AGENT_WAIT` cap), resume short-circuit (`needsReview: false` or existing `build-test-proof-{RUN}.md`), `bkit status invocation --workflow=build --step=build-test-proof`, `PENDING`-stub seed, single `@bkit-build-test-proof` spawn with `build-unproven-evidence-{RUN}.md` named untrusted on `Context:`, `bkit tests replay --apply`, at most 1 continuation/repair retry on `Interrupted review` or `repairable: true`, `bkit steps finish --workflow=build --step=build-test-proof --artifact=...` committing both proof artifacts, and re-running `bkit tests green` so cleared `red-replayed` tests skip Decision Pause
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: register `{ step: "build-test-proof", number: 15, title: "Summary", resumeAt: "build-summary" }`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh `bkit-build` tracker render snapshot
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document Step 15 automatic replay, `red-replayed`, and `build-test-proof`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add Step 15 replay/review/step-table shape assertions
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add completeness coverage for conditional `build-test-proof` step rows
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** `bkit-build.md` Step 15 wires replay, single-pass review, retry cap, and `steps finish --step=build-test-proof`, `step-table.ts` and `.bkit/core/.bkit/workflows.md` match, `render/trackers.test.ts` snapshot passes, and all Task 7 tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish` fails on `bkit-build.md` Step 15 missing `bkit tests replay`, `@bkit-build-test-proof`, untrusted `Context:` notice, or `--step=build-test-proof`
    - `.bkit/core/engine/checks/status-holes.test.ts` `recognizes conditional build-test-proof step in build completeness check` fails on `build-test-proof` being unrecognized or triggering false step holes on clean or replay builds

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Render side-by-side `## Test Proofs` table in `summary.ts` and verify `/bkit-ship` zero-re-ask for `red-replayed`
  - **READ:** `docs/data-schema.md`: `test-proof` row fields rendered in summary
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: read active-run `test-proof` rows and render compact `## Test Proofs` side-by-side table in `build-summary.md` (test, original red state/failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, reviewer verdict); omit section when no proof rows exist
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: test `## Test Proofs` table rendering and omission on clean builds
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: verify `bkit decisions pending` returns zero pending items for builds cleared solely by `red-replayed`
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `build-summary.md` renders side-by-side `## Test Proofs` tables when `test-proof` rows exist and omits the section on clean builds, `/bkit-ship` `decisions pending` reports zero re-asks for `red-replayed` runs, and all Task 8 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders side-by-side Test Proofs table in build summary for red-replayed and history-equivalent rows` fails on `build-summary.md` omitting `## Test Proofs` or its original/replay/verdict columns
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `omits Test Proofs section when build has no test-proof rows` fails on an empty `## Test Proofs` section appearing in a clean build summary
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `bkit decisions pending reports zero pending items for builds cleared solely by red-replayed` fails on `decisions pending` surfacing an already `red-replayed` test

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Add `outcome.build.testProof` telemetry, validation, `bkit stats` reporting, and observability documentation
  - **READ:** `docs/observability.md`: `[bkit-tests]` log format, `test-span`, and `bkit stats` reporting conventions
  - **READ:** `docs/data-schema.md`: `.bkit/stats.jsonl` `outcome.build` schema
  - **UPDATE:** `BuildBlock` in `.bkit/core/engine/ledgers/telemetry.ts`: add optional `testProof` counter block (`unprovenInput`, `replayAttempted`, `replayRed`, `replayRejectedFloor`, `replaySkippedByReason`, `verdictReplayProven`, `verdictHistoryEquivalent`, `verdictOwnerRequired`, `reviewerErrors`, `hashDriftRefusals`, `managerVerifiedClosures`, `ownerWaivers`) with normalization and closed `ReplaySkipReason` validation
  - **UPDATE:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: compute `outcome.build.testProof` counters from active-run `test-replay-receipt`, `test-proof`, and `decision-answer` rows and verify `tests-replay` `test-span` attribution in `testsLockBlock`
  - **UPDATE:** `computePlanReviewStats` in `.bkit/core/engine/commands/analysis.ts`: add `computeTestProofStats` aggregation and surface `outcome.build.testProof` counters in `bkit stats` output and `.bkit/stats.md`
  - **UPDATE:** `docs/observability.md`: document canonical `[bkit-tests]` replay/apply stderr log signatures, `.bkit/friction.jsonl` `tool-failure` hooks, `tests-replay` `test-span` visibility, and `outcome.build.testProof` counter definitions
  - **UPDATE:** `docs/data-schema.md`: document `outcome.build.testProof` fields
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document `outcome.build.testProof` fields in § Shared blocks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/run-facts.test.ts`: test `outcome.build.testProof` computation and `tests-replay` `test-span` inclusion in `outcome.testsLock`
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.test.ts`: test `outcome.build.testProof` validation and rejection of unknown `replaySkippedByReason` keys
  - **UPDATE:** `.bkit/core/engine/commands/analysis.test.ts`: test `bkit stats` aggregation and rendering of `testProof` counters
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `telemetry.ts`, `run-facts.ts`, and `analysis.ts` compute, validate, and display all 12 `outcome.build.testProof` counters, `tests-replay` spans appear in `outcome.testsLock`, `docs/observability.md` / `docs/data-schema.md` / `.bkit/core/.bkit/jsonl.md` match, and all Task 9 unit tests pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `computes outcome.build.testProof counters from test-replay-receipt and test-proof rows` fails on `buildBlock` omitting `testProof` or miscounting receipts/verdicts/skips
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `includes tests-replay test-span wait and hold time in outcome.testsLock` fails on `tests-replay` `test-span` rows being excluded from `testsLockBlock`
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys` fails on unknown `replaySkippedByReason` keys being accepted or valid `testProof` blocks failing validation
    - `.bkit/core/engine/commands/analysis.test.ts` `aggregates and surfaces outcome.build.testProof counters in bkit stats output` fails on `bkit stats` omitting `testProof` counts when build outcomes carry them

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Update `bkit-harvest.mjs` for `MARK_ROWS`/`outcome.build.testProof`, sync shared instructions, apply owner-approved word ceiling, rebuild `dist/`, re-render all five host mirrors, and verify packed tarball
  - **READ:** `docs/technology.md`: build, mirror, prose, and packed-package verification rules
  - **READ:** `docs/security.md`: § Word ceiling update two-step owner-approval flow
  - **READ:** `docs/capabilities.md`: capability graph refresh rules
  - **UPDATE:** `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs`: verify `test-replay-receipt` and `test-proof` skipping via shared `MARK_ROWS`, fold and validate `outcome.build.testProof`, and surface it in `harvest/stats.md`
  - **UPDATE:** `scripts/harvest/bkit-harvest.test.mjs`: test `MARK_ROWS` step-timing attribution and `outcome.build.testProof` rendering in `harvest/stats.md`
  - **UPDATE:** `.bkit/instructions.md`: dry-run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` then run `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: apply owner-approved `prompts` and `workflows` ceiling raise via `pnpm bkit:text:ceiling update --reason "..." --approved ...` (per Gate 1 Q1 A and `docs/security.md` § Word ceiling update) and verify `pnpm bkit:text:ceiling check` exits 0
  - **UPDATE:** `docs/capabilities.md`: rebuild `dist/` (`pnpm build`), re-render all five host mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`), run `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check`, refresh module graph (`pnpm bkit:graph:refresh`), and run packed-package dogfood (`npm pack --ignore-scripts` → fresh temp folder install → `bkit install`, `bkit upgrade`, `bkit check`)
  - **DEPENDS ON:** 6, 7, 8, 9
  - **DONE WHEN:** `bkit-harvest.test.mjs` passes, `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json` are synced and passing, `dist/` and all five host mirrors (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`, `.bkit/`, `docs/templates/`) match source with `bkit check` exit 0, `docs/capabilities.md` is refreshed, and packed-tarball `bkit install` / `bkit upgrade` / `bkit check` succeed in an isolated temp folder
  - **TEST FIRST:**
    - `scripts/harvest/bkit-harvest.test.mjs` `skips test-replay-receipt and test-proof rows in harvest step timing` fails on harvest step-duration calculation counting `test-replay-receipt` or `test-proof` as timed steps
    - `scripts/harvest/bkit-harvest.test.mjs` `surfaces outcome.build.testProof counters in harvest stats report` fails on `harvest/stats.md` omitting `testProof` telemetry when build runs carry it

<!-- bkit:task 10 end -->

<!-- bkit:group 2 end -->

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
- [ ] **Test Synchronization:** `render/models.test.ts` (28 Opus / 13 Sonnet roles), `render/hosts.test.ts` (41 shipped prompts), `models-table-parity.test.ts`, `workflow-shape.test.ts`, `status-holes.test.ts`, `render/trackers.test.ts` snapshot, `conventions.test.ts` (`HELPER_SOURCES`), `instructions.test.ts`, and `agent-text-ceiling.test.ts` all pass.
- [ ] **Build Configuration:** `tsconfig.json` compiles `.bkit/core/engine/` (including `test-identity.ts` and `test-proof.ts`) into `dist/` while excluding `*.test.ts` and `*.integration.test.ts`; `pnpm bkit:check:dist` passes.
- [ ] **Unit (`test-identity.test.ts`, `plan-blocks.test.ts`, `status.test.ts`, `time-split.test.ts`, `tests.test.ts`, `junit.test.ts`, `tests-base.test.ts`, `test-proof.test.ts`, `summary.test.ts`, `decisions.test.ts`, `run-facts.test.ts`, `telemetry.test.ts`, `analysis.test.ts`, `scripts/harvest/bkit-harvest.test.mjs`):** All 38 `Derived Test Matrix` unit/static cases pass under `pnpm test:coverage:unit` and `pnpm test:harvest`.
- [ ] **Integration (`test-proof.integration.test.ts`):** Batched detached-worktree pre-fix replay, live candidate check, `--apply` commitment, and `bkit tests green` `red-replayed` clearance pass against real temporary git repositories under `pnpm test:integration`.
- [ ] **Packed Package & Prose/Graph Checks:** `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, `pnpm bkit:graph:check`, and `npm pack --ignore-scripts` installed into an empty temp directory running `bkit install`, `bkit upgrade`, and `bkit check` all exit 0.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `/bkit-build` on a scratch feature with one rewritten planned unit test and one clean planned unit test; verify Step 15 automatically runs `bkit tests replay` + `@bkit-build-test-proof`, records `red-replayed` without rewriting `build-tests-red`, clears the test with zero `TEST EXCEPTION` lines, renders `## Test Proofs` in `build-summary.md`, and yields zero pending items in `bkit decisions pending`.
- [ ] **Step 2:** Edit the proven test after Step 15 and re-run `bkit tests green`; verify `red-replayed` invalidates automatically and the test returns to `unproven` while an untouched sibling test in the same file stays proven.
- [ ] **Step 3:** Inspect rendered host mirrors (`.claude/agents/bkit-build-test-proof.md`, `.cursor/agents/bkit-build-test-proof.md`, `.codex/agents/bkit-build-test-proof.toml`, `.opencode/agents/bkit-build-test-proof.md`, `.agents/plugins/bkit/agents/bkit-build-test-proof.md`) after `bkit upgrade` to confirm model pins, effort, and tool allowlists match `.bkit/core/.bkit/prompts.md`.
