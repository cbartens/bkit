Verdict: CONCERNS
Failures: 5
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **A load give-up leaves no log file, but three callers read it before they classify the result (missing prerequisite; Tasks 3 and 5) (plan edit).** Tasks 3 and 5 make `runGateUnderLock` and `runTestFile` "return exit 75 without starting the command", so `runToLog` (`.bkit/core/engine/commands/workflow/junit.ts:42-66`) never opens the `log` path. Three callers read that path as soon as the runner returns, before any `lock-wait` check:
  - `tests-changed.ts:320`: `fs.readFileSync(log, "utf-8")`, with the log in a fresh `mkdtemp` folder.
  - `tests.ts:3854` (`red`): `fs.readFileSync(runLog)` straight after `runTestFile`. With lint off, nothing else creates the file.
  - `tests.ts:4085` (`green`): `tailLines(runLog, …)`, which reads with `fs.readFileSync` (`tests.ts:247`).

  Each read throws ENOENT. `bkit tests changed` crashes instead of exiting 81, and Task 5's exit 81 for `red` / `green` is never reached. The plan's § Architecture says the opposite for `tests-changed.ts`: "Only the `lockHolder` output description changes; the mapping already covers the new outcome." Only `tests run` guards the read (`tests.ts:3266`). Fix: Tasks 3 and 5 state that the give-up path creates `log` and writes the give-up line into it, which also shows the reading to a `tests changed` caller. Otherwise, add UPDATE lines for the three reads.
- **No task gives `runGateUnderLock` the note writer that Task 4 hands `ctx.log` to, and `tests changed` and the push gate never get one (missing prerequisite; Tasks 3-4) (plan edit).** `runGateUnderLock` takes `opts: { base?, forwardStatusTo? }` (`junit.ts:99-104`). Task 3's UPDATE line for it names no note writer, and Task 4 has no `junit.ts` line. Task 4 still says "hand `ctx.log` to `runGateUnderLock` for the `[bkit-tests]` waiting notes".
  - The calls at `tests-changed.ts:315` and `push-gate.ts:176` never receive a writer. So no task produces the Concrete Example's step 1 output (`bkit tests changed` printing `[bkit-tests] waiting for room: …`), and no matrix row tests it.
  - If `waitForRoom` writes to stderr by default instead, Task 4's only test ("fails on stderr lacking '1-minute load'") can already pass after Task 3, which gives a vacuous red.

  Fix: Task 2 names the default. Task 3 adds the writer option to `runGateUnderLock` and `runTestFile`, and passes the verb's log in `tests-changed.ts` and `push-gate.ts`. Add a matrix row for the `tests changed` waiting note.
- **The load check also reaches every landing, where a give-up reads as a failed gate (omission; Task 3) (plan edit).** `runPushGate` (`.bkit/core/engine/commands/ci/push-gate.ts:161-188`) calls `runGateUnderLock`. Two other paths call `runPushGate`:
  - `checkLanding` at `.bkit/core/engine/commands/land.ts:204`, which `pushToDev` runs from `branches.ts:1368`, `branches.ts:3215`, `roadmap.ts:495`, `workflows.ts:982` and `workflows.ts:2019`.
  - `gateMerged` at `workflows.ts:1731`.

  After Task 3, each landing gate waits for load, and at the end of the budget `runPushGate` returns 75. `land.ts:205-206` turns that into `EXIT.NO` with "landing {gate} failed (exit 75) — nothing pushed", and `workflows.ts:1732-1733` turns it into a failure reason. Both are FAIL verdicts, not NOT RUN, so they contradict the plan's own Outcome and the issue's "reports NOT RUN with the load reading". The plan's Context lists only `tests run`, `tests changed` and the pre-push hook as users of this runner. No Breaking Changes line, Edge Case, matrix row or task covers landing. Fix: name these call sites. Add an open question with two options: route a landing give-up as a wait (exit 81), or skip the check at landing by handing `BKIT_LOAD_CHECKED=1`. Add a task and a test for the answer.
- **Group 2 ends with the text-ceiling test red, and nothing in the plan makes it pass (group hand-off; Tasks 6-7) (plan edit).** Task 6 adds four `**If** exit 81 → end turn, re-run this block.` lines to `.bkit/core/workflows/bkit-build.md`. Task 7 lengthens clause `tests-changed-lock-wait` and the remediate gate line. `pnpm instructions:sync` copies the clause into four prompts (carriers at `.bkit/instructions.md:4672`). The text-ceiling test fails whenever the word total of `.bkit/core/workflows/*.md` or `.bkit/core/prompts/*.md` "differs from `scripts/gate/bkit-text-ceiling.json`". It runs in the unit tier and in `bkit:gate:changed` whenever a changed path is under those folders (`docs/testing.md:724`, `:726`). Only the owner can raise the ceiling, with `pnpm bkit:text:ceiling update --reason "<why>"`. The script refuses to run without a terminal, and no workflow, hook or agent may call it (`docs/testing.md:726`). No task, Gate item or open question names this raise, so Group 2's gate goes red and the build stops for an owner action nobody planned. Fix: name the owner's ceiling raise in `Open Questions & Assumptions` or `Breaking Changes & Naming Review`, so it is approved at Gate 1. Then add `pnpm bkit:text:ceiling check` to Task 7's `DONE WHEN`, with the owner's `update` as the named step before it.
- **`cli.md` cannot show the new meaning of exit 81, because no task edits the verb summaries it renders (missing prerequisite; Task 7) (plan edit).** Task 7 expects `.bkit/core/.bkit/cli.md` to be "regenerated by `pnpm bkit:generate` with exit 81 on `tests red` / `green`". `nounSection` in `.bkit/core/engine/tools/cli-doc.ts:37-43` renders only each verb's flags and `summary`, not `exitCodes`, and Task 5 changes only `exitCodes`. After regeneration, the summaries still describe 81 as the tests lock only:
  - `tests changed` (`cli.md:399`) and `tests run` (`cli.md:402`): "81 tests lock held (read from the lock status file, never from the exit code alone)".
  - `branches push` (`cli.md:91`): "81 tests lock held".
  - The hand-written exit table (`cli.md:25`): "a held tests lock is the exit 81 wait".

  Fix: Tasks 3-5 update the `summary` of `tests red`, `tests green`, `tests run`, `tests changed` and `branches push`, and Task 7 edits `cli.md:25`, so the regenerated CLI contract matches the code.

## OPTIONAL

- **Q2 overrides the issue's mechanism by default.** The issue asks in two places for "a project-configured wait-for-room command": its `What should happen` and its `Smallest fix` (`bkit.workflows.tests.waitForRoom`). Q2 recommends the engine's own `os.loadavg()` reading, with `Default if unanswered: the plan assumes A`. Setting aside the approach an issue asks for is the owner's call (`Decision order` step 1, scope change). Recommend `Default if unanswered: the plan stops at Gate 1 until you answer`. That costs nothing, because Q0 and Q1 already stop the plan at Gate 1.
- **"The gate wrapper" from the issue is dropped by assumption only.** The issue names "the gate wrapper" in `What should happen` and `Affected area`. Under Q5 A, a raw `pnpm bkit:gate:*` call outside the verbs stays unchecked, and only the fourth Assumption records that. Recommend one `Out of Scope` row for it, `Exempt` with a `docs/deferrals.jsonl` row or `pulled in` naming what needs it, so the owner sees the narrowing in the issue's own words.
- **Task 2's tests should not depend on `BKIT_LOAD_CHECKED` being unset.** Task 3 sets `BKIT_LOAD_CHECKED=1` in `vitest.setup.ts` for every worker. A Task 2 test that reads `process.env` without clearing the marker would take the skip path from Task 3 onward, and Task 3 names no fix for that. Have Task 2's tests clear the marker, or pass the environment explicitly, from the start.
- **Existing tests assert the exact wait budget.** `tests-lock.integration.test.ts:512` expects `LOCAL_STACK_LOCK_WAIT_S: "2"`, and the fake gate in `tests.test.ts:83` prints `wait=%s`. Task 3 hands the command "the remaining budget". State that a run that did not wait passes the budget unchanged, so rounding elapsed milliseconds never turns 2 into 1. Otherwise, name those tests in Task 3.
- **A smaller placement: one check inside `runToLog`.** `runToLog` (`junit.ts:42`) is the single spawn point for `runGateUnderLock`, `runTestFile` and the `bkit:lint:file` call in `red` (`tests.ts:3831`). A check there could write the give-up line into `log`, and into `env[LOCAL_STACK_LOCK_STATUS_FILE]` when that is set. This gives one check site instead of three and removes the missing-log CRITICAL by construction. `Decision order` step 5: fewest moving parts.
- **The plain `tests base` path is a missing edge case.** The local base run at `tests-base.ts:1006` stores `ran.cases` without `classifyLockOutcome`. A load give-up there becomes verdict `unknown` with the reason "no report from the base run" (`tests-base.ts:1048`), not a null verdict. Edge Cases cover only `--diagnose`. State the expected behaviour, or classify there too.
- **Two behaviours have no Derived Test Matrix row.** One is the once-a-minute waiting note (Process Sketch line 2), which no unit test asserts. The other is the second half of the Task 4 row ("under a limit far above the load the same call runs the gate"), for which Task 4's `TEST FIRST` names no test.
- **Integration tests with a clean environment get no marker.** `vitest.setup.ts` protects only spawns that inherit `process.env`. The two lock integration files read do inherit it (`tests-lock.integration.test.ts:66-67`, `branches-lock.integration.test.ts:53`). A spawn of a test verb with an environment built from scratch would wait on the machine's real load, locally and outside CI. Add to Task 3's `DONE WHEN` a search for such spawns.
- **Task 7's `package.json` line repeats work that already happens.** For every build code step, `steps finish` runs `bkit:generate` (`steps.ts:1851-1855`), so `bkit upgrade` seeds `bkit.workflows.maxLoadPerCore` at Group 1's finish. Task 7's `package.json` UPDATE and that part of its `DONE WHEN` are already met by then. This is harmless, but the line can go.
- **#822 is the tracker issue for the raw-runner deferral.** #822 (Route raw test-runner commands through the tests lock per host, open) tracks `724-host-hook-catches-raw-test-runners`. Name it in `Related Issues` and in that `Suggested Scope Expansion` row.

## OUT OF SCOPE

- Checking raw `pnpm bkit:gate:*` and raw runner calls through a host hook or the machine-lock template (#822, deferral `724-host-hook-catches-raw-test-runners`). These calls never reach the engine runners.
- Making the load-sensitive tests assert behaviour instead of wall-clock time, as the open `docs/failures.jsonl` rows propose. Holding back test starts under load lowers how often they fail, but it does not fix them.

## SUGGESTED SCOPE EXPANSION

- `machine-lock-test-lock-order-refusal-timing-flaky-under-machine-load` (OPEN), source `related-failures.md`: its remediation is "re-run when fewer builds contend". This plan makes runs through the verbs wait for that automatically. Keep it separate, and re-triage it once this ships.
- `machine-lock-jumped-run-keeps-front-order-flaky-under-machine-load` (OPEN), source `related-failures.md`: its remediation is "re-run the gate when the 1-minute load is below 10". This is the same overlap. Keep it separate, and re-triage it after ship.
- `vitest-child-deadline-past-clock-test-timing-flaky-under-machine-load` (OPEN), source `related-failures.md`: its remediation says the lasting fix "belongs with the machine-load work". Keep it separate, because its fix is a test-assertion change.
- `machine-lock-waiting-run-gave-up-before-holder-finished` (OPEN), source `related-failures.md`: a lock waiter gave up at load 16.5. Keep it separate.
- #822 (Route raw test-runner commands through the tests lock per host, open), source `plan-related-issues.md`: the same helpers bypass the verbs. Keep it deferred, as the plan's existing row recommends.
- #1217 (Guardrails parity test fails under machine load, open), source `plan-related-issues.md`: a test that fails under load in a gate this check now holds back. Keep it separate, as the plan recommends.
