Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- plan-apply-review CONCERNS

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-input-2.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-v1-draft.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/related-deferrals.md`, `docs/plans/202612/logs/1001-build-engine-routes/related-failures.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-related-issues.md` |
| plan-review | CONCERNS | 6 | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-review-1.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-review-2.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-scope-check.md` |
| plan-apply-review | CONCERNS | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-v2-reviewed.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-update-check.md` |

## Resolved Findings

None

## Reassessed Findings

- plan-review CONCERNS, remaining findings assessed by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1001-build-engine-routes/plan-input-2.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-v1-draft.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1001-build-engine-routes/related-deferrals.md`, `docs/plans/202612/logs/1001-build-engine-routes/related-failures.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-review-1.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-review-2.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-scope-check.md` |
| plan-apply-review | CONCERNS | 1 | `docs/plans/202612/logs/1001-build-engine-routes/plan-v2-reviewed.md`, `docs/plans/202612/logs/1001-build-engine-routes/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a `/bkit-build` run settles or resumes a Decision Pause, or when `/bkit-debug` reaches its Loop Question, the `bkit decisions` CLI computes source-change state, allowance grants, single-pass task ticks, challenge-round state, loop questions, and the exact next workflow step and sub-step from engine state instead of workflow prose. Answering `"continue"` or resuming a red holistic gate when a takeover group is pending sends the build to Step 7 first so no takeover task is skipped.

### Success Criteria

- Unit tests cover every route in `DECISION_ROUTES` through the new command, and a case where the header says "no source change" but the diff says otherwise (the engine's own reading wins).
- `DECISION_ROUTES` is the only copy of the route table.
- The Decision Pause section has fewer condition lines than at `138a8e9e1` (76).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.
- `"continue"` after a holistic pause and a gate re-run on resume (`gateRerun` = `true`, `rerunFrom` = `holistic`) both route to Step 7 first when a takeover group is pending, and `/bkit-debug`'s Loop Question composes `Q1` through `bkit decisions counts --loop`.

### Process Sketch

- **WHEN** `/bkit-build` writes a `From: verify` or `From: holistic` decision file and runs `bkit decisions counts --decision=<file>` **→ THEN** the engine computes `sourceChanged` itself from the git diff since the active run's latest applicable verification commit (rejecting `--source-changed`); unknown evidence omits that optional counts field, and `bkit decisions skip`, `bkit decisions route`, and `bkit steps finish --step=build-decision --field=route=continue` let a live source diff override any file header claiming `Source changed: false`.
- **WHEN** the applicable group or whole-build verification commit is missing on decision or resume, including an open mixed pause with unanswered findings **→ THEN** `status resume.verificationRecovery` is consumed before any old-pause question or answer application, unfinished fixes/takeovers run first, full applicable verification runs from sub-step 1 and its fresh result determines the next route or question; old unanswered findings remain recorded.
- **WHEN** the owner (or `--by=headless`) settles a Decision Pause and `/bkit-build` runs `bkit decisions route --file=<file>` **→ THEN** the engine validates that the pause is settled, evaluates pre-answer `gateRerun` on `Try again` retries, applies `counters grant` when the loop limit is used up, ticks accepted tasks once on `continue` using the file's `From` and `Group`, updates `challengeRound` / `challengeDone`, and prints `route` plus the target `step`, `number`, and `subStep` from `DECISION_ROUTES`.
- **IF** a holistic fix round added a takeover group whose task is still unticked (`hasOpenTakeover` = `true`, even after `build-tests-red` recorded its red tests) before a holistic pause routes `"continue"` or `"holistic"`, or before a run re-runs a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic` via `status resume`, `bkit decisions route --rerun`, or settled `retry`) **→ THEN** the engine routes to Step 7 (`build-plan-tasks`, sub-step 1) first instead of skipping straight to Step 11, Step 10 sub-step 1, or Step 10 sub-step 5.
- **WHEN** `bkit workflows summary` evaluates whether a `verify` or `holistic` Decision Pause settles earlier `FAIL` rows **→ THEN** it calls the shared `settledPause` helper in `open-decision.ts`, refusing all-`Accept` pauses with missing `Source changed`, `Gate: FAIL`, `workflow: "ship"` `rejected` items, 0 gap items, or non-`Decide` loop answers while still settling `verify` `Fix now` pauses once their `fixTask` is verified.
- **WHEN** `/bkit-debug` enters **Loop Question** for `fix` or `soak` and runs `bkit decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}` **→ THEN** the engine returns `askNow: false` when `attempt <= max` and progress is not `stuck` or `worse`, and renders the strategy-free `## Progress` and `**Q1 — Fix|Soak:**` prompt lines (`A) Stop`, `B) Try again — one more attempt runs`) in `show` when `stuck`, `worse`, or strictly over the soak limit (`attempt > max`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a 1-group feature. Group 1's `build-plan-verify` (attempt 1) passes, then Step 10's holistic fix round (`build-plan-gaps-remediate-holistic`) contradicts a Group 1 planned test so `steps finish` appends takeover Group 2 (`TASK 2`, unticked, tests not recorded red yet) and commits only plan/log updates (`Fixed: 0`, no source file changed since `build-plan-verify-holistic`), pausing at `build-decision-1-1.md` (`From: holistic`, `Q1` gap item).

**Steps:**

1. Decision Pause step 2 runs `bkit decisions counts --decision="docs/plans/202612/logs/feat/build-decision-1-1.md"` (with no `--source-changed` flag) → System diffs working tree and `HEAD` against `build-plan-verify-holistic`'s `parentSha`, records `sourceChanged: false` on `decision-counts`, and validates the file via `bkit decisions check`.
2. Owner answers `A` (`Accept`) to `Q1`, and Decision Pause step 6 records the answer via `bkit decisions apply --by=owner` and runs `bkit decisions route --file="docs/plans/202612/logs/feat/build-decision-1-1.md"` → System ticks accepted holistic tasks once (`tickDecisionTasks` without `group`), detects takeover Group 2 still unticked via `hasOpenTakeover`, resolves `DECISION_ROUTES` with `openTakeover: true`, and emits `route: "continue"`, `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false`.
3. Decision Pause records `steps finish --step=build-decision --field=route=continue` and jumps directly to Step 7 sub-step 1 → System briefs Group 2, writes `TASK 2`'s test, records its red, implements `TASK 2`'s code, verifies Group 2 in Step 8, re-runs Step 10 cleanly, and advances to Step 11 (`Build Challenge`).

**Outcome:** `bkit-build.md` executes zero prose routing branches or duplicate `tasks tick` calls, `DECISION_ROUTES` owns the step mapping, and takeover Group 2 is built and verified before Step 11 runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Decision file header (including old-layout header) claims `Source changed: false`, while git diff since the active run's latest verify row changed a tracked or non-ignored (`--exclude-standard`) untracked source file | `sourceChangedSinceVerify` returns `true`; `decisions counts` records `sourceChanged: true`, and `skipProblem`, `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue` (`continueCheck`) refuse `continue` so the build re-runs `verify` or `holistic` instead. |
| The last applicable group or whole-build verification row has no commit, or its commit cannot be resolved, while a saved header or counts row says `Source changed: false` | Automatically rerun the affected group's verification from its first sub-step or whole-build verification from its first sub-step before continuing. Use the fresh result; a new failure follows the existing failure or fix route, and no accepted task is ticked or allowance granted solely to perform this verification. An unticked takeover task is built first. |
| Caller passes retired `--source-changed` flag to `bkit decisions counts` | CLI rejects `--source-changed` as an unknown flag with exit 2 (`EXIT.USAGE`), and `open-decision.ts` error text no longer mentions `--source-changed`. |
| `bkit decisions route` is called on an `OPEN` (unsettled) pause without `--rerun`, or on a file failing `pauseProblem` | Refuses with exit 6 (`EXIT_BAD_DECISION`), writes no grant or plan tick, and prints `problem`. |
| `From: challenge` pause has all listed `Fixable: false` items answered `Accept`, while `challenge merge` also wrote an open `Fixable: true` `**Round:**` task for the active challenge round | `bkit decisions route` inspects `header.Plan` scoped to the active `build-challenge` round (parsing comma-separated `**Round:** 1, 2` round lists per `challenge.ts:504`), sees the unticked `**Round:**` task, sets `route: "fix"` (`step: "build-plan-tasks"`, `number: 7`, `subStep: 1`), and advances `challengeRound` (or sets `challengeDone: true` at `challengeMax`), while preserving `challengeRound` / `challengeDone` unchanged on non-challenge pauses. |
| Used-up `verify`, `holistic`, or `tests` loop reaches `bkit decisions route` twice before a new round runs | First call appends one `allowance-granted` row (`granted: true`); second call sees `value < limit.max` (`below-limit`), appends nothing (`granted: false`), and ticks no already-ticked task twice (`ticked: []`). |
| Holistic pause with an unticked takeover task (`hasOpenTakeover` = `true`, before or after `build-tests-red`) routes `continue` or `holistic`, or resumes / retries a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic`) | `bkit status resume` emits `step: "build-plan-tasks"`, `number: 7`, and `bkit decisions route` (both settled and `--rerun`) emits `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false` so Step 7 builds and verifies the unticked takeover group before Step 10 or Step 11 continues. |
| Settled in-session `Try again` (`retry`) or `--rerun` on a gate-only `From: verify` or `From: holistic` pause vs a mixed pause with undecided gap items at `decision-counts` | `gateRerunAtCounts` evaluates pre-answer `gateRerun` at the latest `decision-counts` row (before `decision-answer` rows): gate-only `verify` emits Step 8 sub-step 8 (`pendingTakeovers: true` when `pendingTakeoverGroup` has unrecorded red tests) and Decision Pause sets `VERIFY_VERDICT` = `PASS`; gate-only `holistic` (with `openTakeover: false`) emits Step 10 sub-step 5 and Decision Pause sets `HOLISTIC_VERDICT` = `PASS`; mixed pauses route to Step 9 or Step 10 sub-step 9. |
| Pause in `bkit workflows summary` is missing `Source changed`, carries `Gate: FAIL`, has 0 gap items, has a `workflow: "ship"` `rejected: true` item, has `Q1` loop answered `Try again`, or is a `verify` `Fix now` pause with `Source changed: true` | `settledPause` (`answersOf = undefined`) returns `null` for 0-gap pauses and for all-`Accept` pauses missing `Source changed`, carrying `Gate: FAIL`, holding `rejected` items, or lacking `Q1` `Decide`, while returning `{ kind: "fix-now" }` for `verify` `Fix now` pauses so `summary.ts` still settles them once every `fixTask` is verified. |
| `/bkit-debug` runs `bkit decisions counts --loop=fix` or `--loop=soak` when `trend` is `closing` (including `attempt === max`) vs `stuck` / `worse` vs `attempt > max` | Returns `askNow: false` (no owner stop) whenever `attempt <= max` and `trend` is not `stuck` or `worse`; returns `askNow: true` and strategy-free `show` lines with `["Stop", "Try again"]` (`B) Try again — one more attempt runs` and `Default if unanswered: the run waits for you`), starting-soak wording on `soak` attempt 1, and used-up-limit wording strictly when `attempt > max`. |
| A mixed open pause still has unanswered gap items when its applicable verification commit is missing | Recover before question display through `status resume.verificationRecovery`, without gate-only `--rerun` or manufactured answers. Preserve the old pause, use full verification's fresh result for the next route or question, and preserve that precedence after interruption. |
| `sourceChangedSinceVerify` returns unknown after an earlier counts row recorded `false` | Omit the optional `sourceChanged` property from the latest row; never serialize false/null/string-null or inherit the earlier false value. Live evidence still blocks continuation. |
| Debug `--attempt` or `--max` is empty, zero, negative or non-integer | Reject with exit 2 before status writes. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Because commit `724848c61` (`#958`) renamed Build's `bkit decisions compose` command to `bkit decisions counts`, `/bkit-debug`'s Loop Question switches to `bkit decisions counts --loop=fix|soak` rather than re-introducing a parallel `compose` verb. → If an external caller or downstream spec literally invokes `bkit decisions compose`, the CLI will reject `compose` as an unknown verb instead of aliasing it to `counts`.
- **Assumption:** `bkit decisions counts`, `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue` (`continueCheck`) measure `Source changed` for `From: verify` (scoped to `Group` from `decisionHeader`) and `From: holistic` via `sourceChangedSinceVerify` in `open-decision.ts`, diffing from the `parentSha` of the active run's latest `build-plan-verify` or `build-plan-verify-holistic` `step-done` row across `SOURCE_PATHS` (everything outside `docs/plans`, `docs/*.jsonl`, and `.bkit/*.jsonl`, plus non-ignored untracked source files via `git ls-files --others --exclude-standard`) and returning unknown (`null`) when no applicable verify row or valid commit exists. Unknown evidence omits the optional `sourceChanged` field in the latest counts row and never inherits an older false value. On decision or resume, the `verificationRecovery` signal takes precedence over open-pause question branches without changing old answers. Unknown verification state blocks `continueCheck`, `decisions skip`, and accepted-pause continuation; routing automatically selects full group verification (Step 8 sub-step 1, preserving `Group`) or full whole-build verification (Step 10 sub-step 1). Unticked takeover tasks run in Step 7 first. Only the newly recorded verification result can authorize continuation, and missing history never falls back to a saved header or counts row. → If a missing verification commit were treated as verified, an unchecked working tree could continue on an obsolete saved answer. If a manual commit edited source files before `build-plan-verify` started, those edits were already part of the verified diff and rightly read `sourceChanged: false`; any non-ignored source edit committed or left in the working tree after `build-plan-verify` started reads `sourceChanged: true`.
- **Assumption:** `bkit decisions route` applies `counters grant`, ticks accepted tasks on `continue` via cycle-free `tickDecisionTasks` in `open-decision.ts`, computes `challengeRound` / `challengeDone`, and prints `route`, `step`, `number`, `subStep`, and `pendingTakeovers`, while `bkit steps finish --workflow=build --step=build-decision` remains the step-commit and tracker-comment boundary immediately after it. → If `bkit decisions route` folded `steps finish` inside itself, `status-holes.ts`'s `steps finish --step=build-decision` parser and `--comment-body` MCP fallback routing in `bkit-build.md` would break.
- **Assumption:** For `/bkit-debug`'s `--loop=fix` and `--loop=soak` modes in `bkit decisions counts`, `show` omits any `Strategy:` line even if `#1001` lands before `#907`. → If `#907` lands before `#1001`, only Build's `pauseDisplay` / `loopRow.progress` lines in `decisions.ts` touch nearby code, and Debug's loop output already matches `#907`'s label-free contract.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1001
```

Or, to address the reasons first: `/bkit-plan #1001`
