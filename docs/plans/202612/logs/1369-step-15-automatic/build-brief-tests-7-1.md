# Brief: group 7 — Challenge round 1 findings (tests)

Plan: Step 15 Automatic Pre-Fix Replay and Independent Test-Proof Review (P-1) Implementation Plan

## Why and what

### Context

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

### Narrative

When a build finishes with a planned test that was rewritten or could not be proved failing in history, the build automatically replays the current test against the task's isolated pre-fix code and asks an independent reviewer to verify the captured failure so genuinely proven tests clear without interrupting anyone. Unsafe or unprovable tests skip cleanly and stay `unproven` for the existing Step 15 pause (managed-run Path 1 `by: manager` closure for remaining history-only gaps ships separately in follow-up Plan `P-2` / `WS-5`).

### Success Criteria

1. At Step 15 of every build (managed, standalone, and headless), each `unproven` planned test is automatically replayed against the original task's isolated `groupStartSha` and candidate; when the mechanical floor passes and `@bkit-build-test-proof` confirms the replay failure exercised the task's `fails on` behaviour, the engine records `red-replayed` with a side-by-side evidence row without rewriting the original red row.
2. Unsafe or impossible replays (missing test file, `bkit:test:file` undeclared, no safe `groupStartSha`, shared local stack for non-unit tiers, or timeout/lock refusal) skip cleanly with no opt-out flag and leave the test `unproven`.
3. `red-replayed` rows invalidate automatically on post-replay edits to the proven test and `/bkit-ship` reads verified `red-replayed` rows without re-asking the owner.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **WS-5 / Suggested Plan P-2 (conditional Group 2 `workflow:build.test-proof-equivalent` manager authority, attended `UNPROVEN` `--by=worker` guard, canonical `UNPROVEN` title validation, `by: manager` `verified: true`/`assumed: false`/`proofRef`, `[bkit-decisions]` refusal diagnostics)** | `Exempt` — explicitly split into Suggested Plan `P-2` (`WS-5`) by parent design `docs/plans/202612/1333-manager-accept-test-design.md` § Suggested Plans and owner decision Q190 A; `P-1` makes zero changes to Group 4 owner-only decision authority. Mirrored to `docs/deferrals.jsonl` (`1369-ws5-managed-run-history-equivalence-authority`). | Follow-up Plan `P-2` (`WS-5`, requires `P-1`) |
| **`/bkit-debug` test-exception plumbing** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope because `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` pause; sharing the detached-worktree runner in `tests-base.ts` keeps replay reusable without speculative debug code. Mirrored to `docs/deferrals.jsonl` (`1369-debug-test-exception-replay-plumbing`). | Parent design `Out of Scope` / future `/bkit-debug` cycle |
| **Standalone opt-out config flags or AST-level test slicing** | `Exempt` — explicitly excluded by owner Q182 A constraint 2 and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope; whole-file overlay failing closed on `red-not-loaded` stays stack-agnostic. Mirrored to `docs/deferrals.jsonl` (`1369-standalone-replay-opt-out-or-ast-test-slicing`). | Parent design `Out of Scope` |
| **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger** | `Exempt` — owner-settled Q3 A and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope keep proof rows in `status.jsonl` and retain owner-only `TEST EXCEPTION` lines for actual waivers. Mirrored to `docs/deferrals.jsonl` (`1369-retire-plan-test-exception-or-separate-proof-ledger`). | Parent design `Out of Scope` |
| **Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and tracked elsewhere (#1331, `1300-manager-answers-honoured-only-in-bound-runs`). Mirrored to `docs/deferrals.jsonl` (`1369-other-group4-owner-only-and-active-marker-liveness`). | #1331 and existing `1300-*` decisions |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2) — done
  - TASK 1: Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing — done
  - TASK 2: Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — gaps carried by TASK 11 — done
  - TASK 3: Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner — done
  - TASK 4: Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`) — done
  - TASK 5: Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — gaps carried by TASK 12 — done
- Group 2: Group 1 Planned-Test Fixture Takeovers — done
  - TASK 11: Take over Task 2 planned test fixture in `tests.test.ts` to seed an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 — done
  - TASK 12: Take over Task 5 planned integration test fixture in `test-proof.integration.test.ts` to test `history-equivalent` staying `unproven` and `bkit decisions pending --fid --month` — done
- Group 3: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) — done
  - TASK 6: Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests — done
  - TASK 7: Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support — done
  - TASK 8: Render side-by-side `## Test Proofs` table in `summary.ts` — done
  - TASK 9: Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation — done
  - TASK 10: Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball — done
- Group 4: Holistic Lint Takeover for `analysis.test.ts` — done
  - TASK 13: Take over Task 9 planned test in `analysis.test.ts` to remove `?? ""` conditional on line 2193 (`vitest(no-conditional-in-test)`) — done
- Group 5: Challenge round 1 findings — done
  - TASK 14: Sibling `red-replayed` proof advances `newestBlob` in `lockBaselines`, silently clearing unproved or `OWNER_REQUIRED` `block === null` tests in the same file — done
  - TASK 15: `bkit tests replay --apply` silently accepts empty verdict bodies, unparsed headings, and omitted tests with `repairable: false` and zero diagnostics or retry — done
  - TASK 16: `steps finish --step=build-test-proof` exits `EXIT.NO` (`PENDING left`) when an exhausted reviewer retry leaves `PENDING` or when untrusted evidence in `build-unproven-evidence-{RUN}.md` contains `PENDING` or triple backticks — gaps carried by TASK 27 — done
  - TASK 17: `resolveOriginGroupStart` falls back to the takeover group's own `build-group-start` SHA instead of safe-skipping `no-safe-base` when the originating task lacks an active-run `build-tests-red` row — done
  - TASK 18: Unvalidated `test` paths in `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts` allow path traversal and symlink escape to read arbitrary out-of-repo files, exfiltrate file contents into committed `status.jsonl` and `build-unproven-evidence-{RUN}.md`, and pass out-of-repo paths to `bkit:test:file` — done
- Group 6: Group 5 Planned-Test Takeover for Task 16 — done
  - TASK 27: Take over Task 16 planned test in `test-proof.test.ts` to anchor the negative fence regex to `### replayFailureDetail\n` — done
- Group 7: Challenge round 1 findings — this group
  - TASK 19: `bkit tests replay --apply` ignores top-level `Verdict: FAIL` and still commits `red-replayed` and `history-equivalent` proofs from a review aborted for unreadable or prompt-injected evidence — open
  - TASK 20: `bkit tests replay --apply` persists unscrubbed, unbounded reviewer `failingAssertion` and `rationale` text into committed `status.jsonl` and `build-summary.md`, allowing leaked credentials or local paths to enter public git history — open
  - TASK 21: `distinctShas` budget in `testsReplayVerb` counts skipped tests (`shared-stack`, `file-missing`) before `classifyReplaySkip`, falsely skipping eligible unit checkouts as `replay-budget-exceeded` — open
  - TASK 22: `proveAtParent` aborts the entire `preFixSha` batch on the first file timeout or lock refusal, and `testsReplayVerb` discards completed red replay results for sibling files in that batch — open
  - TASK 23: `run-facts.ts` `ownerWaivers` checks `r.question === "UNPROVEN"`, which `bkit decisions apply --by=owner` never writes on `decision-answer` rows, so real owner waivers always count as `0` — open
- Group 8: Challenge round 1 findings — next
  - TASK 24: `scripts/harvest/bkit-harvest.mjs` `renderReport` aggregates `testProof` over raw unfolded `ledgerRows` and mixes `outcome`, `run`, and `utility` rows, double-counting CI-dispatched build runs — open
  - TASK 25: `sealEvidencePacket` interpolates unsanitized `test`/`testName` above the untrusted fence and omits fence-marker and code-block breakout protection inside the untrusted payload, enabling prompt-injection and metadata spoofing against `@bkit-build-test-proof` — open
  - TASK 26: Duplicate or conflicting per-test verdict blocks in `build-test-proof-{RUN}.md` allow `REPLAY_PROVEN` to override `OWNER_REQUIRED` in `bkit tests replay --apply` — open

### Skills to read

None.

## The work

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** `bkit tests replay --apply` ignores top-level `Verdict: FAIL` and still commits `red-replayed` and `history-equivalent` proofs from a review aborted for unreadable or prompt-injected evidence
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:721` · **Round:** 1
  - **DONE WHEN:** When `build-test-proof-{RUN}.md` carries top-level `Verdict: FAIL`, `runApplyMode` refuses to commit any `test-proof` row from that artifact, logs `[bkit-tests] replay reviewer output invalid (...)`, appends a best-effort `.bkit/friction.jsonl` `tool-failure` row and a `test-proof-apply` row with `reviewerErrors >= 1`, and exits `0` with `applied: []`, a `rejected` entry naming `Verdict: FAIL`, and `repairable: false`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL` fails on `bkit tests replay --apply` committing a `red-replayed` `test-proof` row when the artifact header is `Verdict: FAIL`

<!-- bkit:task 19 end -->

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** `bkit tests replay --apply` persists unscrubbed, unbounded reviewer `failingAssertion` and `rationale` text into committed `status.jsonl` and `build-summary.md`, allowing leaked credentials or local paths to enter public git history
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:881` · **Round:** 1
  - **DONE WHEN:** `runApplyMode` passes `item.failingAssertion` and `item.rationale` through `scrubSecrets(..., top)` and enforces a character cap (500 chars each, matching `failureMessage` and `finding-check`) before appending `test-proof` rows to `status.jsonl`, and `summary.ts` bounds and scrubs rendered `assertion` cells so credentials, URL passwords, and local paths cannot leak into `status.jsonl` or `build-summary.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows` fails on `bkit tests replay --apply` writing raw token strings, local paths, and unbounded text from `failingAssertion` and `rationale` verbatim into `status.jsonl`

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** `distinctShas` budget in `testsReplayVerb` counts skipped tests (`shared-stack`, `file-missing`) before `classifyReplaySkip`, falsely skipping eligible unit checkouts as `replay-budget-exceeded`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1317` · **Round:** 1
  - **DONE WHEN:** `testsReplayVerb` inserts a `preFixSha` into `distinctShas` only when `classifyReplaySkip()` returns `null` and the test is actually scheduled for a detached worktree checkout, so earlier skipped tests never exhaust the 4-checkout replay budget
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing` fails on a 5th eligible unit test being skipped as `replay-budget-exceeded` when the first 4 distinct SHAs were skipped with `shared-stack`

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [ ] **TASK 22:** `proveAtParent` aborts the entire `preFixSha` batch on the first file timeout or lock refusal, and `testsReplayVerb` discards completed red replay results for sibling files in that batch
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1419` · **Round:** 1
  - **DONE WHEN:** `proveAtParent()` records per-file `replay-timeout` and `lock-refused` outcomes on `ProveAtParentFileResult` while continuing to run sibling files in the same detached worktree, and `testsReplayVerb` skips only the timed-out or lock-refused file while preserving `judgeRed` evaluation for sibling files in the batch
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` fails on `proveAtParent` aborting with `ok: false` and skipping remaining files after one file hits `testTimeoutMs`

<!-- bkit:task 22 end -->

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** `run-facts.ts` `ownerWaivers` checks `r.question === "UNPROVEN"`, which `bkit decisions apply --by=owner` never writes on `decision-answer` rows, so real owner waivers always count as `0`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/run-facts.ts:659` · **Round:** 1
  - **DONE WHEN:** `buildBlock()` identifies `Question: UNPROVEN` decision files via `decisionDir` (matching `r.file` against decision headers alongside `r.question === "UNPROVEN"`) and folds per `(file, q)`, so real `bkit decisions apply --by=owner` `Accept` rows on `Question: UNPROVEN` pauses increment `outcome.build.testProof.ownerWaivers`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/run-facts.test.ts` `counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files` fails on `buildBlock` returning `ownerWaivers: 0` when a `by: "owner"` `decision-answer` row names a `Question: UNPROVEN` decision file without a synthetic `question` field

<!-- bkit:task 23 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `tests-base.ts` shared detached-worktree runner overlays candidate test files via `safeRelative` without mutating the active checkout and cleans up via `dropLandTree` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` filters build-output directories (`dist`, `build`, `.next`, `out`) from `worktreeCopy` and emits `[bkit-tests] replay copy filtered` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` sweeps dead-PID `bkit-replay-*` temporary directories scoped to the repository before creating a new detached worktree | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `tests-base.ts` records `tests-replay` `test-span` rows including `load-high` contention `waitMs` | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 3 |
| `test-proof.ts` traces `RedTest.from` takeover chains back to the originating task's pre-renumbering `build-group-start` ancestor SHA (or safe-skips `no-safe-base`) | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` skips shared-stack non-unit tiers (`BKIT_LOCAL_STACK` or unnamed local-stack locks) while replaying unit tests everywhere and all tiers in stack-free repos, and classifies every closed `ReplaySkipReason` (`file-missing`, `script-undeclared`, `worktree-install-off`, `adopt-mode`, `install-failed`, `replay-budget-exceeded`, `replay-timeout`, `lock-refused`, `wait-budget-exceeded`) with `[bkit-tests]` diagnostics | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` enforces the mechanical floor (`judgeRed === "red"`), rejecting `red-not-loaded`, `missing`, `no-report`, `lint`, and `vacuous` as `rejected-floor` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` seals a single untrusted-fenced scrubbed evidence packet (500 / 2,000 / 4,000 bounds), falls back to legacy red logs with warning, and short-circuits (`needsReview: false`) when live proofs cover all unproven tests | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `test-proof.ts` persists incremental `test-replay-receipt` rows per checkout so `EXIT.AGENT_WAIT` retries resume only unfinished checkouts up to cap 3 | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 4 |
| `bkit tests replay --apply` appends idempotent `test-proof` rows (`red-replayed` and `history-equivalent`) when schema, `evidenceHash`, mechanical floor, and live hashes match | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` fails closed with exit `0` and structured `{ applied, rejected, repairable }` JSON on `evidenceHash` mismatch, failed floor, or live hash drift | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking `candidateBlob` + `candidateFileSha256` when `candidateBlock === null` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `bkit tests replay --apply` emits `[bkit-tests]` diagnostics and best-effort `.bkit/friction.jsonl` `tool-failure` rows on malformed/interrupted reviewer output without aborting Step 15 | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 5 |
| `run-facts.ts` computes all 12 `outcome.build.testProof` counters from active-run `test-replay-receipt` and `test-proof` rows | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| `run-facts.ts` `testsLockBlock()` counts `load-high` `tests-replay` `test-span` wait time and give-ups in `outcome.testsLock` | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 9 |
| rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 15 |
| seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 16 |
| safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 17 |
| rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 18 |
| refuses symlinked candidate overlay source escaping the checkout in proveAtParent | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 18 |
| refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 19 |
| scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 20 |
| does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 21 |
| preserves sibling file replay results when another file in the same preFixSha batch times out | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 22 |
| counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files | Unit | `.bkit/core/engine/commands/workflow/run-facts.test.ts` | 23 |
| sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 25 |
| rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 26 |
| `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 27 |
