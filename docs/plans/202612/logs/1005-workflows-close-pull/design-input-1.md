## Session Prompt — this run's, newer than everything below

Background (from the session that started this one):
The owner approved preparing the v6.5 milestone while v6.4 finishes; the decision is recorded in the 17 December comment on #1146 (https://github.com/cbartens/bkit/issues/1146#issuecomment-7787557765). This session runs the bkit design workflow on #1005 — Workflows: close and pull-request steps print their route. It is on the v6.5 critical path: #910 and #1014 wait on it. Its six items may ship separately, so the design should decide how to split them into pull requests. v6.4 builds are running in parallel in `.worktrees/` (#1137, #1153, #1188), and #1137 also touches design/plan close steps, so read current `dev` and note where in-flight v6.4 work overlaps. Work in this shared checkout as the workflow says; do not push.

Task:
/bkit-design https://github.com/cbartens/bkit/issues/1005

## Issue description — oldest

### Narrative

#### Why

A check of the v6.2 close-out (2026-11-17) listed the steps with the most `**If**` / `**Else if**` / `**Else**` lines in each workflow file, and what one engine command would have to print for the prose to stop deciding. (The engine is the `bkit` command line tool the workflows call.) The start step and the ship merge gate have their own issues. This issue holds the rest: the steps that close a run or deal with its pull request.

Counts are for `dev` at `138a8e9e1`. The "goes" numbers are the reviewer's estimates.

### Tasks

#### What changes

1. **Debug Step 11, Close (57 condition lines).** One command prints how the run publishes (`pushMode`: `local`, `pr` or `dev`), whether it opens a pull request (`triggerPr`) and which CI check to wait for (CI: the automated checks GitHub runs on a commit), and waits with `runs gate --wait`. About 35 go.
2. **Debug Step 3, Run Tests (20).** One `bkit status route --next` reads the test verdict and the fix and soak counters and prints `next` (Step 4, 9 or 10, the loop question, soak, or failure) plus the `LOOP_*` values. About 15 go. Two smaller ones in the same file: `bkit counters progress` prints the recommendation the Loop Question now picks in prose (`bkit-debug.md:150-151`), and the `REPEAT_TESTS` line is always passed, with the engine printing `none` when there is nothing to repeat (`:598`).
3. **Ship Step 2, Verify PR (29).** One command, for example `bkit prs ensure --ship-entry`, finds or opens the pull request and prints `prNumber`, `state`, `opened` and the check verdict. Today the agent also writes JSON facts files by hand for the engine to read (`bkit-ship.md` around `:290`, `:704`, `:773`; finding G7 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)). About 18 go.
4. **Plan Step 8, Close (18) and design Step 12, Close (14).** One answers command applies the owner's answers, checks them and lands them on `origin/dev`. About 10 and 8 go. It also replaces the two guards added in the close-out (`bkit-plan.md:562`, `bkit-design.md:631`), which exist because `bkit status invocation` does not refuse a missing status file (`.bkit/core/engine/commands/workflow/status.ts:711-780`).
5. **Build Step 16 (37).** The second busiest part of `bkit-build.md`. The reviewers counted it but did not analyse it. Read it first and apply the same shape if it fits.
6. **Auto.** `bkit-auto.md:123` has no route for `bkit runs context` exits 3, 7, 8 and 9. The command prints a route, or the step gets one.

### Success Criteria

#### Done when

- Each command prints its route, with unit tests for every value.
- The prose that re-decided it is gone, and each step named above has fewer condition lines than at `138a8e9e1`.
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

Each numbered item can ship separately.

## Related

- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Engine writes the files agents now hand-craft with shell scripts](https://github.com/cbartens/bkit/issues/958): covers the hand-written facts files in item 3.
- [Owner Stop writes the full handover in debug, build and ship](https://github.com/cbartens/bkit/issues/913): touches the same closing paths.
- [Workflows: one start command for Step 1 of every workflow](https://github.com/cbartens/bkit/issues/1004) and [Ship: the merge gate prints the next step](https://github.com/cbartens/bkit/issues/1003): the two steps split out of this list.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

## Issue comment — posted 2026-11-24T07:45:45.000Z

2026-11-24 · Tracker organisation

Filed [#1005 — Workflows: close and pull-request steps print their route](https://github.com/cbartens/bkit/issues/1005) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: M.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:34.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-04T08:35:14.000Z

2026-12-04 · Moved from `next:build` to `next:design`.

The body says each numbered item can ship separately, so this is six changes, not one pull request. It also has no task blocks and no test matrix, and item 5 asks to read something first and apply it only if it fits. Splitting work across several pull requests is what `/bkit-design` is for: it writes the `Suggested Plans`. See `.bkit/trackers.md` § Issue shapes.

Item 3 may already be partly done. `prs probe --ship-entry --facts-file` already exists at `bkit-ship.md:296`. The counts in the body are from `138a8e9e1`.

## Grill decisions — the owner's answers in this run, the newest text

Settled = the human's answer; the design follows it and flags any departure for the human to confirm. Assumed = unconfirmed default; override only with a stated reason. Open = unknown; the design states how it resolves each.

### Settled

- Q1 How to split into pull requests: C) One plan — all six items' workflow edits in one plan and one pull request, so the workflow files do not diverge across parallel builds (owner: "one single plan: all workflow edits in one, otherwise we get divergence").
- Q6 Behaviour stays: A) Yes — refactor only; every existing route, pause, limit and safety check is kept verbatim; no route is added, removed or changed.
- Q7 Draft acceptance scenario: A) Yes — the draft becomes the design's starting point.

### Assumed, not confirmed

- Q2 Item 4 and #1137: A) Wait for #1137 — with one plan, the whole plan is blocked by #1137 (it rewrites the same plan/design Step 12 owner-answers sub-step) and builds on top of it after it lands — step 3: building on code that is about to change means doing the work twice.
- Q3 Does the new answers command push: A) Keep it — commit to local `dev` only, never push; the command replaces the prose without changing what it does — step 2: the push rule exists on purpose, and the local-landing work in #849 and #924 owns how pushing changes.
- Q4 Item 3, the hand-written facts files: A) Leave the MCP-fallback facts files as they are; item 3 only merges find-or-open and the check verdict into one command — step 3: the files exist only because the engine cannot reach MCP, and changing them is #1014's scope.
- Q5 Item 5, build Step 16: A) The design reads it and decides; if the shape does not fit, it records a deferral and suggests a follow-up issue — step 3: that is what the issue asks, and Step 16 has the most condition lines (40) of the six steps.

### Open

None.

### Draft Acceptance Scenario

> **DRAFT only:** reviewed in the design interview. Starting point for the design's Acceptance Scenario, not a fixed contract: the design may change any part, and records each change as a Decisions row.

#### Narrative

An orchestrator, whatever the model or host, reaches the close or pull-request step of debug, ship, plan, design, build or auto. It runs one engine command and follows the route that command prints, instead of reading dozens of `**If**` / `**Else**` lines and deciding for itself. The owner sees the same pauses, pushes and results as today; runs stop going wrong where the prose was misread.

#### Success Criteria

1. Each of the six named steps routes on a value printed by an engine command, and every printed value has a unit test.
2. Each named step has fewer condition lines than at `138a8e9e1`, held by a ceiling test in the workflow audits (the same kind of test the build Decision Pause already has in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`).
3. Every existing route, pause, limit and safety check stays; no step pushes where it does not push today.
4. `pnpm bkit:gate:static-unit-integration` is green and the mirrors are re-rendered.
5. The work is one plan, built after #1137 lands.

#### Key Edge Cases

- Resume: a run interrupted mid-close takes its route from the status log, not from what the agent remembers.
- No `gh`: the MCP fallback still works, and its facts files stay (Q4).
- Answers after close: when local `dev` lacks the run's status log, the answers command refuses, replacing the `test -f` guards (`bkit-plan.md:530`, `bkit-design.md:630`).
- Auto: `runs context` exits 3, 7, 8 and 9 each get a route.
- Build Step 16: if the shape does not fit, a deferral row and a suggested follow-up issue (Q5).
- In-flight overlap: #1137 rewrites plan/design Step 12 sub-step 8; #1188 adds lines to every workflow file and changes `workflows.ts` / `status.ts`; #1153 changes `status.ts` and `counters.ts`.

#### Process Sketch

- WHEN debug reaches close → THEN one command prints `pushMode`, `triggerPr` and the CI check, waits on it, and the agent follows what it prints.
- WHEN debug's tests finish → THEN `status route --next` prints the next step and the `LOOP_*` values.
- WHEN ship enters Verify PR → THEN one command finds or opens the pull request and prints `prNumber`, `state`, `opened` and the check verdict.
- WHEN the owner answers open questions after a design or plan close → THEN one answers command records, applies, checks and commits the answers on local `dev`, without pushing (Q3).
- WHEN auto's `runs context` exits non-zero → THEN a printed route says where the run goes.

## Session message — from the starting session, after the grill (facts, not owner answers)

Overlap facts from the v6.5 readiness check, checked against the issue bodies on 2026-12-17:

- #983 (Cloud: manual dispatch misreads the issue, early failures are silent), Task 3 and its success criteria, rewrite the `bkit runs context` exit routing in `bkit-auto.md` Step 1 (around lines 107-149, including the block at :123), and add `--issue` plus `issueId` output on exits 1, 7, 8, 9 and 80. That is the same block as item 6. #983 carries `next:build`.
- #1003 (Ship: the merge gate prints the next step) rewrites ship Steps 9 and 10 (`bkit-ship.md` 664-818), keeping `--facts-file` on `runs gate` (:708) and `prs merge --ship-retry` (:780). Those facts files are in Step 10, not in item 3's Step 2 (`:290`-`:297`, `prs probe --ship-entry --facts-file`). #1003 carries `next:build`.

Request: the design MUST state the build order against #983 and #1003 (and #1137), and which issue owns each shared block (auto Step 1 `runs context` routing; the ship facts-file fallback), and list each of those choices as an open question for the owner with a recommendation. It decides no ownership silently.
