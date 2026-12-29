# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 5: Unreadable live test file crashes `verifyUnprovenProofOnDisk` with unhandled `EACCES` instead of failing closed across `decisions apply --by=manager`, `decisions counts`, and `decisions check` — open
  - TASK 6: `verifyUnprovenProofOnDisk` runs UTF-8 SHA-256 inside `unprovenProofCheck` before `gitBlobSha`, inverting `blob-drift` to `file-hash-drift` on every real `candidateBlock: null` file edit and falsely rejecting unmodified non-UTF-8 test files — open
  - TASK 7: `stateAtBuild` omits verified manager closures superseding a prior headless `Accept (assumed)` row, falsely reporting `"Not confirmed: ship reports it and defers it."` in `build-summary.md` — open
  - TASK 8: `collectGroup4WorkflowSurfaces` excludes `bkit-build.md` lines matching `- **Accept (verified)**` or `PAUSE_QUESTION = UNPROVEN **and** RUNTIME_HEADLESS = false` by prefix alone, letting manager delegation of `TEST EXCEPTION` waivers or `--by=manager` hard-blocker accepts bypass the Group 4 audit — open
  - TASK 9: Repeated letter prefix on an `UNPROVEN` `Accept` option bypasses `verifyUnprovenProofOnDisk` containment and `blob-drift` checks in `decisions apply --by=manager`, recording an unverified non-assumed closure that `/bkit-ship` skips — open
- Group 3: Challenge round 1 findings — next
  - TASK 10: Over-broad `collectGroup4WorkflowSurfaces` exclusions in `ask-point-authority.test.ts` allow manager delegation of `TEST EXCEPTION` waivers and Group 4 hard blockers on lines matching either excluded `UNPROVEN` / `Accept (verified)` pattern to pass the Group 4 audit silently — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Unreadable live test file crashes `verifyUnprovenProofOnDisk` with unhandled `EACCES` instead of failing closed across `decisions apply --by=manager`, `decisions counts`, and `decisions check`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:330` · **Round:** 1
  - **DONE WHEN:** `verifyUnprovenProofOnDisk` never invokes unwrapped `readIf(abs)` on live test files; unreadable or concurrently deleted test files are caught and fail closed to `{ eligible: false, cause: "block-drift" | "file-hash-drift", nextAction: "re-run bkit tests replay" }` (exit `7` + canonical `[bkit-decisions]` stderr diagnostic on `--by=manager`, and `owner only` in `Who may answer` on `counts`/`check`)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check` fails on `containedRead` calling unwrapped `readIf` and throwing unhandled `EACCES` instead of returning exit 7 with canonical `[bkit-decisions]` refusal stderr and `owner only` in `Who may answer`
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `verifyUnprovenProofOnDisk` runs UTF-8 SHA-256 inside `unprovenProofCheck` before `gitBlobSha`, inverting `blob-drift` to `file-hash-drift` on every real `candidateBlock: null` file edit and falsely rejecting unmodified non-UTF-8 test files
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:332` · **Round:** 1
  - **DONE WHEN:** `verifyUnprovenProofOnDisk` validates title and active-run `test-proof` metadata without reading the live test file as UTF-8, reads raw file bytes once via `resolveContainedPath` + `try { fs.readFileSync(abs) } catch`, and for `candidateBlock === null` checks `gitBlobSha(buf)` (`blob-drift`) strictly before `sha256Hex(buf)` (`file-hash-drift`), accepting unmodified non-UTF-8 files whose raw hashes match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk` fails on `verifyUnprovenProofOnDisk` returning `file-hash-drift` from `unprovenProofCheck` before `gitBlobSha` executes
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes` fails on `containedRead` decoding raw bytes as UTF-8 replacement characters and falsely refusing with `file-hash-drift`
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `stateAtBuild` omits verified manager closures superseding a prior headless `Accept (assumed)` row, falsely reporting `"Not confirmed: ship reports it and defers it."` in `build-summary.md`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:491` · **Round:** 1
  - **DONE WHEN:** `stateAtBuild` returns `"Verified by manager (test proof)."` when `!item.assumed && item.verified`, matching `stateAtShip` and `decisions pending`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row` fails on `stateAtBuild` emitting `Not confirmed: ship reports it and defers it.` instead of `Verified by manager (test proof).`
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `collectGroup4WorkflowSurfaces` excludes `bkit-build.md` lines matching `- **Accept (verified)**` or `PAUSE_QUESTION = UNPROVEN **and** RUNTIME_HEADLESS = false` by prefix alone, letting manager delegation of `TEST EXCEPTION` waivers or `--by=manager` hard-blocker accepts bypass the Group 4 audit
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts:1084` · **Round:** 1
  - **DONE WHEN:** `collectGroup4WorkflowSurfaces` exempts `- **Accept (verified)**` only when the line explicitly writes no `TEST EXCEPTION` and contains neither `--by=manager` nor hard-blocker acceptance, and exempts the attended `UNPROVEN` step 3 branch only when the line contains neither `TEST EXCEPTION`, `waiver`, `--by=manager`, nor hard-blocker acceptance, while keeping the existing allowed-content test and live `bkit-build.md` green
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines` fails on `collectGroup4WorkflowSurfaces` skipping those lines by prefix alone and returning zero violations
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Repeated letter prefix on an `UNPROVEN` `Accept` option bypasses `verifyUnprovenProofOnDisk` containment and `blob-drift` checks in `decisions apply --by=manager`, recording an unverified non-assumed closure that `/bkit-ship` skips
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1878` · **Round:** 1
  - **DONE WHEN:** `decisions apply --by=manager` handles all `Question: UNPROVEN` options inside its `UNPROVEN` branch without falling through to `whoMayAnswer(readAt, ...)`, refuses any option other than exact `Accept` with `EXIT_OWNER_ONLY` (`workflow:build.test-exception`), `open-decision.ts` `whoMayAnswer` matches exact `option.trim() === "Accept"` on `UNPROVEN` (matching `whoMayAnswerParts` and `decisions.ts`), and `readAt` in `decisions.ts` uses `resolveContainedPath` for non-decision/status paths so no `UNPROVEN` option can bypass symlink containment, `candidateBlob` checks, or the `verified: true` / `proofRef` closure contract
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks` fails on `decisions apply --by=manager` exiting `0` and writing a non-assumed unverified `decision-answer` row (skipped by `decisions pending`) when a `decisions check`-valid `UNPROVEN` pause has a repeated option prefix with either drifted `candidateBlob` or an escaping symlink test path
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only` fails on `whoMayAnswer` stripping a second letter prefix via `bareName` and returning `manager` / `workflow:build.test-proof-equivalent` for a non-exact option name
<!-- bkit:task 9 end -->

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
| `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` (takeover fixture seeding `bkit.workflows.build.plan.ask: false`) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 7 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 8 |
| apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 9 |
| Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION waivers or hard blockers even on Accept (verified) or attended UNPROVEN branch lines | Unit | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | 10 |
