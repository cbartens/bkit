# Brief: group 1 — The load check in the engine runners (tests)

Plan: Test Commands Enforce the Machine Load Limit Implementation Plan

## Why and what

### Narrative

bkit's test verbs and the push gate check the machine's 1-minute load against a configured limit before every test or static-check command. When the wait times out, the verb reports NOT RUN with the load reading and does not run. Briefs can then drop the rule, because the engine enforces it.

### Success Criteria

- Test verbs and the push gate check the load before every test or static-check command.
- A wait that times out reports NOT RUN with the load reading and runs nothing.
- The briefs no longer need the rule (met outside this repo; see `Out of Scope`).

### Out of Scope

The issue (bug shape) has no `Out of Scope` section. The plan excludes two items the issue names and three the plan reviews named:

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Dropping the load rule from the manager's helper briefs ("Briefs can then drop the rule") | `Exempt`: the briefs are the manager's prompt comments on #260, not a repo file, so no runbook task can change them; the engine check meets the goal without it. Deferral `1225-manager-briefs-drop-load-rule`. | The next #260 manager prompt version, after this ships. |
| Checking raw `pnpm bkit:gate:*` and raw runner calls through a host hook or the machine-lock template (#822, deferral `724-host-hook-catches-raw-test-runners`). These calls never reach the engine runners. This is the part of the issue's "the gate wrapper" that runs outside the verbs. | `Exempt`: under Q5 A the check sits in the engine runners; a raw call needs a per-host hook design with host parity, which is plan-sized. Deferral `1225-raw-gate-calls-skip-load-check`. | #822, which tracks the host hook for raw test runners. |
| Making the load-sensitive tests assert behaviour instead of wall-clock time, as the open `docs/failures.jsonl` rows propose. Holding back test starts under load lowers how often they fail, but it does not fix them. | `Exempt`: each fix is a test-assertion change in a different test file, unrelated to the load check. Deferral `1225-load-sensitive-tests-assert-behaviour`. | Each open `...-flaky-under-machine-load` failure row's own fix. |
| Counting load waits in `bkit tests progress` and the timing budgets, so a long load wait does not read as a slow run. | `Exempt`: it changes how helper budgets are credited, which needs its own design decision (see the first Assumption). Deferral `1225-credit-load-waits-in-tests-progress`. | A follow-up issue once a host's fallback budget is shorter than the wait budget. |
| Re-tuning the Vitest timeout budget (`vitest.timeout-budget.ts`) for a loaded machine. | `Exempt`: it needs measurements from real builds after the check ships. Deferral `724-timeout-budget-and-ci-serialisation-unchanged`. | The existing deferral's remediation: sample `[test-timeout-budget]` lines after this ships. |

## Where it fits

- Group 1: The load check in the engine runners — this group
  - TASK 1: Add the `maxLoadPerCore` setting and seed it into every consumer — open
  - TASK 2: Add `waitForRoom` and the `load-high` outcome — open
  - TASK 3: Check the load before every gate that `runGateUnderLock` starts — open
  - TASK 4: Keep landing gates out of the load check (Q7 B) — open
  - TASK 5: Show the load wait in `bkit tests run` — open
- Group 2: Light runs, workflow routes and docs — next
  - TASK 6: Check the load before `tests red`, `tests green` and `tests base` files — open
  - TASK 7: Route exit 81 from `tests red` and `tests green` in the build workflow — open
  - TASK 8: Document the machine-load rule and regenerate — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add the `maxLoadPerCore` setting and seed it into every consumer
  - **UPDATE:** `BkitConfig` in `.bkit/core/engine/shared/settings.ts`: the `maxLoadPerCore` number field
  - **UPDATE:** `CONFIG_DEFAULTS` in `.bkit/core/engine/shared/settings.ts`: `maxLoadPerCore: 1`
  - **UPDATE:** `readBkitConfig` in `.bkit/core/engine/shared/settings.ts`: reads `bkit.workflows.maxLoadPerCore` as a finite number >= 0, else 1
  - **UPDATE:** `SEEDED_BKIT_DEFAULTS` in `.bkit/core/engine/install/modules/core.ts`: `workflows.maxLoadPerCore` from `CONFIG_DEFAULTS`
  - **UPDATE:** `.bkit/core/engine/shared/settings.test.ts`: the new reader test
  - **UPDATE:** `.bkit/core/engine/install/modules/core.integration.test.ts`: the seeded `workflows` block includes `maxLoadPerCore: 1`, and a consumer's own `maxLoadPerCore: 3` survives `seedBkitDefaults`
  - **READ:** `docs/security.md`: § Input validation
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **DONE WHEN:** `readBkitConfig` returns `maxLoadPerCore` 2.5 for `2.5`, 0 for `0`, and 1 for a missing, negative, non-finite or string value; a fresh install seeds `"maxLoadPerCore": 1` and keeps a set value on upgrade, and the seeding test asserts both; both tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/shared/settings.test.ts` `readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1` fails on `maxLoadPerCore` being undefined in the returned config
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `seedBkitDefaults (via seedCorePackageJsonScripts) writes defaults where a key has one and an empty value only for a choice not made` fails on the seeded `workflows` block lacking `maxLoadPerCore`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `waitForRoom` and the `load-high` outcome
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.ts`: `BKIT_LOAD_CHECKED`, the limit helper (`null` off the `LOCAL` runtime, at `maxLoadPerCore` 0 or under `BKIT_LOAD_CHECKED`, else `maxLoadPerCore × os.availableParallelism()`; the environment is an input, never read from `process.env` inside the helper) and `waitForRoom` (injected environment, reader, clock, sleep and note writer; 5-second polls; the waiting note at the first reading at or above the limit and then once per minute; no default note output, so a caller that passes no writer prints nothing; returns the reading, the limit and the seconds waited, or a give-up)
  - **READ:** `classify` in `.bkit/core/engine/commands/workflow/runtime.ts`: the `LOCAL` runtime check, called with the injected environment
  - **READ:** `classifyAt` in `.bkit/core/engine/commands/workflow/runtime.ts`: how it finds the main checkout, which the limit helper passes to `classify` as its root
  - **READ:** `sleepSync` in `.bkit/core/engine/ledgers/status.ts`: the `Atomics.wait` sleep pattern to reuse
  - **UPDATE:** `LockStatus` in `.bkit/core/engine/commands/lib.ts`: `outcome` documents `load-high`, written by the engine only
  - **UPDATE:** `classifyLockOutcome` in `.bkit/core/engine/commands/lib.ts`: `outcome=load-high` with exit 75 or null is `lock-wait`, with any other exit `gate`
  - **UPDATE:** `.bkit/core/engine/commands/lib.ts`: add the status-file writer beside `readLockStatus` (temp file plus rename, three LF-ended lines)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: five `waitForRoom` tests in a new `describe("waitForRoom")`; each passes an explicit environment with `BKIT_RUNTIME=LOCAL` and no `BKIT_LOAD_CHECKED` (except the skip case that sets it), so the marker Task 3 adds to `vitest.setup.ts` never changes what they assert
  - **UPDATE:** `.bkit/core/engine/commands/lib.test.ts`: one test in `describe("tests-lock status file")`
  - **READ:** `docs/architecture.md`: § File placement (`junit.ts` stays a leaf)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `waitForRoom` with an injected environment and reader returns at once below the limit, returns after the reading falls, gives up at the deadline, writes the waiting note once per minute of injected clock and not per poll, and is skipped in the no-check cases (`CI=true` through the real `classify`, `maxLoadPerCore` 0, `BKIT_LOAD_CHECKED`); `classifyLockOutcome` maps `load-high` as stated; the six tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom starts at once while the 1-minute load is below the limit` fails on `waitForRoom` not being exported, or on a sleep being called below the limit
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom polls until the load falls below the limit and reports the seconds waited` fails on the wait returning before the injected reading falls
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom gives up at the deadline naming the reading, the limit and the seconds waited` fails on the give-up text lacking "1-minute load 12.27, limit 10.00, waited 60 s"
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom writes the waiting note at the first high reading and then once per minute, not on every poll` fails on the note writer being called on every 5-second poll, or never, instead of "waiting for room" once at 0 s and once at 60 s
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom is skipped under CI=true through the real classify, at maxLoadPerCore 0 and under BKIT_LOAD_CHECKED` fails on the injected reader being called in a no-check case
    - `.bkit/core/engine/commands/lib.test.ts` `tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit` fails on `classifyLockOutcome(75, load-high)` returning `gate`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Check the load before every gate that `runGateUnderLock` starts
  - **UPDATE:** `runGateUnderLock` in `.bkit/core/engine/commands/workflow/junit.ts`: an optional `note` writer handed to `waitForRoom`; wait for room before `runToLog`; on a give-up write the give-up line (no `[machine-lock]` prefix) into `log`, creating the file or writing to the descriptor when `log` is one, write the `load-high` status file (to `forwardStatusTo` too) and return exit 75 without starting the command; otherwise hand the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S`, passing the budget unchanged when there was no wait
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.ts`: hand `ctx.log` to `runGateUnderLock` as its note writer; the `lockHolder` output description and the verb's `summary` name the load reading
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: hand its `log` writer to `runGateUnderLock` as the note writer
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches.ts`: the `push` verb's `summary` says exit 81 also means the push gate gave up on load
  - **READ:** `runPush` in `.bkit/core/engine/commands/workflow/branches.ts`: its `lock-wait` → exit 81 mapping
  - **UPDATE:** `vitest.setup.ts`: set `BKIT_LOAD_CHECKED=1` in every worker and name the job in the header
  - **UPDATE:** `.bkit/core/engine/commands/workflow/junit.test.ts`: two tests in `describe("runGateUnderLock")`; each passes `opts.base` with `BKIT_RUNTIME=LOCAL` and without `BKIT_LOAD_CHECKED` and `CI`, a fixture `package.json` with `maxLoadPerCore` `0.000001`, and `LOCAL_STACK_LOCK_WAIT_S=0` for the give-up
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-changed.test.ts`: two tests in `describe("tests changed")`; each deletes `BKIT_LOAD_CHECKED` and `CI` from the environment, sets `BKIT_RUNTIME=LOCAL`, passes `--lock-wait-s=0` and writes a fixture `maxLoadPerCore` of `0.000001`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`: one test in `describe("branches push through a real pre-push lock")`; the test clears `CI` and `BKIT_LOAD_CHECKED`, sets `BKIT_RUNTIME=LOCAL`, `BKIT_LOCK_WAIT_S=0` and a fixture `maxLoadPerCore` of `0.000001`
  - **READ:** `docs/testing.md`: § Tests lock
  - **DEPENDS ON:** 2
  - **DONE WHEN:** a load give-up in `runGateUnderLock` starts no command, writes the give-up line into its log and leaves a `load-high` status file; `bkit tests changed` prints the `[bkit-tests] waiting for room` note and exits 81 with the reading as `lockHolder`, with no ENOENT on its log read; `bkit branches push` exits 81 with the reading; `git grep -n -E "env: \{" -- '*.test.ts'` over the engine's test files finds no spawn of a bkit test verb with an environment built without `process.env`, or each such test sets `BKIT_LOAD_CHECKED=1` itself; the five tests and the full local suite pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock never starts the command when the load wait gives up, writes the give-up line into its log and writes the load-high status file` fails on the command's marker file being written
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runGateUnderLock hands the command BKIT_LOAD_CHECKED=1 and the remaining budget as LOCAL_STACK_LOCK_WAIT_S` fails on the command's env lacking `BKIT_LOAD_CHECKED`
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate` fails on the gate running and the verb exiting 0
    - `.bkit/core/engine/commands/workflow/tests-changed.test.ts` `tests changed prints the waiting-for-room note while it waits` fails on stderr lacking "waiting for room"
    - `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` `branches push through a real pre-push lock branches push exits 81 with the load reading when the hook's push gate gives up on load` fails on the push going through and the remote ref moving

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Keep landing gates out of the load check (Q7 B)
  - **UPDATE:** `runPushGate` in `.bkit/core/engine/commands/ci/push-gate.ts`: an option that puts `BKIT_LOAD_CHECKED=1` in the base env it hands `runGateUnderLock`
  - **UPDATE:** `checkLanding` in `.bkit/core/engine/commands/land.ts`: pass the option to `runPushGate`
  - **UPDATE:** `gateMerged` in `.bkit/core/engine/commands/workflow/workflows.ts`: pass the option to `runPushGate`
  - **UPDATE:** `.bkit/core/engine/commands/land.test.ts`: one test in `describe("pushToDev")`; it deletes `BKIT_LOAD_CHECKED` and `CI`, sets `BKIT_RUNTIME=LOCAL` and `BKIT_LOCK_WAIT_S=0`, and writes a fixture `maxLoadPerCore` of `0.000001`
  - **READ:** `pushToDev` in `.bkit/core/engine/commands/land.ts`: the landing path the test drives
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a `pushToDev` landing under a limit far below the real load runs its gate and moves the remote `dev` ref; `checkLanding` and `gateMerged` both pass the option; the test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/land.test.ts` `pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check` fails on the landing throwing "failed (exit 75) — nothing pushed" instead of pushing

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Show the load wait in `bkit tests run`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `run` verb, hand `ctx.log` to `runGateUnderLock` for the `[bkit-tests]` waiting notes, print the give-up line on a `load-high` lock wait next to the `[machine-lock]` lines, describe `lockHolder` as the tests-lock holder or the load reading, and name the load wait in the verb's `summary`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`: one test in `describe("tests lock through a consumer's wrapped gate")` that drives both limits in turn; it deletes `BKIT_LOAD_CHECKED` and `CI` from the spawned env and sets `BKIT_RUNTIME=LOCAL`
  - **READ:** `docs/observability.md`: § Log Format
  - **DEPENDS ON:** 3
  - **DONE WHEN:** on a fresh fixture consumer, `bkit tests run` with a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate, and with a limit far above the load runs the gate; before this task, Task 3's give-up line reaches only the gate log and the status file, never stderr; the test passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` `tests lock through a consumer's wrapped gate tests run under a limit below the real load exits 81 with the reading and runs no gate, and under a limit far above it runs the gate` fails on stderr lacking "1-minute load"

<!-- bkit:task 5 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `readBkitConfig` reads `workflows.maxLoadPerCore` as a finite number 0 or more, else 1 | Unit | `.bkit/core/engine/shared/settings.test.ts` | 1 |
| Install and upgrade seed `workflows.maxLoadPerCore: 1` when missing and keep a set value | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 1 |
| `waitForRoom` starts at once while the 1-minute load is below the limit, without sleeping | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` polls until the load falls below the limit and reports the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` gives up at the deadline naming the reading, the limit and the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` writes the waiting note at the first reading at or above the limit and then once per minute of the injected clock, not on every 5-second poll | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| The check is skipped off the `LOCAL` runtime (`CI=true` through the real `classify`), at `maxLoadPerCore` 0 and under `BKIT_LOAD_CHECKED` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `classifyLockOutcome` reads a `load-high` give-up (exit 75 or a collapsed null) as a lock wait, and a `load-high` file with another exit as the gate's own | Unit | `.bkit/core/engine/commands/lib.test.ts` | 2 |
| `runGateUnderLock` never starts the command when the load wait gives up, writes the `load-high` status file and writes the give-up line into its log | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `runGateUnderLock` hands the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `bkit tests changed` exits 81 with the load reading as `lockHolder` and runs no gate | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 3 |
| `bkit tests changed` prints the `[bkit-tests] waiting for room` note while it waits | Unit | `.bkit/core/engine/commands/workflow/tests-changed.test.ts` | 3 |
| `bkit branches push` exits 81 with the load reading and pushes nothing when the hook's push gate gives up on load | Integration | `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts` | 3 |
| A `pushToDev` landing runs its gate and pushes while the load is above the limit, because the landing gate skips the check (Q7 B) | Unit | `.bkit/core/engine/commands/land.test.ts` | 4 |
| `bkit tests run` under a limit below the real load exits 81, prints the reading on stderr, writes no `test-run` row and never starts the gate; under a limit far above the load the same call runs the gate | Integration | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | 5 |
