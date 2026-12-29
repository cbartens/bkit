# Brief: group 1 — Conditional Group 2 Test-Proof Authority, Attended Worker Guard, and Workflow/Doc Parity (tests)

Plan: Managed-Run History-Equivalence Test-Proof Closure and Ship Check Implementation Plan

## Why and what

### Context

When isolated pre-fix replay at Build Step 15 must skip safely (for example, on shared-stack integration tests or post-fix helper imports), managed runs still stop for the owner even when `@bkit-build-test-proof` confirmed that the original failure proved the same behaviour and the replacement assertions are at least as strong. In addition, because Step 15 routes `Question: UNPROVEN` pauses under `PAUSE_POINT = build.verify` (`build.verify.ask: false` by default), an attended run currently lets `bkit decisions apply --by=worker` auto-stamp `Accept (assumed)` instead of routing verified items to `--by=manager` and waivers to `--by=owner`.

This plan covers **Suggested Plan P-2** (`WS-5`) from `docs/plans/202612/1333-manager-accept-test-design.md`, following owner approval of Open Question 3 Option A (`docs/decisions.jsonl` key `1333-design-open-q3-approved`): conditional Group 2 `workflow:build.test-proof-equivalent` authority backed by live hash-matched `history-equivalent` `test-proof` rows, attended non-`ask:` `OWNER_ONLY_QUESTIONS` (`UNPROVEN`) blocking in `decisions apply --by=worker` under `build.verify.ask: false` (preserving attended `PLAN_REVIEW` under `build.plan.ask: false` per `1153-managed-run-ask-point-authority` and `1335-ask-only-plan-and-reporting-recommendation`), canonical `UNPROVEN` item title validation (`Task {N} — {test} :: {testName}`) gated at `PROVENANCE_VERSION = 2` so historical `provenance: 1` pauses stay folded, engine-verified `bkit decisions apply --by=manager` closures (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)`, no `TEST EXCEPTION`) that `/bkit-ship` (`decisions pending`) and `summary.ts` skip automatically, strict Group 4 owner-only retention (`workflow:build.test-exception`) for waivers and unprovable or drifted items in mixed batches, canonical `[bkit-decisions]` refusal diagnostics, and updated workflow, authority table, instructions store, observability, schema docs, and parity tests.

**Workstream dependencies:** `WS-5` (`P-2`) requires `P-1` (`WS-1`, `WS-2`, `WS-3`, `WS-4`), which already landed on `dev` in commit `01d6c55c9` ([#1369 — Step 15 automatic pre-fix test replay and test-proof review](https://github.com/cbartens/bkit/issues/1369)). Note: `plan-related-issues.md` reported `Search unavailable.`, so open external blockers were checked only against the issues explicitly linked in `plan-input-1.md`.

**Related Issues:**

- #1370 — Managed-run history-equivalence test-proof closure and ship check (open) — https://github.com/cbartens/bkit/issues/1370
- #1333 — Let the manager accept test exceptions it can prove (open) — https://github.com/cbartens/bkit/issues/1333
- #1369 — Step 15 automatic pre-fix test replay and test-proof review (closed) — https://github.com/cbartens/bkit/issues/1369
- #1331 — Feature: Raise weekly issue throughput of managed runs (open) — https://github.com/cbartens/bkit/issues/1331
- #1300 — A manager's answer can only be recorded as headless or owner (closed) — https://github.com/cbartens/bkit/issues/1300
- #260 — Create and refine the bkit-manage prompt (open) — https://github.com/cbartens/bkit/issues/260
- #1341 — Feature: Reduce interruptions in managed runs across hosts (open) — https://github.com/cbartens/bkit/issues/1341
- #1347 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/1347
- #1211 — Unattended runs wait on open questions instead of failing (closed) — https://github.com/cbartens/bkit/issues/1211

---

### Narrative

When isolated pre-fix replay at Step 15 must skip safely or does not prove a remaining `unproven` planned test, a managed run's manager closes a history-only equivalence gap as an engine-verified `by: manager` closure (`Accept (verified)`, no `TEST EXCEPTION`) once live hashes match the independent reviewer's `history-equivalent` verdict, so `/bkit-ship` never asks the owner again. True waivers, weakened assertions, setup-only failures, unwritten tests, hash-drifted tests, and standalone runs remain strictly owner-only (`workflow:build.test-exception`) and are never auto-stamped as `Accept (assumed)` by `--by=worker` in attended sessions.

### Success Criteria

1. In an active managed run, `bkit decisions apply --by=manager` closes a post-replay `unproven` item only when a live hash-matched `history-equivalent` `test-proof` row exists; standalone runs keep the owner pause.
2. Attended `UNPROVEN` pauses never auto-apply as `Accept (assumed)` via `--by=worker` even when `build.verify.ask` is `false`; waivers, weakened assertions, setup-only failures, and unwritten tests stay owner-only (`TEST EXCEPTION`) in every run.
3. `/bkit-ship` reads engine-verified `by: manager` closures and never re-asks the owner, while mixed batches clear provable items and surface only unprovable/waiver items.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **Other Group 4 owner-only ask points, recording owner waits accurately (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and settled by `1300-manager-answers-honoured-only-in-bound-runs`; this plan changes authority only for live-verified `history-equivalent` planned-test proofs. Mirrored to `docs/deferrals.jsonl` (`1369-other-group4-owner-only-and-active-marker-liveness`). | #1331 and existing `1300-*` decisions |
| **`/bkit-debug` test-exception plumbing** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope because `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` workflow pause. Mirrored to `docs/deferrals.jsonl` (`1369-debug-test-exception-replay-plumbing`). | Parent design `Out of Scope` / future `/bkit-debug` cycle |
| **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger** | `Exempt` — excluded by owner-settled Q3 A and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope; proof rows stay in `status.jsonl` and owner-only `TEST EXCEPTION` lines stay intact for waivers. Mirrored to `docs/deferrals.jsonl` (`1369-retire-plan-test-exception-or-separate-proof-ledger`). | Parent design `Out of Scope` |
| **Standalone opt-out config flags or AST-level test slicing** | `Exempt` — excluded by owner Q182 A constraint 2 and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope. Mirrored to `docs/deferrals.jsonl` (`1369-standalone-replay-opt-out-or-ast-test-slicing`). | Parent design `Out of Scope` |
| **Moving `PLAN_REVIEW` (`ask:build.plan`) from `OWNER_ONLY_QUESTIONS` to `MANAGER_ANSWER_POINTS`** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope (`engine-lets-the-manager-answer-the-plan-review` belongs to `#1300` / `#1335` reconciliation; WS-5 changes manager authority only for live-verified `history-equivalent` `UNPROVEN` proofs). Mirrored to `docs/deferrals.jsonl` (`1370-plan-review-owner-only-to-manager-reconcile`). | `#1300` / `#1335` reconciliation |
| **Closing deferral `1369-ws5-managed-run-history-equivalence-authority` after `#1370` lands** | `Exempt` — ledger updates are outside runbook tasks (`Ledger rows line` contract) and belong to the post-merge deferral sweep once `#1370` merges. Mirrored to `docs/deferrals.jsonl` (`1369-ws5-managed-run-history-equivalence-authority`). | Post-merge `@bkit-ship-deferred-sweep` |

### Sensitive-file changes

**Sensitive-file changes:** Owner approved `"Q222 A"` ([comment](https://github.com/cbartens/bkit/issues/1370#issuecomment-8133805066)):

## Where it fits

- Group 1: Conditional Group 2 Test-Proof Authority, Attended Worker Guard, and Workflow/Doc Parity — this group
  - TASK 1: Add conditional Group 2 `workflow:build.test-proof-equivalent` constant, `DecisionAnswerRow` proof fields, `PROVENANCE_VERSION = 2` canonical `UNPROVEN` title validation, and pure live-hash `unprovenProofCheck` / `whoMayAnswer` — open
  - TASK 2: Block attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` auto-apply and implement verified `--by=manager` closures, containment-first on-disk hash re-checks, `Who may answer` proof context, `[bkit-decisions]` diagnostics, `summary.ts` crash-recovery confirmation, and `/bkit-ship` / standalone-resume / telemetry verification — open
  - TASK 3: Update `bkit-build.md` § Decision Pause, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, schema/observability docs, and run build, mirror, ceiling, instructions, prose, and graph landing chores — open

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

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add conditional Group 2 `workflow:build.test-proof-equivalent` constant, `DecisionAnswerRow` proof fields, `PROVENANCE_VERSION = 2` canonical `UNPROVEN` title validation, and pure live-hash `unprovenProofCheck` / `whoMayAnswer`
  - **READ:** `docs/architecture.md`: package boundaries and cycle-free leaf rule
  - **READ:** `docs/security.md`: trust boundaries and input validation (`safeRelative`)
  - **READ:** `docs/testing.md`: Unit tier conventions (`*.test.ts`)
  - **READ:** `blockHash` in `.bkit/core/engine/commands/workflow/test-identity.ts`: cycle-free test-block hashing
  - **READ:** `redKey` in `.bkit/core/engine/commands/workflow/test-identity.ts`: planned test identity key
  - **READ:** `safeRelative` in `.bkit/core/engine/commands/workflow/test-identity.ts`: repo-relative path validation
  - **READ:** `activeRunRows` in `.bkit/core/engine/commands/workflow/review-findings.ts`: active-run status row slicing
  - **UPDATE:** `OWNER_ONLY_QUESTIONS` in `.bkit/core/engine/shared/settings.ts`: keep `OWNER_ONLY_QUESTIONS.UNPROVEN = "workflow:build.test-exception"` in Group 4 and export sibling `MANAGER_CONDITIONAL_POINTS = { UNPROVEN: "workflow:build.test-proof-equivalent" } as const`
  - **UPDATE:** `DecisionAnswerRow` in `.bkit/core/engine/ledgers/status.ts`: add optional `verified?: boolean` and `proofRef?: string` fields
  - **UPDATE:** `PROVENANCE_VERSION` in `.bkit/core/engine/commands/workflow/open-decision.ts`: bump from `1` to `2`
  - **UPDATE:** `DecisionItem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: add `verified: boolean` and `proofRef: string | null` fields folded in `foldDecision()`
  - **UPDATE:** `newPauseProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: enforce canonical `Task {N} — {test} :: {testName}` titles when `Question` is `UNPROVEN` via exported `parseUnprovenTitle()` (validated with `safeRelative`)
  - **UPDATE:** `itemProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: enforce canonical `UNPROVEN` titles only when `provenance >= 2` (updating `checkProblem()` to numeric thresholds `>= 1` for deciding-step provenance and `>= 2` for canonical `UNPROVEN` titles so historical `provenance: 1` pauses stay readable and folded)
  - **UPDATE:** `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts`: add exported `TestProofRefusalCause` and pure `unprovenProofCheck(read, rel, item)` scoped to active-run `test-proof` rows (`outcome === "history-equivalent"`, `candidatePassed === true`, `reviewer.verdict === "HISTORY_EQUIVALENT"`, matching `candidateBlock` via `blockHash` when non-null else UTF-8 `sha256 === candidateFileSha256`, mapping unreadable/missing files to `block-drift` when `candidateBlock !== null` else `file-hash-drift`); gate `Question === "UNPROVEN"` + `item.recommended !== null` + `Accept` to return `{ by: "manager", point: "workflow:build.test-proof-equivalent" }` when eligible and fail closed to `{ by: "owner", point: "workflow:build.test-exception" }` otherwise
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: update `blockerPause` (`:2889-2905`) so fresh `UNPROVEN` test fixtures use canonical `Task {N} — {test} :: {testName}` titles, keeping existing `decisions.test.ts` tests green within Task 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add unit tests covering `newPauseProblem` / `provenance >= 2` canonical `UNPROVEN` title validation, historical `provenance: 1` preservation, live block/SHA-256 hash matching, sibling-edit preservation, drift/missing/non-equivalent/unreadable/`Recommended: none` fail-closed cases, `Accept` vs `Stop` owner-only retention, and active-run scoping / path-traversal rejection
  - **DONE WHEN:** `parseUnprovenTitle`, `newPauseProblem`, `itemProblem`, `checkProblem`, `unprovenProofCheck`, and `whoMayAnswer` enforce `PROVENANCE_VERSION = 2` canonical `UNPROVEN` titles and pure live-hash `history-equivalent` gating with zero circular imports, `blockerPause` in `.bkit/core/engine/commands/workflow/decisions.test.ts` passes, and all seven new tests in `.bkit/core/engine/commands/workflow/open-decision.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `newPauseProblem and itemProblem (provenance 2) reject non-canonical UNPROVEN titles and accept Task N — test :: testName` fails on non-canonical `UNPROVEN` titles passing `newPauseProblem` and `provenance: 2` `itemProblem` without error
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem and foldDecision preserve historical provenance 1 non-canonical UNPROVEN pauses with folded answers` fails on `PROVENANCE_VERSION` still being `1` or a historical `provenance: 1` non-canonical `UNPROVEN` pause failing `checkProblem` and dropping its folded answers
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer returns workflow:build.test-proof-equivalent for UNPROVEN Accept with live block-matched history-equivalent proof` fails on `whoMayAnswer` returning `owner` and `workflow:build.test-exception` even when a live block-matched `history-equivalent` `test-proof` row exists
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer falls back to candidateFileSha256 when candidateBlock is null and preserves proof across sibling edits` fails on `whoMayAnswer` returning `owner` instead of `manager` for null-block SHA-256 matches and sibling-edited block-hashed tests
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer fails closed to workflow:build.test-exception on block-drift, file-hash-drift, missing-proof, red-replayed-only, unreadable files, or Recommended: none` fails on `unprovenProofCheck` being absent or failing to classify `block-drift`, `file-hash-drift`, `missing-proof`, `verdict-not-equivalent`, unreadable files, or `Recommended: none`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer grants workflow:build.test-proof-equivalent for Accept while keeping Stop and non-Accept options owner-only` fails on eligible `Accept` returning `owner` instead of `{ by: "manager", point: "workflow:build.test-proof-equivalent" }` on the same live-proven item where `Stop` stays `{ by: "owner", point: "workflow:build.test-exception" }`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `unprovenProofCheck ignores test-proof rows from earlier build runs and rejects path traversal` fails on `unprovenProofCheck` accepting a prior-run `test-proof` row or failing to reject an escaping `..` path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Block attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` auto-apply and implement verified `--by=manager` closures, containment-first on-disk hash re-checks, `Who may answer` proof context, `[bkit-decisions]` diagnostics, `summary.ts` crash-recovery confirmation, and `/bkit-ship` / standalone-resume / telemetry verification
  - **READ:** `docs/security.md`: role-gated mutation and `resolveContainedPath` containment
  - **READ:** `docs/observability.md`: `[bkit-<noun>]` stderr bracket format (`logTag`)
  - **READ:** `docs/testing.md`: Unit tier conventions (`*.test.ts`)
  - **READ:** `resolveContainedPath` in `.bkit/core/engine/commands/workflow/test-identity.ts`: safe on-disk path containment
  - **READ:** `blockHash` in `.bkit/core/engine/commands/workflow/test-identity.ts`: block hashing on live file bytes
  - **READ:** `buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`: `managerVerifiedClosures` and `ownerWaivers` counting contract
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: add local `node:crypto` `gitBlobSha` / `sha256Hex` helpers and containment-first `verifyUnprovenProofOnDisk(top, file, item)` (enforcing `resolveContainedPath(top, test)` before reading any file bytes, checking `blockHash` when `candidateBlock !== null` else `gitBlobSha` before `sha256Hex`, and mapping unreadable/missing files to `block-drift` / `file-hash-drift`) and display `proofId` + reviewer summary for eligible `UNPROVEN` items or refusal `cause` + `nextAction` for owner-only items
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: refuse attended (`!headlessRun`) non-`ask:` `OWNER_ONLY_QUESTIONS` (`ownerPoint !== undefined && !ownerPoint.startsWith("ask:")`, including `UNPROVEN`) in `apply --by=worker` with `EXIT_HARD_BLOCKERS` (4) and all undecided items in `hardBlockers` when `undecided.length > 0` even under `build.verify.ask: false` (exiting `0` with zero rows when already settled, preserving attended `PLAN_REVIEW` under `build.plan.ask: false`, and keeping headless `GITHUB_ACTION` `Accept (assumed)`); in `apply --by=manager`, validate all picked items atomically against the decision file's checkout root (`git rev-parse --show-toplevel`), emit `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` on `EXIT_OWNER_ONLY` (7) writing nothing, and write `by: "manager"`, `why: "managed-run"`, `point: "workflow:build.test-proof-equivalent"`, `verified: true`, `assumed: false`, `proofRef`, and `Accept (verified) — {reason} (manager, {runtime}, {YYYY-MM-DD})` on verified closures; surface `verified` and `proofRef` on `decisions answers` while preserving `stray = i.by === "manager" && !bound` (`1300-manager-answers-honoured-only-in-bound-runs`)
  - **UPDATE:** `stateAtShip` in `.bkit/core/engine/commands/workflow/summary.ts`: treat `!item.assumed && item.verified` as confirmed (`"Verified by manager (test proof)."`) and exclude `i.verified` from `unconfirmedItems` (`:871`) when a verified `by: manager` closure supersedes a prior headless `Accept (assumed)` row
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add unit tests covering attended non-`ask:` `--by=worker` blocking (including already-settled exit `0`, attended `PLAN_REVIEW` under `build.plan.ask: false`, and headless `Accept (assumed)`), verified `--by=manager` closure, all six refusal causes (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`) + `[bkit-decisions]` diagnostics, `Who may answer` output, mixed-batch closure + standalone owner-only + `buildBlock` `managerVerifiedClosures`/`ownerWaivers`, `decisions pending` skip after `apply --by=manager`, `decisions answers` `verified`/`proofRef` when bound + standalone resume after marker cleanup + `--by=owner` escape hatch, and cross-worktree live hash verification
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add unit test verifying `buildSummary` treats a verified `by: manager` `UNPROVEN` closure superseding an earlier headless `Accept (assumed)` row as confirmed in `unconfirmedItems` and `stateAtShip`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Attended `--by=worker` refuses non-`ask:` `OWNER_ONLY_QUESTIONS` (`UNPROVEN`) with exit `4` when undecided items remain while keeping `PLAN_REVIEW` under `build.plan.ask: false` and already-settled pauses at exit `0`, `--by=manager` writes verified `assumed: false` closures only on live containment-verified `history-equivalent` proofs from the decision file's checkout root and fails closed with exit `7` + canonical `[bkit-decisions]` stderr lines on all six refusal causes otherwise, `decisions pending` and `summary.ts` treat verified closures as confirmed, `buildBlock` counts `managerVerifiedClosures` / `ownerWaivers`, and all tests in `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, and `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` fails on attended `apply --by=worker` exiting 0 and writing `Accept (assumed)` for undecided `UNPROVEN` items instead of exit 4 with `hardBlockers`, or breaking attended `PLAN_REVIEW` under `build.plan.ask: false`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager closes live-verified history-equivalent UNPROVEN item with verified true, assumed false, proofRef, and Accept (verified)` fails on `apply --by=manager` exiting 7 instead of recording `verified: true`, `assumed: false`, `proofRef`, and `Accept (verified)`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses UNPROVEN Accept on missing-proof, verdict-not-equivalent, blob-drift, block-drift, file-hash-drift, and title-unparseable with exit 7 and canonical [bkit-decisions] diagnostics` fails on refusal stderr lacking the exact cause and next-action diagnostic format or failing to reject all six causes including `blob-drift`, `block-drift`, `file-hash-drift`, and `title-unparseable`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts Who may answer shows verified proofId for eligible UNPROVEN items and refusal cause for owner-only items` fails on `Who may answer` omitting `proofId` / reviewer summary for eligible items or refusal cause for owner-only items
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `mixed-batch UNPROVEN pause lets manager close provable item while refusing weakened or unprovable item atomically, keeping standalone runs owner-only, and counting managerVerifiedClosures` fails on mixed-batch closure not succeeding for Q1 alone, not refusing Q1+Q2 atomically, or not reporting `managerVerifiedClosures: 1` and `ownerWaivers: 1` in `buildBlock`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending skips verified manager UNPROVEN closure applied via apply --by=manager while surfacing ordinary Accept (assumed) items for /bkit-ship` fails on `decisions apply --by=manager` exiting 7 before recording the verified closure or `decisions pending` listing it alongside an ordinary `Accept (assumed)` row
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions answers emits verified and proofRef when bound, flags verified manager UNPROVEN closure after marker removal, and keeps --by=owner available` fails on `decisions apply --by=manager` exiting 7 or `decisions answers` omitting `verified: true` and `proofRef` while bound before marker removal
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager verifies live UNPROVEN proof hashes from the decision file's linked-worktree root rather than ctx.cwd` fails on `verifyUnprovenProofOnDisk` reading `ctx.cwd` instead of the decision file's worktree root when the two checkouts hold different file contents
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary treats a verified manager UNPROVEN closure superseding a prior headless Accept (assumed) row as confirmed` fails on `buildSummary` reporting `state unknown` in `stateAtShip` and listing the verified item in `unconfirmedItems`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `bkit-build.md` § Decision Pause, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, schema/observability docs, and run build, mirror, ceiling, instructions, prose, and graph landing chores
  - **READ:** `docs/architecture.md`: source-to-mirror rules (`dist/`, 5 host mirrors, `.bkit/workflows.md`, `.bkit/jsonl.md`)
  - **READ:** `docs/security.md`: § Word ceiling update (`scripts/gate/bkit-text-ceiling.json`)
  - **READ:** `docs/data-schema.md`: § Checkout records `decision-answer` and `decision-counts` rows
  - **READ:** `docs/observability.md`: § Log Format prefix conventions
  - **READ:** `.bkit/core/.bkit/workflows.md`: § `status.jsonl`, § Decision Pause, § Managed-run ask-point authority, and `:1963` `Unproven tests`
  - **READ:** `.bkit/core/.bkit/jsonl.md`: `:462-464` `Known exceptions`
  - **READ:** `.bkit/instructions.md`: `## Local Instructions` → `#### bkit-build`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in § Decision Pause step 2 (preserving exact `**If** \`PAUSE_QUESTION\` = \`UNPROVEN\``anchor at`:247`), format each `UNPROVEN_TESTS` entry (`{ task, test, name, detail }`) as canonical `Task {task} — {test} :: {name}` (`Task {N} — {test} :: {testName}`); in step 3 branch attended `UNPROVEN` pauses (`PAUSE_QUESTION = UNPROVEN`and`RUNTIME_HEADLESS = false`) directly to step 4 past `--by=worker`only while unanswered or`flag`items remain (else route to step 5); in step 5 add`- **Accept (verified)**`(avoiding`--by=manager`on that line) skipping`TEST EXCEPTION`and`docs/decisions.jsonl`(ship does not re-ask) while keeping`**Accept** by the owner`writing`TEST EXCEPTION`; keep net words at `+0`(or trim and run`pnpm bkit:text:ceiling lower --worktree`) against `57967`, and run `pnpm bkit:text:ceiling check`immediately after editing`bkit-build.md` before snapshot/mirror refreshes
  - **UPDATE:** `.bkit/instructions.md`: hand-update `## Local Instructions` → `#### bkit-build` for the reworded `UNPROVEN` item formatting line and add entries for the new step 3 (attended `UNPROVEN` branch) and step 5 (`- **Accept (verified)**` bullet) standing lines, then verify with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: conditional lower only via `pnpm bkit:text:ceiling lower --worktree` if trimmed prose lowers `workflows` below `57967` (leave untouched at `+0` net words)
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: add Group `2` row `workflow:build.test-proof-equivalent` in § Managed-run ask-point authority (keeping Group `4` `workflow:build.test-exception` unchanged at 30 Group 4 rows), document `verified` / `proofRef` on `decision-answer` in § `status.jsonl`, and update § Decision Pause `Unproven tests` plus `:1963` (_"Unproven tests are asked once, at the end"_ / `TEST EXCEPTION`)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: document optional `verified` and `proofRef` fields on `decision-answer` rows under `Known exceptions` (`:462-464`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: update Group `2` row count (`18` → `19`) at BOTH lines `1157` and `2182` (keeping `EXPECTED_GROUP4_COUNT = 30`), preserve `workflow:` prefix in `askKey` and verify `MANAGER_CONDITIONAL_POINTS` (`workflow:build.test-proof-equivalent`) in Group `2`, narrow BOTH `collectGroup4WorkflowSurfaces` `bkit-build.md` matchers (`:1079` and `:1100`) cleanly for the attended `UNPROVEN` step 3 branch and explicit `Accept (verified)` no-`TEST EXCEPTION` bullet, and add regression assertions for canonical `UNPROVEN` title / step 3 branch / negative manager `TEST EXCEPTION` delegation rejection
  - **UPDATE:** `docs/data-schema.md`: document optional `verified` and `proofRef` fields on `Status decision-answer` and `provenance: 2` on `Status decision-counts` in § Checkout records
  - **UPDATE:** `docs/observability.md`: add `### [bkit-decisions] prefix` documenting `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` and closed cause enum
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh render snapshot after `bkit-build.md` passes `pnpm bkit:text:ceiling check` (`vitest run .bkit/core/engine/render -u`)
  - **UPDATE:** `.bkit/workflows.md`: re-render installed catalogs (`.bkit/workflows.md`, `.bkit/jsonl.md`) and 5 host mirrors via `pnpm build && pnpm exec tsx .bkit/core/engine/cli.ts upgrade`, then run `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check`
  - **UPDATE:** `docs/capabilities.md`: refresh capability graph via `pnpm bkit:graph:refresh --worktree` (running `pnpm bkit:graph:clean` before `pnpm bkit:graph:check` if a stale `docs/graphify-out/graph.json` cache survives a merge)
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `ask-point-authority.test.ts`, `workflow-shape.test.ts`, `sensitive-files.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, `render/hosts.test.ts`, `bkit check`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check`, and `pnpm bkit:graph:check` all pass with synced `dist/`, mirrors, docs, instructions store, and render snapshots
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `workflow:build.test-proof-equivalent is classified in Group 2 across core and rendered workflows.md while workflow:build.test-exception stays Group 4` fails on `workflow:build.test-proof-equivalent` missing from Group 2 in `.bkit/core/.bkit/workflows.md` or `.bkit/workflows.md` and `askKey` prepending `ask:` to `workflow:` prefixes
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `bkit-build.md formats UNPROVEN items with canonical titles, branches attended UNPROVEN pauses past worker auto-apply, and separates Accept (verified) from owner-only TEST EXCEPTION waivers` fails on `bkit-build.md` lacking canonical `Task {N} — {test} :: {testName}` formatting, the attended `UNPROVEN` step 3 branch, and `Accept (verified)` waiver separation
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit allows Accept (verified) no-TEST-EXCEPTION line in bkit-build.md while still rejecting manager delegation of TEST EXCEPTION` fails on `collectGroup4WorkflowSurfaces` false-tripping `Accept (verified)` or failing to catch synthetic manager delegation of `TEST EXCEPTION`

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `newPauseProblem` and `itemProblem` (`provenance >= 2`) reject non-canonical `UNPROVEN` titles and accept `Task {N} — {test} :: {testName}` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `checkProblem` and `foldDecision` preserve historical `provenance: 1` non-canonical `UNPROVEN` pauses with folded answers | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `whoMayAnswer` returns `workflow:build.test-proof-equivalent` for `UNPROVEN` `Accept` when an active-run `history-equivalent` `test-proof` row matches live `candidateBlock` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `whoMayAnswer` falls back to `candidateFileSha256` when `candidateBlock` is `null` and preserves block-hashed proofs across sibling-test edits | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `whoMayAnswer` fails closed to `workflow:build.test-exception` on `block-drift`, `file-hash-drift`, `missing-proof`, `verdict-not-equivalent` (`red-replayed`-only), unreadable/missing files, or `Recommended: none` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `whoMayAnswer` grants `workflow:build.test-proof-equivalent` for `Accept` while keeping `Stop` and non-`Accept` options `{ by: "owner", point: "workflow:build.test-exception" }` on the same live-proven `UNPROVEN` item | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `unprovenProofCheck` ignores `test-proof` rows from earlier build runs and fails closed on path traversal or missing files | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `decisions apply --by=worker` refuses attended non-`ask:` `OWNER_ONLY_QUESTIONS` (`UNPROVEN`) pauses with exit `4` (`hardBlockers`) when undecided items remain even under `build.verify.ask: false`, exits `0` when already settled, preserves attended `PLAN_REVIEW` under `build.plan.ask: false`, and keeps headless `GITHUB_ACTION` `Accept (assumed)` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions apply --by=manager` closes a live-verified `history-equivalent` `UNPROVEN` item writing `by: "manager"`, `why: "managed-run"`, `point: "workflow:build.test-proof-equivalent"`, `verified: true`, `assumed: false`, `proofRef`, and `Accept (verified)` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions apply --by=manager` refuses `UNPROVEN` `Accept` on all six refusal causes (`missing-proof`, `verdict-not-equivalent`, `blob-drift`, `block-drift`, `file-hash-drift`, `title-unparseable`) with exit `7`, zero rows written, and canonical `[bkit-decisions]` diagnostics | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions counts` `Who may answer` prints `proofId` and reviewer summary for eligible `UNPROVEN` items and refusal cause + next action for owner-only items | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| Mixed-batch `UNPROVEN` pause allows manager closure of the provable item, refuses the weakened/unprovable item atomically with exit `7`, keeps standalone runs without a bound marker owner-only, and counts `managerVerifiedClosures` / `ownerWaivers` via `buildBlock` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions pending` (`/bkit-ship`) skips an engine-verified `by: manager` (`assumed: false`, `verified: true`) closure applied via `decisions apply --by=manager` while still surfacing ordinary `Accept (assumed)` items | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions answers` emits `verified: true` and `proofRef` for a bound `decisions apply --by=manager` `UNPROVEN` closure, flags `answer: null` + `flag` on standalone resume after managed-run marker removal (`1300-manager-answers-honoured-only-in-bound-runs`), and keeps `decisions apply --by=owner` unconditionally available | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `decisions apply --by=manager` resolves the live test file from the decision file's linked-worktree root (`verifyUnprovenProofOnDisk`) rather than `ctx.cwd` when run from another checkout | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `buildSummary` (`summary.ts`) treats a verified `by: manager` (`verified: true`, `assumed: false`) closure superseding a prior headless `Accept (assumed)` row as confirmed in `unconfirmedItems` and `stateAtShip` | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 2 |
| `ask-point-authority` verifies `workflow:build.test-proof-equivalent` in Group `2` across core and rendered `workflows.md` (19 Group `2` rows at both table-shape and Group-4-swap assertions, preserving `workflow:` in `askKey`) while `OWNER_ONLY_QUESTIONS.UNPROVEN` stays `workflow:build.test-exception` in Group `4` (30 Group `4` rows) | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| `ask-point-authority` verifies `bkit-build.md` canonical `UNPROVEN` titles, attended `UNPROVEN` step 3 branch past `--by=worker`, and `Accept (verified)` no-`TEST EXCEPTION` bullet | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| `ask-point-authority` Group 4 non-delegation audit permits `bkit-build.md`'s attended `UNPROVEN` step 3 line and `Accept (verified)` no-`TEST EXCEPTION` bullet while still rejecting manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
