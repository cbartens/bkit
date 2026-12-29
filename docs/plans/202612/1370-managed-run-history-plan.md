<!-- bkit:anchor
baseSha: 01d6c55c98434e324ca8f5cf32b8b5fcdc38971b
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Managed-Run History-Equivalence Test-Proof Closure and Ship Check Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When isolated pre-fix replay at Step 15 must skip safely or does not prove a remaining `unproven` planned test, a managed run's manager closes a history-only equivalence gap as an engine-verified `by: manager` closure (`Accept (verified)`, no `TEST EXCEPTION`) once live hashes match the independent reviewer's `history-equivalent` verdict, so `/bkit-ship` never asks the owner again. True waivers, weakened assertions, setup-only failures, unwritten tests, hash-drifted tests, and standalone runs remain strictly owner-only (`workflow:build.test-exception`) and are never auto-stamped as `Accept (assumed)` by `--by=worker` in attended sessions.

### Success Criteria

1. In an active managed run, `bkit decisions apply --by=manager` closes a post-replay `unproven` item only when a live hash-matched `history-equivalent` `test-proof` row exists; standalone runs keep the owner pause.
2. Attended `UNPROVEN` pauses never auto-apply as `Accept (assumed)` via `--by=worker` even when `build.verify.ask` is `false`; waivers, weakened assertions, setup-only failures, and unwritten tests stay owner-only (`TEST EXCEPTION`) in every run.
3. `/bkit-ship` reads engine-verified `by: manager` closures and never re-asks the owner, while mixed batches clear provable items and surface only unprovable/waiver items.

### Process Sketch

- **WHEN** Step 15 opens a post-replay `Question: UNPROVEN` Decision Pause in an attended session (`RUNTIME_HEADLESS = false`) **→ THEN** every new item title uses `Task {N} — {test} :: {testName}` (enforced by `newPauseProblem` and `provenance >= 2` in `decisions check` while preserving historical `provenance: 1` pauses), Decision Pause step 3 skips `--by=worker` straight to step 4 when unanswered or `flag` items remain, and `bkit decisions apply --by=worker` itself refuses attended non-`ask:` `OWNER_ONLY_QUESTIONS` pauses with exit `4` (`EXIT_HARD_BLOCKERS`) when undecided items exist even under `build.verify.ask: false` (exiting `0` with zero rows if already settled, preserving attended `PLAN_REVIEW` under `build.plan.ask: false`, and keeping headless `GITHUB_ACTION` `Accept (assumed)`).
- **WHEN** an active bound managed run inspects an `UNPROVEN` pause (`decisions counts` / `Who may answer`) or runs `bkit decisions apply --by=manager` on `Accept` for an item backed by an active-run `test-proof` row (`outcome: "history-equivalent"`, `candidatePassed: true`, matching live `candidateBlock` or whole-file `candidateBlob` + `candidateFileSha256`) **→ THEN** the engine resolves `{ by: "manager", point: "workflow:build.test-proof-equivalent" }` and writes a `decision-answer` row with `by: "manager"`, `why: "managed-run"`, `verified: true`, `assumed: false`, `proofRef: proofId`, and `Accept (verified) — ...`, skipping plan `TEST EXCEPTION` writes.
- **IF** an `UNPROVEN` item lacks a matching active-run `history-equivalent` proof, carries a non-equivalent verdict, has drifted `candidateBlock` / `candidateBlob` / `candidateFileSha256` hashes, has an unparseable title, or chooses `Stop` **→ THEN** it fails closed to Group 4 `{ by: "owner", point: "workflow:build.test-exception" }`, and `decisions apply --by=manager` exits `7` (`EXIT_OWNER_ONLY`) writing nothing and emitting `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}`.
- **WHEN** a managed build has a mixed `UNPROVEN` batch (one provable history-equivalent test and one weakened or unprovable waiver) **→ THEN** `Who may answer` marks the provable item manager-answerable with its `proofId` and marks the waiver owner-only with its refusal cause; the manager closes the provable item via `--by=manager` and escalates only the waiver to `--by=owner` (`TEST EXCEPTION`).
- **WHEN** `/bkit-ship` runs `bkit decisions pending` after the pause settles **→ THEN** engine-verified `by: manager` closures (`assumed: false`, `verified: true`) are skipped with zero owner re-asks while ordinary `Accept (assumed)` rows still surface for confirmation.
- **IF** a managed run removes its `active` marker before a mixed-batch pause completes and the owner resumes standalone **→ THEN** `bkit decisions answers` preserves settled decision `1300-manager-answers-honoured-only-in-bound-runs` by returning `answer: null` with a `flag` on the manager row so the standalone owner explicitly confirms it alongside the waiver.

### Concrete Example

**Setup:** A managed build bound to `1370-example` via `<git-common>/bkit-outbox/manage/1333/active` finishes Step 15 replay with two remaining `unproven` tests: Q1 (`Task 2 — src/auth.test.ts :: rejects expired token`), where pre-fix replay skipped safely (`shared-stack`) and `@bkit-build-test-proof` committed an active-run `test-proof` row (`outcome: "history-equivalent"`, `proofId: "proof-abc"`, live `candidateBlock` matching disk), and Q2 (`Task 3 — src/billing.test.ts :: charges tax`), where `@bkit-build-test-proof` returned `OWNER_REQUIRED` because assertions were weakened. `build.verify.ask` is `false`.

**Steps:**

1. Step 15 writes `build-decision-1-1.md` (`Question: UNPROVEN`, `From: summary`) with canonical titles `Task 2 — src/auth.test.ts :: rejects expired token` (Q1) and `Task 3 — src/billing.test.ts :: charges tax` (Q2), runs `bkit decisions counts` and `bkit decisions check` → both pass; `Who may answer` shows Q1 as manager-answerable (`A) Accept`, `proof-abc` + reviewer summary) and Q2 as owner-only (`workflow:build.test-exception`, cause `missing-proof`, next `escalate to --by=owner`).
2. Decision Pause step 3 sees attended `UNPROVEN` (`RUNTIME_HEADLESS = false`) and skips `--by=worker` straight to step 4 (and calling `bkit decisions apply --by=worker --point=build.verify` directly would return exit `4` with `hardBlockers: [1, 2]` and write zero rows).
3. The manager attempts `bkit decisions apply --by=manager --answer=Q1=A --answer=Q2=A ...` → refused atomically with exit `7` (`EXIT_OWNER_ONLY`), zero rows written, and `[bkit-decisions] Q2 Accept refused (missing-proof): owner only (workflow:build.test-exception) — next: escalate to --by=owner`.
4. The manager closes Q1 alone via `bkit decisions apply --by=manager --answer=Q1=A --step=3 --reason="history-equivalent verified"` → exits `0`, appends `decision-answer` with `by: "manager"`, `why: "managed-run"`, `point: "workflow:build.test-proof-equivalent"`, `verified: true`, `assumed: false`, `proofRef: "proof-abc"`, and `Accept (verified) — ...`, then escalates only Q2 to the owner.
5. The owner answers Q2 via `bkit decisions apply --by=owner --answer=Q2=A` → Decision Pause step 5 writes no `TEST EXCEPTION` for Q1 (`Accept (verified)`), writes `- **TEST EXCEPTION:**` only for Q2, and commits the plan alone.
6. Later, `/bkit-ship` runs `bkit decisions pending` → returns `count: 0` (Q1 is `assumed: false`, Q2 was answered by `owner`).

**Outcome:** Q1 clears unattended without a `TEST EXCEPTION` or `/bkit-ship` re-ask, `outcome.build.testProof.managerVerifiedClosures` counts `1` and `ownerWaivers` counts `1`, and Q2 stays strictly owner-only.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| **Unrelated original or replay failure (for example, a missing database column):** The original failure proves nothing about the intended behaviour, and a replay failure caused by an unrelated setup or runtime crash is rejected by the reviewer; only a replay failing on the task's intended `fails on` behaviour clears as `red-replayed`. | No `history-equivalent` `test-proof` row exists; `whoMayAnswer` and `decisions apply --by=manager` fail closed to Group 4 `workflow:build.test-exception` (`missing-proof`, exit `7`), keeping the item owner-only (`TEST EXCEPTION`). |
| **Unsafe or impossible replay:** When the test file is missing, `bkit:test:file` is undeclared, `worktreeInstall` is off or install fails, no safe ancestor `groupStartSha` exists, an actual shared local stack (unnamed stack lock, not `--lock tests`) makes isolation unsafe, a replay install or test file times out or hits lock refusal / wait-budget limits, or the candidate test imports a post-fix helper (`red-not-loaded`), replay skips cleanly with no opt-out flag and leaves the test `unproven` for Path 1 or owner review. | When Step 15 committed a live hash-matched `history-equivalent` `test-proof` row for the skipped test, an active bound managed run unlocks conditional Group 2 `workflow:build.test-proof-equivalent` for `Accept`; standalone runs have no active managed-run marker and keep the owner pause. |
| **Later takeover task:** A test taken over from an earlier task replays against the originating task's `groupStartSha` (tracing takeover chains back to the original task's pre-renumbering `build-group-start` row), not against `dev` or the takeover group's start. | `unprovenProofCheck` keys proofs by `redKey(task, test, testName)` matching the canonical `UNPROVEN` item title (`Task {N} — {test} :: {testName}`) produced for the takeover task's active-run `test-proof` row. |
| **Weakened or dropped assertion:** A replacement test that drops or loosens an assertion is rejected by the reviewer and remains owner-only (`TEST EXCEPTION`). | No `history-equivalent` proof row is committed; `decisions apply --by=manager` refuses with exit `7`, writes nothing, emits `[bkit-decisions] Q{n} Accept refused (missing-proof): owner only (workflow:build.test-exception) — next: escalate to --by=owner`, and requires `--by=owner`. |
| **Mixed batch and concurrent runs:** One audit containing both provable and unprovable exceptions settles the provable ones and surfaces only the unprovable ones to the owner (never auto-stamped by `--by=worker` under `build.verify.ask: false`); parallel builds contending on the machine-wide `tests` lock resume incrementally across bounded `EXIT.AGENT_WAIT` retries without repeating completed checkouts. | Attended `decisions apply --by=worker` returns exit `4` with all undecided `UNPROVEN` items in `hardBlockers` and writes zero rows; `--by=manager` closes only the provable item (`verified: true`, `assumed: false`) and refuses any call that includes the unprovable item atomically with exit `7`. |
| **Post-replay edits or fresh cloud clones:** Editing a proven test after replay or review invalidates its `candidateBlock` hash (or whole-file `candidateBlob`/`candidateFileSha256` hash when `candidateBlock` is null) so the engine refuses stale verdicts, while editing a sibling test in the same file leaves untouched block-hashed proofs intact; committed proof records embed secret-scrubbed bounded failure snapshots and diffs so `/bkit-ship` never depends on unpushed loose git blobs. | `unprovenProofCheck` and `decisions apply --by=manager` compare `candidateBlock` via `blockHash` when non-null (sibling edits keep the proof valid; edits to the proven test refuse with `block-drift`), and fall back to whole-file `candidateBlob` + `candidateFileSha256` when `candidateBlock === null` (refusing with `blob-drift` or `file-hash-drift`, next action `re-run bkit tests replay`). |
| **Non-canonical or path-escaping `UNPROVEN` title:** A decision file writes `Task 2 — foo` without `:: {testName}` or embeds `../outside.test.ts`. | `newPauseProblem()` (`decisions counts`) and `itemProblem()` (`provenance >= 2` in `decisions check`) exit `6` requiring `Task {N} — {test} :: {testName}` while historical `provenance: 1` pauses remain readable and folded; `unprovenProofCheck` and `decisions apply --by=manager` unconditionally fail closed (`title-unparseable`, exit `7`, `next: escalate to --by=owner`) and enforce `resolveContainedPath` before reading any file bytes. |
| **Stale `test-proof` row from an earlier build run or `red-replayed`-only row:** An earlier build run wrote a `history-equivalent` row, or the active run's row has `outcome: "red-replayed"`. | Active-run scoping ignores earlier runs' `test-proof` rows (`missing-proof`); a `red-replayed` row fails closed with `verdict-not-equivalent` (`next: escalate to --by=owner`). |
| **Headless `GITHUB_ACTION` `UNPROVEN` pause:** A cloud build reaches Step 15 with remaining `unproven` items and no interactive owner. | `decisions apply --by=worker` preserves headless `Accept (assumed)` (`assumed: true`) so `/bkit-ship` (`decisions pending`) surfaces those items to the owner before merge. |
| **Standalone resume after managed-run marker removal:** A managed run closes Q1 (`Accept (verified)`), escalates Q2 to the owner, then removes `<git-common>/bkit-outbox/manage/*/active` before the owner resumes standalone. | Preserving `1300-manager-answers-honoured-only-in-bound-runs`, `bkit decisions answers` returns `answer: null` with a `flag` on Q1 so the standalone owner explicitly confirms Q1 alongside Q2; `decisions apply --by=owner` remains unconditionally available. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration. `Task` is the one runbook task that lands the row's test.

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
| `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` (takeover fixture seeding `bkit.workflows.build.plan.ask: false`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 7 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 8 |
| apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 9 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
| Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 11 |
| Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 12 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Conditional Group 2 authority point (approved in `1333-design-open-q3-approved`):** Adds `workflow:build.test-proof-equivalent` (`MANAGER_CONDITIONAL_POINTS.UNPROVEN` in `.bkit/core/engine/shared/settings.ts` and Group `2` in `.bkit/core/.bkit/workflows.md`) for live hash-matched `history-equivalent` `UNPROVEN` `Accept` items in active bound managed runs, while keeping `workflow:build.test-exception` (`OWNER_ONLY_QUESTIONS.UNPROVEN`) strictly Group `4` for waivers, weakened assertions, setup-only failures, unwritten tests, hash drift, and standalone runs.
- **Canonical `UNPROVEN` item title contract (gated at `PROVENANCE_VERSION = 2`):** `PROVENANCE_VERSION` bumps from `1` to `2`. `newPauseProblem()` (at `decisions counts`) and `itemProblem()` (`provenance >= 2` at `decisions check`) require every new `Question: UNPROVEN` item title to follow `Task {N} — {test} :: {testName}` so `whoMayAnswer()` derives `redKey(task, test, testName)` deterministically. Existing historical `provenance: 1` `rows`-layout `UNPROVEN` pauses in `docs/plans/` and pre-`decisionLayout` legacy pauses (`isOldLayout`) remain readable and folded, while `unprovenProofCheck()` stays unconditionally fail-closed (`title-unparseable`).
- **Attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` refusal:** `bkit decisions apply --by=worker` now returns exit `4` (`EXIT_HARD_BLOCKERS`) with all undecided items in `hardBlockers` for attended (`!headlessRun`) non-`ask:` `OWNER_ONLY_QUESTIONS` pauses (`ownerPoint !== undefined && !ownerPoint.startsWith("ask:")`, including `UNPROVEN` under `build.verify.ask: false`) whenever `undecided.length > 0` (exiting `0` with zero rows if already settled), instead of stamping `Accept (assumed)`. Attended `PLAN_REVIEW` (`ask:build.plan`) under `build.plan.ask: false` stays permitted per `1153-managed-run-ask-point-authority` and `1335-ask-only-plan-and-reporting-recommendation`, and headless `GITHUB_ACTION` runs keep `Accept (assumed)`.
- **New `decision-answer` status fields & answer text:** Engine-verified manager closures on `workflow:build.test-proof-equivalent` record optional `verified: true`, `assumed: false`, `proofRef: "<proofId>"`, and `Accept (verified) — {reason} (manager, {runtime}, {YYYY-MM-DD})` (no `TEST EXCEPTION` line written to the plan; skipped by `/bkit-ship` `bkit decisions pending` and treated as confirmed by `summary.ts`).
- **New canonical stderr diagnostic:** `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay | escalate to --by=owner}` on `EXIT_OWNER_ONLY` (7) with closed cause enum `missing-proof | verdict-not-equivalent | blob-drift | block-drift | file-hash-drift | title-unparseable`.

**Sensitive-file changes:** Owner approved `"Q222 A"` ([comment](https://github.com/cbartens/bkit/issues/1370#issuecomment-8133805066)):

- `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` — add `workflow:build.test-proof-equivalent` to Group 2 (`19 → 20` on current `dev`, at both lines `1157` and `2182`) and narrow `collectGroup4WorkflowSurfaces` matchers (`:1079` and `:1100`) cleanly for `bkit-build.md`'s attended `UNPROVEN` step 3 branch and `Accept (verified)` bullet, while keeping `workflow:build.test-exception` waivers and Group 4 hard blockers strictly owner-only.
- `scripts/gate/bkit-text-ceiling.json` — conditional `lower` only (`pnpm bkit:text:ceiling lower --worktree`) if net `workflows` words drop below `dev`'s `57676` ceiling (target `+0` net words; any net raise stays owner-only).

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

Owner Open Question 3 from `docs/plans/202612/1333-manager-accept-test-design.md` (approving conditional Group 2 `by: manager` Path 1 closure with `verified: true`, `assumed: false`, and zero `/bkit-ship` re-asks) is already settled as Option A in `docs/decisions.jsonl` (`1333-design-open-q3-approved`, `decided.by: owner`, 2026-12-27). No new human decision is open; the plan relies on these assumptions:

- **Assumption `[check this first]`:** Edits to `.bkit/core/workflows/bkit-build.md` (§ Decision Pause) can stay word-neutral against the current `workflows` ceiling (`57967` words in `scripts/gate/bkit-text-ceiling.json`, 0 spare words) or trim slightly and run `pnpm bkit:text:ceiling lower --worktree` → if wording cannot stay within `57967` words without losing clarity, `pnpm bkit:text:ceiling check` fails until the owner approves the exact new count in chat per `docs/security.md` § Word ceiling update.
- **Assumption `[check this first]`:** Bumping `PROVENANCE_VERSION` to `2` enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`) only on newly registered pauses (`newPauseProblem()` / `provenance >= 2`), keeping all 21 historical `provenance: 1` `rows`-layout `UNPROVEN` pauses in `docs/plans/` readable and folded (`decisions.test.ts` `blockerPause` fixtures are updated in Task 1) → if a brand-new `provenance: 2` pause writes a non-canonical title, `decisions counts` / `decisions check` exits `6` until rewritten to `Task {N} — {test} :: {testName}`.
- **Assumption:** Standalone interactive `UNPROVEN` pauses intentionally omit `Who may answer` (`decisions.ts:311`, `decisions.test.ts:8103`) and rely on `build-test-proof-{RUN}.md` / `build-summary.md` from Step 15 for reviewer equivalence context (matching parent design Flow 2 without breaking standalone output parity); existing `run-facts.ts` (`managerVerifiedClosures` / `ownerWaivers`) needs no code edits, while `summary.ts` (`stateAtShip` / `unconfirmedItems`) adds a 2-line `item.verified` check in Task 2 for crash-recovery parity after a prior headless `Accept (assumed)` row → if a standalone caller also expects inline proof context in `pauseDisplay`, a follow-up can add it without changing manager authority.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest alternative (cited from parent design `docs/plans/202612/1333-manager-accept-test-design.md` § Open Questions Q3 Option C and owner decision `1333-design-open-q3-approved`):** Stop after `P-1` (`red-replayed` automatic replay) and leave all post-replay `UNPROVEN` items strictly owner-only (`workflow:build.test-exception`) with no conditional Group 2 authority. This would leave out managed-run closure whenever pre-fix replay must skip safely (shared-stack integration tests or post-fix helper imports) and give up unattended completion of provable history-only gaps. The plan does **not** take this cut because the owner already approved Option A (`1333-design-open-q3-approved`, `Decision order` step 2 & step 6, `Runs finish unattended`).
- **Move `Question: UNPROVEN` wholesale to Group 2 (`MANAGER_ANSWER_POINTS`) instead of per-item conditional gating (rejected — `Decision order` step 1 & step 6, `Checks over instructions`):** Would allow a manager to close weakened assertions, setup-only failures, unwritten tests, or hash-drifted items without live proof verification, breaking owner Q182 A constraints 3–4 and the Group 4 invariant in `ask-point-authority.test.ts`.
- **Keep `verified: true` manager closures as `assumed: true` and add a `/bkit-ship` filter in `decisions pending` (rejected — `Decision order` step 5 & step 6, `Checks over instructions`):** Adds a ship-specific special case and risks weakening confirmation of ordinary `Accept (assumed)` rows. Writing `assumed: false`, `verified: true`, and `proofRef` on engine-verified `workflow:build.test-proof-equivalent` rows lets existing `decisions pending` (`!it.assumed || it.deferred`) and `summary.ts` skip them automatically with fewer moving parts.
- **Let `whoMayAnswer()` shell out to `git hash-object` or import `tests.ts` (rejected — `Decision order` step 2 & step 3, `1369-cycle-free-test-identity-leaf-and-block-first-hashing`):** `tests.ts` already imports `open-decision.ts` (would create a circular dependency) and `whoMayAnswer()` takes a pure `ReadText`. Using leaf `test-identity.ts` (`blockHash`, `redKey`) plus `node:crypto` `sha256` inside pure `unprovenProofCheck()` keeps `open-decision.ts` cycle-free and pure, while `decisions.ts` adds the disk `candidateBlob` + `resolveContainedPath` re-check on `--by=manager`.
- **Honour `verified: true` `by: manager` rows in `decisions answers` even after the managed-run `active` marker is removed (rejected — `Decision order` step 1 & step 2):** Departs from owner-settled decision `1300-manager-answers-honoured-only-in-bound-runs` without owner confirmation.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| **Other Group 4 owner-only ask points, recording owner waits accurately (#1331), and managed-run `active` marker liveness overhaul** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and settled by `1300-manager-answers-honoured-only-in-bound-runs`; this plan changes authority only for live-verified `history-equivalent` planned-test proofs. Mirrored to `docs/deferrals.jsonl` (`1369-other-group4-owner-only-and-active-marker-liveness`). | #1331 and existing `1300-*` decisions |
| **`/bkit-debug` test-exception plumbing** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope because `/bkit-debug` has no `TEST FIRST`, `UNPROVEN`, or `TEST EXCEPTION` workflow pause. Mirrored to `docs/deferrals.jsonl` (`1369-debug-test-exception-replay-plumbing`). | Parent design `Out of Scope` / future `/bkit-debug` cycle |
| **Retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger** | `Exempt` — excluded by owner-settled Q3 A and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope; proof rows stay in `status.jsonl` and owner-only `TEST EXCEPTION` lines stay intact for waivers. Mirrored to `docs/deferrals.jsonl` (`1369-retire-plan-test-exception-or-separate-proof-ledger`). | Parent design `Out of Scope` |
| **Standalone opt-out config flags or AST-level test slicing** | `Exempt` — excluded by owner Q182 A constraint 2 and `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope. Mirrored to `docs/deferrals.jsonl` (`1369-standalone-replay-opt-out-or-ast-test-slicing`). | Parent design `Out of Scope` |
| **Moving `PLAN_REVIEW` (`ask:build.plan`) from `OWNER_ONLY_QUESTIONS` to `MANAGER_ANSWER_POINTS`** | `Exempt` — declared out of scope in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope (`engine-lets-the-manager-answer-the-plan-review` belongs to `#1300` / `#1335` reconciliation; WS-5 changes manager authority only for live-verified `history-equivalent` `UNPROVEN` proofs). Mirrored to `docs/deferrals.jsonl` (`1370-plan-review-owner-only-to-manager-reconcile`). | `#1300` / `#1335` reconciliation |
| **Closing deferral `1369-ws5-managed-run-history-equivalence-authority` after `#1370` lands** | `Exempt` — ledger updates are outside runbook tasks (`Ledger rows line` contract) and belong to the post-merge deferral sweep once `#1370` merges. Mirrored to `docs/deferrals.jsonl` (`1369-ws5-managed-run-history-equivalence-authority`). | Post-merge `@bkit-ship-deferred-sweep` |

## Suggested Scope Expansion

Note: `related-deferrals.md` was truncated by the engine (`kept 33 of 35 lines`); the 2 omitted rows were not read.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Fold superseded active-run `test-proof` rows by `(task, test, testName)` in `buildSummary` | `docs/deferrals.jsonl` (`1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-summary-ts-1161-8cfbd02f`) | `summary.ts` `## Test Proofs` rendering | Keep deferred — separate `LOW` challenge finding from `#1369`; unrelated to WS-5 closure status (`Scope discipline`). |
| Guard `replaySkippedByReason` aggregation against prototype keys in `run-facts.ts`, `analysis.ts`, and `bkit-harvest.mjs` | `docs/deferrals.jsonl` (`1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-630-fe0b53a7`) | `run-facts.ts` `outcome.build.testProof` | Keep deferred — separate `LOW` challenge finding from `#1369`; WS-5 only verifies `managerVerifiedClosures` (`Scope discipline`). |
| Legacy pre-`decisionLayout` run decision file read as old layout when sharing a log folder | `docs/deferrals.jsonl` (`958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-197`) | `open-decision.ts` `isOldLayout` | Keep deferred — unrelated `LOW` legacy-layout edge case outside WS-5 (`Scope discipline`). |
| Unparseable decision file returning `statusOf([])` = `DECIDED` | `docs/deferrals.jsonl` (`958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-183`) | `open-decision.ts` `statusOf` | Keep deferred — unrelated `LOW` challenge finding outside WS-5 (`Scope discipline`). |
| Decision Pause step 6 `decisions apply` wording for Q1 non-loop pauses | `docs/deferrals.jsonl` (`958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290`) | `bkit-build.md` § Decision Pause step 6 | Keep deferred — already mitigated by step 6's current phrasing; keep WS-5 edits focused on `UNPROVEN` (`Scope discipline`). |
| Standalone resume with `ask` false or headless after managed-run marker removal keeping flagged manager answer live | `docs/deferrals.jsonl` (`1300-manager-s-answer-challenge-low-bkit-core-workflows-bkit-build-md-297-1913652b`) | `bkit-build.md` § Decision Pause step 5 and `decisions.ts` `apply --by=worker` | Keep deferred — attended `UNPROVEN` skips `--by=worker`; general `ask: false` / `decisions route` stray manager answers belong to a separate `#1300` follow-up (`Scope discipline`). |
| Reconcile `prompt:gate-opt-out-forbidden` Group 2 row with `whoMayAnswer` hard-blocker owner-only rule | `docs/deferrals.jsonl` (`1300-oos-gate-opt-out-authority-reconcile`) | `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority, `open-decision.ts` `whoMayAnswer`, `ask-point-authority.test.ts` | Keep deferred — requires a separate owner decision before widening manager authority on `forbids it` hard blockers (`Scope discipline`). |
| Remaining manager-attribution readers (`via`/`words` validation and harvest wait/friction split) | `docs/deferrals.jsonl` (`1300-oos-manager-attribution-readers-rest`) | `ledgers/status.ts` `DecisionAnswerRow`, `docs/observability.md` | Keep deferred — belongs to `#260` / `#1073` (`Scope discipline`). |
| `answerRerun` wording crediting owner on `by: manager` gate re-run rows | `docs/deferrals.jsonl` (`1300-manager-s-answer-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-550-699d836a`) | `decisions.ts:550` `answerRerun` | Keep deferred — unrelated `LOW` challenge finding outside WS-5 (`Scope discipline`). |
| Later-group takeover visibility during `decisions route` gate re-run | `docs/deferrals.jsonl` (`1300-oos-later-group-takeover-gate-rerun`) and `docs/failures.jsonl` (`later-group-takeover-invisible-to-gate-rerun`) | `decisions.ts` `decisions route` `pendingTakeovers`, `bkit-build.md` | Keep deferred — unrelated takeover gate-rerun fix outside WS-5 (`Scope discipline`). |
| `earlierUsedUpPause` treating non-numeric `max` or owner `Try again` as an unasked used-up limit | `docs/deferrals.jsonl` (`1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-301-8243057c`) | `decisions.ts:301` `earlierUsedUpPause` | Keep deferred — unrelated `LOW` challenge finding outside WS-5 (`Scope discipline`). |
| Historical owner-only word ceiling reconciliation | `docs/deferrals.jsonl` (`885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-72fabd68`, `885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-5156a5a4`) | `scripts/gate/bkit-text-ceiling.json` | Keep deferred — `#1370` authorizes only conditional `--worktree` lowering (`Scope discipline`). |
| `decisions.ts` security findings (told privately) | `docs/deferrals.jsonl` (`1300-manager-s-answer-challenge-out-of-goal-bkit-core-engine-commands-workflow-decisions-ts-1626-d42640f3`, `...344-2e1406aa`, `...1693-2a576e71`) | `decisions.ts` — told privately | Keep deferred — told privately; outside WS-5 scope (`Scope discipline`). |

## Security & Privacy

- [ ] **New API Route** — N/A (CLI tool, no HTTP routes).
- [ ] **New DB Table/Column** — N/A (no database; append-only JSONL files).
- [x] **Role-Gated Mutation** — Conditional Group 2 `workflow:build.test-proof-equivalent` unlocks `decisions apply --by=manager` ONLY in an active managed run bound to the FID (`managedRunFor`), ONLY for `Question: UNPROVEN` + `option: Accept` (with `item.recommended !== null`), and ONLY after live active-run `test-proof` (`outcome: "history-equivalent"`, `candidatePassed: true`, `reviewer.verdict: "HISTORY_EQUIVALENT"`) and containment-first on-disk hash verification (`candidateBlock` via `blockHash`, or `candidateBlob` + `candidateFileSha256` when `candidateBlock === null`). Any missing proof, non-equivalent verdict, drift, or waiver fails closed to Group 4 `workflow:build.test-exception` (`EXIT_OWNER_ONLY` = 7, atomic zero-write). Attended `--by=worker` refuses non-`ask:` `OWNER_ONLY_QUESTIONS` with `EXIT_HARD_BLOCKERS` (4) when undecided items remain (preserving `PLAN_REVIEW` under `build.plan.ask: false`). `decisions answers` keeps manager rows bound to an active managed-run marker (`1300-manager-answers-honoured-only-in-bound-runs`).
- [x] **User Input** — `parseUnprovenTitle()` strictly validates `Task {N} — {test} :: {testName}` and `safeRelative(test)` in `open-decision.ts`, and `verifyUnprovenProofOnDisk()` in `decisions.ts` resolves live files on disk through `resolveContainedPath(top, test)` BEFORE reading any file bytes (rejecting `..`, absolute paths, and symlink escapes). No shell interpolation is introduced (`docs/security.md` § Shell Injection).
- [x] **PII** — `[bkit-decisions]` refusal diagnostics log only question number, closed cause enum, authority point, and fixed next-action hint — never file contents, secrets, or user credentials (`docs/security.md` § PII).
- [ ] **Redirect URL** — N/A.
- [ ] **Webhook** — N/A.
- [ ] **New Secret/Env Var** — N/A (no new secrets or env vars).

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** No new dependencies are introduced; `package.json` and `pnpm-lock.yaml` remain in sync (runtime `cross-spawn` 7.1.2 only). Note: this fresh plan worktree had `node_modules` absent during `pnpm bkit:deps:outdated`; `/bkit-build` verifies `node_modules` via `bkit worktrees setup` / `pnpm install --frozen-lockfile`.
- [x] **Dependency Versions:** Checked via `node -v` (`v24.22.0`, matches `>=24`), `pnpm -v` (`10.34.9`), `git --version` (`2.56.0`), `gh --version` (`2.102.0`), and `pnpm bkit:deps:outdated` (registry newer versions: `lint-staged` 17.7.0→17.7.1, `@types/node` 24.19.5→26.6.12, `cross-spawn` 7.1.2→8.0.0, `vite` 6.4.6→8.4.4 — none blocking WS-5).
- [x] **Existing-Solution Search (reuse over duplicate):** In-repo searches across `settings.ts`, `open-decision.ts`, `decisions.ts`, `test-identity.ts`, `test-proof.ts`, `ledgers/status.ts`, `run-facts.ts`, `summary.ts`, `ask-point-authority.test.ts`, and `docs/capabilities.md` are recorded in `Reuse Inventory`.
- [x] **User Context:** Read access to all target files, design doc, and ledgers is confirmed; assumptions are listed in `Open Questions & Assumptions`.
- [x] **Project Context:** Queried `docs/knowledge.jsonl`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `docs/failures.jsonl` via `node dist/cli.js ledgers query`. Key ADRs loaded: `1333-design-open-q3-approved`, `1300-manager-answers-honoured-only-in-bound-runs`, `1300-manager-answers-checked-per-option`, `1369-cycle-free-test-identity-leaf-and-block-first-hashing`. Key gotchas loaded: `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `tests-command-shared-lock-classifier-import-direction`.
- [x] **Project Documents:** Assessed `docs/architecture.md`, `docs/technology.md`, `docs/security.md`, `docs/testing.md`, `docs/data-schema.md`, `docs/observability.md`, `docs/capabilities.md`, `.bkit/core/.bkit/workflows.md`, and `.bkit/core/.bkit/jsonl.md` via `.agents/docs.md`; recorded in `Documentation Consultation`.
- [x] **Prerequisite Plans:** `P-1` ([#1369 — Step 15 automatic pre-fix test replay and test-proof review](https://github.com/cbartens/bkit/issues/1369), `WS-1`–`WS-4`) — already landed on `dev` (`01d6c55c9`) and present on this branch.

### Conditional

- [ ] **Secrets & Env Vars:** N/A — no new secrets, credentials, or env vars.
- [x] **Schema State:** Confirmed against `docs/data-schema.md` and `.bkit/core/.bkit/jsonl.md`; `DecisionAnswerRow` adds optional `verified?: boolean` and `proofRef?: string` fields (no database tables or migrations).
- [x] **Architecture & UI:** Confirmed against `docs/architecture.md` (engine modules under `.bkit/core/engine/`, cycle-free leaf `test-identity.ts`, source-then-mirror editing); no UI changes (`docs/design.md` N/A).
- [x] **Observability:** Confirmed against `docs/observability.md`; `[bkit-decisions]` refusal diagnostic follows the `[bkit-<noun>]` stderr bracket convention (`logTag("decisions")`) and `run-facts.ts` already counts `managerVerifiedClosures`.
- [ ] **Deployments & Setup:** N/A — no CI workflow, release path, or local-setup changes.
- [ ] **Notifications:** N/A — no UI alert or toast tier.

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
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § File placement | covered | None. All changes extend existing engine and workflow files (`EXTEND` only; no new files). |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. TypeScript compiled to `dist/`, Vitest `*.test.ts` unit tests, source-then-mirror via `bkit upgrade`. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Input validation, § Word ceiling update, § Shell Injection | covered | None. Canonical title validation + `resolveContainedPath` prevent path traversal; live hash re-checks enforce fail-closed Group 4 boundary; `scripts/gate/bkit-text-ceiling.json` follows § Word ceiling update. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Running locally | covered | None. Unit tier (`*.test.ts`) exercises `open-decision.ts`, `decisions.ts`, and `ask-point-authority.test.ts` with temporary git checkouts where needed. |
| data-schema | `docs/data-schema.md` | yes | `docs/data-schema.md` § Checkout records, `.bkit/core/.bkit/jsonl.md` § Status rows / Known exceptions | covered | Gap: `decision-answer` row documentation omits optional `verified` and `proofRef` fields, and `decision-counts` `provenance` omits version `2`. Action: update `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `.bkit/core/.bkit/workflows.md` in Task 3. |
| observability | `docs/observability.md` | yes | `docs/observability.md` § Log Format | covered | Gap: no `[bkit-decisions]` refusal diagnostic pattern documented yet. Action: add `### [bkit-decisions] prefix` in `docs/observability.md` in Task 3. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | Action: run `pnpm bkit:graph:refresh --worktree` (and `pnpm bkit:graph:clean` before `pnpm bkit:graph:check` if a stale cache exists) in Task 3 landing chores so module edges reflect `open-decision.ts` → `test-identity.ts`. |
| workflows | `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § `status.jsonl`, § Decision Pause, § Managed-run ask-point authority, § Plan-driven TDD (`:1963`), `.bkit/instructions.md` | covered | Gap: `workflow:build.test-proof-equivalent` Group 2 row, updated `UNPROVEN` pause / `TEST EXCEPTION` rules, and `.bkit/instructions.md` `#### bkit-build` entries are not yet updated. Action: update all three in Task 3 and render via `bkit upgrade` + `instructions:sync`. |
| design | `docs/design.md` | no — CLI engine and workflow authority change with no UI surface | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI lane, release workflow, or branch-protection change | none | none | None. |
| setup | `docs/setup.md` | no — no local prerequisite, env var, or developer setup change | none | none | None. |
| noise | `docs/noise.md` | no — no log-level downgrade or alert suppression | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

All durable state remains in the run's existing append-only `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (no database, no new ledger file). `P-1` (`#1369`) already registered engine-only `test-replay-receipt` and `test-proof` status rows (`ENGINE_ROW_TYPES`, `MARK_ROWS`) and `outcome.build.testProof.managerVerifiedClosures` counting in `run-facts.ts`. `WS-5` extends `DecisionAnswerRow` with two optional backward-compatible fields (`verified?: boolean` and `proofRef?: string`) populated only by engine-verified `bkit decisions apply --by=manager` closures on `workflow:build.test-proof-equivalent`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` rows (`workflow-started`, `decision-counts`, `decision-answer`, `test-proof` including `proofId`, `task`, `test`, `testName`, `candidateBlob`, `candidateFileSha256`, `candidateBlock`, `outcome`, `candidatePassed`, `reviewer.verdict`, `reviewer.assertion`, `reviewer.rationale`); `build-decision-{RUN}-{N}.md` headers (`Question`, `From`, `Plan`) and items; live test files on disk under checkout root; `<git-common>/bkit-outbox/manage/*/active` bound-run marker.
- **Output (Write):** `status.jsonl` `decision-answer` rows appended by `bkit decisions apply --by=manager` (and unchanged `--by=owner` / headless `--by=worker`).

### Data Schema Changes

- **ADD:** `DecisionAnswerRow.verified` (optional `boolean`, `status.ts` / `status.jsonl` `decision-answer` row) — `true` only on engine-verified `by: "manager"` closures for `workflow:build.test-proof-equivalent`; omitted or `false` on all other rows.
- **ADD:** `DecisionAnswerRow.proofRef` (optional `string`, `status.ts` / `status.jsonl` `decision-answer` row) — `proofId` of the matching live-verified `test-proof` row in `status.jsonl`; omitted on all other rows.
- **BUMP:** `PROVENANCE_VERSION` (`1` → `2` on `DecisionCountsRow.provenance` in `open-decision.ts` / `status.jsonl`) — `1` marks strict deciding-step provenance; `2` also marks canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`) so existing `provenance: 1` pauses stay readable and folded.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Conditional Group 2 authority constant alongside Group 4 `OWNER_ONLY_QUESTIONS` | `.bkit/core/engine/shared/settings.ts` | `git grep -n "OWNER_ONLY_QUESTIONS\|MANAGER_ANSWER_POINTS"` across `.bkit/core/engine/`, checked `docs/capabilities.md` | `.bkit/core/engine/shared/settings.ts` — defines `MANAGER_ANSWER_POINTS` and `OWNER_ONLY_QUESTIONS` | EXTEND | Keep `OWNER_ONLY_QUESTIONS.UNPROVEN = "workflow:build.test-exception"` in Group 4 and export `MANAGER_CONDITIONAL_POINTS = { UNPROVEN: "workflow:build.test-proof-equivalent" }` for conditional Group 2 parity and lookup. |
| Typed `verified` and `proofRef` fields on `decision-answer` rows | `.bkit/core/engine/ledgers/status.ts` | `git grep -n "DecisionAnswerRow"` across `.bkit/core/engine/` | `.bkit/core/engine/ledgers/status.ts` — defines `DecisionAnswerRow` | EXTEND | Add optional `verified?: boolean` and `proofRef?: string` fields to `DecisionAnswerRow` so engine writers and readers (`decisions.ts`, `open-decision.ts`, `run-facts.ts`) share one schema. |
| Pure canonical `UNPROVEN` title validation (`PROVENANCE_VERSION = 2`) and live-hash `history-equivalent` proof lookup | `.bkit/core/engine/commands/workflow/open-decision.ts` | Read `open-decision.ts` (`PROVENANCE_VERSION`, `newPauseProblem`, `itemProblem`, `checkProblem`, `whoMayAnswer`, `foldDecision`), `test-identity.ts` (`blockHash`, `redKey`, `safeRelative`), `review-findings.ts` (`activeRunRows`) | `.bkit/core/engine/commands/workflow/open-decision.ts` — owns `PROVENANCE_VERSION`, `newPauseProblem()`, `itemProblem()`, `foldDecision()`, and pure `whoMayAnswer(read, rel, item, option)` | EXTEND | Import cycle-free leaf `test-identity.ts` (`blockHash`, `redKey`, `safeRelative`) + `node:crypto` `createHash`, bump `PROVENANCE_VERSION` to `2`, add `parseUnprovenTitle()` + `unprovenProofCheck()`, enforce canonical titles in `newPauseProblem()` and `provenance >= 2` `itemProblem()`, carry `verified`/`proofRef` in `DecisionItem`, and gate `whoMayAnswer()` (with `item.recommended !== null`) on live `history-equivalent` proofs. |
| Attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` guard, containment-first on-disk hash re-check, `Who may answer` proof context, verified `--by=manager` closure, and `[bkit-decisions]` refusal diagnostics | `.bkit/core/engine/commands/workflow/decisions.ts` | Read `decisions.ts` (`whoMayAnswerParts`, `apply`, `answers`, `pending`), `test-proof.ts` (private `gitBlobSha` / `sha256Hex` idioms), `commands/lib.ts` (`logTag`) | `.bkit/core/engine/commands/workflow/decisions.ts` — owns all `bkit decisions` verbs and `managedRunFor` / `headlessRun` checks | EXTEND | Block attended non-`ask:` `OWNER_ONLY_QUESTIONS` auto-apply in `--by=worker` (`EXIT_HARD_BLOCKERS` when `undecided.length > 0`, preserving `PLAN_REVIEW` under `build.plan.ask: false`), add containment-first `verifyUnprovenProofOnDisk` with local `node:crypto` `gitBlobSha` / `sha256Hex` helpers + `resolveContainedPath` + `blockHash`, print proof context/refusal causes in `whoMayAnswerParts`, write `Accept (verified)` (`verified: true`, `assumed: false`, `proofRef`) on `--by=manager`, and log `[bkit-decisions]` refusals on exit `7`. |
| Summary confirmation handling for verified `by: manager` closures superseding prior headless `Accept (assumed)` rows | `.bkit/core/engine/commands/workflow/summary.ts` | Read `summary.ts` (`stateAtShip`, `unconfirmedItems`) | `.bkit/core/engine/commands/workflow/summary.ts` — computes ship `unconfirmedItems` and `stateAtShip` | EXTEND | Treat `item.verified === true && !item.assumed` alongside `isOwnerAccepted(item)` in `unconfirmedItems` and `stateAtShip` so crash-recovery supersession of a headless `Accept (assumed)` row by `--by=manager` never emits `state unknown`. |
| Decision Pause canonical `UNPROVEN` formatting, attended step 3 branch, `Accept (verified)` step 5 handling, and local instructions entries | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md` | Read `bkit-build.md` § Decision Pause (lines 198–420) and `Step 15` (lines 1235–1335), `.bkit/instructions.md` `#### bkit-build` | `.bkit/core/workflows/bkit-build.md` and `.bkit/instructions.md` — own `UNPROVEN` Decision Pause wording and standing-line inventory | EXTEND | Update § Decision Pause in place (word-neutral against `57967` ceiling or lowered via `--worktree`) so canonical titles (`task`, `test`, `name`) are written, attended `UNPROVEN` with unanswered/flagged items skips `--by=worker`, and `Accept (verified)` skips `TEST EXCEPTION`; hand-update `.bkit/instructions.md` `#### bkit-build` for modified/added lines. |
| Authority table Group 2 row, status/pause/JSONL docs, and parity audit | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, `docs/data-schema.md`, `docs/observability.md` | Read `.bkit/core/.bkit/workflows.md` § Managed-run ask-point authority & `:1963`, `.bkit/core/.bkit/jsonl.md:462-464`, `ask-point-authority.test.ts`, `docs/data-schema.md`, `docs/observability.md` | Existing canonical authority table, JSONL contract, parity suite, schema doc, and observability doc | EXTEND | Add Group 2 `workflow:build.test-proof-equivalent` row (keeping 30 Group 4 rows intact), update `:1963` `Unproven tests` wording, document `verified`/`proofRef` (`jsonl.md`, `data-schema.md`, `workflows.md`), `provenance: 2`, and `[bkit-decisions]` refusal log signature, preserve `workflow:` in `askKey`, update both Group 2 count assertions (`:1157`, `:2182`), and narrow `collectGroup4WorkflowSurfaces` (`:1079`, `:1100`) while guarding `TEST EXCEPTION` waivers and Group 4 hard blockers. |

## Architecture & Component Changes

All WS-5 changes extend existing engine, workflow, audit, and documentation files (`0` new files, `0` deleted files). Existing `run-facts.ts` (`managerVerifiedClosures` / `ownerWaivers`) already consumes `point: "workflow:build.test-proof-equivalent"` and `verified: true` from `P-1` (`#1369`) and requires no code changes; `summary.ts` gets a targeted 2-line `item.verified` check for crash-recovery supersession of a headless `Accept (assumed)` row.

**Ledger rows:** `1370-block-attended-unproven-worker-auto-apply`, `1370-provenance-v2-canonical-unproven-titles`, `1370-conditional-group-2-test-proof-equivalent-authority`, `1370-preserve-bound-run-on-standalone-unproven-resume`, `1370-plan-review-owner-only-to-manager-reconcile`, `1369-ws5-managed-run-history-equivalence-authority`, `1369-debug-test-exception-replay-plumbing`, `1369-standalone-replay-opt-out-or-ast-test-slicing`, `1369-retire-plan-test-exception-or-separate-proof-ledger`, `1369-other-group4-owner-only-and-active-marker-liveness`

### Database Migrations

None — bkit has no database (`docs/data-schema.md`).

### Engine Authority & Pure Decision Reader

#### [MODIFY] `.bkit/core/engine/shared/settings.ts`

- **Existence Check:** Exists (601 lines).
- Keep `OWNER_ONLY_QUESTIONS.UNPROVEN = "workflow:build.test-exception"` unchanged in Group 4.
- Export `MANAGER_CONDITIONAL_POINTS = { UNPROVEN: "workflow:build.test-proof-equivalent" } as const` (Group 2 conditional point verified by `ask-point-authority.test.ts`).

#### [MODIFY] `.bkit/core/engine/ledgers/status.ts`

- **Existence Check:** Exists (1,578 lines).
- Add optional `verified?: boolean` and `proofRef?: string` fields to `DecisionAnswerRow`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** Exists (1,602 lines).
- Import `createHash` from `node:crypto`, `blockHash`, `redKey`, `safeRelative` from `./test-identity.js` (cycle-free leaf), and `MANAGER_CONDITIONAL_POINTS` from `../../shared/settings.js`.
- Bump `PROVENANCE_VERSION` from `1` to `2`.
- Add `verified: boolean` and `proofRef: string | null` to `DecisionItem` (populated in `foldDecision()` from `a.verified === true` and `typeof a.proofRef === "string" ? a.proofRef : null`, defaulting `false` / `null` on legacy rows).
- Export `TestProofRefusalCause` (`"missing-proof" | "verdict-not-equivalent" | "blob-drift" | "block-drift" | "file-hash-drift" | "title-unparseable"`), `UnprovenProofResult`, `parseUnprovenTitle(title: string)` (matches `^Task ([1-9][0-9]*) — (.+?) :: (.+)$` and validates repo-relative path via `safeRelative`), and pure `unprovenProofCheck(read: ReadText, rel: string, item: DecisionItem)`.
- Enforce canonical `Task {N} — {test} :: {testName}` item titles in `newPauseProblem()` (on `decisions counts` registration of new pauses) AND in `itemProblem()` ONLY when `provenance >= 2` (updating `checkProblem()` to pass numeric provenance thresholds: `>= 1` for deciding-step provenance, `>= 2` for canonical `UNPROVEN` titles), so all 21 historical `provenance: 1` `rows`-layout `UNPROVEN` pauses in `docs/plans/` remain readable and folded while `unprovenProofCheck()` stays unconditionally fail-closed (`title-unparseable`).
- Scope `unprovenProofCheck()` strictly to the active build run (`activeRunRows(statusRowsBeside(read, rel), "build")`), picking the latest `test-proof` row matching `redKey(task, normTest, testName)`. Verify `outcome === "history-equivalent"`, `candidatePassed === true`, and `reviewer?.verdict === "HISTORY_EQUIVALENT"`, then verify live hashes via pure `read(test)`: `blockHash(text, testName) === candidateBlock` when `candidateBlock` is non-null (`block-drift` on mismatch or unreadable/missing file), else UTF-8 `sha256 === candidateFileSha256` (`file-hash-drift` on mismatch or unreadable/missing file), failing closed with the exact `TestProofRefusalCause` and `nextAction` (`"re-run bkit tests replay"` on drift vs `"escalate to --by=owner"` otherwise).
- Extend `whoMayAnswer(read, rel, item, option)`: when `question === "UNPROVEN"`, `item.recommended !== null`, and `bareName(option.trim()) === "Accept"`, call `unprovenProofCheck(read, rel, item)` and return `{ by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN }` when `eligible` is `true`, otherwise fail closed to `{ by: "owner", point: OWNER_ONLY_QUESTIONS.UNPROVEN }`. Keep `Recommended: none`, `Stop`, and every other `OWNER_ONLY_QUESTIONS` pause strictly `{ by: "owner", point: ownerOnly }`.

### Decision Command Engine (`bkit decisions` & `summary.ts`)

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** Exists (2,417 lines).
- Add local `node:crypto` helpers `gitBlobSha(buf: Buffer)` and `sha256Hex(buf: Buffer)` (`test-proof.ts` keeps its copies module-private) and `verifyUnprovenProofOnDisk(top: string, file: string, item: DecisionItem)` using `top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ...`:
  - First validate title + active-run proof metadata without reading live bytes through an uncontained path (pass a containment-guarded `readAt` using `resolveContainedPath(top, rel)` so escaping symlinks are never read before containment runs).
  - Resolve `resolveContainedPath(top, proof.test)` before reading live file bytes: on missing/unreadable/escaped files, map cleanly onto the closed `TestProofRefusalCause` enum (`block-drift` when `candidateBlock !== null`, `file-hash-drift` when `candidateBlock === null`, or `title-unparseable` when `safeRelative` fails).
  - Compare `blockHash(buf.toString("utf-8"), proof.testName)` when `candidateBlock !== null` (`block-drift`); when `candidateBlock === null`, check `gitBlobSha(buf)` (`blob-drift`) BEFORE `sha256Hex(buf)` (`file-hash-drift`) so both drift causes are cleanly distinguishable.
- **Attended non-`ask:` `OWNER_ONLY_QUESTIONS` guard in `apply --by=worker`:** After `pauseProblem` passes, look up `ownerPoint = (OWNER_ONLY_QUESTIONS as Record<string, string>)[decisionFileHeader(readIf, file).Question ?? ""]`. If `!headlessRun(ctx.cwd)` and `ownerPoint !== undefined && !ownerPoint.startsWith("ask:")` (preserving attended `PLAN_REVIEW` / `ask:build.plan` under `build.plan.ask: false` per `1153-managed-run-ask-point-authority` and `1335-ask-only-plan-and-reporting-recommendation`), check `undecided = pause.items.filter((i) => i.decision === null)`: if `undecided.length === 0`, return `EXIT.OK` writing zero rows; otherwise emit `hardBlockers: undecided.map((i) => i.n)`, write zero rows, log `hard blockers need the owner: ...`, and return `EXIT_HARD_BLOCKERS` (4) — blocking attended `UNPROVEN` auto-apply even under `build.verify.ask: false`, while preserving headless (`GITHUB_ACTION`) `Accept (assumed)`.
- **Proof context in `whoMayAnswerParts(file)`:** For `UNPROVEN` items in a bound managed run, call `verifyUnprovenProofOnDisk`: display `Q{n}: manager may answer A) Accept (verified proof {proofId}: {proofSummary}). Only the owner may answer B) Stop.` when eligible, and `Q{n}: owner only (workflow:build.test-exception; cause: {cause} — next: {nextAction}).` when ineligible.
- **Verified closure & refusal diagnostics in `apply --by=manager`:**
  - Validate every picked `(q, option)` before writing any row (atomic mixed-batch enforcement): for `UNPROVEN` + `Accept`, run `verifyUnprovenProofOnDisk`; if ineligible (or `item.recommended === null`), record `{ q, option, point: "workflow:build.test-exception", cause, nextAction }`.
  - On any refusal, write zero rows, emit `{ status: statusNow(), refused: denied }`, emit canonical `[bkit-decisions]` stderr line per refused `UNPROVEN` `Accept` via `ctx.log(\`Q${d.q} Accept refused (${d.cause}): owner only (workflow:build.test-exception) — next: ${d.nextAction}\`)`, and return `EXIT_OWNER_ONLY` (7).
  - On verified `UNPROVEN` `Accept` (`point === "workflow:build.test-proof-equivalent"`), write `decision-answer` with `answer: "Accept (verified) — ${reason} (manager, ${runtime}, ${today()})"`, `by: "manager"`, `why: "managed-run"`, `point: "workflow:build.test-proof-equivalent"`, `verified: true`, `assumed: false`, `proofRef: proof.proofId`, `question: it.title`, `chose`, `reason`, `...why`, `runtime`. Keep ordinary Group 2 manager accepts (`CHALLENGE` `MEDIUM`/`LOW` fixable) unchanged (`Accept (assumed)`, `assumed: true`).
- **`decisions answers`:** Include `verified: true` and `proofRef` when present on folded items while keeping `stray = i.by === "manager" && !bound` unchanged (`1300-manager-answers-honoured-only-in-bound-runs`).
- **`decisions pending`:** Requires no filter change (`!it.assumed || it.deferred` already skips `assumed: false` verified manager closures while surfacing ordinary `Accept (assumed)` rows).

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** Exists (1,380 lines).
- In `stateAtShip()` (`:476`) and `unconfirmedItems` (`:871`), treat `!item.assumed && item.verified` as confirmed (`"Verified by manager (test proof)."` in `stateAtShip`; `!isOwnerAccepted(i) && !i.verified` in `unconfirmedItems`) so a crash-recovery path where a bound managed run supersedes an earlier headless `Accept (assumed)` row with a verified `by: manager` closure never emits `state unknown` or flags it unconfirmed.

### Workflow, Authority Catalog, Docs & Parity Tests

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** Exists (1,563 lines).
- In § Decision Pause step 2 (`UNPROVEN` item rule, preserving the exact `**If** \`PAUSE_QUESTION\` = \`UNPROVEN\``anchor at`:247`checked by`sensitive-files.test.ts:421`and`workflow-shape.test.ts:3642`): format each `UNPROVEN_TESTS`entry (shaped`{ task, test, name, detail }`from`bkit tests green`) as canonical title `Task {task} — {test} :: {name}` (`Task {N} — {test} :: {testName}`).
- In § Decision Pause step 3: branch attended `UNPROVEN` pauses (`PAUSE_QUESTION` = `UNPROVEN` and `RUNTIME_HEADLESS` = false) directly to step 4 without calling `decisions apply --by=worker` ONLY while unanswered or `flag` items remain (routing to step 5 when all items are already settled, preventing spurious `owner-pause` rows on fresh-chat resume).
- In § Decision Pause step 5: add `- **Accept (verified)**` bullet (matching `- **Accept (assumed)** (written by \`decisions apply\`)`and avoiding`--by=manager`on that line) skipping`TEST EXCEPTION`and`docs/decisions.jsonl`(ship does not re-ask), keeping`**Accept** by the owner`writing`TEST EXCEPTION` for owner waivers.
- Target word-neutral prose edits (`workflows` total = `57967`) or shorten slightly and run `pnpm bkit:text:ceiling lower --worktree` so no ceiling raise is required. Run `pnpm bkit:text:ceiling check` immediately after editing `bkit-build.md` before refreshing snapshots and host mirrors.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** Exists.
- Hand-update `## Local Instructions` → `#### bkit-build` for the reworded `UNPROVEN` item formatting line and add entries for the two newly added standing lines in Decision Pause step 3 (attended `UNPROVEN` branch) and step 5 (`- **Accept (verified)**` bullet), because `pnpm instructions:sync` never inserts new local entries (`instructions-store-clause-text-and-local-entries-need-hand-edits`); verify with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm instructions:sync`, `instructions-coverage.test.ts`, and `instructions.test.ts`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md` & `.bkit/core/.bkit/jsonl.md`

- **Existence Check:** Both exist (`workflows.md` 2,082 lines; `jsonl.md` 747 lines).
- In `.bkit/core/.bkit/workflows.md`:
  - Update § `status.jsonl` `decision-answer` row to document optional `verified` and `proofRef` fields.
  - Update § `Decision Pause` (`Unproven tests`) and `:1963` (_"Unproven tests are asked once, at the end"_ / `TEST EXCEPTION`) to describe canonical `Task {N} — {test} :: {testName}` titles, attended `--by=worker` skip, and conditional Group 2 `by: manager` `Accept (verified)` closures vs owner-only waivers/standalone `TEST EXCEPTION`.
  - Add Group `2` row `workflow:build.test-proof-equivalent` in § `Managed-run ask-point authority` while keeping Group `4` row `workflow:build.test-exception` unchanged (30 Group 4 rows).
- In `.bkit/core/.bkit/jsonl.md` (`:462-464`, Known exceptions): document optional `verified` and `proofRef` on `decision-answer` rows (mirrored to `.bkit/jsonl.md` via `bkit upgrade`).

#### [MODIFY] `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`

- **Existence Check:** Exists (2,547 lines).
- Update Group `2` expected count (`18` → `19`) at BOTH hardcoded assertion sites (`:1157` table-shape test AND `:2182` Group-4-swap test) while preserving `EXPECTED_GROUP4_COUNT = 30`.
- Update `askKey` to preserve `workflow:` prefixes (`point.startsWith("ask:") || point.startsWith("workflow:") ? point : \`ask:${point}\``) and assert `MANAGER_CONDITIONAL_POINTS` (`workflow:build.test-proof-equivalent`) maps to Group `2`while`OWNER_ONLY_QUESTIONS.UNPROVEN`stays`workflow:build.test-exception`in Group`4`.
- Narrow BOTH `bkit-build.md` matchers in `collectGroup4WorkflowSurfaces` (`:1079` `PAUSE_QUESTION = UNPROVEN` / `TEST EXCEPTION` AND `:1094-1100` `--by=(?:owner|manager)`) cleanly so the attended `UNPROVEN` step 3 branch and explicit `Accept (verified)` no-`TEST EXCEPTION` bullet do not false-trip `GROUP4_DELEGATION_RE`, and add a regression test proving manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers still fails.

#### [MODIFY] `docs/data-schema.md`, `docs/observability.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `dist/**`, host mirrors, `docs/capabilities.md`

- **Existence Check:** All exist.
- Document `decision-answer` `verified` / `proofRef` and `decision-counts` `provenance: 2` in `docs/data-schema.md`, and canonical `[bkit-decisions]` refusal diagnostics in `docs/observability.md`.
- Run landing chores in Task 3: `pnpm bkit:text:ceiling check` (and `pnpm bkit:text:ceiling lower --worktree` only if `workflows` count drops below `57967`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` + `pnpm instructions:sync`, `pnpm build`, `pnpm exec tsx .bkit/core/engine/cli.ts upgrade`, update `bkit-build.none.txt` snapshot, `pnpm bkit:lint:prose`, and `pnpm bkit:graph:refresh --worktree` (running `pnpm bkit:graph:clean` before `pnpm bkit:graph:check` if a stale `docs/graphify-out/graph.json` cache exists).

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

None — all changes extend existing files in place; no obsolete files or test suites are replaced. Obsolete non-canonical `UNPROVEN` fixture titles inside `decisions.test.ts` (`blockerPause`) are updated in place in Task 1 alongside the `PROVENANCE_VERSION = 2` canonical-title change.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Already updated during planning with `1370-block-attended-unproven-worker-auto-apply` (revised for non-`ask:` `OWNER_ONLY_QUESTIONS`), `1370-provenance-v2-canonical-unproven-titles`, `1370-conditional-group-2-test-proof-equivalent-authority`, and `1370-preserve-bound-run-on-standalone-unproven-resume`. |
| `docs/data-schema.md` | Document optional `verified` and `proofRef` fields on `Status decision-answer` rows and `provenance: 2` on `Status decision-counts` rows in § Checkout records (Task 3). |
| `.bkit/core/.bkit/jsonl.md` | Document optional `verified` and `proofRef` fields on `decision-answer` rows in `Known exceptions` (`:462-464`; Task 3, mirrored to `.bkit/jsonl.md` via `bkit upgrade`). |
| `docs/observability.md` | Add `### [bkit-decisions] prefix` documenting `[bkit-decisions] Q{n} Accept refused ({cause}): owner only (workflow:build.test-exception) — next: {re-run bkit tests replay \| escalate to --by=owner}` and closed cause enum (Task 3). |
| `.bkit/core/.bkit/workflows.md` | Add Group `2` `workflow:build.test-proof-equivalent` row to § Managed-run ask-point authority, update `decision-answer` row in § `status.jsonl` with `verified` / `proofRef`, and update § Decision Pause `Unproven tests` and `:1963` `Unproven tests` / `TEST EXCEPTION` note (Task 3; mirrored to `.bkit/workflows.md` via `bkit upgrade`). |
| `.bkit/instructions.md` | Hand-update `## Local Instructions` → `#### bkit-build` for the reworded `UNPROVEN` formatting line and new step 3 / step 5 standing lines, then verify with `instructions.ts` / `instructions:sync` (Task 3). |
| `docs/capabilities.md` | Refresh via `pnpm bkit:graph:refresh --worktree` in Task 3 so module dependency edges reflect `open-decision.ts` → `test-identity.ts` (run `pnpm bkit:graph:clean` before `pnpm bkit:graph:check` if a stale cache exists). |

## Rollback Strategy

Code-only — `git revert` sufficient (no database migrations). Revert the engine (`settings.ts`, `ledgers/status.ts`, `open-decision.ts`, `decisions.ts`, `dist/`), workflow and catalog sources (`.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/workflows.md`), and their rendered mirrors together (`bkit upgrade`). Older engine versions safely ignore optional `verified` and `proofRef` fields on already-recorded `decision-answer` rows while continuing to skip `assumed: false` closures in `bkit decisions pending`.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Conditional Group 2 Test-Proof Authority, Attended Worker Guard, and Workflow/Doc Parity

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add conditional Group 2 `workflow:build.test-proof-equivalent` constant, `DecisionAnswerRow` proof fields, `PROVENANCE_VERSION = 2` canonical `UNPROVEN` title validation, and pure live-hash `unprovenProofCheck` / `whoMayAnswer`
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

- [x] **TASK 2:** Block attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` auto-apply and implement verified `--by=manager` closures, containment-first on-disk hash re-checks, `Who may answer` proof context, `[bkit-decisions]` diagnostics, `summary.ts` crash-recovery confirmation, and `/bkit-ship` / standalone-resume / telemetry verification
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

- [x] **TASK 3:** Update `bkit-build.md` § Decision Pause, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, schema/observability docs, and run build, mirror, ceiling, instructions, prose, and graph landing chores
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

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Take over Task 2's attended `--by=worker` test fixture in `.bkit/core/engine/commands/workflow/decisions.test.ts` to seed `bkit.workflows.build.plan.ask: false` in `root/package.json` before testing attended `PLAN_REVIEW`
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: attended `--by=worker` test fixture around `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: write `{"bkit":{"workflows":{"build":{"plan":{"ask":false}}}}}` into the test checkout's `package.json` before invoking attended `decisions apply --by=worker --point=build.plan` so the test exercises `build.plan.ask: false` instead of the default `build.plan.ask: true`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts` passes all 279 tests including the taken-over test
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` fails on attended `UNPROVEN` `--by=worker` not exiting 4 or attended `PLAN_REVIEW` under `build.plan.ask: false` not exiting 0

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Unreadable live test file crashes `verifyUnprovenProofOnDisk` with unhandled `EACCES` instead of failing closed across `decisions apply --by=manager`, `decisions counts`, and `decisions check`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:330` · **Round:** 1
  - **DONE WHEN:** `verifyUnprovenProofOnDisk` never invokes unwrapped `readIf(abs)` on live test files; unreadable or concurrently deleted test files are caught and fail closed to `{ eligible: false, cause: "block-drift" | "file-hash-drift", nextAction: "re-run bkit tests replay" }` (exit `7` + canonical `[bkit-decisions]` stderr diagnostic on `--by=manager`, and `owner only` in `Who may answer` on `counts`/`check`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check` fails on `containedRead` calling unwrapped `readIf` and throwing unhandled `EACCES` instead of returning exit 7 with canonical `[bkit-decisions]` refusal stderr and `owner only` in `Who may answer`

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [x] **TASK 6:** `verifyUnprovenProofOnDisk` runs UTF-8 SHA-256 inside `unprovenProofCheck` before `gitBlobSha`, inverting `blob-drift` to `file-hash-drift` on every real `candidateBlock: null` file edit and falsely rejecting unmodified non-UTF-8 test files
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:332` · **Round:** 1
  - **DONE WHEN:** `verifyUnprovenProofOnDisk` validates title and active-run `test-proof` metadata without reading the live test file as UTF-8, reads raw file bytes once via `resolveContainedPath` + `try { fs.readFileSync(abs) } catch`, and for `candidateBlock === null` checks `gitBlobSha(buf)` (`blob-drift`) strictly before `sha256Hex(buf)` (`file-hash-drift`), accepting unmodified non-UTF-8 files whose raw hashes match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk` fails on `verifyUnprovenProofOnDisk` returning `file-hash-drift` from `unprovenProofCheck` before `gitBlobSha` executes
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes` fails on `containedRead` decoding raw bytes as UTF-8 replacement characters and falsely refusing with `file-hash-drift`

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `stateAtBuild` omits verified manager closures superseding a prior headless `Accept (assumed)` row, falsely reporting `"Not confirmed: ship reports it and defers it."` in `build-summary.md`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:491` · **Round:** 1
  - **DONE WHEN:** `stateAtBuild` returns `"Verified by manager (test proof)."` when `!item.assumed && item.verified`, matching `stateAtShip` and `decisions pending`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row` fails on `stateAtBuild` emitting `Not confirmed: ship reports it and defers it.` instead of `Verified by manager (test proof).`

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** `collectGroup4WorkflowSurfaces` excludes `bkit-build.md` lines matching `- **Accept (verified)**` or `PAUSE_QUESTION = UNPROVEN **and** RUNTIME_HEADLESS = false` by prefix alone, letting manager delegation of `TEST EXCEPTION` waivers or `--by=manager` hard-blocker accepts bypass the Group 4 audit
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1084` · **Round:** 1
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` exempts `- **Accept (verified)**` only when the line explicitly writes no `TEST EXCEPTION` and contains neither `--by=manager` nor hard-blocker acceptance, and exempts the attended `UNPROVEN` step 3 branch only when the line contains neither `TEST EXCEPTION`, `waiver`, `--by=manager`, nor hard-blocker acceptance, while keeping the existing allowed-content test and live `bkit-build.md` green
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines` fails on `collectGroup4WorkflowSurfaces` skipping those lines by prefix alone and returning zero violations

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Repeated letter prefix on an `UNPROVEN` `Accept` option bypasses `verifyUnprovenProofOnDisk` containment and `blob-drift` checks in `decisions apply --by=manager`, recording an unverified non-assumed closure that `/bkit-ship` skips
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1878` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` handles all `Question: UNPROVEN` options inside its `UNPROVEN` branch without falling through to `whoMayAnswer(readAt, ...)`, refuses any option other than exact `Accept` with `EXIT_OWNER_ONLY` (`workflow:build.test-exception`), `open-decision.ts` `whoMayAnswer` matches exact `option.trim() === "Accept"` on `UNPROVEN` (matching `whoMayAnswerParts` and `decisions.ts`), and `readAt` in `decisions.ts` uses `resolveContainedPath` for non-decision/status paths so no `UNPROVEN` option can bypass symlink containment, `candidateBlob` checks, or the `verified: true` / `proofRef` closure contract
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks` fails on `decisions apply --by=manager` exiting `0` and writing a non-assumed unverified `decision-answer` row (skipped by `decisions pending`) when a `decisions check`-valid `UNPROVEN` pause has a repeated option prefix with either drifted `candidateBlob` or an escaping symlink test path
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only` fails on `whoMayAnswer` stripping a second letter prefix via `bareName` and returning `manager` / `workflow:build.test-proof-equivalent` for a non-exact option name

<!-- bkit:task 9 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Over-broad `collectGroup4WorkflowSurfaces` exclusions in `ask-point-authority.test.ts` allow manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers on lines matching either excluded `UNPROVEN` / `Accept (verified)` pattern to pass the Group 4 audit silently
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1082` · **Round:** 1
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` removes the unnecessary blanket exclusions from the `workflow:build.hard-blocker-accept` matcher (`.bkit/core/workflows/bkit-build.md:271` and `:317` do not trigger it) and scopes the `workflow:build.test-exception` matcher so lines mentioning `TEST EXCEPTION` or `PAUSE_QUESTION = UNPROVEN` are excluded only when they match the safe non-waiver phrasing (forbidding `TEST EXCEPTION` writes or routing past `--by=worker` without owner-override/waiver terms), causing synthetic manager delegation of `TEST EXCEPTION` or Group 4 hard blockers on either line shape to fail `findGroup4DelegationViolations`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines` fails on `collectGroup4WorkflowSurfaces` dropping lines that combine `- **Accept (verified)**` or `` `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false `` with manager delegation of `TEST EXCEPTION` or `--by=owner` / hard-blocker acceptances, returning zero violations

<!-- bkit:task 10 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** `isAllowedAcceptVerifiedLine` and `ownerOverrideOrWaiverRe` in `ask-point-authority.test.ts` still let manager delegation of `TEST EXCEPTION` writes or plural `waivers` bypass the Group 4 non-delegation audit
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077` · **Round:** 2
  - **DONE WHEN:** `ownerOverrideOrWaiverRe` matches both singular and plural `waiver`/`waivers` (`\bwaivers?\b`), and `isAllowedAcceptVerifiedLine` exempts `- **Accept (verified)**` only when `TEST EXCEPTION` appears solely inside a single `write no ... TEST EXCEPTION` negation clause with no semicolon boundary, positive write/add/record verb before `TEST EXCEPTION`, or second `TEST EXCEPTION` mention, while keeping live `bkit-build.md` and existing allowed-content tests green
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines` fails on `collectGroup4WorkflowSurfaces` dropping lines containing `; manager writes TEST EXCEPTION` or plural `waivers` and returning zero violations

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Blocklist-based `collectGroup4WorkflowSurfaces` exemptions in `ask-point-authority.test.ts` still let manager delegation of unproven tests and `TEST EXCEPTION` writes bypass the Group 4 audit
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1077` · **Round:** 2
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` in `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` stops dropping whole `bkit-build.md` lines by prefix plus blocklist and instead keeps `PAUSE_QUESTION = UNPROVEN` / `TEST EXCEPTION` lines subject to `GROUP4_DELEGATION_RE` (scrubbing only a narrow, explicit live-verified-proof manager clause as `PERMITTED_TEST_EXCEPTION_PHRASE` does at `:136` and `:673`, and never exempting lines that delegate unproven-test acceptance or `TEST EXCEPTION` writes to a manager), while keeping live `bkit-build.md` and the existing allowed-content test passing
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines` fails on `collectGroup4WorkflowSurfaces` dropping lines that combine `write no ... TEST EXCEPTION` or `→ ... step 4` with manager `TEST EXCEPTION` writes or unverified unproven-test acceptance outside `ownerOverrideOrWaiverRe` and returning zero violations

<!-- bkit:task 12 end -->
<!-- bkit:group 4 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with zero drift and zero net-new slop findings.
- [ ] **Unit (`open-decision.test.ts`):** All canonical `UNPROVEN` title validation, pure `unprovenProofCheck`, and `whoMayAnswer` unit tests pass (`pnpm bkit:test:file .bkit/core/engine/commands/workflow/open-decision.test.ts`).
- [ ] **Unit (`decisions.test.ts`, `summary.test.ts`) & Integration (`workflows.integration.test.ts`):** All attended non-`ask:` `--by=worker` guard (including `PLAN_REVIEW` under `build.plan.ask: false`), verified `--by=manager` closure, all six refusal causes + `[bkit-decisions]` diagnostics, `Who may answer`, mixed-batch, `decisions pending`, standalone resume, cross-worktree verification, `buildBlock` `managerVerifiedClosures`, and `summary.ts` crash-recovery confirmation tests pass (`pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/summary.test.ts`, `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`).
- [ ] **Unit (`ask-point-authority.test.ts`, `workflow-shape.test.ts`, `sensitive-files.test.ts`, `instructions-coverage.test.ts`, `instructions.test.ts`, `render/hosts.test.ts`):** Authority table parity (19 Group 2 rows at `:1157` and `:2182` including `workflow:build.test-proof-equivalent`, 30 Group 4 rows including `workflow:build.test-exception`), `bkit-build.md` anchors and non-delegation guard, `.bkit/instructions.md` coverage, `.bkit/workflows.md` / `.bkit/jsonl.md` mirror parity, and render snapshots pass.
- [ ] **Build Configuration & Landing Chores:** `pnpm build`, `pnpm bkit:check:dist`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check` (with `--worktree` lowering if trimmed), and `pnpm bkit:graph:check` (after `pnpm bkit:graph:refresh --worktree`, plus `pnpm bkit:graph:clean` if stale cache exists) pass; test files remain excluded from `tsconfig.json` production emit (`dist/`).
- [ ] **Dogfood & Packed Tarball Check (`Verify before complete`, `Packed package check`):** Run `pnpm build && npm pack --ignore-scripts`, install the tarball in an empty scratch folder outside the repo, and verify `bkit install`, `bkit upgrade`, and `bkit check` succeed cleanly with the updated `bkit-build.md` and `.bkit/workflows.md`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a scratch git checkout with a bound managed-run marker (`<git-common>/bkit-outbox/manage/1333/active`) and a mixed `Question: UNPROVEN` pause (Q1 backed by a live `history-equivalent` `test-proof` row; Q2 unverified waiver), run `node dist/cli.js decisions counts --decision=<file>` and confirm `Who may answer` shows Q1 manager-answerable with its `proofId` and Q2 owner-only with `cause: missing-proof`.
- [ ] **Step 2:** Run `node dist/cli.js decisions apply --by=worker --point=build.verify --file=<file>` in an attended shell and confirm exit `4` with zero rows written; then run `node dist/cli.js decisions apply --by=manager --file=<file> --answer=Q1=A --step=3 --reason="verified"` and confirm exit `0` with `verified: true`, `assumed: false`, `proofRef`, and `Accept (verified)`.
- [ ] **Step 3:** Edit Q1's test block on disk, retry `--by=manager`, and confirm exit `7` with `[bkit-decisions] Q1 Accept refused (block-drift): owner only (workflow:build.test-exception) — next: re-run bkit tests replay`; finally run `node dist/cli.js decisions pending` and confirm Q1 is skipped.
