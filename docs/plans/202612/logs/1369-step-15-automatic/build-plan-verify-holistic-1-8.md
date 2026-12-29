Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 38, 39, 40, 41, 42
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

13 of 13 groups verified (Group 1: Tasks 1–5; Group 2: Tasks 11–12; Group 3: Tasks 6–10; Group 4: Task 13; Group 5: Tasks 14–18; Group 6: Task 27; Group 7: Tasks 19–23; Group 8: Task 28; Group 9: Tasks 24–26; Group 10: Tasks 29–33; Group 11: Tasks 34–35; Group 12: Tasks 36–37; Group 13: Tasks 38–42).

## Integration Gaps

1 integration gap found across Groups 1–13 (`Fixable: true`):

1. **Capability graph drift between Group 3 (`TASK 10`) / Group 12 (`TASK 36`) and Group 13 (`Tasks 38–42`):** Both `TASK 10` (`DONE WHEN`: `docs/capabilities.md` and `DETAILS.md` pass `pnpm bkit:graph:check`) and `TASK 36` (`DONE WHEN`: `pnpm bkit:graph:check` exits 0 at HEAD) require the committed capability graph to match the tree. Group 13 (`eae0461f2`) added 3 symbols and 1 `test-identity` import/call edge in `.bkit/core/engine/commands/workflow/test-proof.ts` without refreshing `docs/capabilities.md` and `DETAILS.md` (`git diff --stat 87e9d8ec3..HEAD` shows neither file changed). Running `pnpm bkit:graph:check` live at `c0cb18530` exits `1` with `[graph] DRIFT: docs/capabilities.md is not what this tree produces`:
   - `n_bkit_core_engine_commands`: `2851 symbols` → `2854 symbols`
   - `n_bkit_core_engine_commands_workflow_test_proof`: `38 symbols` → `41 symbols`
   - `n_bkit_core_engine_commands_workflow_test_proof -->|24| n_bkit_core_engine_commands_workflow_test_identity` → `-->|25|`
   Fixable mechanically by running `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm prettier --write docs/capabilities.md DETAILS.md && pnpm bkit:graph:check` (or `pnpm bkit:graph:refresh` once staged). `TASK 10` and `TASK 36` are therefore left off `Tasks` until `pnpm bkit:graph:check` exits `0` at HEAD.

- **All other cross-group seams across Groups 1–13 verified intact at `c0cb18530`:**
  - `git diff --stat 87e9d8ec3..HEAD` confirms Group 13 touched only `.bkit/core/engine/commands/workflow/test-proof.ts`, `dist/commands/workflow/test-proof.js`, `.bkit/core/engine/commands/workflow/test-proof.test.ts`, `.bkit/core/engine/commands/workflow/run-facts.test.ts`, `docs/deferrals.jsonl`, and plan/log artifacts.
  - Groups 1–12 (`TASK 1`–`TASK 9`, `TASK 11`–`TASK 35`, `TASK 37`) remain intact: cycle-free `test-identity.ts` and `test-proof.ts` leaves (`node dist/cli.js help` exits 0 with no TDZ cycle), `ENGINE_ROW_TYPES` / `owners` / `MARK_ROWS` registration, Step 7 scrubbed bounded red-failure capture, `tests-base.ts` shared detached-worktree runner (`proveAtParent`), `bkit tests replay` / `--apply` / `bkit tests green` clearance, 41st role `@bkit-build-test-proof` across all 5 host mirrors (`node dist/cli.js check` exit 0 / `0 write(s) would occur.`), Step 15 replay/review/retry/`build-test-proof` wiring and `status-holes.ts`, `summary.ts` `## Test Proofs`, 12 `outcome.build.testProof` counters across `telemetry.ts` / `run-facts.ts` / `analysis.ts` / `stats.ts` / `scripts/harvest/bkit-harvest.mjs`, schema docs in `docs/data-schema.md:58`, `.bkit/core/.bkit/jsonl.md:508`, and `.bkit/jsonl.md:508` (accurately covering Task 42's `malformed` semantics), and Challenge Rounds 1–2 fixes/takeovers.
  - Group 13 (`TASK 38`–`TASK 42`) seams verified intact across `test-proof.ts` ↔ `tests.ts` ↔ `run-facts.ts` ↔ `bkit-build.md`:
    - `TASK 38`: `testsReplayVerb` separates each task's own red state (`redByKey`) from takeover-propagated lock baselines (`lockByKey`), matching `tests.ts` `redEntries()` and `lockBaselines()` on takeover chains.
    - `TASK 39`: `runApplyMode` keys `liveRedReplayed` by `(task, test, testName)` and gates pending receipts through `isReceiptPending` (`isLiveReceiptCandidate` + trusted-header `readPacketEvidenceHashes` matching `sealEvidencePacket`'s table column and `bkit-build.md`'s default `build-unproven-evidence-{RUN}.md` path).
    - `TASK 40`: `testsReplayVerb` keys `existingReceipts` by whole-file `candidateBlob` and `candidateFileSha256` alongside `candidateBlock`, requires `candidatePassed === true` and a non-transient skip for reuse, and accounts reused detached-checkout `preFixSha` entries in `distinctShas` to enforce the 4-checkout cap.
    - `TASK 41`: `runApplyMode` verifies receipt existence (`missing-receipt`) and `evidenceHash` match (`evidence-hash-mismatch`) before accepting `OWNER_REQUIRED` into `ownerRequiredKeys`, failing closed as `repairable: true` without inflating `ownerRequired`.
    - `TASK 42`: `runApplyMode` sets `malformed: reviewerErrors > 0 && parsed.items.length === 0` on `test-proof-apply`, aligning with `run-facts.ts:654` `buildBlock()` (`r.malformed !== true`) to preserve prior valid `verdictOwnerRequired` across empty-body or unparsed-heading malformed retries while resetting on clean parsed retries.

## Previously Attempted

- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-1.md` (Verdict: `CONCERNS`, Failures: 4 integration gaps; Tasks `1, 2, 3, 6, 8, 10, 11, 12`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-2.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-3.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13` at `e04caf3bd`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-4.md` (Verdict: `CONCERNS`, Failures: 1 integration gap on `TASK 10` capability graph drift; Tasks `1–9, 11–28`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-gaps-remediate-holistic-1-4-log.md` (Fixed Attempt 4 Gap 1 in `4e19dda62`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-5.md` (Verdict: `PASS`, Failures: 0; Tasks `1–28` across Groups 1–9 at `4e19dda62`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-6.md` (Verdict: `CONCERNS`, Failures: 2 integration gaps on `TASK 10` graph drift and `TASK 9` schema-doc drift; Tasks `1–8, 11–35` at `debb377c1`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-7.md` (Verdict: `PASS`, Failures: 0; Tasks `1–37` across Groups 1–12 at `87e9d8ec3`)
- Group 13 verification: `build-plan-verify-13-1.md` (`PASS`, Tasks `38–42` at `eae0461f2`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1369-step-15-automatic.md` has **partial diff coverage** (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`, 23,238 diff lines across 127 files; 20 largest files shown up to 500 lines each). All Group 13 diffs (`87e9d8ec3..HEAD` and `build-diff-13-1.md`), `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `scripts/gate/bkit-text-ceiling.json` (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`) were inspected directly via `git diff` and file reads.
- **Decision records:** Verified via `node dist/cli.js decisions answers`: `build-decision-1-1.md` (`PLAN_REVIEW`, `owner`, `assumed: false`), `build-decision-1-2.md` (Group 1 `VERIFY_GAPS` → Tasks 11–12, `worker`, `assumed: false`), `build-decision-1-3.md` (Holistic `VERIFY_GAPS` → Task 13, `worker`, `assumed: false`), `build-decision-1-4.md` (Group 5 `VERIFY_GAPS` → Task 27, `worker`, `assumed: false`), `build-decision-1-5.md` (Group 7 `VERIFY_GAPS` → Task 28, `worker`, `assumed: false`), and `build-decision-1-6.md` (Holistic Attempt 6 `VERIFY_GAPS` → Tasks 36–37, `worker`, `assumed: false`). Zero verification gaps are accepted by any decision record.
- **Word ceiling (`scripts/gate/bkit-text-ceiling.json`):** Verified via `git diff d8816d06053ce4bae286deec8e075268bf103432..HEAD -- ':(glob)**/bkit-text-ceiling.json'`. Owner-approved Q196 A raise updated both ceilings and `reason` strings (`prompts` `86744` → `87838`, `workflows` `58587` → `58820`), unchanged in Groups 10–13, and `pnpm bkit:text:ceiling check` exits `0` (`rules 5844, prompts 87838, workflows 58820`) — no gap.
- **Test-first audits & plan checkboxes:** All 42 task checkboxes in `docs/plans/202612/1369-step-15-automatic-plan.md` are `[x]` (42 ticked, 0 unticked). Every group test-first audit (`build-tests-green-1-1.md` through `build-tests-green-13-1.md`, with Group 13 `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`) leaves zero unresolved test-first gaps, zero unproven tests, and zero loosened tests. All 5 taken-over planned tests (Tasks 11, 12, 13, 27, 28) remain verified passing with all assertions intact.
- **Verification evidence by tier (run live at `c0cb18530`):**
  - **Static:** `node dist/cli.js check` (exit 0, `0 write(s) would occur.`), `pnpm bkit:text:ceiling check` (exit 0, `rules 5844, prompts 87838, workflows 58820`), `pnpm bkit:check:dist` (exit 0), `pnpm typecheck` (exit 0), `pnpm bkit:lint:prose` (exit 0, `0 errors, 3 warnings` in 154 files), `pnpm bkit:lint:file` on Group 13 `.ts` files (`test-proof.ts`, `test-proof.test.ts`, `run-facts.test.ts` — 0 warnings, 0 errors), `pnpm exec prettier --check` on Group 13 `.ts` files (exit 0, clean), `node dist/cli.js help` (exit 0, no TDZ cycle), and **`pnpm bkit:graph:check` (FAILED, exit 1 — `docs/capabilities.md` drifted from `c0cb18530`)**.
  - **Unit:** 12 affected Vitest suites run live at `c0cb18530`: 5 workflow suites (`test-identity.test.ts`, `test-proof.test.ts`, `run-facts.test.ts`, `tests-base.test.ts`, `tests.test.ts` — 516/516 passed), 4 repo/audit suites (`conventions.test.ts`, `agent-wording.test.ts`, `ledger-integrity.test.ts`, `shipped-docs-refs.test.ts` — 379/379 passed), and 3 workflow/doc suites (`cli-doc.test.ts`, `summary.test.ts`, `steps.test.ts` — 473/473 passed) — **1,368/1,368 passed**.
  - **Integration:** `test-proof.integration.test.ts` (2/2 passed live at `c0cb18530`), complementing `build-holistic-gate-1-7.md`.

## Identified Gaps Log
INTEGRATION: TASK 10 / TASK 36 vs Group 13 (Tasks 38–42) — docs/capabilities.md drifted after Group 13 edits to .bkit/core/engine/commands/workflow/test-proof.ts (pnpm bkit:graph:check exited 1 at c0cb18530: commands 2851 -> 2854 symbols, test-proof 38 -> 41 symbols, test_proof -->|24| test_identity -> -->|25|; refresh docs/capabilities.md and DETAILS.md with bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm prettier --write docs/capabilities.md DETAILS.md && pnpm bkit:graph:check) — Fixable: true
