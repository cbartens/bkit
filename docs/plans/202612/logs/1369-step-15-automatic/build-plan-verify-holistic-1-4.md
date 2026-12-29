Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

9 of 9 groups verified (Group 1: Tasks 1–5; Group 2: Tasks 11–12; Group 3: Tasks 6–10; Group 4: Task 13; Group 5: Tasks 14–18; Group 6: Task 27; Group 7: Tasks 19–23; Group 8: Task 28; Group 9: Tasks 24–26).

## Integration Gaps

1 integration gap found across Groups 1–9:

- **Capability graph drift between Group 3 (`TASK 10`) and Groups 5, 7, 9 (`TASK 14`–`TASK 26`):** `TASK 10`'s `DONE WHEN` and the plan's `Documentation Updates` table require `docs/capabilities.md` and `DETAILS.md` to pass `pnpm bkit:graph:check`. After Attempt 3 passed `pnpm bkit:graph:check` at `e04caf3bd`, Challenge Round 1 Groups 5, 7, and 9 updated `.bkit/core/engine/commands/workflow/test-identity.ts`, `test-proof.ts`, `tests.ts`, `tests-base.ts`, `steps.ts`, `summary.ts`, `run-facts.ts`, and `scripts/harvest/bkit-harvest.mjs` without re-running graphify. Running `pnpm bkit:graph:check` at `7601874ab` exits `1` with `[graph] DRIFT: docs/capabilities.md is not what this tree produces` (`test-proof` `33` → `35` symbols, `commands` `2846` → `2848` symbols, `scripts/harvest` `178` → `177` / `177` → `176` symbols, downstream counts `266` → `267` and `243` → `244`, and `scripts/harvest` edge counts). Fixable mechanically by refreshing `docs/capabilities.md` and `DETAILS.md` (`bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` or `pnpm bkit:graph:refresh`). `TASK 10` is therefore left off `Tasks` until the graph is refreshed.
- **All other cross-group seams verified intact:**
  - `TASK 14` (`tests.ts` `lockBaselines()` ↔ `test-proof.ts` `newestBlob` fold & `test-identity.ts` `STRING_VAR_DECL`): both modules preserve `block === null` `red-replayed` `candidateBlob` without advancing `newestBlob` for unproved sibling tests.
  - `TASK 15`, `TASK 19`, `TASK 26` (`test-proof.ts` `parseVerdictArtifact` / `runApplyMode` ↔ `run-facts.ts` `test-proof-apply` & `.bkit/friction.jsonl`): top-level `Verdict: FAIL`, empty verdict bodies, unparsed `###` subheadings, omitted active receipts, and duplicate `(task, test, testName)` verdict keys all fail closed with `[bkit-tests]` diagnostics, best-effort `.bkit/friction.jsonl` `tool-failure` rows, and `test-proof-apply` `reviewerErrors`.
  - `TASK 16`, `TASK 25`, `TASK 27` (`test-proof.ts` `sealEvidencePacket` ↔ `steps.ts` `allowPendingPlaceholders` ↔ `bkit-build.md` Step 15): `sanitizeTableCell`, `scrubSingleLine`, and `collisionSafeFence` prevent fence/newline breakout, and `steps.ts:1068` permits `build-test-proof` to commit dual artifacts when untrusted evidence or an exhausted retry carries `PENDING`.
  - `TASK 17`, `TASK 21`, `TASK 22`, `TASK 28` (`test-proof.ts` ↔ `tests-base.ts` `proveAtParent`): missing/cyclic takeover origins safe-skip `no-safe-base`, skipped tests do not consume the 4-SHA `distinctShas` budget, and per-file `replay-timeout` / `lock-refused` outcomes preserve sibling file `judgeRed` evaluations in the same `preFixSha` batch.
  - `TASK 18` (`test-identity.ts` `safeRelative` / `resolveContainedPath` ↔ `tests.ts`, `tests-base.ts`, `test-proof.ts`): shared containment helper (including top-down segment walk for `allowMissing: true`) guards reads, diffs, live hashes, candidate checks, and detached-worktree overlays.
  - `TASK 20` (`test-proof.ts` `runApplyMode` ↔ `summary.ts` `## Test Proofs`): `failingAssertion` and `rationale` are scrubbed and capped at 500 chars before persisting to `status.jsonl` and before rendering in `build-summary.md`.
  - `TASK 23`, `TASK 24` (`run-facts.ts` `buildBlock()` ↔ `workflows.ts:2077` `workflows close` ↔ `scripts/harvest/bkit-harvest.mjs` `renderReport()`): `ownerWaivers` resolves `Question: UNPROVEN` decision headers via `decisionDir` and folds per `(file, q)`, and `renderReport()` aggregates `### Test proof` over folded `latestOutcomes(ledgerRows).workflow`.

## Previously Attempted

- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-1.md` (Verdict: `CONCERNS`, Failures: 4 integration gaps; Tasks `1, 2, 3, 6, 8, 10, 11, 12`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-2.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-3.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13` at `e04caf3bd`)
- Group verifications for Challenge Round 1 (Groups 5–9): `build-plan-verify-5-2.md` (`Tasks: 14, 15, 17, 18`; Task 16 routed to Group 6), `build-plan-verify-6-1.md` (`PASS`, `Tasks: 27`), `build-plan-verify-7-1.md` (`Tasks: 19, 20, 21, 23`; Task 22 routed to Group 8), `build-plan-verify-8-1.md` (`PASS`, `Tasks: 28`), `build-plan-verify-9-1.md` (`PASS`, `Tasks: 24, 25, 26`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1369-step-15-automatic.md` has **partial diff coverage** (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`, 20,938 diff lines across 127 files; 20 largest files shown up to 500 lines each). All Groups 5–9 production source diffs (`e04caf3bd..HEAD`), `scripts/gate/bkit-text-ceiling.json`, `workflows.ts`, `summary.ts`, and `bkit-build.md` Step 15 were inspected directly via `git diff` and file reads.
- **Decision records:** Verified via `node dist/cli.js decisions answers`: `build-decision-1-1.md` (`PLAN_REVIEW`, `owner`, `assumed: false`), `build-decision-1-2.md` (Group 1 `VERIFY_GAPS` → Tasks 11–12, `worker`, `assumed: false`), `build-decision-1-3.md` (Holistic `VERIFY_GAPS` → Task 13, `worker`, `assumed: false`), `build-decision-1-4.md` (Group 5 `VERIFY_GAPS` → Task 27, `worker`, `assumed: false`), and `build-decision-1-5.md` (Group 7 `VERIFY_GAPS` → Task 28, `worker`, `assumed: false`). No verification gap is accepted by any decision record.
- **Word ceiling (`scripts/gate/bkit-text-ceiling.json`):** Verified via `git diff d8816d06053ce4bae286deec8e075268bf103432..HEAD -- ':(glob)**/bkit-text-ceiling.json'`. Owner-approved Q196 A raise updated both ceilings and `reason` strings (`prompts` `86744` → `87838`, `workflows` `58587` → `58820`), unchanged in Groups 5–9, and `pnpm bkit:text:ceiling check` exits `0` (`rules 5844, prompts 87838, workflows 58820`) — no gap.
- **Taken-over tests (Groups 2, 4, 6, 8):** Task 11 (`tests.test.ts`), Task 12 (`test-proof.integration.test.ts`), Task 13 (`analysis.test.ts`), Task 27 (`test-proof.test.ts`, anchoring Task 16's negative outer-fence regex to `### replayFailureDetail\n`), and Task 28 (`tests-base.test.ts`, replacing nonexistent `JunitCase.passed: false` with `state: "failure"`) are all verified passing with all behavioral assertions intact.
- **Verification evidence by tier (run live at `7601874ab`):**
  - **Static:** `pnpm typecheck` (exit 0), `pnpm bkit:check:dist` (exit 0), `node dist/cli.js check` (exit 0, `0 write(s) would occur.`), `pnpm bkit:text:ceiling check` (exit 0), `pnpm bkit:lint:prose` (exit 0, `0 errors, 3 warnings` in 154 files), `pnpm bkit:lint:file` across all 15 source/test files changed since `e04caf3bd` (0 warnings, 0 errors), `pnpm exec prettier --check` across all 15 changed files (clean), `node dist/cli.js help` (exit 0, no TDZ cycle), and **`pnpm bkit:graph:check` (FAILED, exit 1 — `docs/capabilities.md` drifted from `7601874ab`)**.
  - **Unit:** 16 affected workflow/telemetry/analysis/checks Vitest files (`test-identity.test.ts`, `plan-blocks.test.ts`, `status.test.ts`, `time-split.test.ts`, `junit.test.ts`, `tests-base.test.ts`, `test-proof.test.ts`, `tests.test.ts`, `steps.test.ts`, `summary.test.ts`, `run-facts.test.ts`, `step-table.test.ts`, `telemetry.test.ts`, `analysis.test.ts`, `stats.test.ts`, `status-holes.test.ts`) — 1,731/1,731 passed; 10 affected audit/render/install/tools Vitest files (`models-table-parity.test.ts`, `workflow-shape.test.ts`, `untrusted-fence.test.ts`, `agent-wording.test.ts`, `conventions.test.ts`, `render/models.test.ts`, `render/hosts.test.ts`, `install/modules/claude.test.ts`, `tools/cli-doc.test.ts`, `tools/instructions.test.ts`) — 854/854 passed; `scripts/harvest/bkit-harvest.test.mjs` — 90/90 passed.
  - **Integration:** `test-proof.integration.test.ts` (2/2 passed), `check.integration.test.ts` (43/43 passed), `progress.integration.test.ts` (12/12 passed).

## Identified Gaps Log


INTEGRATION: TASK 10 vs Groups 5, 7, 9 (Tasks 14-26) — docs/capabilities.md drifted after Challenge Round 1 source edits (pnpm bkit:graph:check exited 1 at 7601874ab; refresh docs/capabilities.md and DETAILS.md with pnpm bkit:graph:refresh or bkit-graphify.sh build + register) — Fixable: true
