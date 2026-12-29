# Brief: group 5 — Challenge round 1 findings (tests)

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
- Group 5: Challenge round 1 findings — this group
  - TASK 14: Sibling `red-replayed` proof advances `newestBlob` in `lockBaselines`, silently clearing unproved or `OWNER_REQUIRED` `block === null` tests in the same file — open
  - TASK 15: `bkit tests replay --apply` silently accepts empty verdict bodies, unparsed headings, and omitted tests with `repairable: false` and zero diagnostics or retry — open
  - TASK 16: `steps finish --step=build-test-proof` exits `EXIT.NO` (`PENDING left`) when an exhausted reviewer retry leaves `PENDING` or when untrusted evidence in `build-unproven-evidence-{RUN}.md` contains `PENDING` or triple backticks — open
  - TASK 17: `resolveOriginGroupStart` falls back to the takeover group's own `build-group-start` SHA instead of safe-skipping `no-safe-base` when the originating task lacks an active-run `build-tests-red` row — open
  - TASK 18: Unvalidated `test` paths in `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts` allow path traversal and symlink escape to read arbitrary out-of-repo files, exfiltrate file contents into committed `status.jsonl` and `build-unproven-evidence-{RUN}.md`, and pass out-of-repo paths to `bkit:test:file` — open
- Group 6: Challenge round 1 findings — next
  - TASK 19: `bkit tests replay --apply` ignores top-level `Verdict: FAIL` and still commits `red-replayed` and `history-equivalent` proofs from a review aborted for unreadable or prompt-injected evidence — open
  - TASK 20: `bkit tests replay --apply` persists unscrubbed, unbounded reviewer `failingAssertion` and `rationale` text into committed `status.jsonl` and `build-summary.md`, allowing leaked credentials or local paths to enter public git history — open
  - TASK 21: `distinctShas` budget in `testsReplayVerb` counts skipped tests (`shared-stack`, `file-missing`) before `classifyReplaySkip`, falsely skipping eligible unit checkouts as `replay-budget-exceeded` — open
  - TASK 22: `proveAtParent` aborts the entire `preFixSha` batch on the first file timeout or lock refusal, and `testsReplayVerb` discards completed red replay results for sibling files in that batch — open
  - TASK 23: `run-facts.ts` `ownerWaivers` checks `r.question === "UNPROVEN"`, which `bkit decisions apply --by=owner` never writes on `decision-answer` rows, so real owner waivers always count as `0` — open
- Group 7: Challenge round 1 findings — later
  - TASK 24: `scripts/harvest/bkit-harvest.mjs` `renderReport` aggregates `testProof` over raw unfolded `ledgerRows` and mixes `outcome`, `run`, and `utility` rows, double-counting CI-dispatched build runs — open
  - TASK 25: `sealEvidencePacket` interpolates unsanitized `test`/`testName` above the untrusted fence and omits fence-marker and code-block breakout protection inside the untrusted payload, enabling prompt-injection and metadata spoofing against `@bkit-build-test-proof` — open
  - TASK 26: Duplicate or conflicting per-test verdict blocks in `build-test-proof-{RUN}.md` allow `REPLAY_PROVEN` to override `OWNER_REQUIRED` in `bkit tests replay --apply` — open

### Skills to read

None.

## The work

<!-- bkit:task 14 start -->
- [ ] **TASK 14:** Sibling `red-replayed` proof advances `newestBlob` in `lockBaselines`, silently clearing unproved or `OWNER_REQUIRED` `block === null` tests in the same file
  **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:855` · **Round:** 1
  - **DONE WHEN:** `lockBaselines()` in `tests.ts` and the matching `newestBlob` fold in `test-proof.ts` preserve a `block === null` `red-replayed` entry's own `candidateBlob` without updating `newestBlob` for other tasks in the same file, so an edited `block === null` test that failed replay or was rejected `OWNER_REQUIRED` stays drifted and `unproven` in `bkit tests green` even after a sibling test in the same file clears as `red-replayed`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed` fails on `lockBaselines` overwriting an unproved `block: null` task's `blob` with a sibling test's `red-replayed` `candidateBlob` so `bkit tests green` silently omits it from `unproven`
<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** `bkit tests replay --apply` silently accepts empty verdict bodies, unparsed headings, and omitted tests with `repairable: false` and zero diagnostics or retry
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:747` · **Round:** 1
  - **DONE WHEN:** `runApplyMode()` validates that every active-run receipt in the batch has a unique parsed verdict block (rejecting empty bodies, unparsed/omitted tests, and duplicate conflicting entries for the same `(task, test, testName)`), returning `repairable: true` and populated `rejected` entries, logging `[bkit-tests] replay reviewer output invalid`, appending best-effort `.bkit/friction.jsonl` `tool-failure`, and recording `reviewerErrors` on `test-proof-apply`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction` fails on `bkit tests replay --apply` returning empty `rejected` and `repairable: false` without `[bkit-tests]` logging or friction when `build-test-proof-1.md` omits an active receipt or has zero parsed task blocks
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** `steps finish --step=build-test-proof` exits `EXIT.NO` (`PENDING left`) when an exhausted reviewer retry leaves `PENDING` or when untrusted evidence in `build-unproven-evidence-{RUN}.md` contains `PENDING` or triple backticks
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:1352` · **Round:** 1
  - **DONE WHEN:** `sealEvidencePacket()` uses a collision-safe code fence longer than any backtick run in embedded snapshots/diffs, and `steps.ts` / `bkit-build.md` allow `build-test-proof` to complete fail-closed without `placeholderLines()` rejecting untrusted `build-unproven-evidence-{RUN}.md` content or an exhausted-retry `PENDING` verdict artifact, routing remaining unproven tests cleanly to Decision Pause
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING` fails on `sealEvidencePacket` emitting 3-backtick fences that break out when a diff contains triple backticks and `PENDING`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING` fails on `bkit steps finish --step=build-test-proof` exiting non-zero with `PENDING left on line(s)`
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** `resolveOriginGroupStart` falls back to the takeover group's own `build-group-start` SHA instead of safe-skipping `no-safe-base` when the originating task lacks an active-run `build-tests-red` row
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:224` · **Round:** 1
  - **DONE WHEN:** `resolveOriginGroupStart()` returns `{ originTask, preFixSha: null, skipReason: "no-safe-base" }` whenever walking a `RedTest.from` takeover chain encounters a missing `build-tests-red` record for `nextTask` or a cycle in `from`, never falling back to the takeover task's own `group`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start` fails on `resolveOriginGroupStart` returning the takeover group's `parentSha` instead of `{ preFixSha: null, skipReason: "no-safe-base" }`
<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->
- [ ] **TASK 18:** Unvalidated `test` paths in `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts` allow path traversal and symlink escape to read arbitrary out-of-repo files, exfiltrate file contents into committed `status.jsonl` and `build-unproven-evidence-{RUN}.md`, and pass out-of-repo paths to `bkit:test:file`
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/test-proof.ts:1252` · **Round:** 1
  - **DONE WHEN:** A shared repo-containment helper (validating `safeRelative`, rejecting `..`, absolute paths, drive prefixes, and symlinks whose resolved `realpath` escapes the checkout root) guards every test-path read, diff, live-hash check, `verifyCandidate` execution, and `proveAtParent` overlay (`src` and `dest`) across `test-proof.ts`, `test-identity.ts`, `tests.ts`, and `tests-base.ts`, refusing escaping paths fail-closed without reading out-of-repo files, writing `testDiff`, or invoking `runTestFile`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.test.ts` `rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files` fails on `bkit tests replay` reading an out-of-repo file via a parent-traversal or symlink test path and writing its lines into `test-replay-receipt` `testDiff` and `build-unproven-evidence-1.md`
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `refuses symlinked candidate overlay source escaping the checkout in proveAtParent` fails on `proveAtParent` copying a symlinked file whose target lies outside `overlayFrom` into the detached replay worktree instead of returning `ok: false`
<!-- bkit:task 18 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit tests red` captures `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `redEntries()` and `lockBaselines()` fold live-matching `red-replayed` `test-proof` rows without rewriting `build-tests-red` rows and update `newestBlob` so `block === null` proofs never drift | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Editing a proven test invalidates its `red-replayed` row while editing a sibling test in the same file preserves untouched block-hashed proofs | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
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
| `captures scrubbed bounded failureMessage and failureDetail on tests red` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 11 |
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
| sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 25 |
| rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply | Unit | `.bkit/core/engine/commands/workflow/test-proof.test.ts` | 26 |
