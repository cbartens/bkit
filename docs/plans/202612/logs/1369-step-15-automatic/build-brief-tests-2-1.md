# Brief: group 2 — Group 1 Planned-Test Fixture Takeovers (tests)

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
- Group 2: Group 1 Planned-Test Fixture Takeovers — this group
  - TASK 11: Take over Task 2 planned test fixture in `tests.test.ts` to seed an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 — open
  - TASK 12: Take over Task 5 planned integration test fixture in `test-proof.integration.test.ts` to test `history-equivalent` staying `unproven` and `bkit decisions pending --fid --month` — open
- Group 3: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) — next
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
- `.agents/skills/fix/SKILL.md`

## The work

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Take over Task 2 planned test fixture in `tests.test.ts` to seed an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: update `captures scrubbed bounded failureMessage and failureDetail on tests red` fixture to include an unconsumed `DONE` `build-plan-tests` `step-done` row for group 1 so `requireOpenPlanTestsStep` allows `bkit tests red` to execute and assert scrubbed bounded `failureMessage` and `failureDetail`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `captures scrubbed bounded failureMessage and failureDetail on tests red` in `.bkit/core/engine/commands/workflow/tests.test.ts` passes with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` fails on missing `build-plan-tests` `step-done` fixture row or missing scrubbed bounded `failureMessage`/`failureDetail` fields

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Take over Task 5 planned integration test fixture in `test-proof.integration.test.ts` to test `history-equivalent` staying `unproven` and `bkit decisions pending --fid --month`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`: update `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` (and its `setupReplayRepo()` setup for `history only`) so `history only` starts genuinely `unproven` (edited/drifted block hash rather than unedited `state: "red"` `block: null`) and `bkit decisions pending` is invoked with `--fid` and `--month` asserting `items` / `count` equals 0
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` in `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` passes with all assertions intact
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` fails on `bkit tests green` keeping `red-replayed` in `unproven`, surfacing pending ship decisions, or clearing `history-equivalent` prematurely

<!-- bkit:task 12 end -->

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — gaps carried by TASK 11 — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/engine/commands/workflow/test-identity.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/commands/workflow/time-split.test.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`
- TASK 5 (group 1, done): Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — gaps carried by TASK 12 — `.bkit/core/engine/commands/workflow/test-proof.ts`, `.bkit/core/engine/commands/workflow/test-proof.test.ts`, `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit tests red` captures `scrubSecrets`-scrubbed bounded `failureMessage` (500 chars) and `failureDetail` (2,000 chars) on `RedTest` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `redEntries()` and `lockBaselines()` fold live-matching `red-replayed` `test-proof` rows without rewriting `build-tests-red` rows and update `newestBlob` so `block === null` proofs never drift | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| Editing a proven test invalidates its `red-replayed` row while editing a sibling test in the same file preserves untouched block-hashed proofs | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 2 |
| `bkit tests replay` executes batched pre-fix replay and live candidate verification end-to-end against a real git worktree | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 4 |
| Re-running `bkit tests green` after `bkit tests replay --apply` clears `red-replayed` tests in every run with zero `bkit decisions pending` items (zero `/bkit-ship` re-asks) without rewriting `build-tests-red`, while leaving `history-equivalent` and `OWNER_REQUIRED` items `unproven` | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 5 |
| `captures scrubbed bounded failureMessage and failureDetail on tests red` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 11 |
| `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` | Integration | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` | 12 |

### Planned tests taken over from earlier tasks

- TASK 11 `.bkit/core/engine/commands/workflow/tests.test.ts` `captures scrubbed bounded failureMessage and failureDetail on tests red` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` `clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven` — taken over from TASK 5; rewrite that test case so it fails until this task's code exists
