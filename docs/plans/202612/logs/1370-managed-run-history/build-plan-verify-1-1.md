Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 1 (SATISFIED):** Verified `.bkit/core/engine/shared/settings.ts` (`MANAGER_CONDITIONAL_POINTS.UNPROVEN = "workflow:build.test-proof-equivalent"`, keeping `OWNER_ONLY_QUESTIONS.UNPROVEN = "workflow:build.test-exception"`), `.bkit/core/engine/ledgers/status.ts` (`DecisionAnswerRow.verified` / `proofRef`), `.bkit/core/engine/commands/workflow/open-decision.ts` (`PROVENANCE_VERSION = 2`, `DecisionItem.verified`/`proofRef` folding, `parseUnprovenTitle`, `newPauseProblem` and `provenance >= 2` `itemProblem` canonical title enforcement preserving historical `provenance: 1` pauses, pure cycle-free `unprovenProofCheck` importing leaf `test-identity.ts`, and `whoMayAnswer` conditional gating), and `.bkit/core/engine/commands/workflow/decisions.test.ts` `blockerPause` fixture update. All 7 new `TEST FIRST` tests in `open-decision.test.ts` were recorded `red` → `passed` (`build-tests-green-1-1.md`); fresh Unit re-run passed (`93/93` in `.bkit/core/engine/commands/workflow/open-decision.test.ts`).
- **Task 2 (NOT SATISFIED — 1 fixable gap):** Engine implementation in `.bkit/core/engine/commands/workflow/decisions.ts` (attended non-`ask:` `OWNER_ONLY_QUESTIONS` `--by=worker` guard, containment-first `verifyUnprovenProofOnDisk`, `whoMayAnswerParts` proof context, atomic `--by=manager` verified closures + `[bkit-decisions]` refusal diagnostics, `decisions answers` `verified`/`proofRef` with bound-run `stray` check) and `.bkit/core/engine/commands/workflow/summary.ts` (`stateAtShip` / `unconfirmedItems` verified confirmation) landed, and fresh Unit/Integration runs passed for `.bkit/core/engine/commands/workflow/summary.test.ts` (`150/150`) and `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` (`22/22`), with `278/279` passing in `decisions.test.ts` (`build-tests-green-1-1.md`). However, `build-plan-tasks-1-log.md` logged `BLOCKED — TASK 2` and `build-tests-green-1-1.md` logged 1 `not-green` gap (`Fixable: true`) because the planned test `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` calls `checkout()` without seeding `bkit.workflows.build.plan.ask: false` in `package.json`, causing attended `apply --by=worker --point=build.plan` to exit `2` under the default `build.plan.ask: true` (`8c5051e09`). Fixable via a takeover task updating that test's fixture setup. Note: in `verifyUnprovenProofOnDisk`, `unprovenProofCheck` checks `candidateFileSha256` before `verifyUnprovenProofOnDisk` checks `gitBlobSha`, so an on-disk edit to a null-block file returns `file-hash-drift` rather than `blob-drift` (both fail closed identically with exit `7`, `workflow:build.test-exception`, and `re-run bkit tests replay`, and both causes remain distinguishable in the test suite).
- **Task 3 (SATISFIED):** Verified against `build-plan-current.md` and owner decision `build-decision-1-1.md` (`Q1` `by: owner`, `assumed: false`, approving `"Q222 A"` Sensitive-file changes). `.bkit/core/workflows/bkit-build.md` preserves the `UNPROVEN` anchor, formats canonical titles, adds the attended `UNPROVEN` step 3 branch and `- **Accept (verified)**` bullet aligned with ship's report-and-defer contract, and stays word-neutral at `57676 +0` (`scripts/gate/bkit-text-ceiling.json` untouched vs `dev`). `.bkit/instructions.md`, `.bkit/core/.bkit/workflows.md` (`20` Group 2 rows / `28` Group 4 rows), `.bkit/core/.bkit/jsonl.md`, `ask-point-authority.test.ts`, `docs/data-schema.md`, `docs/observability.md`, render snapshot `bkit-build.none.txt`, `dist/`, host mirrors, and `docs/capabilities.md` are synced. Fresh checks passed: Unit `ask-point-authority.test.ts` (`31/31`), `workflow-shape.test.ts` (`440/440`), `sensitive-files.test.ts` (`27/27`), `instructions-coverage.test.ts` (`38/38`), `instructions.test.ts` (`150/150`), `render/hosts.test.ts` (`153/153`), `render/trackers.test.ts` (`110/110`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (0 drift), `node dist/cli.js check` (0 writes), `pnpm bkit:check:dist`, `pnpm bkit:lint:prose` (0 errors), `pnpm bkit:text:ceiling check` (`workflows 57676`), and `pnpm bkit:graph:check` (`2e279e0f6`).

## Identified Gaps Log

TASK 2: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses attended UNPROVEN pause with exit 4 when undecided, exits 0 when settled, preserves attended PLAN_REVIEW under build.plan.ask false, and keeps headless Accept (assumed)` — not-green — Fixable: true
