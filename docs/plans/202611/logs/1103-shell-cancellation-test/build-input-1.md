## Session Prompt — this run's, newer than everything below

/bkit-build #1103 publish=false

## Issue description — oldest

### Failing test or CI run

The local Step 10 gate for [Ledger commit: leftovers after bad paths are refused](https://github.com/cbartens/bkit/issues/1057) failed the shipped `ci/bkit-test-awake.test.mjs` case for shell cancellation on `SIGHUP`. Its parent is the `shipped copy-and-own test files` audit in `.bkit/core/engine/audits/templates/ci-scripts.test.ts`.

### What happened

The fixture reported worker readiness, then sent `SIGHUP` to the wrapper. It reported `timed out waiting for worker cancellation`. The parent expected exit 0 and received 1. This was the only failure among 8,255 named tests. The full gate had started at a one-minute host load of 5.714. The source of the delay is unknown.

### What should happen

After the worker signals readiness, the wrapper propagates cancellation to the shell worker and its cleanup completes. The fixture should observe that outcome reliably. If cancellation fails, the evidence should identify where progress stopped.

### Steps to reproduce

1. On the held build, run the repository's named-file test entry point for `.bkit/core/engine/audits/templates/ci-scripts.test.ts` and select the shipped `ci/bkit-test-awake.test.mjs` case to establish an isolated baseline.
2. Compare the result against the same audit running in the changed-files gate. The recorded failure was intermittent. A deterministic reproduction has yet to be established.

### How often

One observed failure in the reserved gate retry. The case passed in the preceding full gate, in isolation on base `17767ebdc`, and in isolation on held candidate `26d7b0a60`.

### Affected area

The shipped wrapper and fixture are `.bkit/templates/scripts/ci/bkit-test-awake.mjs` and `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs`. Distinguish a wrapper defect from a fixture timing problem before choosing a fix.

### Where and when

Local macOS build, 2026-11-25. The failing gate ran from 05:13:50 to 05:41:56 UTC. The case has no established last-good version because it also passed on the same held source.

### Evidence and references

The held build’s Git outbox has `build-holistic-gate-1-quiet-retry.log`, its `.base/0.log` comparison, and `isolated-ci-test-awake-candidate-26d7b0a60.log`. An independent review found the wrapper, fixture, parent audit, and relevant runner configuration matched the base. The ledger change does not run in the failing subprocess. The related direct-signal failure is recorded under `ci-scripts-awake-sighup-cleanup-subtest-load-flake` in `docs/failures.jsonl`.

Codex Desktop opened this investigation with owner approval. The affected build’s Step 10 gate remains held.

## Issue comment — posted 2026-11-25T05:57:55.000Z

### Codex Desktop investigation result

A transient failure of the wrapper’s first child-process lookup can leave a ready shell worker running without receiving `SIGHUP`. The experiment produced the same `timed out waiting for worker cancellation` assertion as the gate. The original gate discarded wrapper stderr and did not record lookup results or signal targets, so its particular trigger remains unconfirmed.

On held candidate `26d7b0a60`, the investigator ran three disposable fixtures serially. With the normal lookup, both the shell and worker received the signal and cleanup completed. With the initial lookup unavailable, only the shell received the signal, and the expected worker marker never appeared. In the same fixture, one bounded retry while the shell was live found the worker and completed cleanup. The wrapper exited 129 as expected. All disposable processes exited.

The proposed fix is to retry an unavailable initial lookup once while the owned shell is still live and retain lookup diagnostics and wrapper stderr when the fixture fails. Cover transient and persistent lookup failures, the normal shell case and direct-child cancellation. Keep the existing test deadlines and cleanup assertions. The source fixture used only ignored scratch during diagnosis. The formal build gate remains held on [Ledger commit: leftovers after bad paths are refused](https://github.com/cbartens/bkit/issues/1057#issuecomment-7154244740).

## Issue comment — posted 2026-11-25T06:40:53.000Z

The owner approved building the fix in the existing Codex Desktop investigation chat. The build will retry an unavailable initial child-process lookup once while the owned shell is live, retain diagnostics on failure and verify normal cancellation and persistent lookup failure with the existing deadlines. Its candidate will need independent review and a real shipped-wrapper check before landing. The linked ledger build can then resume its required Step 10 gate.

## Issue comment — posted 2026-11-25T10:43:23.000Z

The wrapper implementation is on its local feature branch. Both shipped and local fixtures passed 34 of 34, including every previously red regression. The shipped-script audit passed 28 of 28 and the parity audit passed 79 of 79. The two wrapper copies and the two fixture copies are byte-identical. Independent group and whole-feature reviews passed with zero gaps.

**The required Step 10 gate is still held.** After integrating the upstream authoring-audit correction, the first full gate failed only a Cursor startup timing threshold. The one permitted quiet retry started with load 3.662 and no other test-lock holder. It passed the Cursor file (370 cases), the tracker file (107), the authoring file (39), and all 68 wrapper cases. It failed two different assertions: the fragmented FIFO reply check observed `k` instead of `ok`, and `context finalise --record` returned 14 instead of 0. Both cases passed in the preceding gate, and their tests and implementation paths match the merged base. The retry logs do not establish why their results changed.

The branch is clean at `4d15a9f13`. No further full retry is running. The next diagnostic is an isolated base comparison for each case, including the temporary Git branch and stderr for the context test. The linked ledger build remains held pending a verified wrapper landing.

## Issue comment — posted 2026-12-01T02:08:27.000Z

2026-12-01 · Owner lifted the prior Owner Stop on [#1103 — Shell cancellation test intermittently misses worker cleanup](https://github.com/cbartens/bkit/issues/1103). Resuming `/bkit-build #1103 publish=false` at Step 10.

## Plan — docs/plans/202611/1103-shell-cancellation-test-plan.md — last committed 2026-11-25T09:17:27.000Z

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

## Verification Plan

Use each fixture's ignored temporary directory and its own detached process group. Inject the lookup failure at the process-table boundary while retaining real shell execution, signal delivery, marker publication and cleanup. Limit diagnostic process reads and signals to the disposable tree. Include a deterministic exited-child variant in the lookup cases. Keep the 150 attempts at 20 ms, the eight-second fixture cleanup deadline, the 12-second cancellation test limits and the wrapper's existing one-second process query timeout.

Run the two named test files separately through `pnpm bkit:test:file .bkit/templates/scripts/ci/bkit-test-awake.test.mjs` and `pnpm bkit:test:file scripts/ci/bkit-test-awake.test.mjs`. The runner selects Node for `.mjs`, preserves leaf case names and writes JUnit for the red and green evidence. Run the existing named audit files `.bkit/core/engine/audits/templates/ci-scripts.test.ts` and `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`, and compare each adopted file with its template.

Use the assigned single test slot, start heavy commands below a one-minute load of 10 and follow the build workflow's named gate commands. The manager integrates the held candidate and resumes the linked ledger build's actual Step 10 gate to establish its result.
