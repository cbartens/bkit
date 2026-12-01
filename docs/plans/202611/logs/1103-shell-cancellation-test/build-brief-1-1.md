# Brief: group 1 — Recover shell cancellation and preserve its failure evidence

Plan: Shell cancellation lookup recovery Implementation Plan

## Why and what

### Context & Goals

Retry an unavailable first process-table lookup once while the wrapper's own shell remains live, so the wrapper can signal a ready worker and await its cleanup. Preserve bounded failure evidence from the lookup and cancellation fixture. The investigation reproduced this failure path, while the recorded gate's original trigger remains unconfirmed.

## Where it fits

- Group 1: Recover shell cancellation and preserve its failure evidence — this group
  - TASK 1: Retry the unavailable initial lookup once and retain bounded cancellation diagnostics in both copies — open
  - TASK 2: Document the lookup retry and cancellation failure evidence — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Retry the unavailable initial lookup once and retain bounded cancellation diagnostics in both copies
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

- [ ] **TASK 2:** Document the lookup retry and cancellation failure evidence
  - **READ:** `docs/observability.md`: Signals and Log Format.
  - **UPDATE:** `docs/testing.md`: Local test sleep prevention describes the single live-shell lookup retry, bounded fallback diagnostics and fixture failure evidence.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The testing guide matches the implemented retry, diagnostics and existing deadlines, and its formatting checks pass.
  - **TEST FIRST:** n/a — documentation only, with behavior covered by Task 1.

<!-- bkit:task 2 end -->

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Recover the initial shell lookup | `.bkit/templates/scripts/ci/bkit-test-awake.mjs` | Read `processTable`, `cancelShell`, `alive` and the signal forwarding path. Search the capability register for sleep prevention and cancellation. Read `docs/testing.md` and the existing use of Node timers and child-process exit state. | `cancelShell` already enumerates and signals descendants. | EXTEND | Add one bounded retry at its initial unavailable lookup. |
| Adopt the wrapper change locally | `scripts/ci/bkit-test-awake.mjs` | Compare both wrapper files with `cmp`. Read the identical-copy entries in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`. | The local wrapper is byte-identical to its template. | EXTEND | Apply the same implementation to both copies. |
| Exercise cancellation and preserve fixture evidence | `.bkit/templates/scripts/ci/bkit-test-awake.test.mjs` | Read `cancellationFixture`, `until`, the signal cases and the interrupted-publication self-run. Search the file for `ps`, `PATH`, `preload` and subprocess calls. Read the native `.mjs` routing in `scripts/ci/bkit-test-file.mjs`. | The fixture already owns a detached child tree, atomic marker files and an eight-second cleanup deadline. | EXTEND | Add deterministic lookup faults around its real disposable processes and retain bounded stderr on failure. |
| Exercise the adopted fixture | `scripts/ci/bkit-test-awake.test.mjs` | Compare both fixture files with `cmp`. Read the identical-copy entry in the dogfood audit. | The local fixture is byte-identical to its template. | EXTEND | Keep the same cases and helper behavior in both copies. |
| Describe the recovery and evidence | `docs/testing.md` | Read Local test sleep prevention and Runner configuration. Read `docs/observability.md` Signals and Log Format. | The testing guide owns the local wrapper and fixture contract. | EXTEND | Add a short description beside the existing wrapper guidance. |

## Deviations

The owner approved building the fix in this same chat. Start /bkit-build #1103 publish=false, using the existing investigation and tmp/v63/briefs/build-rules.md. Keep one sidebar chat through landing. Implement the bounded retry of an unavailable first child lookup while the owned shell is live, and preserve failure diagnostics. Preserve existing cancellation deadlines, signal handling, cleanup assertions, persistent-failure bounds, and successful direct-child and shell behavior. Start with a deterministic benign fixture that proves the missed-worker case, then test the shipped wrapper and its local copy and verify parity. Use only disposable child processes owned by each fixture. The recorded gate cannot prove its original trigger, so clearing the held ledger build ultimately requires its actual gate to pass. Use a single test slot and start heavy commands below load 10, with 40 GB free before creating the worktree. Other worktrees and the main checkout have concurrent edits; check the pre-worktree bookkeeping scope before running it. Keep unrelated changes intact. Follow the workflow through held close, use internal subagents for review, and report any stop with its restart condition. I own integration and archiving.
