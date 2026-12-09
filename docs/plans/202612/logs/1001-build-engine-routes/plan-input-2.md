## Session Prompt — this run's, newer than everything below

Refresh the landed canonical plan for [Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001). Apply the December 9 requirement to the assumptions, routing, test matrix and verification instructions. When the applicable verification commit is missing, rerun that group or whole-build verification and route from its fresh result.

Planning only, with local workflow commits. Stop before landing.

## Issue description — oldest

### Narrative

#### Why

The Decision Pause (the place where a build stops and asks the owner what to do with open review findings) is the busiest part of `bkit-build.md`: 76 `**If**` / `**Else if**` / `**Else**` lines on `dev` at `138a8e9e1`. A check of the v6.2 close-out (2026-11-17) found four things wrong with it:

1. **The table that says where each answer leads exists three times.** `bkit-build.md:326-336` (Decision Pause step 7), `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts:215-251`, and `.bkit/core/.bkit/workflows.md:1005`.
2. **Tasks are ticked twice.** Commit `138a8e9e1` added a `tasks tick` call in step 6 (`:305-318`) and left the older one in step 7 (`:332`).
3. **Two rules for "this pause is settled" disagree.** `.bkit/core/engine/commands/workflow/summary.ts:437-438` against `open-decision.ts:159-180`.
4. **The skip rule trusts a value the orchestrator writes itself.** The rule from [Workflows: skip re-running checks when answers change nothing](https://github.com/cbartens/bkit/issues/957) skips a re-check when the decision file's `Source changed` header says no. The orchestrator (the agent running the workflow) writes that header. The engine does not check it (finding E1 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Tasks

#### What changes

- A new engine command, for example `bkit decisions route --file=<decision file>`. It applies the grant, ticks the accepted tasks using the file's own `From` and `Group` values, does the challenge-round bookkeeping, and prints `route` plus the next step and sub-step from `DECISION_ROUTES`.
- The engine works out `Source changed` itself when it composes the question, from the diff scan it already has, instead of taking it from `--header`.
- One shared "is this pause settled" function in `open-decision.ts`, used by `summary.ts` too.
- Deleted: Decision Pause steps 6-7 (`bkit-build.md:262-336`), the prose route table, the copy at `workflows.md:1005`, and the second tick.
- Debug's Loop Question writes its question text in prose from `counters progress` (`bkit-debug.md:129-189`). Build uses `bkit decisions compose --loop` for the same job. Debug switches to that command.

### Success Criteria

#### Done when

- Unit tests cover every route in `DECISION_ROUTES` through the new command, and a case where the header says "no source change" but the diff says otherwise (the engine's own reading wins).
- `DECISION_ROUTES` is the only copy of the route table.
- The Decision Pause section has fewer condition lines than at `138a8e9e1` (76).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Related

- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910).

Line numbers are for `dev` at `138a8e9e1`.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

### Owner decision on the planned behavior

9 December 2026, v6.4 prep: the owner agreed to the planned build behavior. After a decision or resume, the engine chooses the next step from the recorded answer, actual code changes and unfinished tasks. Accepted tasks are marked once. Continuing with a promised fix still open sends the build to finish that fix first. This answer covers the acceptance scenario. The plan tracks breaking changes and assumptions separately.

The owner also approved removing `--source-changed` from `bkit decisions counts` when `bkit decisions route` lands. Update the bundled callers in the same change. The engine reads Git to determine whether the source changed.

The owner approved this change to the reviewed plan: when a resumed build cannot find the commit for its last applicable verification, rerun that verification automatically and use its fresh result before continuing. For a group check, rerun that group’s check. For a whole-build check, rerun the whole-build check. The saved `Source changed` answer cannot establish that the current code was verified. Update the plan’s fallback assumption, affected task and test expectations before build.

## Issue comment — posted 2026-11-17T00:06:44.000Z

**Two more cases for the route command to cover.** They come from [Build: no path for a later task to change an earlier planned test](https://github.com/cbartens/bkit/issues/978), landed on local `dev` as `be6ead57c`.

Background: a takeover group is a task group the engine adds to the plan when a code change contradicts a test owned by an earlier, ticked task. `bkit tasks takeover --pending` prints the takeover group whose tests are not recorded yet.

1. **"Continue" after a whole-feature pause can skip a takeover group.** A whole-feature fix round (Step 10) adds a takeover group and then makes no progress, so the build pauses. If the owner answers "continue", the route in `bkit-build.md` (Decision Pause, `DECISION_ROUTE` = `continue` and `From: holistic`) goes to Step 11 and the group stays open. Wanted: when a takeover group is pending, the route goes to Step 7 first.
2. **A gate re-run on resume skips the group's code.** A run resumed at a pause that only asks to re-run a red whole-feature gate (`status resume` prints `gateRerun` = true, `rerunFrom` = `holistic`) records the takeover group's tests and then goes to Step 10 sub-step 5, the gate only. Wanted: when a takeover group is pending, the resume goes to Step 7.

Both are rare and neither loses work silently: the group stays open in the plan and the summary lists it. They are parked here because the fix is one more branch in the same route table this issue moves into the engine, and adding it to the workflow prose now would be one more condition there.

## Issue comment — posted 2026-11-24T07:45:29.000Z

2026-11-24 · Tracker organisation

Filed [#1001 — Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:25.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-01T14:30:51.000Z

Reviewed implementation plan landed on local `dev` (commit `e1fcacc4a`, unpushed while `v6.3` builds):

- **Plan:** `docs/plans/202612/1001-build-engine-routes-plan.md` (1 group, 5 tasks, 19 tests, 25.2 KB)
- **Checks:** `plan-check --existence=refuse --ledger-rows` (`0` problems, `0` existence findings), Prettier pass, Vale (`0` errors / `0` warnings / `0` suggestions), `ledger-integrity.test.ts` (`31/31` pass), independent xhigh re-review (`rev-1001-2`) `PASS` (`0 CRITICAL`, `0 HIGH`, `0 MEDIUM`, `2` non-blocking `LOW`, verified against post-`#1002` `dev`).
- **Open questions:** `0` — ready for `/bkit-build` once `v6.4` build starts.
- **Builder note (non-blocking LOW 2 from `rev-1001-2`):** Task 4 already lists `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`; when sweeping it, also check lines `666-675` (`the Resume rule reads gateRerun and rerunFrom from status resume`), which assert Step 8 sub-step 8 and Step 10 sub-step 5 in **Resume → Gate rerun**.

## Issue comment — posted 2026-12-04T08:35:34.000Z

2026-12-04 · Removed `next:build`; `bkit:plan` stays.

A `next:*` label never sits next to a workflow label (`.agents/rules.md` § Tracker next labels). A finished phase keeps its own label until the next workflow starts, and `/bkit-build` swaps in `bkit:build` when it begins.

The plan is ready to build: `docs/plans/202612/1001-build-engine-routes-plan.md` has 5 tasks, 19 tests and no open questions. Its three owner confirmation boxes are still unticked.

## Issue comment — posted 2026-12-09T00:22:39.000Z

9 December planning review. The current plan passes the structural check, but its missing-commit fallback still trusts saved `Source changed`. The updated issue requires an automatic rerun of the applicable group or whole-build verification. Refresh the assumption, affected tasks, routing, test matrix and verification instructions before building. The board shows In review.
