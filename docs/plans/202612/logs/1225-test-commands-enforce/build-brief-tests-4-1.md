# Brief: group 4 — Challenge round 2 findings (tests)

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
- Group 3: Challenge round 1 findings — done
  - TASK 9: Multi-file `tests base --diagnose`, `tests red`, `tests green` and `tests base` runs reset the load wait budget on every command, multiplying wait time past host timeouts under load — done
  - TASK 10: Non-finite `budgetS` or an overflowing `BKIT_LOCK_WAIT_S` / `LOCAL_STACK_LOCK_WAIT_S` digit string causes `waitForRoom` to hang indefinitely in `Atomics.wait` or an infinite poll loop — done
  - TASK 11: `bkit tests base` reads `bkit.workflows.maxLoadPerCore` from the detached base-commit checkout instead of the current checkout, ignoring a local `maxLoadPerCore: 0` opt-out — done
  - TASK 12: Unredacted lock holder in `tests base` leaks local OS paths and sibling repository names into committed `status.jsonl` and tracker text — done
- Group 4: Challenge round 2 findings — this group
  - TASK 13: `bkit tests base --diagnose` resets the load wait budget between `diagnoseFailures` and `baseRun`, waiting up to 2x `BKIT_LOCK_WAIT_S` in one CLI invocation and hitting host command timeouts — open

## The work

<!-- bkit:task 13 start -->
- [ ] **TASK 13:** `bkit tests base --diagnose` resets the load wait budget between `diagnoseFailures` and `baseRun`, waiting up to 2x `BKIT_LOCK_WAIT_S` in one CLI invocation and hitting host command timeouts
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests-base.ts:1004` · **Round:** 2
  - **DONE WHEN:** One invocation of `bkit tests base --diagnose` shares a single `remainingWaitS` budget initialized once in `testsBaseVerb.run` (`tests-base.ts:887`) across both `diagnoseFailures` (`tests-base.ts:710`, which accepts and returns the remaining budget instead of calling `resolveLoadBudgetS(process.env)` independently) and `baseRun` (`tests-base.ts:1004`), and `dist/` is rebuilt, so when `diagnoseFailures` exhausts `BKIT_LOCK_WAIT_S` under sustained load, `baseRun` inherits `0 s` remaining rather than waiting a second full budget (up to 2400 s on Claude Code, exceeding the host budget and risking a non-zero timeout kill that sends `bkit-build.md` to Failure Path), matching `.bkit/workflows.md` § Tests lock and `docs/testing.md` § Tests lock.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run` fails on the base-commit run waiting a second full budget instead of recording "waited 0 s" after the diagnostic pass already spent the 1 s budget
<!-- bkit:task 13 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit tests base --diagnose` gives a file whose load wait gave up a null verdict and still exits 0 | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| The `bkit tests base` base-commit run gives a load give-up verdict `unknown` with a not-run reason naming the load reading | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 6 |
| tests base --diagnose shares one wait budget across multiple failing test files | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 9 |
| tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 11 |
| tests base redacts a tests-lock gave-up holder path from the base-commit reason | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 12 |
| tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run | Unit | `.bkit/core/engine/commands/workflow/tests-base.test.ts` | 13 |
