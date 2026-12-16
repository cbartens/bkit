Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-1.md` (attempt 1: `Verdict: CONCERNS`, `Failures: 2`, `Fixable: true`, `Tasks: 7, 9`, `Loosened: none`)
- `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-3-1-log.md` (`Verdict: FAIL`, `Strategy: STANDARD`, `Fixed: 1` — remediated Task 10 `docs/capabilities.md` graph drift; Task 8 stayed `BLOCKED` on the recorded `TEST FIRST` test)
- `docs/plans/202612/logs/952-stats-split-build/build-plan-verify-3-2.md` (attempt 2: `Verdict: CONCERNS`, `Failures: 1`, `Fixable: true`, `Tasks: 7, 9, 10`, `Loosened: none`)
- `docs/plans/202612/logs/952-stats-split-build/build-decision-1-1.md` (Q2 chose `Fix now` via takeover Task 11; `by: headless`, `assumed: false`)

## Notes

- **Tasks 7, 8, 9, 10, and 11 all satisfied:**
  - **Task 7:** Both release fixtures match their tagged SHA256 digests (`v6.2.0` `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0` `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`). `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` are byte-identical (`cmp -s`), emit 6-line atomic monotonic timings (`outcome=acquired`, `wait_ms`, `held_ms`, `slots`) on owned releases and exits `75`/`73`/`124`, and skip `acquired` on CI bypass and parent-lock reuse. `readLockStatus` parses optional `waitMs`, `heldMs`, and `slots` without breaking legacy 3-line files, and `classifyLockOutcome` keeps `acquired` as `"gate"`.
  - **Task 8 & Task 11:** `underTestsLock`, `runTestFile`, and `appendTestSpan` in `.bkit/core/engine/commands/workflow/junit.ts` (adding only `../lib.js` and `../../ledgers/status.js` imports) capture timing fields and emit `test-span` mark rows across `tests run` (including exit-81 lock-wait give-ups while emitting zero `test-run` rows on give-up and enriching completed `test-run` rows), `tests red`, `tests green`, `tests changed`, `tests base` (against `top`, never `tmp`), and `branches push` (keeping `runPushGate` read-only with `forwardStatusTo` intact so push receipts stay valid).
  - **Task 9:** `migrateMachineLockCopy` in `.bkit/core/engine/install/modules/core.ts` adds both `v6.2.0` and `v6.3.0` hashes to `SHIPPED_MACHINE_LOCK_HASHES` (exact-byte replacement with dry-run parity) and warns on consumer-edited copies lacking `wait_ms=`. `docs/migrations.md` registers `Machine-lock copies without wait and hold times`.
  - **Task 10:** `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/templates.md` (and mirrors `.bkit/jsonl.md`, `.bkit/templates.md`, `.bkit/version`), `docs/observability.md`, `docs/testing.md` (colocated `*.test.ts` convention covers `time-split.test.ts`), `docs/capabilities.md`, `DETAILS.md`, `.bkit/stats.md`, and `dist/` are synced. Verified exit 0 on `pnpm bkit:check:dist --ref=HEAD`, `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at c4987aa35`), `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:text:ceiling check` (prompts 84005, workflows 56158), `pnpm format:tables:check` (0/158 files), `pnpm bkit:lint:prose` (0 errors), and `prettier --check` on all touched docs.
- **Test-first audit (`build-tests-green-3-3.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 1`.
  - **Taken over (judged clean, no gap):** Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (taken over from Task 8). Commit `c37f8072f` changed only fixture setup: seeded the unconsumed `step-done` `build-plan-tests` group 1 row before `tests red`, moved `origin/dev` remote creation ahead of `tests base`, and passed `--gate=${GATE}` to `ci push-gate`. No assertion was removed or weakened; the test satisfies Task 8 and Task 11 `DONE WHEN` and the `Derived Test Matrix` rows.
  - **Unproven (owner answers at build end, no gap):** Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` (left as `vacuous` on the original red check).
- **Verified suites (411/411 passed):**
  - `unit`: `.bkit/core/engine/commands/lib.test.ts` (82/82), `.bkit/core/engine/commands/workflow/junit.test.ts` (17/17).
  - `integration`: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` (26/26), `.bkit/core/engine/install/modules/core.integration.test.ts` (172/172), `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` (114/114).

## Identified Gaps Log

None
