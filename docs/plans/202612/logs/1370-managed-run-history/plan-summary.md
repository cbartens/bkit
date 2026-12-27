Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `1370-block-attended-unproven-worker-auto-apply`. Decided by step 1.
- `1370-conditional-group-2-test-proof-equivalent-authority`. Decided by step 6, goal: Checks over instructions.
- `1370-preserve-bound-run-on-standalone-unproven-resume`. Decided by step 2.
- `1370-provenance-v2-canonical-unproven-titles`. Decided by step 1.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/related-deferrals.md`, `docs/plans/202612/logs/1370-managed-run-history/related-failures.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-related-issues.md` |
| plan-review | CONCERNS | 9 | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-review-1.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-review-2.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1370-managed-run-history/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-v1-draft.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1370-managed-run-history/related-deferrals.md`, `docs/plans/202612/logs/1370-managed-run-history/related-failures.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-review-1.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-review-2.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md`, `docs/plans/202612/logs/1370-managed-run-history/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

Owner Open Question 3 from `docs/plans/202612/1333-manager-accept-test-design.md` (approving conditional Group 2 `by: manager` Path 1 closure with `verified: true`, `assumed: false`, and zero `/bkit-ship` re-asks) is already settled as Option A in `docs/decisions.jsonl` (`1333-design-open-q3-approved`, `decided.by: owner`, 2026-12-27). No new human decision is open; the plan relies on these assumptions:

- **Assumption `[check this first]`:** Edits to `.bkit/core/workflows/bkit-build.md` (§ Decision Pause) can stay word-neutral against the current `workflows` ceiling (`57967` words in `scripts/gate/bkit-text-ceiling.json`, 0 spare words) or trim slightly and run `pnpm bkit:text:ceiling lower --worktree` → if wording cannot stay within `57967` words without losing clarity, `pnpm bkit:text:ceiling check` fails until the owner approves the exact new count in chat per `docs/security.md` § Word ceiling update.
- **Assumption `[check this first]`:** Bumping `PROVENANCE_VERSION` to `2` enforces canonical `UNPROVEN` item titles (`Task {N} — {test} :: {testName}`) only on newly registered pauses (`newPauseProblem()` / `provenance >= 2`), keeping all 21 historical `provenance: 1` `rows`-layout `UNPROVEN` pauses in `docs/plans/` readable and folded (`decisions.test.ts` `blockerPause` fixtures are updated in Task 1) → if a brand-new `provenance: 2` pause writes a non-canonical title, `decisions counts` / `decisions check` exits `6` until rewritten to `Task {N} — {test} :: {testName}`.
- **Assumption:** Standalone interactive `UNPROVEN` pauses intentionally omit `Who may answer` (`decisions.ts:311`, `decisions.test.ts:8103`) and rely on `build-test-proof-{RUN}.md` / `build-summary.md` from Step 15 for reviewer equivalence context (matching parent design Flow 2 without breaking standalone output parity); existing `run-facts.ts` (`managerVerifiedClosures` / `ownerWaivers`) needs no code edits, while `summary.ts` (`stateAtShip` / `unconfirmedItems`) adds a 2-line `item.verified` check in Task 2 for crash-recovery parity after a prior headless `Accept (assumed)` row → if a standalone caller also expects inline proof context in `pauseDisplay`, a follow-up can add it without changing manager authority.

## Risks and Action Items

- `docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md`: 5. The owner answers Q2 via `bkit decisions apply --by=owner --answer=Q2=A` → Decision Pause step 5 writes no `TEST EXCEPTION` for Q1 (`Accept (verified)`), writes `- **TEST EXCEPTION:**` only for Q2, and commits the plan alone.

## Recommended Next Step

```text
/bkit-build #1370
```

Or, to address the reasons first: `/bkit-plan #1370`
