Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 groups verified (plan group count: 3; Tasks 1–11).

## Integration Gaps

0 integration gaps.

Cross-group contracts and boundaries verified end to end across Groups 1, 2, and 3:

- **Machine-lock → engine emitters → five-way split & stats (Group 3 → Group 2 → Group 1):** `.bkit/templates/scripts/ci/bkit-machine-lock.sh` (byte-identical to `scripts/ci/bkit-machine-lock.sh`) writes six-line atomic status files (`lock`, `outcome`, `holder`, `wait_ms`, `held_ms`, `slots`) on owned releases and exits `75`/`73`/`124`; `readLockStatus` (`.bkit/core/engine/commands/lib.ts`) parses optional `waitMs`, `heldMs`, `slots` while preserving legacy 3-line compatibility and `"gate"` classification for `outcome=acquired`; `underTestsLock`, `runTestFile`, and `appendTestSpan` (`.bkit/core/engine/commands/workflow/junit.ts`, leaf imports `../lib.js` and `../../ledgers/status.js` only) emit `type: "test-span"` mark rows across `tests run` (including exit-81 give-ups with no `test-run` row), `tests changed`, `tests red`, `tests green`, `tests base` (against `top`, never `tmp`), and `branches push` (keeping `runPushGate` read-only so push receipts stay clean). Live `test-span` rows from this run (`docs/plans/202612/logs/952-stats-split-build/status.jsonl`) confirm `outcome: "acquired"`, `slots: 2`, `testMs`, and `lockWaitMs`.
- **Status rows → `time-split.ts` → `run-facts.ts` / `workflows.ts` / `telemetry.ts` / `analysis.ts` / `stats.ts` / `bkit-harvest.mjs`:** `.bkit/core/engine/commands/workflow/time-split.ts` is a zero-import erasable-syntax leaf loadable directly under plain Node 24, `tsx`, Vitest, and `tsc`. `testAndLockSpans` and `testsLockBlock` consume `"acquired"`, `"gave-up"`, `"refused"`, and `"held-too-long"` `test-span` rows without double-counting paired `test-run` rows; `MARK_ROWS` includes `"test-span"` and is re-exported identically by both `run-facts.ts` and `scripts/harvest/bkit-harvest.mjs`; `FOLD_TYPES` / `FOLDED_TYPES` / `RUN_BOUNDARY` / `status-holes.ts` ignore `test-span` cleanly. `workflows.ts` (`closeWorkflow` and `failVerb` / `appendFailedOutcome`) writes schema-3 `outcome` rows with `ending: "failed"` + `cause` + `failedStep`, `time.split`, `time.activeSpans`, `steps.*.split`, and `testsLock`, validated by `telemetry.ts` (`validate`, `totalsProblem`, `identity` keying failed rows on `time.start`, `workflowTelemetry` excluding failed rows) and `run-facts.ts` (`restateOutcome` excluding failed rows). `analysis.ts` and `stats.ts` render `### Failed runs`, `### Build time split`, and `### Tests lock & concurrency` while excluding pre-split historical rows from split percentiles and guarding `slots === null` / `testShare <= 0`. `bkit-harvest.mjs` shares `time-split.ts` and keys failed outcomes on normalized `(repo, workflow, "failed", time.start)` across `latestOutcomes`, `outcomeBySha`, and `runCheck`.
- **Machine-lock upgrade migration & docs/mirrors/dist sync:** `tests/fixtures/machine-lock/machine-lock-6.2.0.sh` (`4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`) and `machine-lock-6.3.0.sh` (`13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`) match their release tags and `SHIPPED_MACHINE_LOCK_HASHES` in `.bkit/core/engine/install/modules/core.ts` alongside the `wait_ms=` manual-merge warning and `docs/migrations.md` row. Package boundaries (`ledgers/` imports no `commands/`), `dist/`, `.bkit/core/.bkit/{cli,jsonl,templates}.md` and mirrors, `docs/observability.md`, `docs/testing.md`, `docs/capabilities.md`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, and `.bkit/stats.md` are all in sync.

## Previously Attempted

- Group 1: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-1-1.md` (`PASS`, Tasks `1, 2, 3`), `build-plan-gaps-remediate-1-1-log.md` (recorded pre-existing `runs.test.ts` `fs.cpSync` load flake in `docs/failures.jsonl`), `build-plan-verify-1-2.md` (`PASS`, Tasks `1, 2, 3`).
- Group 2: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-2-1.md` (`CONCERNS`, 2 fixable gaps on Task 5), `build-plan-gaps-remediate-2-1-log.md` (`PASS`, 2 fixed), `build-plan-verify-2-2.md` (`PASS`, Tasks `4, 5, 6`).
- Group 3: `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` (`CONCERNS`, Tasks 8 & 10), `build-plan-gaps-remediate-3-1-log.md` (`FAIL`, fixed Task 10 `docs/capabilities.md` graph drift; Task 8 blocked on fixture), `build-plan-verify-3-2.md` (`CONCERNS`, Task 8), `build-decision-1-1.md` (`DECIDED`, Q1 `Verify`: `Decide`, Q2 `Task 8`: `Fix now` via takeover Task 11, `by: headless`, `assumed: false`), `build-plan-verify-3-3.md` (`PASS`, Tasks `7, 8, 9, 10, 11`).
- Holistic: None (first holistic attempt).

## Notes

- **Diff coverage:** `tmp/bkit-diff-952-stats-split-build.md` reports `partial diff coverage` (`origin/dev...HEAD` has 14,029 lines across 80 files). All changed source, script, and doc files were inspected directly via `git diff origin/dev...HEAD -- <paths>`. `git diff origin/dev...HEAD -- ':(glob)**/bkit-text-ceiling.json'` is empty (no ceiling change).
- **Tasks 1–11 satisfied:** Every task's `DONE WHEN`, `Derived Test Matrix` row (all 26 rows), and `Documentation Updates` row is satisfied in the codebase at `51c56eae5`. Note: Task 5's checkbox in `docs/plans/202612/952-stats-split-build-plan.md` is still `[ ]` even though all Task 5 deliverables and tests are satisfied in the codebase and passed Group 2 verify attempt 2 (`Tasks: 4, 5, 6`); the plan was not edited.
- **Test-first audit summary:**
  - Group 1 (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`.
  - Group 2 (`build-tests-green-2-2.md`): `Enforced: true`, `Unproven: 0`; all 6 `delete-still-referenced` `null` entries for Task 5 (`MARK_ROWS` in `run-facts.ts`; `IDLE_GAP_MS`, `MARK_ROWS`, `activeSpans`, `mergeSpans`, `overlapMs` in `bkit-harvest.mjs`) corroborated via `git grep` as **no gap** (local duplicates removed; remaining hits are canonical `time-split.ts` exports, intentional re-exports, compiled `dist/`, or unrelated `TimeBlock.activeSpans`).
  - Group 3 (`build-tests-green-3-3.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
    - **Taken over (judged clean, no gap):** Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (taken over from Task 8 per `build-decision-1-1.md` Q2; commit `c37f8072f` fixed only fixture setup without removing or weakening any assertion).
    - **Unproven (owner answers at build end, no gap):** Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (`vacuous` on original red check).
- **Decision record:** `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` (`bkit decisions answers` shows `DECIDED`, `by: headless`, `assumed: false`, `fixTask: 11` — no accepted gaps).
- **Independent verification commands run (all under 1-minute load < 10, exit 0):**
  - Plain Node 24 import of `.bkit/core/engine/commands/workflow/time-split.ts` (all 10 exports loaded without `tsx`).
  - `cmp -s .bkit/templates/scripts/ci/bkit-machine-lock.sh scripts/ci/bkit-machine-lock.sh` (identical) and `shasum -a 256` on `machine-lock-6.2.0.sh` and `machine-lock-6.3.0.sh` (exact tagged matches).
  - `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:check:dist --ref=HEAD`, `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at 51c56eae5`), `pnpm bkit:text:ceiling check` (prompts 84005, workflows 56158), `pnpm format:tables:check` (0/158), `pnpm typecheck`, and `pnpm bkit:lint:prose` (0 errors across 153 files).
  - `unit` tier (Vitest, 10/10 files, 863/863 passed): `telemetry.test.ts`, `time-split.test.ts`, `run-facts.test.ts`, `workflows.test.ts`, `analysis.test.ts`, `stats.test.ts`, `lib.test.ts`, `junit.test.ts`, `cli-doc.test.ts`, `conventions.test.ts`.
  - `harvest` tier (`pnpm test:harvest`, 85/85 passed): `scripts/harvest/bkit-harvest.test.mjs`.
  - `integration` tier (`tests-lock.integration.test.ts` 26/26, `core.integration.test.ts` 172/172, `machine-lock.integration.test.ts` 114/114) verified green at `51c56eae5` in `build-plan-verify-3-3.md` and `build-tests-green-3-3.md` with no subsequent code edits.

## Identified Gaps Log

None

