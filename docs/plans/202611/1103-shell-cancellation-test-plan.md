# Shell cancellation lookup recovery Implementation Plan

## Context & Goals

Retry an unavailable first process-table lookup once while the wrapper's own shell remains live, so the wrapper can signal a ready worker and await its cleanup. Preserve bounded failure evidence from the lookup and cancellation fixture. The investigation reproduced this failure path, while the recorded gate's original trigger remains unconfirmed.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | Yes | Package boundaries and File placement | Covered | Extend the copy-and-own scripts and their adopted copies. |
| technology | `docs/technology.md` | Yes | Stack and Conventions | Covered | Use the existing Node ECMAScript modules and native test runner. |
| security | `docs/security.md` | Yes | Trust boundaries, Shell Injection and PII | Covered | Inspect and signal each fixture's disposable processes and keep diagnostic data bounded. |
| testing | `docs/testing.md` | Yes | Test first, Local test sleep prevention, Tests lock and Runner configuration | Covered | Task 2 documents the lookup recovery and failure evidence. |
| observability | `docs/observability.md` | Yes | Signals and Log Format | Covered | Keep wrapper diagnostics on stderr and attach captured evidence to failed assertions. |
| deployments | `docs/deployments.md` | Yes | Environments, Release path and Parallel test lanes | Covered | Exercise the scripts through existing local entry points. The build ends held. |
| data schema | `docs/data-schema.md` | No, this change stores no application data | Not applicable | Not applicable | None. |
| design | `docs/design.md` | No, this change has no user interface | Not applicable | Not applicable | None. |
| setup | `docs/setup.md` | No, this change adds no setup requirement | Not applicable | Not applicable | None. |
| noise | `docs/noise.md` | No, this change adds no signal downgrade | Not applicable | Not applicable | None. |

## Documentation Warnings

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Recover the initial shell lookup | `.bkit/templates/scripts/ci/bkit-test-awake.mjs` | Read `processTable`, `cancelShell`, `alive` and the signal forwarding path. Search the capability register for sleep prevention and cancellation. Read `docs/testing.md` and the existing use of Node timers and child-process exit state. | `cancelShell` already enumerates and signals descendants. | EXTEND | Add one bounded retry at its initial unavailable lookup. |
| Adopt the wrapper change locally | `scripts/ci/bkit-test-awake.mjs` | Compare both wrapper files with `cmp`. Read the identical-copy entries in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`. | The local wrapper is byte-identical to its template. | EXTEND | Apply the same implementation to both copies. |
| Exercise cancellation and preserve fixture evidence | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | Read `cancellationFixture`, `until`, the signal cases and the interrupted-publication self-run. Search the file for `ps`, `PATH`, `preload` and subprocess calls. Read the native `.mjs` routing in `scripts/ci/bkit-test-file.mjs`. | The fixture already owns a detached child tree, atomic marker files and an eight-second cleanup deadline. | EXTEND | Add deterministic lookup faults around its real disposable processes and retain bounded stderr on failure. |
| Exercise the adopted fixture | `scripts/ci/bkit-test-awake.test.mjs` | Compare both fixture files with `cmp`. Read the identical-copy entry in the dogfood audit. | The local fixture is byte-identical to its template. | EXTEND | Keep the same cases and helper behavior in both copies. |
| Describe the recovery and evidence | `docs/testing.md` | Read Local test sleep prevention and Runner configuration. Read `docs/observability.md` Signals and Log Format. | The testing guide owns the local wrapper and fixture contract. | EXTEND | Add a short description beside the existing wrapper guidance. |

## Architecture & Component Changes

The existing wrapper remains the process supervisor. In `cancelShell`, an unavailable first table gets one retry after a short fixed delay, using the existing 50 ms polling interval. Check the owned child has not exited before and after that delay. A successful first lookup follows the existing path.

A second unavailable lookup uses the existing fallback to signal the owned shell and await its completion. Preserve direct-child forwarding, terminal foreground handling, once-per-process signalling, nested machine-lock ownership, descendant identity checks and hold-limit escalation.

The diagnostic identifies lookup failure using bounded status, signal or error-code details. Emit failure details a bounded number of times for one cancellation. Retain a bounded tail of wrapper stderr in the fixture, and include it with the phase and known child state when a cancellation assertion fails. Retain the existing success output behavior.

Both wrapper files and both test files stay byte-identical. Use the existing dogfood audit and direct byte comparisons to verify parity.

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| shell cancellation retries an unavailable first lookup for SIGTERM | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGINT | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGHUP | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation bounds persistent lookup failure and reports it | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation fixture reports captured wrapper diagnostics on failure | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGTERM | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGINT | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation retries an unavailable first lookup for SIGHUP | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| shell cancellation bounds persistent lookup failure and reports it | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation fixture reports captured wrapper diagnostics on failure | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 1 |
| cancellation diagnostics test cleans up inner detached processes when the nested run times out | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 3 |
| cancellation diagnostics test cleans up inner detached processes when the nested run times out | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 3 |
| cancellation fixture reports exit state and markers when a failed wrapper exits without stderr | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture reports exit state and markers when a failed wrapper exits without stderr | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 4 |
| cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 5 |
| cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 5 |
| worker-thread test timeout cleans up nested detached processes and temp directories | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 6 |
| worker-thread test timeout cleans up nested detached processes and temp directories | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 6 |
| queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 7 |
| queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 7 |
| nested cancellation teardown does not signal exited wrapper pids after clean inner completion | Unit | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | 8 |
| nested cancellation teardown does not signal exited wrapper pids after clean inner completion | Unit | `scripts/ci/bkit-test-awake.test.mjs` | 8 |

## Supersession Inventory

The change replaces the immediate fallback after one unavailable initial lookup and the fixture's discarded stderr. It extends the existing implementation in place.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Recover shell cancellation and preserve its failure evidence

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Retry the unavailable initial lookup once and retain bounded cancellation diagnostics in both copies
  - **READ:** `docs/architecture.md`: Package boundaries and File placement.
  - **READ:** `docs/technology.md`: Stack and Conventions.
  - **READ:** `docs/security.md`: Shell Injection and PII.
  - **READ:** `docs/testing.md`: Test first, Local test sleep prevention, Tests lock and Runner configuration.
  - **READ:** `docs/observability.md`: Signals and Log Format.
  - **READ:** `scripts/ci/bkit-test-file.mjs`: the existing Node test runner and JUnit reporting.
  - **READ:** `.bkit/core/engine/audits/templates/ci-scripts.test.ts`: the shipped test-file audit.
  - **READ:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: the byte-identical wrapper and fixture entries.
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.mjs`: extend `cancelShell` and `processTable` to retry only an unavailable initial enumeration once after 50 ms while the owned shell is live, retain bounded lookup failure details, and preserve the existing fallback after persistent failure.
  - **UPDATE:** `scripts/ci/bkit-test-awake.mjs`: apply the same wrapper change.
  - **UPDATE:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`: extend `cancellationFixture` and its supporting assertions to preserve a bounded stderr tail and attach it to failure evidence with the waiting phase and known child state.
  - **UPDATE:** `scripts/ci/bkit-test-awake.test.mjs`: apply the same fixture changes and regression cases.
  - **DONE WHEN:** All ten planned cases pass against real disposable shell and worker processes. A transient unavailable lookup recovers for TERM, INT and HUP, reaches each worker once, keeps the wrapper and sleep assertion alive until release, completes cleanup, suppresses the later shell command and returns the existing signal status. Persistent failure performs at most two initial lookup attempts and uses the existing fallback, with useful bounded diagnostics and fixture cleanup. A child that exits during the retry delay gets no further lookup or signal. Existing direct, normal shell, orphaned worker, foreground INT, nested-lock and hard-timeout cases pass with their existing deadlines. Both wrapper files and both test files are byte-identical.
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGTERM` fails on a ready worker receiving no TERM after the first lookup fails.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGINT` fails on a ready worker receiving no INT after the first lookup fails.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGHUP` fails on a ready worker receiving no HUP after the first lookup fails.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `shell cancellation bounds persistent lookup failure and reports it` fails on the missing bounded second lookup and missing failure details.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports captured wrapper diagnostics on failure` fails on a controlled cancellation failure omitting the wrapper's captured diagnostic and waiting phase.
    - `scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGTERM` fails on a ready worker receiving no TERM after the first lookup fails.
    - `scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGINT` fails on a ready worker receiving no INT after the first lookup fails.
    - `scripts/ci/bkit-test-awake.test.mjs` `shell cancellation retries an unavailable first lookup for SIGHUP` fails on a ready worker receiving no HUP after the first lookup fails.
    - `scripts/ci/bkit-test-awake.test.mjs` `shell cancellation bounds persistent lookup failure and reports it` fails on the missing bounded second lookup and missing failure details.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports captured wrapper diagnostics on failure` fails on a controlled cancellation failure omitting the wrapper's captured diagnostic and waiting phase.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Document the lookup retry and cancellation failure evidence
  - **READ:** `docs/observability.md`: Signals and Log Format.
  - **UPDATE:** `docs/testing.md`: Local test sleep prevention describes the single live-shell lookup retry, bounded fallback diagnostics and fixture failure evidence.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The testing guide matches the implemented retry, diagnostics and existing deadlines, and its formatting checks pass.
  - **TEST FIRST:** n/a — documentation only, with behavior covered by Task 1.

<!-- bkit:task 2 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Nested `spawnSync` 8 s timeout beats the inner fixture's 8 s cleanup deadline under load, leaking the detached wrapper, worker, macOS `caffeinate` sleep assertion, and temp directory
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:287` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `"cancellation fixture reports captured wrapper diagnostics on failure"` no longer cuts off its nested `node --test` child before the inner `cancellationFixture`'s 8 s `deadline` can kill the detached process group, and cleans up any inner detached wrapper process group and `tmp/awake-cancel-*` directory in `t.after` if the nested run times out while keeping the existing 8 s fixture deadline and 12 s test timeout (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation diagnostics test cleans up inner detached processes when the nested run times out` fails on a slowed nested run hitting `spawnSync`'s 8000 ms timeout before the inner fixture's 8000 ms deadline, terminating `node --test` without running `t.after` and leaving the detached `bkit-test-awake.mjs` process group, infinite-loop worker, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder alive.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation diagnostics test cleans up inner detached processes when the nested run times out` fails on a slowed nested run hitting `spawnSync`'s 8000 ms timeout before the inner fixture's 8000 ms deadline, terminating `node --test` without running `t.after` and leaving the detached `bkit-test-awake.mjs` process group, infinite-loop worker, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder alive.

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [x] **TASK 4:** `cancellationFixture` silently omits failure diagnostics when the wrapper exits early or hits the 8 s deadline with empty `stderr`, races `stderr` drain before `await closed`, and leaks diagnostic lines on passing runs
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:81` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `cancellationFixture`'s `t.after` snapshots `child.exitCode`, `child.signalCode`, and marker files (`ready`, `cancelled`, `finished`) before `killGroup("SIGKILL")`, awaits `closed` so buffered `child.stderr` drains completely, and emits failure diagnostics only when `!t.passed` — reporting early-exit and deadlined failures even with empty `stderr` while keeping passing test output unchanged (`docs/testing.md` § Local test sleep prevention, `docs/observability.md` § Signals).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports exit state and markers when a failed wrapper exits without stderr` fails on `t.after` skipping diagnostics when `stderr` is empty and `child.exitCode` is non-null after a cancellation assertion fails.
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr` fails on `"shell cancellation bounds persistent lookup failure and reports it"` emitting a `wrapper pid=` diagnostic block during a passing run.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture reports exit state and markers when a failed wrapper exits without stderr` fails on `t.after` skipping diagnostics when `stderr` is empty and `child.exitCode` is non-null after a cancellation assertion fails.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr` fails on `"shell cancellation bounds persistent lookup failure and reports it"` emitting a `wrapper pid=` diagnostic block during a passing run.

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `until` throws a bare timeout message without fixture evidence, leaving JUnit `<testcase><failure>` records from `bkit:test:file` devoid of wrapper `stderr`, exit state, and worker markers
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:20` · **Round:** 1
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), `until` includes the cancellation fixture's bounded `stderr` tail, wrapper `pid`/`exit`/`signal`, and worker marker state inside the failed `AssertionError` message alongside the waiting phase so both `spec` output and JUnit `<testcase><failure>` elements emitted by `scripts/ci/bkit-test-file.mjs` carry the failure evidence (`docs/testing.md` § JUnit reports for bkit, `docs/observability.md` § Signals).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` fails on `--test-reporter=junit` recording only `timed out waiting for worker cancellation` inside `<testcase><failure>` while emitting wrapper state and `lookup-fixture-unavailable` only as an unattributed top-level XML comment outside `<testcase>`.
    - `scripts/ci/bkit-test-awake.test.mjs` `cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element` fails on `--test-reporter=junit` recording only `timed out waiting for worker cancellation` inside `<testcase><failure>` while emitting wrapper state and `lookup-fixture-unavailable` only as an unattributed top-level XML comment outside `<testcase>`.

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** `runInWorker` aborts via `void worker.terminate()` without awaiting termination or running worker `t.after` cleanups, leaking detached nested processes, macOS `caffeinate` assertions, and temp directories while breaching `WORKER_POOL_SIZE`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:234` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), a timed-out or aborted `blocksEventLoop` test in the default suite still cleans up its temp directory and any inner detached `bkit-test-awake.mjs` process group, `worker.cjs`, macOS `caffeinate` assertion, and `tmp/awake-cancel-*` folder — either by running blocking nested tests asynchronously with abortable teardown on the main thread or by running tracked temp-dir and nested-fixture cleanup from main-thread `t.after` and awaiting `worker.terminate()` before decrementing `activeWorkers` and finishing the suite `after` hook — while keeping `WORKER_POOL_SIZE` bounded and preserving existing timeouts (`docs/testing.md` § Runner configuration, `docs/security.md` § Trust boundaries).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.
    - `scripts/ci/bkit-test-awake.test.mjs` `worker-thread test timeout cleans up nested detached processes and temp directories` fails on `runInWorker`'s `onAbort` calling `void worker.terminate()` while `rawSpawnSync` blocks the worker thread, skipping the worker's `afterCallbacks` (`cleanupNestedFixtures` and `rmSync(dir)`) and leaving the detached wrapper, worker, macOS `caffeinate` assertion, `tmp/awake-cancel-*` folder, and outer `tmp/awake-diagnostics-*` folder alive.

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** `describe` concurrency (`3`) exceeds `FIXTURE_CONCURRENCY` (`1`) and `WORKER_POOL_SIZE` (`2`), burning queued tests' `node:test` 12 s timeout budgets while idle in semaphore queues, and `withFixtureSlot` lacks a post-acquire `t.signal.aborted` guard
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:320` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), queued live-process and worker-pool tests do not start their per-test `node:test` timeout clocks while waiting behind earlier tests for a fixture slot or worker (for example, by scheduling live-process tests in a `{ concurrency: 1 }` sub-suite alongside a `{ concurrency: WORKER_POOL_SIZE }` worker sub-suite so `node:test` queues excess tests before starting their timers), and `withFixtureSlot` (if retained) checks `t.signal?.aborted` after `acquireFixtureSlot` and releases the slot immediately instead of registering a no-op `t.after` on an aborted test (`docs/testing.md` § Runner configuration).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.
    - `scripts/ci/bkit-test-awake.test.mjs` `queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow` fails on three consecutive live-process cancellation tests each taking ~1.3 s under a 2.5 s per-test timeout when `describe` starts all three timeout clocks simultaneously against `FIXTURE_CONCURRENCY = 1`, causing the second and third tests to time out in `waitingForFixtureSlot`.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Nested-fixture teardown unconditionally sends `SIGKILL` to already-exited `wrapperPid` and `-wrapperPid` on every passing run without clearing receipts on clean child close or checking process start identity, risking signalling a reused PID
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs:54` · **Round:** 2
  - **DONE WHEN:** In both byte-identical test files (`.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `scripts/ci/bkit-test-awake.test.mjs`), nested-fixture tracking (`lookupFailurePreload` and the nested-test `track` preloads) removes or marks closed each `nested-fixture-*.json` and `inner-fixture.json` receipt when the tracked wrapper child closes cleanly, and `cleanupNestedFixtures` plus the nested-test `t.after` hooks only signal a still-live process matching its recorded start identity instead of blindly sending `SIGKILL` to exited PIDs on passing runs (`docs/security.md` § Trust boundaries, `docs/testing.md` § Local test sleep prevention).
  - **TEST FIRST:**
    - `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.
    - `scripts/ci/bkit-test-awake.test.mjs` `nested cancellation teardown does not signal exited wrapper pids after clean inner completion` fails on a passing run of `"cancellation fixture reports captured wrapper diagnostics on failure"` leaving `nested-fixture-<pid>.json` on disk after the inner wrapper closes cleanly and unconditionally calling `process.kill(-wrapperPid, "SIGKILL")` and `process.kill(wrapperPid, "SIGKILL")` in `t.after`.

<!-- bkit:task 8 end -->
<!-- bkit:group 3 end -->

## Verification Plan

Use each fixture's ignored temporary directory and its own detached process group. Inject the lookup failure at the process-table boundary while retaining real shell execution, signal delivery, marker publication and cleanup. Limit diagnostic process reads and signals to the disposable tree. Include a deterministic exited-child variant in the lookup cases. Keep the 150 attempts at 20 ms, the eight-second fixture cleanup deadline, the 12-second cancellation test limits and the wrapper's existing one-second process query timeout.

Run the two named test files separately through `pnpm bkit:test:file .bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `pnpm bkit:test:file scripts/ci/bkit-test-awake.test.mjs`. The runner selects Node for `.mjs`, preserves leaf case names and writes JUnit for the red and green evidence. Run the existing named audit files `.bkit/core/engine/audits/templates/ci-scripts.test.ts` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, and compare each adopted file with its template.

Use the assigned single test slot, start heavy commands below a one-minute load of 10 and follow the build workflow's named gate commands. The manager integrates the held candidate and resumes the linked ledger build's actual Step 10 gate to establish its result.
