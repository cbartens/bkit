Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

11 of 11 groups verified (Group 1: Tasks 1–5; Group 2: Tasks 11–12; Group 3: Tasks 6–10; Group 4: Task 13; Group 5: Tasks 14–18; Group 6: Task 27; Group 7: Tasks 19–23; Group 8: Task 28; Group 9: Tasks 24–26; Group 10: Tasks 29–33; Group 11: Tasks 34–35).

## Integration Gaps

2 integration gaps found across Groups 1–11 (both `Fixable: true`):

1. **Capability graph drift between Group 3 (`TASK 10`) and Group 11 (`TASK 35`):** `TASK 10`'s `DONE WHEN` and the plan's `Documentation Updates` table require `docs/capabilities.md` and `DETAILS.md` to pass `pnpm bkit:graph:check`. Although `tasks-1369-g11` refreshed `docs/capabilities.md` and `DETAILS.md` in `1bdf1a36c`, it refreshed from the pre-Group-11 index (capturing Group 10's +3 symbols in `test-proof`) before Group 11's own `TASK 35` edit in `.bkit/core/engine/commands/workflow/test-proof.ts` (calling `scrubSecrets(text, cwd)` directly inside `scrubSingleLine`) was staged/committed. Running `pnpm bkit:graph:check` at `debb377c1` exits `1` with `[graph] DRIFT: docs/capabilities.md is not what this tree produces` (`n_bkit_core_engine_commands_workflow_test_proof -->|8| n_bkit_core_engine_commands_workflow_scrub_secrets` should be `-->|9|`). Fixable mechanically via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (or `pnpm bkit:graph:refresh`). `TASK 10` is therefore left off `Tasks` until `pnpm bkit:graph:check` exits `0`.
2. **Schema documentation drift between Group 10 (`TASK 33`) and Group 3 (`TASK 9` / `Documentation Updates`):** `docs/data-schema.md:58` and `.bkit/core/.bkit/jsonl.md:508` (mirrored to `.bkit/jsonl.md:508`) still document `test-proof-apply` as emitted only on `--apply` calls with non-zero counts (`One row per --apply call with non-zero counts` / `when OWNER_REQUIRED verdicts, reviewer schema errors, or live/evidence hash-drift refusals occur`) and omit its `malformed` boolean field. In Group 10 `TASK 33`, `runApplyMode()` (`.bkit/core/engine/commands/workflow/test-proof.ts:799, 1178`) changed to emit `test-proof-apply` on every `--apply` call with `malformed: true | false`, and `run-facts.ts:655` `buildBlock()` now relies on `r.malformed !== true`. Fixable mechanically by updating `docs/data-schema.md:58` and `.bkit/core/.bkit/jsonl.md:508`, then running `pnpm tsx .bkit/core/engine/cli.ts upgrade` so `.bkit/jsonl.md` stays in sync (`node dist/cli.js check` exit `0`, zero text-ceiling impact). `TASK 9` is therefore left off `Tasks` until the schema docs match.

- **All other cross-group seams across Groups 1–11 verified intact at `debb377c1`:**
  - `TASK 1`–`TASK 8`, `TASK 11`–`TASK 28` (Groups 1–9): All previously verified Attempt 5 seams remain intact (cycle-free `test-identity.ts` and `test-proof.ts` leaves, `node dist/cli.js help` exit 0 with no TDZ cycle, 41st role `@bkit-build-test-proof` across all 5 host mirrors with `node dist/cli.js check` exit 0 / `0 write(s) would occur`, Step 15 replay/review/retry/`build-test-proof` wiring and `status-holes.ts`, `summary.ts` `## Test Proofs`, `telemetry.ts` / `run-facts.ts` / `analysis.ts` / `stats.ts` / `scripts/harvest/bkit-harvest.mjs`, and Challenge Round 1 fixes/takeovers).
  - `TASK 29`, `TASK 34` (`test-proof.ts` `parseVerdictArtifact` / `runApplyMode` ↔ `bkit-build-test-proof.md` output format): task chunks bound at the earliest following markdown heading (`/^#{1,6}\s+/m`), duplicate `Verdict:` headers above `<!-- verdict:end -->` fail closed (`ok: false`), duplicate `- **Proof:**` / `- **evidenceHash:**` lines reject the block while recording `(task, test, testName)` in `parsed.malformed`, and `runApplyMode` maps malformed keys through `receiptAliases` so valid-plus-malformed duplicates reject fail-closed (`malformed-duplicate-verdict`).
  - `TASK 30`, `TASK 35` (`test-proof.ts` `sealEvidencePacket` ↔ `runApplyMode`): `scrubSingleLine` collapses `[\r\n]+` to a single space after `scrubSecrets` and before `sanitizeFenceToken` / slicing, preventing newline-split fence tokens across headings, table cells, and single-line fields; `sanitizeHeadingCode` preserves `|` in task headings while `sanitizeTableCell` escapes `|` in summary tables, and `runApplyMode` resolves both heading and table aliases cleanly with `evidenceHash` disambiguation.
  - `TASK 31` (`test-proof.ts` `runApplyMode` ↔ `testsReplayVerb` & `tests.ts`): `runApplyMode` indexes active-run live-matching `red-replayed` `test-proof` rows and excludes already-proved receipts from both empty-body and omitted-receipt errors, matching `testsReplayVerb` exclusion.
  - `TASK 32` (`test-identity.ts` `resolveContainedPath` ↔ `tests.ts`, `tests-base.ts`, `test-proof.ts`): `fs.statSync(...).isFile()` is enforced for both `allowMissing: false` and existing leaves under `allowMissing: true` (while missing leaves under valid parents still return early on `ENOENT`), preventing `EISDIR` crashes across all callers.
  - `TASK 33` (`test-proof.ts` `runApplyMode` ↔ `run-facts.ts` `buildBlock`): `runApplyMode` emits `test-proof-apply` with `malformed: false` after parsed reviews and `malformed: true` on `failMalformed`, while `buildBlock` ignores `malformed: true` when updating `applyOwnerRequired` and folds `latestProofs` by `(task, test, testName)`.

## Previously Attempted

- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-1.md` (Verdict: `CONCERNS`, Failures: 4 integration gaps; Tasks `1, 2, 3, 6, 8, 10, 11, 12`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-2.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-3.md` (Verdict: `PASS`, Failures: 0; Tasks `1–13` at `e04caf3bd`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-4.md` (Verdict: `CONCERNS`, Failures: 1 integration gap on `TASK 10` capability graph drift; Tasks `1–9, 11–28`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-gaps-remediate-holistic-1-4-log.md` (Fixed Attempt 4 Gap 1 in `4e19dda62`)
- `docs/plans/202612/logs/1369-step-15-automatic/build-plan-verify-holistic-1-5.md` (Verdict: `PASS`, Failures: 0; Tasks `1–28` across Groups 1–9 at `4e19dda62`)
- Challenge Round 2 group verifications: `build-plan-verify-10-1.md` (`PASS`, Tasks `29–33`), `build-plan-verify-11-1.md` (`PASS`, Tasks `34–35`).

## Notes

- **Diff coverage:** `tmp/bkit-diff-1369-step-15-automatic.md` has **partial diff coverage** (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`, 22,054 diff lines across 127 files; 20 largest files shown up to 500 lines each). All Round 2 source diffs (`4e19dda62..HEAD` across `run-facts.ts`, `test-identity.ts`, `test-proof.ts`), `DETAILS.md`, `docs/capabilities.md`, `docs/data-schema.md`, `.bkit/core/.bkit/jsonl.md`, and `scripts/gate/bkit-text-ceiling.json` (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`) were inspected directly via `git diff` and file reads.
- **Decision records:** Verified via `node dist/cli.js decisions answers`: `build-decision-1-1.md` (`PLAN_REVIEW`, `owner`, `assumed: false`), `build-decision-1-2.md` (Group 1 `VERIFY_GAPS` → Tasks 11–12, `worker`, `assumed: false`), `build-decision-1-3.md` (Holistic `VERIFY_GAPS` → Task 13, `worker`, `assumed: false`), `build-decision-1-4.md` (Group 5 `VERIFY_GAPS` → Task 27, `worker`, `assumed: false`), and `build-decision-1-5.md` (Group 7 `VERIFY_GAPS` → Task 28, `worker`, `assumed: false`). No verification gap is accepted by any decision record.
- **Word ceiling (`scripts/gate/bkit-text-ceiling.json`):** Verified via `git diff d8816d06053ce4bae286deec8e075268bf103432..HEAD -- ':(glob)**/bkit-text-ceiling.json'`. Owner-approved Q196 A raise updated both ceilings and `reason` strings (`prompts` `86744` → `87838`, `workflows` `58587` → `58820`), unchanged in Groups 10–11, and `pnpm bkit:text:ceiling check` exits `0` (`rules 5844, prompts 87838, workflows 58820`) — no gap.
- **Test-first audits (Groups 10–11):** `build-tests-green-10-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`) and `build-tests-green-11-1.md` (`Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`) confirm all 8 Round 2 planned tests ran red → passed with no loosened tests; all 35 plan task checkboxes are `[x]`.
- **Taken-over tests (Groups 2, 4, 6, 8):** Task 11 (`tests.test.ts`), Task 12 (`test-proof.integration.test.ts`), Task 13 (`analysis.test.ts`), Task 27 (`test-proof.test.ts`), and Task 28 (`tests-base.test.ts`) remain verified passing with all assertions intact.
- **Verification evidence by tier (run live at `debb377c1`):**
  - **Static:** `pnpm typecheck` (exit 0), `pnpm bkit:check:dist` (exit 0), `node dist/cli.js check` (exit 0, `0 write(s) would occur.`), `pnpm bkit:text:ceiling check` (exit 0, `rules 5844, prompts 87838, workflows 58820`), `pnpm bkit:lint:prose` (exit 0, `0 errors, 3 warnings` in 154 files), `pnpm bkit:lint:file` across all 6 Round 2 TS source/test files (0 warnings, 0 errors), `pnpm exec prettier --check` across all 8 Round 2 changed source/test/doc files (clean), `node dist/cli.js help` (exit 0, no TDZ cycle), and **`pnpm bkit:graph:check` (FAILED, exit 1 — `docs/capabilities.md` drifted from `debb377c1`)**.
  - **Unit:** 7 affected workflow Vitest suites (`test-identity.test.ts`, `test-proof.test.ts`, `run-facts.test.ts`, `tests.test.ts`, `tests-base.test.ts`, `summary.test.ts`, `steps.test.ts`) — 977/977 passed (complementing Attempt 5 / `build-holistic-gate-1-5.md` with no other source or test edits outside `run-facts.ts`, `test-identity.ts`, and `test-proof.ts`).
  - **Integration:** `test-proof.integration.test.ts` (2/2 passed).

## Identified Gaps Log
INTEGRATION: TASK 10 vs Group 11 (TASK 35) — docs/capabilities.md drifted after Group 11 test-proof.ts edits (pnpm bkit:graph:check exited 1 at debb377c1: test_proof -->|8| scrub_secrets should be -->|9|; refresh docs/capabilities.md and DETAILS.md with bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check) — Fixable: true
INTEGRATION: TASK 33 vs TASK 9 / Documentation Updates — docs/data-schema.md:58 and .bkit/core/.bkit/jsonl.md:508 (plus mirrored .bkit/jsonl.md:508) still document test-proof-apply as emitted only on non-zero counts and omit its malformed boolean field added in Group 10 Task 33; update both schema docs and run pnpm tsx .bkit/core/engine/cli.ts upgrade so node dist/cli.js check exits 0 — Fixable: true
