Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

- **Success Criterion 1 (Managed-run live hash-matched `history-equivalent` closure; standalone keeps owner pause)** — `Delivered`: `.bkit/core/engine/shared/settings.ts` (`MANAGER_CONDITIONAL_POINTS.UNPROVEN = "workflow:build.test-proof-equivalent"`), `.bkit/core/engine/commands/workflow/open-decision.ts` (`unprovenProofMetadata`, `unprovenProofCheck`, `whoMayAnswer`), `.bkit/core/engine/commands/workflow/decisions.ts` (`verifyUnprovenProofOnDisk`, `apply --by=manager`), verified by `.bkit/core/engine/commands/workflow/open-decision.test.ts` (94/94 passed) and `.bkit/core/engine/commands/workflow/decisions.test.ts` (283/283 passed).
- **Success Criterion 2 (Attended `UNPROVEN` never auto-applied via `--by=worker` even under `build.verify.ask: false`; waivers/weakened/setup-only/unwritten stay owner-only `TEST EXCEPTION`)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts` (attended non-`ask:` `OWNER_ONLY_QUESTIONS` exit `4` `EXIT_HARD_BLOCKERS` guard; exit `7` `EXIT_OWNER_ONLY` atomic refusal with canonical `[bkit-decisions]` diagnostics), `.bkit/core/workflows/bkit-build.md` (§ Decision Pause step 3 attended `UNPROVEN` branch and step 5 `Accept (verified)` vs owner `TEST EXCEPTION` separation), verified by `decisions.test.ts` and `ask-point-authority.test.ts` (35/35 passed).
- **Success Criterion 3 (`/bkit-ship` skips engine-verified `by: manager` closures without re-asking owner; mixed batches clear provable items and surface only unprovable/waiver items)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts` (`verified: true`, `assumed: false`, `proofRef`, `Accept (verified)` on `apply --by=manager`; `decisions pending` skip; `decisions answers` bound-run enforcement), `.bkit/core/engine/commands/workflow/summary.ts` (`stateAtShip`, `stateAtBuild`, `unconfirmedItems`), verified by `decisions.test.ts` and `.bkit/core/engine/commands/workflow/summary.test.ts` (151/151 passed).
- **Task 1 (`MANAGER_CONDITIONAL_POINTS`, `DecisionAnswerRow` `verified`/`proofRef`, `PROVENANCE_VERSION = 2` canonical `UNPROVEN` titles, pure `unprovenProofCheck` / `whoMayAnswer`)** — `Delivered`: `.bkit/core/engine/shared/settings.ts`, `.bkit/core/engine/ledgers/status.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts` (`blockerPause`), `.bkit/core/engine/commands/workflow/open-decision.test.ts` (94/94 passed).
- **Task 2 (Attended non-`ask:` `--by=worker` guard, containment-first `verifyUnprovenProofOnDisk`, `Who may answer` proof context, verified `--by=manager` closure & `[bkit-decisions]` refusal diagnostics, `summary.ts` crash-recovery confirmation)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, verified by `decisions.test.ts` (283/283 passed), `summary.test.ts` (151/151 passed), and `docs/plans/202612/logs/1370-managed-run-history/run-tests-1.md` (`pnpm bkit:gate:static-unit-integration` PASS, 0 failures).
- **Task 3 (`bkit-build.md`, `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, `docs/data-schema.md`, `docs/observability.md`, `dist/`, host mirrors, snapshots, `docs/capabilities.md`)** — `Delivered`: verified by `ask-point-authority.test.ts` (35/35 passed), `node dist/cli.js check` (0 writes), `pnpm bkit:check:dist` (exit 0), `pnpm bkit:lint:prose` (0 errors, 154 files), `pnpm bkit:text:ceiling check` (`ok — rules 5838, prompts 88012, workflows 57676`), and `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at 66454eb93`).
- **Task 4 (Takeover fixture seeding `bkit.workflows.build.plan.ask: false` in `decisions.test.ts`)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.test.ts` (283/283 passed).
- **Task 5 (`verifyUnprovenProofOnDisk` fails closed on unreadable `EACCES` test files)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts` (`try { buf = fs.readFileSync(abs); } catch`), verified by `decisions.test.ts`.
- **Task 6 (`verifyUnprovenProofOnDisk` checks `gitBlobSha` before `sha256Hex` on raw bytes for `candidateBlock: null`, accepting unmodified non-UTF-8 files)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts`, verified by `decisions.test.ts`.
- **Task 7 (`stateAtBuild` returns `"Verified by manager (test proof)."` for verified closures superseding headless `Accept (assumed)`)** — `Delivered`: `.bkit/core/engine/commands/workflow/summary.ts:504`, verified by `summary.test.ts` (151/151 passed).
- **Tasks 8, 10, 11, 12 (`collectGroup4WorkflowSurfaces` tightened against `TEST EXCEPTION` / plural `waivers` / `--by=manager` / unproven-test delegation bypasses)** — `Delivered`: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`, verified by `ask-point-authority.test.ts` (35/35 passed).
- **Task 9 (Refuse double-prefixed `UNPROVEN` `Accept` options without bypassing `verifyUnprovenProofOnDisk` containment or `blob-drift`; exact `option.trim() === "Accept"` in `whoMayAnswer`; `containedReadAt`)** — `Delivered`: `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts`, verified by `decisions.test.ts` and `open-decision.test.ts`.

## Blocking Deferrals

None

## Test Coverage Review

None (`node dist/cli.js branches scan-diff --disabled-tests --base=54f7205eab4548e66610db7eebbbea0258bb0645` exited `0` with `found: false`, `paths: []`, `disabled: []`).

## Exempt Deferrals

- **`1369-other-group4-owner-only-and-active-marker-liveness`** — `Exempt` (`scope-declared`): other Group 4 owner-only ask points, recording owner waits accurately (#1331), and managed-run `active` marker liveness overhaul. Declared in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **`1369-debug-test-exception-replay-plumbing`** — `Exempt` (`scope-declared`): `/bkit-debug` test-exception plumbing. Declared in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **`1369-retire-plan-test-exception-or-separate-proof-ledger`** — `Exempt` (`scope-declared`): retiring plan-file `TEST EXCEPTION` lines or creating a separate `test-proofs.jsonl` ledger. Declared in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **`1369-standalone-replay-opt-out-or-ast-test-slicing`** — `Exempt` (`scope-declared`): standalone opt-out config flags or AST-level test slicing. Declared in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **`1370-plan-review-owner-only-to-manager-reconcile`** — `Exempt` (`scope-declared`): moving `PLAN_REVIEW` (`ask:build.plan`) from `OWNER_ONLY_QUESTIONS` to `MANAGER_ANSWER_POINTS`. Declared in `docs/plans/202612/1333-manager-accept-test-design.md` § Out of Scope and `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **`1369-ws5-managed-run-history-equivalence-authority`** — `Exempt` (`scope-declared`): closing parent deferral row after `#1370` merges. Declared in `docs/plans/202612/1370-managed-run-history-plan.md` § Out of Scope; confirmed `Exempt` by `bkit ledgers triage`.
- **Build-challenge `LOW` findings (`low-severity`, 10 rows)** — `Exempt`: `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-e1f416bf`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1783-817f9801`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-a86e11eb`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-efc81a0b`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-afe56dc6`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-f46e5ab9`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-07558f8b`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-1f03857b`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-653a4fb3`, `1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-8798cfb8`. All 10 recorded in `docs/deferrals.jsonl` and `docs/plans/202612/logs/1370-managed-run-history/build-summary.md`, and confirmed `Exempt` by `bkit ledgers triage` (`0` written `unjustified`).
- **Advisory plan checklists (`Manual Verification` steps 1–3, Gates 1–4 checkboxes, and `Suggested Scope Expansion` items)** — `Exempt` (advisory only per `bkit-ship-deferred-sweep.md` Process step 6 and `1370-managed-run-history-plan.md` § Manual Verification / § Suggested Scope Expansion).

## Lazy Deferrals

None

## Handover Notes

None
