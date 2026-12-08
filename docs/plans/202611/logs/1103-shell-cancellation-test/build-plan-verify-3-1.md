Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 7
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

None

## Notes

- Byte-identity verified (`cmp -s` exited 0) between `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`.
- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. All six planned `TEST FIRST` tests (Tasks 6–8 in both copies) went red → passed, with no loosened, taken-over, or already-landed tests.
- Live verification runs (`pnpm bkit:test:file .bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `pnpm bkit:test:file scripts/ci/bkit-test-awake.test.mjs`, Node test runner unit/script tier): 41/41 tests passed in both files with no residual `tmp/awake-*` directories.
- Supplied decision records (`build-decision-1-1.md`, `build-decision-1-2.md`) belong to earlier holistic rounds and do not accept any Group 3 gaps.
- **TASK 7 satisfied:** Default suite schedules live-process tests under `describe("live-process", { concurrency: FIXTURE_CONCURRENCY })` (`1`) and blocking `spawnSync(process.execPath, ...)` tests under `describe("worker-pool", { concurrency: WORKER_POOL_SIZE })` (`2`), preventing queued tests from burning their per-test timeout budgets while waiting; `withFixtureSlot` checks `t.signal?.aborted` after `acquireFixtureSlot` and releases the slot immediately before throwing without registering `t.after`.
- **TASK 6 incomplete (fixable):** `runInWorker` awaits `worker.terminate()` before decrementing `activeWorkers`, awaits `terminatingWorkers` in suite `after`, and cleans up `nested-fixture-*.json` receipts for `lookupFailurePreload` tests, but `spawnSync` sends `nestedFixtureDir: options.cwd` while `runInWorker`'s `t.after` passes `new Set()` for `nestedRunDirs` to `cleanupNestedFixtures`, skipping `inner-fixture.json`, `spawned-fixtures.jsonl`, and `spawned-wrappers.jsonl` on abort.
- **TASK 8 incomplete (fixable):** `lookupFailurePreload` records `wrapperStarted` (`lstart`) and marks `nested-fixture-*.json` receipts `closed: true` on `child.once("close")`, and `cancellationFixture` guards `killGroup("SIGKILL")` on liveness, but none of the nested-test preloads writing `inner-fixture.json` or `spawned-*.jsonl` record `wrapperStarted` or mark/remove their receipts on close, and all six nested-test `t.after` hooks still blindly call `process.kill(..., "SIGKILL")` without checking `closed`, liveness, or recorded start identity.

## Identified Gaps Log

TASK 6: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs` — `spawnSync` sends `{ type: "track", nestedFixtureDir: options.cwd }` (line 611) while `runInWorker`'s `t.after` calls `cleanupNestedFixtures(trackedNestedDirs, new Set())` (line 414), so `nestedRunDirs` receipts (`inner-fixture.json`, `spawned-fixtures.jsonl`, `spawned-wrappers.jsonl`) written by five nested-run `blocksEventLoop` tests (lines 995, 1125, 1910, 2093, 2228) are never cleaned up before `rmSync(tempDir)` removes their directory, leaking detached wrapper process groups, `worker.cjs`, macOS `caffeinate` assertions, and `tmp/awake-cancel-*` folders on worker timeout/abort; additionally, `trackedTempDirs` removal in `runInWorker`'s `t.after` is skipped if `cleanupNestedFixtures` throws rather than running in a `finally` block — Fixable: true
TASK 8: `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs` — nested-test preloads writing `inner-fixture.json` (`slow-nested-run.cjs` line 1031, `silent-exit.cjs` line 1151, `track-inner.cjs` line 1272, `worker-timeout.cjs` line 1957) and `spawned-*.jsonl` (`slow-siblings.cjs` line 2150, `observe-teardown.cjs` line 2264) neither record `wrapperStarted` (`lstart`) nor remove or mark closed their receipts on `child.once("close")`, and all six nested-test `t.after` hooks (lines 1004, 1134, 1255, 1920, 2102, 2240) still unconditionally call `process.kill(-wrapperPid, "SIGKILL")` / `process.kill(target, "SIGKILL")` without verifying `closed`, liveness, or recorded process start identity instead of using start-identity-checked cleanup — Fixable: true
