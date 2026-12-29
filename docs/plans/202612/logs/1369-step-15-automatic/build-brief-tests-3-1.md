# Brief: group 3 — Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) (tests)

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
- Group 3: Independent Reviewer Prompt, Step 15 Integration, Summary, Telemetry, Harvest & Mirrors (WS-3 & WS-4) — this group
  - TASK 6: Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests — open
  - TASK 7: Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support — open
  - TASK 8: Render side-by-side `## Test Proofs` table in `summary.ts` — open
  - TASK 9: Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation — open
  - TASK 10: Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball — open

### Skills to read

None.

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Create `@bkit-build-test-proof` reviewer prompt (41st role) and update catalog, pipeline docs, and 40-to-41 parity/install tests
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

- [ ] **TASK 7:** Wire Step 15 automatic replay, single-pass `@bkit-build-test-proof` review, retry cap, `build-test-proof` step registration, and `status-holes.ts` / `untrusted-fence.test.ts` support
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

- [ ] **TASK 8:** Render side-by-side `## Test Proofs` table in `summary.ts`
  - **READ:** `docs/data-schema.md`: `test-proof` row fields rendered in summary
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: read active-run `test-proof` rows and render compact `## Test Proofs` side-by-side table in `build-summary.md` (test, original red state/failure, proof path `red-replayed` or `history-equivalent`, pre-fix SHA, failing assertion, reviewer verdict); omit section when no proof rows exist
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: test `## Test Proofs` side-by-side table rendering for `red-replayed`/`history-equivalent` rows and omission on clean builds with zero `test-proof` rows
  - **DEPENDS ON:** 2, 5
  - **DONE WHEN:** `build-summary.md` renders side-by-side `## Test Proofs` tables when `test-proof` rows exist and omits the section on clean builds, and Task 8's `summary.test.ts` suite passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds` fails on `build-summary.md` omitting `## Test Proofs` or its original/replay/verdict columns when `test-proof` rows exist

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Add `outcome.build.testProof` telemetry, `load-high` `testsLock` attribution, validation, `bkit stats` reporting, and observability documentation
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

- [ ] **TASK 10:** Update `bkit-harvest.mjs` for `outcome.build.testProof`, hand-register and sync `.bkit/instructions.md`, rebuild `dist/`, re-render all five host mirrors, refresh working-tree capability graph, and verify packed tarball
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Register engine-only proof status rows (`ENGINE_ROW_TYPES`, `owners`, `MARK_ROWS`), handle `load-high` spans in `time-split.ts`, capture Step 7 red failures, and fold `red-replayed` in `tests.ts` — gaps carried by TASK 11 — `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/time-split.ts`, `.bkit/core/engine/commands/workflow/test-identity.ts`, `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/.bkit/jsonl.md`, `docs/data-schema.md`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/commands/workflow/time-split.test.ts`, `.bkit/core/engine/commands/workflow/tests.test.ts`
- TASK 3 (group 1, done): Extend `junit.ts`, `worktrees.ts`, and `tests-base.ts` with shared bounded-timeout detached-worktree runner — `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/commands/workflow/tests-base.ts`, `.bkit/core/engine/commands/workflow/junit.test.ts`, `.bkit/core/engine/commands/workflow/tests-base.test.ts`
- TASK 5 (group 1, done): Implement `bkit tests replay --apply` verdict verification, live-hash commitment, and fail-closed exit contract — gaps carried by TASK 12 — `.bkit/core/engine/commands/workflow/test-proof.ts`, `.bkit/core/engine/commands/workflow/test-proof.test.ts`, `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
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

### Planned tests that already exist

- TASK 6 `.bkit/core/engine/render/hosts.test.ts` `no shipped bkit prompt source contains autoCompactWindow` — exists at `.bkit/core/engine/render/hosts.test.ts:1344`; update that test in place: add expectations, never remove or loosen one
