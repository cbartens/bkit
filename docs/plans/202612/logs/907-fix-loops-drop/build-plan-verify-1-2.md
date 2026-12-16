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

Attempt 1 (`docs/plans/202612/logs/907-fix-loops-drop/build-plan-verify-1-1.md`: `Verdict: CONCERNS`, `Failures: 4`, `Fixable: true`, `Tasks: 3`, `Loosened: none`), followed by remediation attempt 1 (`docs/plans/202612/logs/907-fix-loops-drop/build-plan-gaps-remediate-1-1-log.md`: `Verdict: FAIL`, `Fixed: 1` — resolved Task 5 `docs/capabilities.md` / `DETAILS.md` graphify drift in commit `6082656ad`; logged `BLOCKED` on the three locked planned-test gaps in Tasks 1, 2, and 4).

## Notes

- **Task 3 satisfied:** `Step["strategy"]`, `Strategy`, `STRATEGIES`, `"strategy"` in `RowField` / `ROW_FIELDS` / `CORE_ROW_KEYS`, `--strategy`, and header `Strategy` extraction and comment forwarding are removed from `.bkit/core/engine/ledgers/status.ts` and `.bkit/core/engine/commands/workflow/steps.ts` while `fold` keeps legacy `strategy` rows readable. Both Task 3 planned tests passed in `build-tests-green-1-2.md` (`steps.test.ts`, `debug-ci-evidence.integration.test.ts`), and the targeted unit/integration run (`planned-test-lock.integration.test.ts`, `status-holes.test.ts`, `ship-invariants.test.ts`, `step-table.test.ts`, `summary.test.ts`, `workflows.test.ts`) passed.
- **Tasks 1, 2, and 4 source work landed, still held open by three locked planned tests:** All engine, workflow, prompt, `.bkit/core/.agents/context.md`, and `.bkit/instructions.md` changes for Tasks 1, 2, and 4 exist in `build-diff-1-2.md` and satisfy `build-plan-current.md`'s `Reword` findings (preserving `INVOCATION` / `SENSITIVE_APPROVED` in `bkit-debug.md` Step 7, `TEST_ATTEMPT` / `INVOCATION` / `APPROVED_SENSITIVE` in `bkit-build.md` Step 14, Step 10 sub-steps 8–10, and the shifted prompt lines). All three tasks remain blocked on locked planned tests needing takeover rewrites: `decisions.test.ts` (invalid decision-file fixture rejected by `checkProblem` exit 6), `workflow-shape.test.ts` (1500-char slice window stops before `Repeat tests`), and `run-facts.test.ts:2464` (`TS18048: 'block.gapsRemediate' is possibly 'undefined'` under `pnpm bkit:typecheck:tests` / `tsc -p tsconfig.test.json`).
- **Task 5 graphify drift resolved; `pnpm bkit:gate:static` still blocked by Task 4's test typecheck:** Commit `6082656ad` refreshed `docs/capabilities.md` and `DETAILS.md`, and every Task 5 deliverable and check passes on HEAD: `pnpm bkit:graph:check` (exit 0 at `6082656ad`), `node dist/cli.js check` (exit 0, 0 writes), `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0, prompts 85205, workflows 56603), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (exit 0), unit tests (`trackers.test.ts`, `cli-doc.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts` — all passed in the 12-file / 997-test run), `tsc --noEmit` (exit 0), `pnpm lint` (exit 0), `pnpm format:check` (exit 0), `pnpm format:tables:check` (exit 0), `pnpm bkit:lint:prose` (exit 0), and `pnpm bkit:slop:delta` (exit 0). Task 5 stays unticked solely because its `DONE WHEN` requires `pnpm bkit:gate:static` to pass and `pnpm bkit:typecheck:tests` exits 1 on Task 4's `run-facts.test.ts:2464`.
- **`scripts/gate/bkit-text-ceiling.json`:** Lowered (`prompts` 85426 → 85205, `workflows` 56717 → 56603; `reason` strings preserved) and `pnpm bkit:text:ceiling check` exits 0 — no gap.
- **Test-first audit (`build-tests-green-1-2.md`):** `Enforced: true`, `Unproven: 0`, `Loosened: none`, 2 `not-green` gaps (`Fixable: true`) carried verbatim into the gaps log below alongside the Task 4 typecheck failure and Task 5 `pnpm bkit:gate:static` blocker.

## Identified Gaps Log

TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` — not-green — Fixable: true
TASK 2: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` — not-green — Fixable: true
TASK 4: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `buildBlock omits strategy from gapsRemediate entries` — fails `tsc -p tsconfig.test.json` at line 2464 (`TS18048: 'block.gapsRemediate' is possibly 'undefined'`, also blocking Task 5 `pnpm bkit:gate:static`; needs takeover rewrite to `block.gapsRemediate![0]!`) — Fixable: true
TASK 5: `pnpm bkit:gate:static` — fails under `pnpm bkit:typecheck:tests` (`tsc -p tsconfig.test.json`) solely due to Task 4's locked planned test `.bkit/core/engine/commands/workflow/run-facts.test.ts:2464` (`TS18048: 'block.gapsRemediate' is possibly 'undefined'`); all Task 5 deliverables and `docs/capabilities.md` / `DETAILS.md` graphify check (`pnpm bkit:graph:check`), `node dist/cli.js check`, `pnpm bkit:text:ceiling check`, `pnpm bkit:check:dist`, Task 5 tests, `tsc --noEmit`, `pnpm lint`, `pnpm format:check`, `pnpm format:tables:check`, `pnpm bkit:lint:prose`, and `pnpm bkit:slop:delta` pass — Fixable: true
