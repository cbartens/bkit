# Brief: group 3 — Challenge round 1 findings (tests)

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

- Group 1: Conditional Group 2 Test-Proof Authority, Attended Worker Guard, and Workflow/Doc Parity — done
  - TASK 1: Add conditional Group 2 `workflow:build.test-proof-equivalent` constant, `DecisionAnswerRow` proof fields, `PROVENANCE_VERSION = 2` canonical `UNPROVEN` title validation, and pure live-hash `unprovenProofCheck` / `whoMayAnswer` — done
  - TASK 2: Block attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` auto-apply and implement verified `--by=manager` closures, containment-first on-disk hash re-checks, `Who may answer` proof context, `[bkit-decisions]` diagnostics, `summary.ts` crash-recovery confirmation, and `/bkit-ship` / standalone-resume / telemetry verification — done
  - TASK 3: Update `bkit-build.md` § Decision Pause, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, schema/observability docs, and run build, mirror, ceiling, instructions, prose, and graph landing chores — done
  - TASK 4: Take over Task 2's attended `--by=worker` test fixture in `.bkit/core/engine/commands/workflow/decisions.test.ts` to seed `bkit.workflows.build.plan.ask: false` in `root/package.json` before testing attended `PLAN_REVIEW` — done
- Group 2: Challenge round 1 findings — done
  - TASK 5: Unreadable live test file crashes `verifyUnprovenProofOnDisk` with unhandled `EACCES` instead of failing closed across `decisions apply --by=manager`, `decisions counts`, and `decisions check` — done
  - TASK 6: `verifyUnprovenProofOnDisk` runs UTF-8 SHA-256 inside `unprovenProofCheck` before `gitBlobSha`, inverting `blob-drift` to `file-hash-drift` on every real `candidateBlock: null` file edit and falsely rejecting unmodified non-UTF-8 test files — done
  - TASK 7: `stateAtBuild` omits verified manager closures superseding a prior headless `Accept (assumed)` row, falsely reporting `"Not confirmed: ship reports it and defers it."` in `build-summary.md` — done
  - TASK 8: `collectGroup4WorkflowSurfaces` excludes `bkit-build.md` lines matching `- **Accept (verified)**` or `PAUSE_QUESTION = UNPROVEN **and** RUNTIME_HEADLESS = false` by prefix alone, letting manager delegation of `TEST EXCEPTION` waivers or `--by=manager` hard-blocker accepts bypass the Group 4 audit — done
  - TASK 9: Repeated letter prefix on an `UNPROVEN` `Accept` option bypasses `verifyUnprovenProofOnDisk` containment and `blob-drift` checks in `decisions apply --by=manager`, recording an unverified non-assumed closure that `/bkit-ship` skips — done
- Group 3: Challenge round 1 findings — this group
  - TASK 10: Over-broad `collectGroup4WorkflowSurfaces` exclusions in `ask-point-authority.test.ts` allow manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers on lines matching either excluded `UNPROVEN` / `Accept (verified)` pattern to pass the Group 4 audit silently — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Over-broad `collectGroup4WorkflowSurfaces` exclusions in `ask-point-authority.test.ts` allow manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers on lines matching either excluded `UNPROVEN` / `Accept (verified)` pattern to pass the Group 4 audit silently
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1082` · **Round:** 1
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` removes the unnecessary blanket exclusions from the `workflow:build.hard-blocker-accept` matcher (`.bkit/core/workflows/bkit-build.md:271` and `:317` do not trigger it) and scopes the `workflow:build.test-exception` matcher so lines mentioning `TEST EXCEPTION` or `PAUSE_QUESTION = UNPROVEN` are excluded only when they match the safe non-waiver phrasing (forbidding `TEST EXCEPTION` writes or routing past `--by=worker` without owner-override/waiver terms), causing synthetic manager delegation of `TEST EXCEPTION` or Group 4 hard blockers on either line shape to fail `findGroup4DelegationViolations`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines` fails on `collectGroup4WorkflowSurfaces` dropping lines that combine `- **Accept (verified)**` or `` `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false `` with manager delegation of `TEST EXCEPTION` or `--by=owner` / hard-blocker acceptances, returning zero violations

<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `ask-point-authority` verifies `workflow:build.test-proof-equivalent` in Group `2` across core and rendered `workflows.md` (19 Group `2` rows at both table-shape and Group-4-swap assertions, preserving `workflow:` in `askKey`) while `OWNER_ONLY_QUESTIONS.UNPROVEN` stays `workflow:build.test-exception` in Group `4` (30 Group `4` rows) | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| `ask-point-authority` verifies `bkit-build.md` canonical `UNPROVEN` titles, attended `UNPROVEN` step 3 branch past `--by=worker`, and `Accept (verified)` no-`TEST EXCEPTION` bullet | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| `ask-point-authority` Group 4 non-delegation audit permits `bkit-build.md`'s attended `UNPROVEN` step 3 line and `Accept (verified)` no-`TEST EXCEPTION` bullet while still rejecting manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 3 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 8 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
