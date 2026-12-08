## Session Prompt — this run's, newer than everything below

/bkit-plan #927

Context:
- Follow all 5 owner decisions from 2026-11-12 in the issue body (engine runs the older-commit check reusing `bkit tests base` / `tests-base.ts`; test-writer / reproduce agent names the commit; only failed assertion counts as proof, never load failure; never break code on purpose; covers build + debug).
- Settle the 5 remaining technical details cleanly with concrete, single-recommended defaults grounded in `tests.ts`, `tests-base.ts`, `bkit-build-plan-tests.md`, `bkit-debug-failure-reproduce.md`, and `bkit-build.md` / `bkit-debug.md` (check whether v6.3 `tests red` interacts and keep interfaces clean).
- Keep the plan cohesive (1–2 groups).

## Issue description — oldest

### Problem

A planned test that already passes before its code is written is never shown to be able to fail. Today it ends up in one of two places, and neither proves anything:

- **The test writer explains why it passes.** `@bkit-build-plan-tests` logs `PASSES — TASK N: {file} {name}: {reason}`, and `bkit tests red` records the test as `passed-accepted`. `bkit tests green` then lists it under "Already landed" with no gap and no question. That rests only on the writer's word that the code already exists.
- **The test passes with no explanation.** `bkit tests red` records it as `vacuous`. `bkit tests green` lists it as unproven, and Step 15 asks the owner once to `Accept` or `Stop` (an `Accept` writes a `TEST EXCEPTION`). The owner has no evidence either way: a test that would catch the bug and a hollow test that can never fail look the same.

Debug has the same gap. When `@bkit-debug-failure-reproduce` writes a reproducing test and it passes, the agent deletes the test and reports `Reproduced: NO`. One common reason it passes is that the bug is already fixed on `dev`, and the run never says so.

### Outcome

When a planned or reproducing test passes on the current code, and there is an older commit from before the code it checks existed, the engine runs that test against that older commit:

- **It fails there** → the test is proven: it catches the missing behaviour. Build records it as proven red, not `passed-accepted` or unproven. Debug reports the bug as already fixed in that commit, not as "not reproduced".
- **It passes there too** → the test proves nothing. It stays unproven, and the Step 15 question (or the debug report) says the older-commit check found no failure, so the owner answers knowing that.

### Success criteria

- A `PASSES` line can name the commit that brought in the code the test checks, and the engine runs the test file (copied from the branch) in a throwaway checkout of that commit's parent.
- A test that fails on an assertion there is recorded as proven red, and `bkit tests green` no longer lists it as `passed-accepted` or unproven.
- A test that only fails to load there (the module it imports did not exist yet) does not count as proof: it stays `passed-accepted` / unproven, the way `red` and `red-not-loaded` are told apart today.
- A test that still passes there stays unproven, and the Step 15 `UNPROVEN` item says the older-commit check ran and found no failure.
- Debug's reproduce step reports an already-fixed bug with the fixing commit, instead of `Reproduced: NO`.

### Constraints and non-goals

- **The engine records the red, not an agent.** `@bkit-build-plan-tests` is told "Red is the engine's … record no red of your own" (`.claude/agents/bkit-build-plan-tests.md` § Contract). An orchestrator or agent running the test on old code and writing down the result would be a red `bkit tests green` never sees, so it must be an engine run that writes a status row.
- **Choosing the commit is the agent's job; running the test is the engine's.** The test writer (and debug's reproduce agent) already work out why a test passes, so they name the commit. The engine only checks out and runs.
- **Reuse `bkit tests base`.** `.bkit/core/engine/commands/workflow/tests-base.ts` already makes a throwaway checkout of an older commit, installs dependencies (`worktreeInstall`, `worktreeCopy`) and re-runs only chosen test files. The new check should reuse that, not build a second checkout path.
- **Non-goal: breaking code on purpose.** A test that guards behaviour that has always existed has no older commit to run against. The only way to prove it would be to break the code temporarily and watch the test fail. That is out of scope: those tests stay owner questions at Step 15. The build workflow's "NEVER undo code to force a red" (`.bkit/core/workflows/bkit-build.md` § Decision Pause, Fix now) is about the branch, not a throwaway checkout, but the two read the same, and this issue does not change that rule.
- Never changes the branch's own code or tests.

### Decisions already made

- The engine runs the older-commit check, not the orchestrator through workflow prose (owner, 2026-11-12).
- The test writer / reproduce agent names the commit; the engine runs it (owner, 2026-11-12).
- Only a failed assertion counts as proof; a load failure does not (owner, 2026-11-12).
- Breaking code on purpose is left out (owner, 2026-11-12).
- It covers build and debug, and any other workflow where it helps (owner, 2026-11-12). Design, plan and ship have no step that writes a test first, so nothing applies there. In build, the `Fix now` tasks from a Decision Pause and challenge tasks already go through Step 7's `bkit tests red`, so the build change covers them too.

### Open questions

- How the agent names the commit: a suffix on the `PASSES` line (e.g. `— landed in {sha}`) or a separate log line. Does the engine check that the commit is an ancestor of the branch and touches a file the task names?
- Should the engine try to find the commit itself (e.g. the last commit touching the files the `PASSES` reason names) when the agent names none, or only run when one is named?
- Where the check runs in build: inside `bkit tests red` when it reads a `PASSES` line, or as a separate verb before Step 15's `bkit tests green`.
- Debug: `@bkit-debug-failure-reproduce` runs its own tests today and the engine records no red there. Does this change bring debug's reproduce under an engine-recorded run, or only add the older-commit check to what the agent reports?
- New status-row state name for a test proven on an older commit, and how it shows in the `build-tests-green-*.md` report.

### References

- #796 — Build: test-writer subagent runs before the code subagent, and engine proves each red (https://github.com/cbartens/bkit/issues/796)
- #926 — Build: code step refused for a planned test the plan no longer names (https://github.com/cbartens/bkit/issues/926)
- #891 — Build: gate stuck on tests already red on dev, owner accept ignored (https://github.com/cbartens/bkit/issues/891)
- `.bkit/workflows.md` § Test-first
- `.bkit/core/workflows/bkit-build.md` § Step 15 — Summary
- `.claude/agents/bkit-build-plan-tests.md` § Contract
- `.claude/agents/bkit-debug-failure-reproduce.md` § Process
- `.bkit/core/engine/commands/workflow/tests.ts`
- `.bkit/core/engine/commands/workflow/tests-base.ts`

**Audit provenance:** [#843 — Friction triage](https://github.com/cbartens/bkit/issues/843).

## Issue comment — posted 2026-11-24T07:41:30.000Z

2026-11-24 · Tracker organisation

Filed [#927 — Build and debug: prove a passing planned test red on older code](https://github.com/cbartens/bkit/issues/927) as a **Task** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.4](https://github.com/cbartens/bkit/milestone/20).

The original finding retains its audit provenance in both directions. [#843](https://github.com/cbartens/bkit/issues/843).

Former parent: [#843](https://github.com/cbartens/bkit/issues/843).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:37:18.000Z

2026-11-25 · Area filing review

Filed under Independent review, quality gates and regression checks [#1082](https://github.com/cbartens/bkit/issues/1082). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->
