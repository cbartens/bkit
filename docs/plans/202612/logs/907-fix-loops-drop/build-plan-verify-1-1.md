Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 3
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

- **Task 3 satisfied:** `Step["strategy"]`, `Strategy`, `STRATEGIES`, `"strategy"` in `RowField`/`ROW_FIELDS`/`CORE_ROW_KEYS`, `--strategy`, and header `Strategy` extraction/forwarding are removed from `.bkit/core/engine/ledgers/status.ts` and `.bkit/core/engine/commands/workflow/steps.ts` while `fold` keeps legacy `strategy` rows readable. Both Task 3 planned tests passed in `build-tests-green-1-1.md`, and `planned-test-lock.integration.test.ts`, `status-holes.test.ts`, `ship-invariants.test.ts`, `step-table.test.ts`, `summary.test.ts`, and `workflows.test.ts` all passed.
- **Tasks 1, 2, and 4 source work landed, blocked by locked planned tests:** All engine, workflow, prompt, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md` changes for Tasks 1, 2, and 4 exist in `build-diff-1-1.md` and satisfy `build-plan-current.md`'s `Reword` findings (preserving `INVOCATION` / `SENSITIVE_APPROVED` in `bkit-debug.md` Step 7, `TEST_ATTEMPT` / `INVOCATION` / `APPROVED_SENSITIVE` in `bkit-build.md` Step 14, and Step 10 sub-steps 8–10). All three tasks are held open by locked planned tests requiring takeover rewrites: `decisions.test.ts` (invalid decision-file syntax rejected by `checkProblem` exit 6), `workflow-shape.test.ts` (1500-char slice window stops before `Repeat tests`), and `run-facts.test.ts:2464` (`TS18048: 'block.gapsRemediate' is possibly 'undefined'` under `tsc -p tsconfig.test.json`, which also blocks Task 5's `pnpm bkit:gate:static`).
- **Task 5 mostly landed, capability register drifted:** `.bkit/core/.bkit/*.md`, `docs/testing.md`, `.bkit/instructions.md`, `dist/`, render snapshots, and host mirrors are synced (`node dist/cli.js check` exits 0 with 0 drift; `trackers.test.ts`, `cli-doc.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `tsc --noEmit`, `format:check`, and `format:tables:check` pass). However, `docs/capabilities.md` and `DETAILS.md` were not updated in `4da134fd4` (reverted by `steps finish`'s pre-commit `bkit:generate`), so `pnpm bkit:graph:check` exits 1 with drift on `docs/capabilities.md`.
- **`scripts/gate/bkit-text-ceiling.json`:** Lowered (`prompts` 85426 → 85205, `workflows` 56717 → 56603; `reason` preserved) and `pnpm bkit:text:ceiling check` exits 0 — no gap.
- **Test-first audit (`build-tests-green-1-1.md`):** `Enforced: true`, `Unproven: 0`, `Loosened: none`, 2 `not-green` gaps (`Fixable: true`) carried into the log below alongside the Task 4 typecheck blocker and Task 5 graphify drift.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` — not-green — Fixable: true
TASK 2: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` — not-green — Fixable: true
TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` — fails `tsc -p tsconfig.test.json` at line 2464 (`TS18048: block.gapsRemediate is possibly undefined`, also blocking Task 5 `pnpm bkit:gate:static`; needs takeover rewrite to `block.gapsRemediate![0]!`) — Fixable: true
TASK 5: `docs/capabilities.md` / `DETAILS.md` — `pnpm bkit:graph:check` exits 1 with drift on `docs/capabilities.md` (pre-removal symbol counts left after `steps finish` `bkit:generate`; re-run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` on the committed tree) — Fixable: true
