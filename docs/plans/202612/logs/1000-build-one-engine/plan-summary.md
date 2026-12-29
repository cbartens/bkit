Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 1 deferral(s) from this run remain open

## Decisions Taken Without You

- `1000-loops-next-unifies-build-fix-loops`. Decided by step 5.
- `1000-step-9-shared-verify-and-holistic-remediation`. Decided by step 5.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-input-2.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/related-deferrals.md`, `docs/plans/202612/logs/1000-build-one-engine/related-failures.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 11 | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-review-1.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-review-2.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1000-build-one-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1000-build-one-engine/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1000-build-one-engine/plan-input-2.md` |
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

- **WHEN** Step 8 (`verify`), Step 10 (`holistic`), or Step 12 (`tests`) finishes its check and gate rows and runs `bkit loops next --loop=verify|holistic|tests [--group=N]` **→ THEN** the engine reads `status.jsonl`, the committed artifact header, and the loop's frozen allowance, prints `next` (`continue`, `fix`, `pause`, or `failure`) alongside `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatLine`, `gateCommand`, and pause fields, and the workflow follows `next` without re-checking verdicts, counts, or limits in prose.
- **WHEN** `bkit loops next` returns `next: fix` on `verify` or `holistic` **→ THEN** both loops enter Step 9 (`Plan Gaps Remediate`), pass the engine-printed `repeatLine`, `gateCommand`, and `scope` (keeping `--who="{HELPER_WHO}"` under configured fallback) to `@bkit-build-plan-gaps-remediate` (or restore loosened tests first when `loosened` != `none`), finish the fix row, and call `bkit loops next` again to route either `continue` (Step 8 for `verify` or Step 7 for `holistic`) or `pause` when explicit `Fixed: 0` is recorded or neither source files nor the run's plan file changed.
- **WHEN** `bkit loops next` returns `next: pause` on any of the three loops (including any exhausted allowance, regardless of `ask` or headless mode) **→ THEN** it prints `pauseQuestion` (`VERIFY_GAPS` or `TESTS_LOOP`), `pauseStep` (derived from `WORKFLOW_STEPS.build`), `pausePoint`, `pauseLoop` (cleared when `null`), `pauseMax`, and `pauseAttempt`, and **Decision Pause** uses those printed values directly.
- **IF** a build run stops mid-loop and resumes at Step 8, Step 9 (`verify` or `holistic` `retry`), Step 10 (including an open holistic `gateRerun` pause or a completed `Gate rerun` gate row), Step 12, Step 13, or Step 14 (including after `build-failure-diagnose` or after a sensitive-file `route: fix` decision on `build-run-tests`) **→ THEN** `status resume`, `openDecision`, `decisions route`, and `bkit loops next` restore `attempt`, `gateVerdict` (`SKIPPED` when no gate row ran for that attempt), `loosened`, `repeatLine`, and `gateCommand` from persisted state without workflow file-existence probes, dead `Gate rerun` verdict overrides, or duplicate `counters derive` / `status route` read-backs.
- **IF** a `tests run`, `tests red`, `tests green`, or `branches push` block in `bkit-build.md` exits 81 because the tests lock is held or machine 1-minute load exceeds its limit **→ THEN** the single `exit 81 → end turn, re-run block` rule in header `**Commands:**` governs the retry, with no per-step duplicate lines in `bkit-build.md` and no duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a two-group plan where Group 1 passes, Group 2 passes verification, and Step 10's holistic check finds one fixable cross-group integration gap while `build-holistic-gate` fails on `src/router.test.ts` (`routes retry round`). After the session disconnects during a `Try again` Decision Pause and resumes, the developer re-runs `/bkit-build`.

**Steps:**

1. Step 10 sub-steps 1-5 run `@bkit-build-plan-verify` (holistic, attempt 1) and `build-holistic-gate` (attempt 1, `FAIL`), then sub-step 6 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System prints `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `scope: "fixable only"`, `repeatLine: ""` (first failure of `routes retry round`), and `gateCommand: "Holistic gate: \"/repo/node_modules/.bin/bkit\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix ..."`, routing straight to Step 9 with `LOOP` = `holistic`.
2. Step 9 invokes `@bkit-build-plan-gaps-remediate` with `Mode: Holistic` and the printed `gateCommand` and `scope`, commits `build-plan-gaps-remediate-holistic` attempt 1 (`Fixed: 0`, neither source nor plan edited), and runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System detects zero source/plan diff and `Fixed: 0`, and prints `next: pause`, `pauseQuestion: VERIFY_GAPS`, `pauseStep: 10`, `pausePoint: build.holistic`, `pauseLoop: holistic`, `pauseMax: 2`, `pauseAttempt: 1` (completed holistic fix count).
3. The owner answers `Try again` (`decisions route` returns `route: retry`, `step: build-plan-gaps-remediate-holistic`, `number: 9`, `subStep: 1`), the session interrupts after `build-decision` commits, and the next `/bkit-build` resumes → `status resume` places the run at Step 9 (`step: build-plan-gaps-remediate-holistic`), Step 9 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"`, receives `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `repeatLine: "Repeat tests: routes retry round"`, and `gateCommand` without reading files or calling `status route --step=build-holistic-gate`, fixes the integration bug, and routes `continue` → Step 7 → Step 10 → `next: continue` → Step 11.

**Outcome:** Step 10's duplicate holistic remediation sub-steps (8-11), its two `HOLISTIC_ATTEMPT` resume checks, both `GATE_VERDICT` resume read-backs, Step 8's eight-way prose route, the dead `Gate rerun` verdict overrides in Decision Pause step 6, and all nine per-step `exit 81` lines are gone from `bkit-build.md`; Steps 8, 9, and 10 sit well below their `138a8e9e1` condition counts (`< 26`, `< 19`, and `< 27` occurrences and `< 26`, `< 14`, and `< 24` condition lines); and every check, post-fix, and mid-loop resume state is decided by `bkit loops next`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Last task group passes `build-plan-verify` so Step 8 skips `build-group-gate` (no gate row for attempt `K`) | `bkit loops next --loop=verify --group=N` sees no `build-group-gate` `step-done` row for attempt `K`, emits `gateVerdict: SKIPPED`, `gateCommand: ""`, and `next: continue`. |
| Rebased `build-group-start` row whose raw `parentSha` is no longer on `HEAD` | `bkit loops next --loop=verify --group=N` resolves `groupBase` through `resolveGroupStartSha` (matching `status.ts`) before formatting `gateCommand`, so `--changed-since=<sha>` always points at an ancestor of `HEAD`. |
| Post-fix `verify` or `holistic` round edits only the run's plan file (`docs/plans/{YYYYMM}/{FID}-plan.md`) with `Fixed != 0`, vs editing neither source nor plan, vs recording explicit `Fixed: 0` | `bkit loops next` checks `SOURCE_PATHS` first and falls back to the run's plan file (`runPlanPath`); a plan-only edit with `Fixed != 0` (including an absent `Fixed:` header for `#1067` compatibility) returns `next: continue`, whereas neither changing or explicit `Fixed: 0` returns `next: pause` (`pauseStep: 9` for `verify`, `10` for `holistic`, `pauseAttempt` = completed rounds, `pauseLoop` set when `gateVerdict = FAIL`). |
| Exhausted allowances on `verify`, `holistic`, or `tests` under both `ask: true` and `ask: false` (default) / headless mode | Under `#1180`, every exhausted allowance returns `next: pause` (`pauseLoop: "verify" \| "holistic" \| "tests"`, `pauseQuestion: "VERIFY_GAPS" \| "TESTS_LOOP"`) so **Decision Pause** asks when `ask` is `true` in a session or takes the recommendation via `bkit decisions apply --by=headless` when `ask` is `false` or headless; `bkit loops next` never routes an exhausted limit to `next: failure`. |
| Unrecognized or malformed check verdict on `build-plan-verify`, `build-plan-verify-holistic`, or `build-run-tests` | `bkit loops next` returns `next: failure` (preserving the workflow's `**Else** → **Failure Path**` branch on unexpected check verdicts across all three loops). |
| Resume into Step 9 (`verify` or `holistic`) after `build-decision` `route: retry` when the paused attempt wrote no gate row vs a red gate row | `bkit loops next` inspects active-run rows chronologically, detects `build-decision` `route: retry` after the check/fix row, returns `next: fix`, `attempt: K`, `gateVerdict: SKIPPED` (when no gate row exists for attempt `K`) or `PASS` / `FAIL`, and builds `--bkit`-resolved `gateCommand` only when `gateVerdict = FAIL`. |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` recorded under attempt `K` after either a resumed `decisions route --rerun` `decision-answer` with `by: "rerun", q: 1` before `build-decision` `route: verify \| holistic` or an in-session `build-decision` `route: retry` whose `gateRerunAtCounts` is `true`) | `bkit loops next` matches `summary.ts` (`gateRerunPause`) across both paths (catching resumed mixed holistic pauses whose gap items settled after `decision-counts` as well as in-session `Try again` reruns), returns `next: continue` when the re-run gate `PASS`es (replacing the dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides in Decision Pause step 6), and routes purely on the red gate against the loop's round allowance when the re-run gate `FAIL`s. |
| Resume into an open holistic red-gate pause (`gateRerun: true`, `rerunFrom: holistic`) | `openDecision` parses `Holistic attempt` from the decision file header into `holisticAttempt`, so `Open decision` step 1 holds `HOLISTIC_ATTEMPT` before jumping to Step 10 sub-step 4 without a Step 10 `counters derive` check. |
| Resume in the `tests` loop after `build-decision` `route: retry` (Step 13), after `build-decision` `route: fix` on `build-run-tests` (Step 14 sensitive-file `Fix now`, `#1155`), or after `build-failure-diagnose` (Step 14) | `bkit loops next --loop=tests` returns `next: fix`, `attempt: K`, `gateVerdict: FAIL`, and `repeatLine` from `build-run-tests` `test-run` rows across all three resume shapes, so neither Step 13 nor Step 14 calls `counters derive` or re-reads `repeatTests`. |
| Step 9 `verify` round where `build-plan-verify` header sets `Loosened != none` | `bkit loops next --loop=verify --group=N` returns `next: fix` with `loosened` set to the header value; Step 9 runs its `@bkit-build-plan-tests` restore sub-step and re-runs Step 8 without invoking `@bkit-build-plan-gaps-remediate`. |
| Holistic `CONCERNS` verdict with `failures: 0` (group-count concern only) and `gateVerdict != FAIL` | `bkit loops next --loop=holistic` treats the round as clean and returns `next: continue` (Step 11), whereas `verify` `CONCERNS` with `K < max` returns `next: fix` and at `K = max` returns `next: pause`. |
| Invalid flags or unreadable state (`--workflow`, `--loop`, debug loop names `fix`/`soak` on `--workflow=build`, missing `--group` on `verify`, unexpected `--group` on `holistic`/`tests`, missing `--outbox` on a red gate, missing/malformed `status.jsonl`, or missing check row) | `bkit loops next` exits 2 (`EXIT.USAGE`) on unknown `--workflow`, unknown or non-build `--loop` (`fix`, `soak`), missing `--group` on `verify`, unexpected `--group` on `holistic` / `tests`, or missing `--outbox` when `gateVerdict = FAIL`; exits 3 (`EXIT_NO_STATUS`) when `status.jsonl` is missing or malformed; and exits 4 (`EXIT_NO_OWN_ROW`) when the active run or required check row is absent. |
| Pre-`#907` and post-`#907` `status.jsonl` compatibility (`Q1=A`) | `bkit loops next` reads `test-run` `failedTests` directly and emits `repeatTests` and `repeatLine` with zero `strategy`, `nextStrategy`, `lastStrategy`, or `finalSpent` fields, tolerating historical `strategy` properties on `step-done` rows. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Landing order with strategy-label removal:** Should this change stay compatible with the current integration branch so it can merge either before or after the separate change that removes retry strategy labels? → Resolved by the owner at Gate 1.
  - A) Stay compatible with the current integration branch — the new loop command omits all retry strategy labels, while the build workflow keeps the existing minimal strategy read on fix steps until the label-removal change merges
  - B) Require the label-removal change to merge first — the build workflow drops strategy reads at the same time, blocking this build until that pull request lands
  - Recommended: A) Stay compatible with the current integration branch — step 5 (`Decision order`): both pull requests can build and merge in either order without changing the new loop command's contract (`bkit loops next`)
  - Default if unanswered: the plan assumes A
- **Assumption:** Step 9 (`Plan Gaps Remediate`) executes both task-group gap remediation (`--loop=verify`, writing `build-plan-gaps-remediate`) and whole-feature gap remediation (`--loop=holistic`, writing `build-plan-gaps-remediate-holistic`) once Step 10's duplicate sub-steps 8-11 are deleted, keeping both `status.jsonl` row step names intact and updating `decisions route` in `decisions.ts` to emit `number: 9, subStep: 1` for `build-plan-gaps-remediate-holistic`. → If `build-plan-gaps-remediate-holistic` were renamed or `decisions route` kept `subStep = 8`, `summary.ts`, `step-table.ts`, `decisions route` jumps, and `build.holistic` attempt counting would break.
- **Assumption:** Under `#1180`, every exhausted `verify`, `holistic`, or `tests` allowance in `/bkit-build` routes to **Decision Pause** (`next: pause`) regardless of `ask` or headless mode, while `next: failure` is returned only when a check row carries an unrecognized verdict. → If `bkit loops next` routed exhausted limits to `next: failure`, it would regress `#1180` and fail `counter-prose-audit.test.ts` (`build exhausted limits take their recommendation without asking`).
- **Assumption:** `bkit loops next` infers post-check routing, mid-loop `retry` / sensitive-file `fix` / post-diagnose resume, post-`Gate rerun`, and post-fix progress routing from persisted `status.jsonl` rows and committed report headers (`Fixable`, `Loosened`, `Fixed`) without requiring workflow-held memory. → If a workflow step called `bkit loops next` before `bkit steps finish` recorded the round's `step-done` row, `loops next` would read the previous attempt's row instead of the just-finished attempt.
- **Assumption:** In `bkit-build.md`, all nine repeated `- **If** exit 81 → end turn, re-run this block.` lines (Steps 7, 8, 9, 10, 12, 15, and 16, covering `tests run`, `tests red`, `tests green`, and `branches push`) are deleted because header `**Commands:**` (`:36`) already states `exit 81 → end turn, re-run block`, `tests green` routes `exit 0 or 1` / `Else` instead of `exit >= 2` so `81` is never shadowed, and Step 16 sub-step 6 (`**If** exit 80 **or** 81 → **CI wait turn-loop** → re-run this block.`) stays because `runs dispatch` exit 81 runs the `runs wait` + `runs handoff` poll loop rather than a bare block re-run. → If Step 16 sub-step 6 dropped `**CI wait turn-loop**`, a blocked `runs dispatch` sleep would re-run `dispatch` without recording a `runs handoff` poll; if `tests green` kept `exit >= 2 → Failure Path` without an explicit `exit 81` arm, an exit-81 load wait could be misrouted to **Failure Path**.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1000
```

Or, to address the reasons first: `/bkit-plan #1000`
