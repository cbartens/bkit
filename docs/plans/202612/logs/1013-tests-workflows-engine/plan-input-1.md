## Session Prompt — this run's, newer than everything below

/bkit-plan #1013

## Issue description — oldest

From [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012), findings Q11, U8 and the debug part of E1. First wave of its order of work: move work from workflow prose into the engine (the `bkit` command line tool the workflows call).

Marks: **[checked]** = re-read after the auditor reported it; **[read]** = read by the auditor, not re-checked.

### Problem

After a test round, the model decides whether the tests passed and where the run goes next. The engine already holds everything needed to decide both.

- **Build: the verdict is a flag the orchestrator passes.** Whether the build's tests passed is the `--verdict` value the orchestrator (the model running the workflow) hands to `bkit steps finish`. `steps.ts:1245` cross-checks that value against the recorded test row for debug only. **[checked]**
- **Debug: the next step is matched by hand.** At `bkit-debug.md:425-462`, after every test round the model runs up to three commands and matches over the exit code, a printed word and five variables to choose between five destinations. **[read]**
- **Debug: progress is judged by a count.** `counters.ts:318-326` compares only how many tests fail. A fix that makes a file compile and so exposes three real failures reads as `worse`. A fix that passes test A and exposes test B reads as `stuck`. Both stop the run for the owner and recommend "Stop". The test rows already carry the names of the failing tests. **[read]**

### Outcome

After each test round, in build and in debug, one engine call reads the recorded `test-run` row and prints the verdict and the next step. The workflow follows what it printed.

### Success criteria

- For the build's test steps, `bkit steps finish` reads verdict, scope and failures from the `test-run` row of the same step and attempt, and refuses when the row is missing. The `--verdict` flag and the "Decide `TEST_VERDICT`" lines are gone.
- `bkit status route --workflow=debug --step=debug-run-tests` (or an equivalent verb) prints `next` plus the loop fields, and the hand-matched table at `bkit-debug.md:425-462` is deleted.
- Progress compares the sets of failing test names. When none of the first round's failures remains, the round counts as progress.
- `bkit-build.md` and `bkit-debug.md` are shorter than before the change.

### Constraints and non-goals

- No new check on test quality. Blocking a skipped, deleted or silenced test is hardening and comes after this issue.
- Apart from the progress rule, the run takes the same decisions as today; only who takes them changes.
- Stack-agnostic, and the same on every host.
- `.bkit/core/.bkit/workflows.md` is updated in the same change.

### Decisions already made

- Order: the owner wants test running inside the workflows clean before any test hardening is added.

### Open questions

- Is this one command shared with the fix-loop command of [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000), or a second one for debug?

### References

- [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000)
- [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002)
- [#905 — Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905)
- [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979)

**Audit provenance:** [#1012 — Project Goals audit: where bkit falls short, and what to change](https://github.com/cbartens/bkit/issues/1012).

###### bkit:blocked-by start
- #1000
###### bkit:blocked-by end

## Issue comment — posted 2026-11-17T11:36:32.000Z

Owner decisions for this issue, 2026-11-17 (v6.3 run):

- A fix round made progress when at least one test that failed in the previous round now passes. "A fixed, B exposed" counts as progress.
- The comparison is with the previous round, not with round one, and not "none of the first failures remains".
- The existing cap on rounds still ends a loop that goes in circles.
- Approved for the release notes: `bkit steps finish --verdict` is removed for build test steps.

## Issue comment — posted 2026-11-19T11:06:15.000Z

## Board priority changed from Low to Medium (owner decision, 2026-11-19)

The owner raised the priority on the v6.3 orchestrator's suggestion: in debug, progress is judged only by a count of failing tests, so a real improvement can read as worse and stop the run for the owner. The issue stays in v6.3.

## Issue comment — posted 2026-11-24T07:46:11.000Z

2026-11-24 · Tracker organisation

Filed [#1013 — Tests in workflows: engine reads the verdict and routes the round](https://github.com/cbartens/bkit/issues/1013) as a **Task** under [#750 — Area: Design, Plan, Build, Debug and Ship](https://github.com/cbartens/bkit/issues/750) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#1012](https://github.com/cbartens/bkit/issues/1012).

Former parent: [#1012](https://github.com/cbartens/bkit/issues/1012).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T22:39:44.000Z

2026-11-25 · Area filing review

Filed under Workflow engine, dispatch and resume [#753](https://github.com/cbartens/bkit/issues/753). The previous Area was [#750](https://github.com/cbartens/bkit/issues/750).

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- bkit-area-review-20261125-v2 -->

## Issue comment — posted 2026-12-01T02:08:20.000Z

2026-12-01 · Owner design decision: share one `bkit loops next` engine command built on `LOOPS` with [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) rather than adding a separate debug-only command. Recorded in `docs/decisions.jsonl` under `1013-debug-test-routing-shares-loops-next`.
