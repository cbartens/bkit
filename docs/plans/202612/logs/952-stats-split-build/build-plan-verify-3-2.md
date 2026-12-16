Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7, 9, 10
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
- `docs/plans/202612/logs/952-stats-split-build/build-plan-gaps-remediate-3-1-log.md` (`Verdict: FAIL`, `Strategy: STANDARD`, `Fixed: 1` — remediated Task 10 `docs/capabilities.md` graph drift; Task 8 remained `BLOCKED` on the recorded `TEST FIRST` test)

## Notes

- **Tasks 7, 9, and 10 satisfied:**
  - **Task 7:** Release fixtures match tagged SHA256 digests (`v6.2.0` `4d6ace207f39f8dffb474871bee190b5e61257742bb49204edc0597f38132c72`; `v6.3.0` `13154206ad284cc7cee063bd4182a8e14eb5dc9aff3238f8a06953b06e10558c`); `.bkit/templates/scripts/ci/bkit-machine-lock.sh` and `scripts/ci/bkit-machine-lock.sh` are byte-identical and emit 6-line monotonic timings (`outcome`, `wait_ms`, `held_ms`, `slots`) on owned releases and exits 75/73/124 while skipping `acquired` on CI bypass and reused parent locks; `readLockStatus` parses optional timing fields without breaking 3-line legacy files; `lib.test.ts` (unit, 82/82 passed) and `machine-lock.integration.test.ts` (passed in `build-tests-green-3-2.md`) pass.
  - **Task 9:** `migrateMachineLockCopy` in `.bkit/core/engine/install/modules/core.ts` adds both `v6.2.0` and `v6.3.0` hashes to `SHIPPED_MACHINE_LOCK_HASHES` and warns on consumer-edited copies lacking `wait_ms=`; `docs/migrations.md` registers `Machine-lock copies without wait and hold times`; `core.integration.test.ts` planned tests pass in `build-tests-green-3-2.md`.
  - **Task 10:** Remediation commit `c18a2ad64` resolved the attempt-1 `docs/capabilities.md` graph drift (`DETAILS.md` and `docs/capabilities.md` updated). Verified exit 0 across `pnpm bkit:graph:check` (`docs/capabilities.md matches a rebuild at c18a2ad64`), `pnpm bkit:check:dist --ref=HEAD`, `node dist/cli.js help`, `node dist/cli.js check` (0 writes, 0 blockers), `pnpm bkit:text:ceiling check`, `pnpm format:tables:check` (0/158 files), `prettier --check` on all touched docs, `pnpm bkit:lint:prose` (0 errors), `cli-doc.ts`, `instructions.ts`, and `telemetry.test.ts` (unit, 322/322 passed). `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/templates.md` (and mirrors), `docs/observability.md`, `docs/testing.md`, and `.bkit/stats.md` satisfy all Task 10 requirements.
- **Task 8 not satisfied (`Fixable: true`):** Source emitters in `junit.ts`, `tests.ts`, `tests-changed.ts`, `tests-base.ts`, and `branches.ts` are implemented and `junit.test.ts` (unit, 17/17 passed) plus the first `tests-lock.integration.test.ts` planned test pass, but `build-tests-green-3-2.md` still reports 1 `not-green` gap (`records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts`). Verified 3 fixture setup defects in `tests-lock.integration.test.ts:957-1076`: (1) `status.jsonl` omits the unconsumed `step-done` `build-plan-tests` group 1 row required by `requireOpenPlanTestsStep`, causing `bkit tests red --group=1` to exit 2; (2) `.git/hooks/pre-push` calls `ci push-gate` without required `--gate=${GATE}`; (3) untracked `docs/plans/202612/logs/952-span-test/status.jsonl` and `logs/*` dirty the working tree before `branches push`, preventing `runPushGate` (`tolerated=[]`) from writing the push receipt. Fixable via takeover task (remediation could not edit the recorded `TEST FIRST` test).
- **Test-first audit (`build-tests-green-3-2.md`):** `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`; no `Taken over`, `Updated tests`, or `Already landed` entries.

## Identified Gaps Log

TASK 8: `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts` — not-green — Fixable: true
