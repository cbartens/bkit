# Brief: group 2 — Light runs, workflow routes and docs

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
- Group 2: Light runs, workflow routes and docs — this group
  - TASK 6: Check the load before `tests red`, `tests green` and `tests base` files — open
  - TASK 7: Route exit 81 from `tests red` and `tests green` in the build workflow — open
  - TASK 8: Document the machine-load rule and regenerate — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Check the load before `tests red`, `tests green` and `tests base` files
  - **UPDATE:** `runTestFile` in `.bkit/core/engine/commands/workflow/junit.ts`: the same optional `note` writer, wait, give-up (the give-up line written into `log`, the `load-high` status file written into its own status path) and env hand-over as `runGateUnderLock`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.ts`: in the `red` verb, wait for room before the `bkit:lint:file` call with `ctx.log` as the note writer; hand `ctx.log` to `runTestFile`; a `lock-wait` result (`classifyLockOutcome` on the run's exit code and status) stops the verb with exit 81 and no `build-tests-red` row; `exitCodes` gains 81 with its description, and the verb's `summary` names it
  - **UPDATE:** `greenRun` in `.bkit/core/engine/commands/workflow/tests.ts`: hand `ctx.log` to `runTestFile`; a `lock-wait` result stops the `green` verb with exit 81 and no audit row; the verb's `exitCodes` gains 81, and its `summary` names it
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.ts`: both the `--diagnose` loop and the base-commit run hand `ctx.log` to `runTestFile`; the base-commit run (line 1006) classifies each result with `classifyLockOutcome`, and a `lock-wait` stops the base run with verdict `unknown` and the reason `not run: {holder}`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: two tests in `describe("bkit tests red / green")`; each deletes `BKIT_LOAD_CHECKED` and `CI`, sets `BKIT_RUNTIME=LOCAL` and `BKIT_LOCK_WAIT_S=0`, and writes a fixture `maxLoadPerCore` of `0.000001`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests-base.test.ts`: two tests, one driving `--diagnose` and one driving the base-commit run, with the same environment set-up
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `bkit tests red` and `bkit tests green` exit 81 on a load give-up with no row and no file run, and no ENOENT on their log reads; `bkit tests base --diagnose` gives that file a null verdict and exits 0; the base-commit run gives verdict `unknown` with a reason naming the load reading; the four tests pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row` fails on the planned test running and a `build-tests-red` row being written
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `bkit tests red / green green exits 81 on a load give-up and writes no audit row` fails on the verb exiting 1 or 4 instead of 81
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0` fails on the file being run and given a verdict
    - `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason` fails on the reason reading "no report from the base run"

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Route exit 81 from `tests red` and `tests green` in the build workflow
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the two `tests red` blocks and the two `tests green` blocks gain `**If** exit 81 → end turn, re-run this block.` before their Failure Path route (run `pnpm instructions:show --file bkit-build.md` first)
  - **UPDATE:** `.bkit/instructions.md`: the `bkit-build` entries under `## Local Instructions` gain the four new route lines by hand, because `pnpm instructions:sync` never writes a local entry
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated with `pnpm exec vitest run .bkit/core/engine/render -u`, so the render snapshot matches the new lines
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the Rationale bullet "Tests-lock wait" names the load wait and the `tests red` / `green` routes (index update for the workflow edit)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one test beside `every tests run call site routes exit 81 to a re-run of its block`
  - **READ:** `docs/testing.md`: § Tiers this project has (Static), § Runner configuration (Text ceiling)
  - **DEPENDS ON:** 6
  - **DONE WHEN:** every `tests red` and `tests green` call site in `.bkit/core/workflows/*.md` routes exit 81 to a re-run of its block; the audit, `.bkit/core/engine/tools/instructions-coverage.test.ts` and the render snapshot test pass; `pnpm bkit:text:ceiling check` fails only on the workflows total, above its ceiling by exactly the words of the four route lines, which the owner's raise after Task 8 covers (Q8 A).
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block` fails on a red block in `bkit-build.md` with no exit-81 route

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Document the machine-load rule and regenerate
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: § Test and release mechanics § Tests lock gains the machine-load bullet (setting, limit, shared wait budget, exit 81 with the reading, skipped runtimes, `BKIT_LOAD_CHECKED`)
  - **UPDATE:** `docs/testing.md`: § Tests lock gains the same bullet and the `vitest.setup.ts` marker
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the § Machine lock mapping bullet (line 1089) says light runs take no tests lock but wait for load, and that the engine's `load-high` outcome maps to 81 like `gave-up`
  - **UPDATE:** `.bkit/instructions.md`: clause `tests-changed-lock-wait` says exit 81 means another run holds the tests lock or the machine's load stays at or above its limit, and its old text moves to the clause's `retired` block; the local entry for the remediate gate line takes the same reason; run `pnpm instructions:show --file bkit-build-plan-gaps-remediate.md` first, then `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, then `pnpm instructions:sync` when the report shows only that change
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: line 113, the remediate gate line, takes the same reason by hand, because it is a local line no sync rewrites
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: the exit table (line 25) says exit 81 is a held tests lock or a load wait that ran out; the verb rows are regenerated from the reworded `summary` texts by `pnpm bkit:generate` (build into `dist/`, `cli:sync`, `instructions:sync`, `bkit upgrade`, render, graph refresh)
  - **UPDATE:** `docs/capabilities.md`: after `pnpm bkit:generate`, rebuild from the working tree with `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, because the graph refresh inside `bkit:generate` reads the staged index
  - **UPDATE:** `DETAILS.md`: rebuilt by the same `build` and `register` run
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` at a terminal after this task's edits (Q8 A); no agent runs it
  - **READ:** `docs/testing.md`: § Tests lock, § Runner configuration (Text ceiling)
  - **DEPENDS ON:** 4, 5, 7
  - **DONE WHEN:** both docs and the templates bullet carry the machine-load rule; the clause carries the new reason in every carrying prompt, and the remediate prompt's line 113 carries it too; `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts` and `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` pass; `pnpm bkit:generate` leaves no further diff on a second run; `pnpm bkit:graph:check` passes; this repo's `package.json` has `"maxLoadPerCore": 1` in `bkit.workflows`; after the owner's ceiling raise, `pnpm bkit:text:ceiling check` passes; `bkit check` passes.
  - **TEST FIRST:** n/a — docs, shared wording and regenerated files, no behaviour change

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 3 (group 1, done): Check the load before every gate that `runGateUnderLock` starts — `.bkit/core/engine/commands/workflow/junit.ts`, `.bkit/core/engine/commands/workflow/tests-changed.ts`, `.bkit/core/engine/commands/ci/push-gate.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `vitest.setup.ts`, `.bkit/core/engine/commands/workflow/junit.test.ts`, `.bkit/core/engine/commands/workflow/tests-changed.test.ts`, `.bkit/core/engine/commands/workflow/branches-lock.integration.test.ts`
- TASK 4 (group 1, done): Keep landing gates out of the load check (Q7 B) — `.bkit/core/engine/commands/ci/push-gate.ts`, `.bkit/core/engine/commands/land.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/land.test.ts`
- TASK 5 (group 1, done): Show the load wait in `bkit tests run` — `.bkit/core/engine/commands/workflow/tests.ts`, `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts`

Reuse Inventory rows left out: 9; Architecture entries left out: 9 — read them in docs/plans/202612/1225-test-commands-enforce-plan.md § Reuse Inventory and § Architecture & Component Changes.
