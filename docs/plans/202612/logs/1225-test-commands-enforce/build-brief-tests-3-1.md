# Brief: group 3 — Challenge round 1 findings (tests)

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

- Group 1: The load check in the engine runners — done
  - TASK 1: Add the `maxLoadPerCore` setting and seed it into every consumer — done
  - TASK 2: Add `waitForRoom` and the `load-high` outcome — done
  - TASK 3: Check the load before every gate that `runGateUnderLock` starts — done
  - TASK 4: Keep landing gates out of the load check (Q7 B) — done
  - TASK 5: Show the load wait in `bkit tests run` — done
- Group 2: Light runs, workflow routes and docs — done
  - TASK 6: Check the load before `tests red`, `tests green` and `tests base` files — done
  - TASK 7: Route exit 81 from `tests red` and `tests green` in the build workflow — done
  - TASK 8: Document the machine-load rule and regenerate — done
- Group 3: Challenge round 1 findings — this group
  - TASK 9: Multi-file `tests base --diagnose`, `tests red`, `tests green` and `tests base` runs reset the load wait budget on every command, multiplying wait time past host timeouts under load — open
  - TASK 10: Non-finite `budgetS` or an overflowing `BKIT_LOCK_WAIT_S` / `LOCAL_STACK_LOCK_WAIT_S` digit string causes `waitForRoom` to hang indefinitely in `Atomics.wait` or an infinite poll loop — open
  - TASK 11: `bkit tests base` reads `bkit.workflows.maxLoadPerCore` from the detached base-commit checkout instead of the current checkout, ignoring a local `maxLoadPerCore: 0` opt-out — open
  - TASK 12: Unredacted lock holder in `tests base` leaks local OS paths and sibling repository names into committed `status.jsonl` and tracker text — open

## The work

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** Multi-file `tests base --diagnose`, `tests red`, `tests green` and `tests base` runs reset the load wait budget on every command, multiplying wait time past host timeouts under load
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:716` · **Round:** 1
  - **DONE WHEN:** One CLI invocation of `bkit tests base --diagnose` (`tests-base.ts:716`), `bkit tests base` (`tests-base.ts:1006`), `bkit tests red` (`tests.ts:3906,3941`) and `bkit tests green` (`tests.ts:4181`) shares a single remaining wait budget (`runTestFile` in `junit.ts:614` accepts an optional `budgetS` and returns `waitedS`, and each loop deducts waited seconds instead of starting a fresh `BKIT_LOCK_WAIT_S` budget per file or lint/test pair), matching `.bkit/workflows.md` § Tests lock and `docs/testing.md` § Tests lock so a multi-file run waits at most its budget in total and subsequent `--diagnose` files give up immediately once the budget is spent.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose shares one wait budget across multiple failing test files` fails on the second failing file waiting a second full budget and recording waited 1 s instead of waited 0 s under a 1 s budget
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `runTestFile honours an explicit budgetS and returns waitedS` fails on `runTestFile` ignoring a 0 s `budgetS` when the base env sets a longer wait and omitting `waitedS` from its result
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** Non-finite `budgetS` or an overflowing `BKIT_LOCK_WAIT_S` / `LOCAL_STACK_LOCK_WAIT_S` digit string causes `waitForRoom` to hang indefinitely in `Atomics.wait` or an infinite poll loop
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/junit.ts:62` · **Round:** 1
  - **DONE WHEN:** `parseWaitSeconds` and `resolveLoadBudgetS` (`junit.ts:62-75`) reject `NaN`, `Infinity` and values whose millisecond conversion `n * 1_000` is non-finite or unsafe, falling back to the next env source or the 60 s default per `docs/security.md` § Input validation and `.bkit/workflows.md` § Tests lock, so `waitForRoom` never passes `NaN` or `Infinity` to `sleep` / `Atomics.wait`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings` fails on `resolveLoadBudgetS` returning NaN for NaN, Infinity for Infinity, and an overflowing value for a 306-digit `BKIT_LOCK_WAIT_S`
    - `.bkit/core/engine/commands/workflow/junit.test.ts` `waitForRoom never passes NaN or Infinity to sleep on a non-finite budget` fails on `waitForRoom` invoking `sleep` with NaN when `budgetS` is NaN
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** `bkit tests base` reads `bkit.workflows.maxLoadPerCore` from the detached base-commit checkout instead of the current checkout, ignoring a local `maxLoadPerCore: 0` opt-out
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1006` · **Round:** 1
  - **DONE WHEN:** `runTestFile` (`junit.ts:614`) accepts an optional `configRoot` (defaulting to `top`) forwarded to `waitForRoom` for reading `readBkitConfig`, and `tests-base.ts:1006` passes `configRoot: top` (matching `readBkitConfig(top)` at `tests-base.ts:966,990`), so setting `maxLoadPerCore: 0` in the active checkout disables the load check in `bkit tests base` even when the base commit still enforces a positive limit (`.bkit/workflows.md` § Tests lock, `docs/testing.md` § Tests lock).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit` fails on `bkit tests base` skipping the base file and returning verdict unknown with a load give-up reason instead of running the file
<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->
- [ ] **TASK 12:** Unredacted lock holder in `tests base` leaks local OS paths and sibling repository names into committed `status.jsonl` and tracker text
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1008` · **Round:** 1
  - **DONE WHEN:** `tests-base.ts` (`baseRun`) places `ran.lockStatus.holder` into `reason` only when `ran.lockStatus?.outcome === "load-high"` and non-empty (where the engine formats strictly the numeric `1-minute load …` sentence); for any other `lock-wait` outcome (`gave-up`, whose `holder` from `bkit-machine-lock.sh` carries an absolute local checkout path, OS username, PID, and potentially another repo's name on the same machine) it records `reason: "not run: tests lock held"` so `bkit decisions counts --base-check` never writes local paths or cross-repo names into git-tracked `status.jsonl` or tracker comments (`docs/security.md` § PII, § Public repo content; `.agents/rules.md` § Consumer names).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base redacts a tests-lock gave-up holder path from the base-commit reason` fails on `reason` containing the raw `/Users/...` lock-holder checkout path instead of `not run: tests lock held` when `bkit:test:file` writes `outcome=gave-up` with a local path holder and exits 75
<!-- bkit:task 12 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `waitForRoom` starts at once while the 1-minute load is below the limit, without sleeping | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` polls until the load falls below the limit and reports the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` gives up at the deadline naming the reading, the limit and the seconds waited | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `waitForRoom` writes the waiting note at the first reading at or above the limit and then once per minute of the injected clock, not on every 5-second poll | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| The check is skipped off the `LOCAL` runtime (`CI=true` through the real `classify`), at `maxLoadPerCore` 0 and under `BKIT_LOAD_CHECKED` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 2 |
| `runGateUnderLock` never starts the command when the load wait gives up, writes the `load-high` status file and writes the give-up line into its log | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `runGateUnderLock` hands the command `BKIT_LOAD_CHECKED=1` and the remaining budget as `LOCAL_STACK_LOCK_WAIT_S` | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 3 |
| `bkit tests base --diagnose` gives a file whose load wait gave up a null verdict and still exits 0 | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| The `bkit tests base` base-commit run gives a load give-up verdict `unknown` with a not-run reason naming the load reading | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| tests base --diagnose shares one wait budget across multiple failing test files | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 9 |
| runTestFile honours an explicit budgetS and returns waitedS | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 9 |
| resolveLoadBudgetS falls back to 60 on NaN, Infinity or overflowing env digit strings | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 10 |
| waitForRoom never passes NaN or Infinity to sleep on a non-finite budget | Unit | `.bkit/core/engine/commands/workflow/junit.test.ts` | 10 |
| tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 11 |
| tests base redacts a tests-lock gave-up holder path from the base-commit reason | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 12 |
