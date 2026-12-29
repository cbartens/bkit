Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 1, 2, 3, 6, 8, 10, 11, 12
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified (Group 1: Tasks 1–5; Group 2: Tasks 11–12; Group 3: Tasks 6–10).

## Integration Gaps

4 integration gaps found across Groups 1, 2, and 3 (all `Fixable: true`):

1. **Group 3 (`TASK 7`: `.bkit/core/workflows/bkit-build.md` Step 15 ↔ `.bkit/core/engine/checks/status-holes.ts`):** `branchLines()` in `status-holes.ts:254-264` tracks only a single scalar `ifIndent` instead of a stack of nested `If`/`Else` indents. On the real `.bkit/core/workflows/bkit-build.md` Step 15, the nested `- **If** NEEDS_PROOF_REVIEW = true:` (indent 5) and `- **If** Interrupted review or PROOF_REPAIRABLE = true` (indent 7) overwrite `ifIndent`; line 1350 (`- Commit the proof artifacts:`, indent 7) then resets `ifIndent = null`, misclassifying `steps finish --step=build-test-proof` (line 1352) and the re-run `tests green` (line 1356) as `branch: false` and leaving `branchOnlyKeys: []`. Running `check()` against `deriveContract(flowMd("build"), "build")` for a replay build pausing at `build-decision` before `build-summary` fails with `holey: true`, `evidenceHoles: [{ step: "build-test-proof", number: 15, index: 1, missing: [{ noun: "prs", verb: "probe", flags: ["base"] }] }]`, and `unattributable: [{ noun: "tests", verb: "green" }]` (missed by `status-holes.test.ts` because its test used a simplified synthetic Step 15 markdown instead of `flowMd("build")`).
2. **Group 1 / Group 2 / Group 3 (`TASK 4`, `TASK 7`, `TASK 11`, `TASK 12`: `tests.ts` `tests green` ↔ `test-proof.ts` `testsReplayVerb`):** `testsReplayVerb` (`test-proof.ts:932-1003`) computes its `unproven` list without replicating `tests.ts` `lockBaselines()` takeover propagation (moving an earlier task's lock onto a later takeover task's new `block`/`blob`, as Group 2 Tasks 11–12 did for Group 1 Tasks 2 & 5 in this run's `status.jsonl`), honoured `TEST EXCEPTION` exclusion, or `block: null` `newestBlob` updates. Whenever a build has both a taken-over or excepted test and any unproven test, `bkit tests replay` disagrees with `bkit tests green`, falsely classifying already-proven taken-over/excepted tasks as `unproven`, replaying them, and writing them into `build-unproven-evidence-{RUN}.md`.
3. **Group 1 / Group 3 (`TASK 4`, `TASK 5`, `TASK 10`: `test-proof.ts` ↔ `ledgers/journal.ts` & `scripts/harvest/bkit-harvest.mjs`):** `appendBestEffortToolFailure()` (`test-proof.ts:456-475`) bypasses `frictionRow()` / `appendFrictionRow()` and writes `{ schema: 3, ts, kind: "tool-failure", category: "tool-failure", workflow, step, summary, description }` directly via `fs.appendFileSync`. Validating that exact row with `dist/ledgers/journal.js` `appendFrictionRow()` fails (`{ ok: false, error: 'missing mandatory field: repo' }`; `kind` must be `"friction"`, and mandatory fields `key`, `repo`, `bkit`, `by`, `scope`, `severity`, `source`, `status` are absent). Any replay install failure or malformed `@bkit-build-test-proof` output therefore corrupts `.bkit/friction.jsonl` for ledger validation and harvest.
4. **Group 1 / Group 3 (`TASK 5`, `TASK 9`, `TASK 10`: `test-proof.ts` `--apply` ↔ `run-facts.ts` `buildBlock` & `scripts/harvest/bkit-harvest.mjs`):** Three of the 12 `outcome.build.testProof` counters required by Task 9 are dead across the Group 1 → Group 3 boundary: `run-facts.ts:664-665` hardcodes `reviewerErrors: 0` and `hashDriftRefusals: 0`, and `run-facts.ts:643` increments `verdictOwnerRequired` only from `test-proof` rows with `reviewer.verdict === "OWNER_REQUIRED"`, which `test-proof.ts:682` (`if (item.proof === "OWNER_REQUIRED") continue;`) never writes. In addition, `scripts/harvest/bkit-harvest.mjs:3751-3780` accumulates `totals.reviewerErrors`, `totals.hashDriftRefusals`, and `totals.managerVerifiedClosures` but omits those 3 columns from its rendered `### Test proof` table (rendering 9 of 12 counters vs 12 in `stats.ts`).

## Previously Attempted

None

## Notes

- **Diff coverage:** `tmp/bkit-diff-1369-step-15-automatic.md` has **partial diff coverage** (`d8816d06053ce4bae286deec8e075268bf103432..HEAD`, 17,670 diff lines across 120 files, 20 largest files shown up to 500 lines each). All cross-group integration seams, `scripts/gate/bkit-text-ceiling.json`, and affected source modules were inspected directly in the working tree and via targeted `git diff`.
- **Decision records:** `docs/plans/202612/logs/1369-step-15-automatic/build-decision-1-1.md` records owner Q191 A (`PLAN_REVIEW` accepted, `by: owner`, `assumed: false`); `docs/plans/202612/logs/1369-step-15-automatic/build-decision-1-2.md` records `VERIFY_GAPS` for Group 1 Tasks 2 and 5 routed to Group 2 takeover Tasks 11 and 12 (`by: worker`, `assumed: false`). No verification gaps are accepted by any decision record.
- **Word ceiling (`scripts/gate/bkit-text-ceiling.json`):** Inspected via `git diff d8816d06053ce4bae286deec8e075268bf103432..HEAD -- ':(glob)**/bkit-text-ceiling.json'`. Owner-approved Q196 A raise committed at `3e9e74851` updated both ceilings and `reason` fields (`prompts` `86744` → `87838`, `workflows` `58587` → `58820`), and `pnpm bkit:text:ceiling check` passed (`rules 5844, prompts 87838, workflows 58820`) — no gap.
- **Taken-over tests (Group 2):** Task 11 cleanly took over Task 2's planned test in `.bkit/core/engine/commands/workflow/tests.test.ts` (adding the missing `build-plan-tests` `step-done` fixture row), and Task 12 cleanly took over Task 5's planned integration test in `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` (drifting `history only` block hash and invoking `bkit decisions pending --fid --month`), both verified passing in `build-plan-verify-2-1.md` with zero weakened assertions.
- **Satisfied tasks (`1, 2, 3, 6, 8, 10, 11, 12`) and verified seams:**
  - `test-identity.ts` and `test-proof.ts` have zero static imports from `tests.ts` or `context.ts`; `node dist/cli.js help` exits 0 with no circular-init TDZ error.
  - `bkit-build.md` Step 15 CLI flags (`--file`, `--workflow`, `--plan`, `--packet`, `--apply`, `--verdict`), JSON keys (`needsReview`, `repairable`), exit 81 retry cap, and `bkit-build-test-proof.md` output format (`Verdict:`, `<!-- verdict:end -->`, `### Task N — \`file\` :: \`name\``, `Proof`, `evidenceHash`, `failingAssertion`, `rationale`) match `test-proof.ts` `testsReplayVerb` and `parseVerdictArtifact`.
  - `summary.ts` `## Test Proofs` side-by-side table fields match `TestProofRow` and `workflows.ts` passes active-run rows via `runStatusRows`.
  - `MARK_ROWS` in `time-split.ts` is shared directly by `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`, and `build-group-start` rows carry `parentSha` matching `resolveOriginGroupStart`.
  - Targeted static/parity checks run live: `node dist/cli.js help` (exit 0), `node dist/cli.js check` (exit 0, `0 write(s) would occur`), `pnpm bkit:check:dist` (exit 0), `pnpm bkit:text:ceiling check` (exit 0), `pnpm bkit:graph:check` (exit 0, `docs/capabilities.md matches a rebuild at 0c50a1e91`).
  - Note: Tasks `4`, `5`, `7`, and `9` are left off `Tasks:` pending remediation of the 4 fixable integration gaps logged below. After remediation, rebuild `dist/`, re-render host mirrors (`bkit check` exit 0), refresh graphify, and keep `scripts/gate/bkit-text-ceiling.json` unchanged (word-neutral fixes).

## Identified Gaps Log
INTEGRATION: Group 3 (TASK 7) — `status-holes.ts` `branchLines()` uses a scalar `ifIndent` instead of a stack, so nested `**If**` blocks in real `bkit-build.md` Step 15 misclassify `steps finish --step=build-test-proof` and post-replay `tests green` as `branch: false` (`branchOnlyKeys: []`), causing `check()` on a replay-then-`build-decision` trace to fail with `holey: true` (`missing: ["prs probe"]`) and `unattributable: ["tests green"]` — Fixable: true
INTEGRATION: Group 1 / Group 2 / Group 3 (TASK 4, TASK 7, TASK 11, TASK 12) — `test-proof.ts` `testsReplayVerb` `unproven` folding omits `tests.ts` `lockBaselines()` takeover baseline propagation (`from`/later-task takeovers), honoured `TEST EXCEPTION` exclusion, and `block: null` `newestBlob` locking, so `bkit tests replay` disagrees with `bkit tests green` and falsely replays already-proven taken-over/excepted tasks — Fixable: true
INTEGRATION: Group 1 / Group 3 (TASK 4, TASK 5, TASK 10) — `test-proof.ts` `appendBestEffortToolFailure()` bypasses `frictionRow()`/`appendFrictionRow()` and writes schema-invalid `.bkit/friction.jsonl` rows (`kind: "tool-failure"`, missing mandatory `repo`/`key`/`bkit`/`by`/`scope`/`severity`/`source`/`status`), failing `appendFrictionRow()` validation (`missing mandatory field: repo`) and corrupting `.bkit/friction.jsonl` for ledger checks and harvest — Fixable: true
INTEGRATION: Group 1 / Group 3 (TASK 5, TASK 9, TASK 10) — `run-facts.ts` `buildBlock()` hardcodes `reviewerErrors: 0` and `hashDriftRefusals: 0` and reads `verdictOwnerRequired` from `test-proof` rows that `test-proof.ts:682` never writes, leaving 3 of 12 `outcome.build.testProof` counters dead across the Group 1 -> Group 3 boundary (and `scripts/harvest/bkit-harvest.mjs` omits `reviewerErrors`, `hashDriftRefusals`, and `managerVerifiedClosures` from its rendered `### Test proof` table) — Fixable: true
