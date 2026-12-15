## Session Prompt — this run's, newer than everything below

/bkit-plan #1000 publish=false

Stale-plan refresh against dev (69774bb5c) for issue #1000 (Build: one engine command decides each fix-loop round).
Read tmp/manage-1094/1000-plan-current.md for the full list of landed contract changes that broke the previous plan (baseSha 83e58cddf), and reconcile every finding in the refreshed plan.
Preserve Q1=A (compatible with the parallel build-step-number work landing in either order), enforce .bkit/core/.bkit/authoring.md and negative/dense workflow wording in bkit-build.md, aim for 1-2 task groups within plan caps, and leave the 3 Gate 1 human confirmation boxes unticked [ ] for the owner to re-confirm.

## Issue description — oldest

### Narrative

#### Why

A check of the v6.2 close-out (2026-11-17) counted the `**If**` / `**Else if**` / `**Else**` lines in `bkit-build.md`: 278 at v6.1.1, 321 at the review commit `716f8f762`, 342 on `dev` at `138a8e9e1`. Commit `f5aa56aad` alone added 13. Each of those 13 reads a value the engine (the `bkit` command line tool the workflow calls) had already worked out, and decides on it a second time in prose.

The build has three fix loops (a fix loop: run a check, and when it fails, have an agent fix the code and run the check again): the task-group loop (Step 8), the whole-feature loop (Step 10) and the test loop (Steps 9 and 12). The engine already describes all three in one table, `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`. The workflow file still writes each loop out by hand. Step 10 grew from 16 to 27 condition lines and is now a third hand-written copy of the same loop (finding G4 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Tasks

#### What changes

- A new engine command, for example `bkit loops next --loop=verify|holistic|tests [--group=N]`, built on the existing `LOOPS` table. It prints:
  - `next`: `fix`, `pause`, `continue` or `failure`
  - the pause question, when `next` is `pause`
  - `attempt` and `gateVerdict`, also on a resume
  - `repeatLine` (the line that tells the fix agent which tests keep failing) and `gateCommand` (the check to run next)
- Steps 8, 9, 10 and 12 share one written-out shape: run, finish, `loops next`, follow `next`.
- Deleted from `bkit-build.md`:
  - Step 10's sub-steps 7-12, which mirror Step 8
  - Step 8 sub-step 11's eight-way route (`:796-813`)
  - the two places that read `GATE_VERDICT` back on a resume (Step 9 `:845-850`, Step 10 `:974-986`)
  - the two `HOLISTIC_ATTEMPT` resume checks inside Step 10 (`:939`, `:979`)
  - the "exit 81 means end the turn and re-run" rule repeated in each exit list; it stays once, in the header Commands bullet (`:36`), and the copy at `.bkit/core/.bkit/workflows.md:259` goes

### Success Criteria

#### Done when

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Risk

A resume in the middle of a loop. That is where the hand-written copies differ today, so the tests have to pin it before the prose is deleted.

## Related

- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907): once the labels go, `finalSpent` and `nextStrategy` can be deleted, along with the stale comment at `.bkit/core/engine/ledgers/status.ts:520-524` and the line at `.bkit/core/.bkit/workflows.md:1081`.
- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910).

Line numbers are for `dev` at `138a8e9e1`.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

## Issue comment — posted 2026-11-24T07:45:27.000Z

2026-11-24 · Tracker organisation

Filed [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:24.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-01T14:12:02.000Z

Landed the reviewed `/bkit-plan` for [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) locally on `dev` at `55d62ab0a` (unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/1000-build-one-engine-plan.md` (1 cohesive group / 4 tasks / 20 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-1000-3`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM, 0 LOW; aligned with `#1102` and `#1002`); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Question `Q1`:** Recommended Option A (`bkit loops next` carries zero strategy fields while `bkit-build.md` stays compatible with live `dev` so `#907` and `#1000` can merge in either order) is the default — please confirm at Gate 1 before `/bkit-build #1000`.

## Issue comment — posted 2026-12-13T09:08:00.000Z

Size changed from S to M on the board (13 December 2026). The reviewed plan (`docs/plans/202612/1000-build-one-engine-plan.md`) adds a new engine command, `bkit loops next`, with 20 tests. It also rewrites the fix loops in Steps 8, 9, 10 and 12 of `bkit-build.md`. Under the Size Scale in `docs/templates/bkit-audit-issues.md` that is at least "few files in one package", which is M.
