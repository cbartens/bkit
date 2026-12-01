Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 2 deferral(s) from this run remain open

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/related-deferrals.md`, `docs/plans/202612/logs/1000-build-one-engine/related-failures.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 12 | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-review-1.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-review-2.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1000-build-one-engine/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/related-deferrals.md`, `docs/plans/202612/logs/1000-build-one-engine/related-failures.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-review-1.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-review-2.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A check of the v6.2 close-out (2026-11-17) counted the `**If**` / `**Else if**` / `**Else**` lines in `bkit-build.md`: 278 at v6.1.1, 321 at the review commit `716f8f762`, 342 on `dev` at `138a8e9e1`. Commit `f5aa56aad` alone added 13. Each of those 13 reads a value the engine (the `bkit` command line tool the workflow calls) had already worked out, and decides on it a second time in prose.

The build has three fix loops (a fix loop: run a check, and when it fails, have an agent fix the code and run the check again): the task-group loop (Step 8), the whole-feature loop (Step 10) and the test loop (Steps 9 and 12). The engine already describes all three in one table, `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`. The workflow file still writes each loop out by hand. Step 10 grew from 16 to 27 condition lines and is now a third hand-written copy of the same loop (finding G4 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Success Criteria

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** Step 8 (`verify`), Step 10 (`holistic`), or Step 12 (`tests`) finishes its check and gate rows and runs `bkit loops next --loop=verify|holistic|tests [--group=N]` **→ THEN** the engine reads `status.jsonl`, the latest report header, and the loop's frozen allowance, prints `next` (`continue`, `fix`, `pause`, or `failure`) alongside `maxExceeded`, `attempt`, `gateVerdict`, `repeatLine`, `gateCommand`, and any pause fields, and the workflow follows `next` (passing `--max-exceeded` on **Failure Path** when `maxExceeded` = `true`) without re-checking verdicts, counts, or limits in prose.
- **WHEN** `bkit loops next` returns `next: fix` on `verify` or `holistic` **→ THEN** both loops enter Step 9 (`Plan Gaps Remediate`), pass the engine-printed `repeatLine`, `gateCommand`, and `scope` to `@bkit-build-plan-gaps-remediate` (or restore loosened tests first when `loosened` != `none`), finish the fix row, and call `bkit loops next` again to route either `continue` (back to Step 8 for `verify` or Step 7 for `holistic`) or `pause` when explicit `Fixed: 0` is recorded or no source file changed.
- **WHEN** `bkit loops next` returns `next: pause` on any of the three loops **→ THEN** it prints `pauseQuestion` (`VERIFY_GAPS` or `TESTS_LOOP`), `pauseStep`, `pausePoint`, `pauseLoop` (clearing `PAUSE_LOOP` when `null`), `pauseMax`, `pauseAttempt`, and `sourceChanged`, and **Decision Pause** uses those printed values directly.
- **IF** a build run stops mid-loop and resumes at Step 8, Step 9 (`verify` or `holistic` retry), Step 10 (including an open holistic `gateRerun` pause or a completed `Gate rerun` gate row), Step 12, Step 13, or Step 14 **→ THEN** `status resume`, `openDecision`, and `bkit loops next` restore `attempt`, `gateVerdict` (`SKIPPED` when no gate row ran for that attempt), `loosened`, `repeatLine`, and `gateCommand` (returning `next: continue` after a green post-decision `Gate rerun`) from persisted state without workflow file-existence checks, dead prose overrides, or duplicate `counters derive` / `status route` read-backs.
- **IF** a `tests run` or `branches push` block in `bkit-build.md` exits 81 because the tests lock is held **→ THEN** the single `exit 81 → end turn, re-run block` rule in the header `**Commands:**` bullet governs the retry, with no per-step duplicate lines in `bkit-build.md` or duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a two-group plan where Group 1 passes, Group 2 passes verification, and Step 10's holistic check finds one fixable cross-group integration gap while `build-holistic-gate` fails on `src/router.test.ts` (`routes retry round`). After the session disconnects during a `Try again` Decision Pause and resumes, the developer re-runs `/bkit-build`.

**Steps:**

1. Step 10 sub-steps 1-6 run `@bkit-build-plan-verify` (holistic, attempt 1) and `build-holistic-gate` (attempt 1, `FAIL`), then sub-step 7 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System prints `next: fix`, `maxExceeded: false`, `attempt: 1`, `gateVerdict: FAIL`, `scope: "fixable only"`, `repeatLine: ""` (first failure of `routes retry round`), and `gateCommand: "Holistic gate: \"/repo/node_modules/.bin/bkit\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix ..."`, routing straight to Step 9 with `LOOP` = `holistic`.
2. Step 9 invokes `@bkit-build-plan-gaps-remediate` with `Mode: Holistic` and the printed `gateCommand` and `scope`, commits `build-plan-gaps-remediate-holistic` attempt 1 (`Fixed: 0`, no source edits), and runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System detects zero source diff and `Fixed: 0`, and prints `next: pause`, `pauseQuestion: VERIFY_GAPS`, `pauseStep: 10`, `pausePoint: build.holistic`, `pauseLoop: holistic`, `pauseMax: 2`, `pauseAttempt: 1` (completed holistic fix count), `sourceChanged: false`.
3. The owner answers `Try again` (`DECISION_ROUTE = retry`), the session interrupts after `build-decision` commits, and the next `/bkit-build` resumes → `status resume` places the run at Step 9 (`step: build-plan-gaps-remediate-holistic`), Step 9 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"`, receives `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `repeatLine: "Repeat tests: routes retry round"`, and `gateCommand` without reading files or calling `status route --step=build-holistic-gate`, fixes the integration bug, and routes `continue` → Step 7 → Step 10 → `next: continue` → Step 11.

**Outcome:** Step 10's duplicate remediation sub-steps (7-12), its two `HOLISTIC_ATTEMPT` resume checks, both `GATE_VERDICT` resume read-backs, Step 8's eight-way prose route, and the five per-step `exit 81` lines are gone from `bkit-build.md`; Steps 8, 9, and 10 each sit well below their `138a8e9e1` condition counts (`< 26`, `< 19`, and `< 27` occurrences and `< 26`, `< 14`, and `< 24` condition lines); and every mid-loop resume state is decided by `bkit loops next`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Last task group passes `build-plan-verify` so Step 8 skips `build-group-gate` (no gate row for attempt `K`) | `bkit loops next --loop=verify --group=N` sees no `build-group-gate` `step-done` row for attempt `K`, emits `gateVerdict: SKIPPED`, `gateCommand: ""`, and `next: continue`. |
| Resume into Step 9 (`verify` or `holistic`) after a `build-decision` `route: retry` row when the paused attempt wrote no gate row vs a red gate row | `bkit loops next` inspects active-run rows in chronological order, detects `build-decision` `route: retry` after the check/fix row, returns `next: fix`, `attempt: K`, `gateVerdict: SKIPPED` when no gate row exists for attempt `K` or `PASS` / `FAIL` when one exists, and builds `gateCommand` (with resolved `--bkit`) only when `gateVerdict` = `FAIL`. |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` recorded under attempt `K` after a `build-decision` `route: verify \| holistic \| retry` row whose non-loop items are all settled via `Accept` / `Accept (assumed)`) | `bkit loops next` sees the settled decision before the re-run gate row, returns `next: continue` when the re-run gate `PASS`es (replacing the dead prose `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides), and routes purely on the red gate against the loop's round allowance when the re-run gate `FAIL`s. |
| Resume into an open holistic red-gate pause (`gateRerun: true`, `rerunFrom: holistic`) | `openDecision` parses `Holistic attempt` from the decision file header into `holisticAttempt`, so `Open decision` step 1 holds `HOLISTIC_ATTEMPT` before jumping to Step 10 sub-step 5 without a Step 10 `counters derive` check. |
| Resume in the `tests` loop after `build-decision` `route: retry` (at Step 13) or after `build-failure-diagnose` (at Step 14) | `bkit loops next --loop=tests` returns `next: fix`, `attempt: K`, `gateVerdict: FAIL`, and `repeatLine` from `build-run-tests` `test-run` rows, so neither Step 13 nor Step 14 calls `counters derive` or re-reads `repeatTests`. |
| Step 9 `verify` round where `build-plan-verify` header sets `Loosened` != `none` | `bkit loops next --loop=verify --group=N` returns `next: fix` with `loosened` set to the header value; Step 9 runs its `@bkit-build-plan-tests` restore sub-step and re-runs Step 8 without invoking `@bkit-build-plan-gaps-remediate`. |
| Post-fix Step 9 round (`build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic`, including a second fix after `route: retry`) makes zero source edits or records explicit `Fixed: 0` | `bkit loops next` sees the completed fix row chronologically after any prior retry decision, reads `Fixed` from `artifacts[0]` (treating an absent `Fixed:` header as non-zero for forward compatibility with `#1067`) and checks source diff since that fix step, returning `next: pause` (`pauseStep: 9` for `verify`, `pauseStep: 10` for `holistic`, `pauseAttempt` equal to the completed round count, `pauseLoop` set when `gateVerdict` = `FAIL`, `sourceChanged: false` or `true`). |
| Holistic `CONCERNS` verdict with `failures: 0` (group-count concern only) and `gateVerdict` != `FAIL` | `bkit loops next --loop=holistic` treats the round as clean and returns `next: continue` (Step 11), whereas `verify` `CONCERNS` with `K < max` returns `next: fix` and at `K = max` returns `next: pause`. |
| Limit, fixability, and headless parity across `verify`, `holistic`, and `tests` | On `verify`, `K > max` or (`K = max` with `verifyVerdict = PASS` + red gate) returns `next: pause` (`pauseLoop: "verify"`) when `ask` is effective and `next: failure` (`maxExceeded: true`) when `ask` is `false` or headless, whereas `verifyVerdict = CONCERNS \| FAIL` at `K = max` or `FAIL` with `Fixable: false` at `K < max` returns `next: pause` (`pauseLoop: null` when `ask` is `false` / headless or `K < max`) so `decisions apply --by=headless` settles open gaps; on `holistic`, `fixCount + 1 > max` returns `pause` (`ask` effective, `pauseLoop: "holistic"`, `pauseAttempt: fixCount`) or `failure` (`maxExceeded: true`), `gateVerdict != FAIL` + `Fixable: false` returns `pause` (`pauseLoop: null`), and `gateVerdict = FAIL` within `fixCount + 1 <= max` returns `fix`; on `tests`, `K >= max` returns `pause` (`ask` effective) or `failure` (`maxExceeded: true`), and `stuck` / `worse` trend at `K < max` returns `pause` even when `ask` is `false`. |
| Invalid flags or unreadable state (`--loop`, `--group`, missing `--outbox` on red gate, missing/malformed `status.jsonl`, or missing check row) | `bkit loops next` exits 2 (`EXIT.USAGE`) on unknown `--loop`, missing `--group` on `verify`, unexpected `--group` on `holistic` / `tests`, or missing `--outbox` when `gateVerdict = FAIL`; exits 3 (`EXIT_NO_STATUS`) when `status.jsonl` is missing or malformed; and exits 4 (`EXIT_NO_OWN_ROW`) when the active run or required check row is absent. |
| Pre-`#907` and post-`#907` `status.jsonl` compatibility | `bkit loops next` reads `test-run` `failedTests` directly and emits `repeatTests` and `repeatLine` with zero `strategy`, `nextStrategy`, or `finalSpent` fields, tolerating historical `strategy` properties on `step-done` rows. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Landing order with strategy-label removal:** Should this change stay compatible with the current integration branch so it can merge either before or after the separate change that removes retry strategy labels?
  - A) Stay compatible with the current integration branch — the new loop command omits all strategy labels, while the build workflow keeps the existing strategy read on fix steps until the label-removal change merges
  - B) Require the label-removal change to merge first — the build workflow drops strategy reads at the same time, blocking this build until that pull request lands
  - Recommended: A) Stay compatible with the current integration branch — both pull requests can build and merge in either order without changing the new loop command's contract
  - Default if unanswered: the plan assumes A
- **Assumption:** Step 9 (`Plan Gaps Remediate`) executes both task-group gap remediation (`--loop=verify`, writing `build-plan-gaps-remediate`) and whole-feature gap remediation (`--loop=holistic`, writing `build-plan-gaps-remediate-holistic`) once Step 10's duplicate sub-steps 7-12 are deleted, keeping both `status.jsonl` row step names intact. → If `build-plan-gaps-remediate-holistic` were renamed to `build-plan-gaps-remediate`, `run-facts.ts`, `summary.ts`, `step-table.ts` (`resumeAt: "build-plan-tasks"`), and `build.holistic` attempt counting would conflate per-group and whole-feature fix rounds.
- **Assumption:** `bkit loops next` distinguishes post-check routing, mid-loop `retry` / post-diagnose resume, and post-fix progress routing from persisted `status.jsonl` rows and committed report headers (`Fixable`, `Loosened`, `Fixed`) without requiring workflow-held memory. → If a step called `bkit loops next` before `bkit steps finish` recorded the round's `step-done` row, `loops next` would read the previous attempt's row instead of the just-finished attempt.
- **Assumption:** In `bkit-build.md`, the five per-step `- **If** exit 81 → end turn, re-run this block.` lines (Steps 8, 10, 12, 15, and 16) are deleted because header `**Commands:**` (`:36`) already states `exit 81 → end turn, re-run block`, while Step 16 sub-step 6 (`**If** exit 80 **or** 81 → **CI wait turn-loop** → re-run this block.`) stays because `runs dispatch` exit 81 runs the `runs wait` + `runs handoff` poll loop rather than a bare block re-run. → If Step 16 sub-step 6 dropped `**CI wait turn-loop**`, a blocked `runs dispatch` sleep would re-run `dispatch` without recording a `runs handoff` poll.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1000
```

Or, to address the reasons first: `/bkit-plan #1000`
