# Brief: group 1 — Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2) (tests)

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

- Group 1: Shared Replay Primitives, Test Identity, Red-State Ledger & Replay Engine (WS-1 & WS-2) — this group
  - TASK 1: Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing — open
  - TASK 2: Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — open
  - TASK 3: Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner — open
  - TASK 4: Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`) — open
  - TASK 5: Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — open
- Group 2: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) — next
  - TASK 6: Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests — open
  - TASK 7: Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support — open
  - TASK 8: Render side-by-side `## Test Proofs` table in `summary.ts` — open
  - TASK 9: Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation — open
  - TASK 10: Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball — open

### Skills to read

- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`
- `.agents/skills/pnpm/SKILL.md`
  - `.agents/skills/pnpm/references/core-cli.md`
  - `.agents/skills/pnpm/references/core-config.md`
  - `.agents/skills/pnpm/references/core-workspaces.md`
  - `.agents/skills/pnpm/references/core-store.md`
  - `.agents/skills/pnpm/references/features-catalogs.md`
  - `.agents/skills/pnpm/references/features-overrides.md`
  - `.agents/skills/pnpm/references/features-patches.md`
  - `.agents/skills/pnpm/references/features-aliases.md`
  - `.agents/skills/pnpm/references/features-hooks.md`
  - `.agents/skills/pnpm/references/features-peer-deps.md`
  - `.agents/skills/pnpm/references/features-config-dependencies.md`
  - `.agents/skills/pnpm/references/features-global-virtual-store.md`
  - `.agents/skills/pnpm/references/features-supply-chain-security.md`
  - `.agents/skills/pnpm/references/features-task-orchestration.md`
  - `.agents/skills/pnpm/references/features-versioning.md`
  - `.agents/skills/pnpm/references/features-multi-ecosystem.md`
  - `.agents/skills/pnpm/references/best-practices-ci.md`
  - `.agents/skills/pnpm/references/best-practices-migration.md`
  - `.agents/skills/pnpm/references/best-practices-performance.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract cycle-free `test-identity.ts` leaf (including pure red/green classifiers) and extend `plan-blocks.ts` test-tier parsing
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

- [ ] **TASK 2:** Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts`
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

- [ ] **TASK 3:** Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner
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

- [ ] **TASK 4:** Create cycle-free `test-proof.ts` replay preparation, safe-skip classifier, takeover origin resolution, canonical fence reuse, and CLI doc sync (`bkit tests replay`)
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

- [ ] **TASK 5:** Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract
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

### Derived Test Matrix rows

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
