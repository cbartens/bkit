Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Judged against `build-diff-4-1.md` (group start `257a3d809` to the working tree). The diff also carries group 5's test rewrites of the three TASK 5 `ledgers.test.ts` tests (commit `d63524b7c`); those belong to tasks 18-20 and were not judged here.
- Ran `.bkit/core/engine/commands/workflow/decisions.test.ts`, `counters.test.ts`, `ledgers.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` and `workflow-shape.test.ts` at HEAD: 5 files, 871 tests, all passed (load 3.43 before the run).
- TASK 13: the owner direction comes from `build-decision-1-4.md` (Q1 = B, design 1), which sets the direction and accepts no gap. Engine and prose: `open-decision.ts` skips the automatic loop `Stop` row in a live session; `counters.ts` `continuedByOwner` lets `grant` pass with `ask` false after an owner or manager `Try again` (build) or an `owner-answer` after `owner-pause` (debug, ship); build step 3, debug Loop Question step 2 and ship Merge Question step 1 route a live resume to the question and a headless resume to a stop; `workflows.md:1046` is updated; the `## Decisions Taken Without You` listing reads raw `decision-answer` rows with a `point` (`summary.ts:517`), so the automatic `Stop` stays listed. It is left off `Tasks` because of the two logged gaps. Debug and ship spot a resume over an automatic `Stop` from the prose alone: no engine fold backs it, unlike build.
- TASK 14: both `bkit-build.md` lines route a `decisions counts` exit 6 to fix-and-retry, and the `workflow-shape.test.ts` expectation was added (additive only).
- TASK 15: `earlierUsedUpPause` reads rows after the last build `workflow-started` row; a resume writes no `workflow-started` row (`workflows.ts:2626`), so the run boundary holds across resumes.
- TASK 16 and 17: `appendLedgerRows` refuses a decision row without `--invocation`, except for the engine-internal `decidedBy: "owner"` used by `decisions apply --by=owner --confirm`. The build Decision Pause accept, `bkit-plan-update` step 13, `bkit-debug-failure-remediate` step 11, and the plan, debug and build workflows that issue those invocations are updated. TASK 17 is left off `Tasks` because of the direct-chat gap. Side note, not a gap: the `docs/data-schema.md` `Ledger decided` sentence "refuses a decision row without `--invocation` and a supplied `by`" can be misread as one combined condition.
- Test-first audit (`build-tests-green-4-1.md`): `Enforced: true`, PASS, 0 gaps, 0 unproven; no `Taken over` or `Updated tests` section. The audit lists as already landed, with the tests step's reasons: TASK 13 `a resumed pause with nobody to ask stops again on its recorded Stop` (the headless Stop row already read back as the pause's answer; the test guards the headless half) and TASK 13 `an owner answer settles a pause whose automatic Stop stays listed` (`apply --by=owner` already appended a second row after the automatic Stop; the test pins that).
- `build-plan-tasks-4-log.md` ended FAIL on `bkit:text:ceiling`. Commit `047d2ee94` then raised both ceilings, and its message records the raise as the owner's ("Owner raise"). No decision file records that raise.
- No decision record accepts any gap logged below.

## Identified Gaps Log

Gaps: 3
TASK 13: the plan Edge Case row (`docs/plans/202612/1180-rules-one-decision-plan.md:80`, "A loop or used-up limit with `ask: false` whose question recommends `Stop`") still reads "stays resumable, as the owner's `Stop` answer would" and does not describe the owner-directed resume (a live-session resume asks the stopped question even with `ask` false; a headless resume stops again); the DONE WHEN requires both `.bkit/core/.bkit/workflows.md:1046` and this Edge Case to describe it, and only `workflows.md` changed — Fixable: true
TASK 13: `continuedByOwner` in `.bkit/core/engine/commands/workflow/counters.ts` adds a debug/ship branch (an `owner-answer` row after the last `owner-pause` and after the last `allowance-granted` row for the point) so `counters grant` accepts an owner answer at `debug.soak` / `ship.merge` with `ask` false, but no test covers it: `counters.test.ts` `grant gives the allowance for an owner answer at an ask:false pause` exercises only `build.verify`, and no test in the repo runs `counters grant` at an `ask: false` debug or ship point with `owner-pause` / `owner-answer` rows; the owner direction covers build, debug and ship — Fixable: true
TASK 17: the utility orchestrator (a direct chat outside any workflow, the owner deciding in it) is still listed as a `decision` writer (`.bkit/core/.bkit/jsonl.md:100`, `KIND_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts:452`) with `by.step` `manual` (`jsonl.md:172`), but `appendLedgerRows` now refuses every decision row without `--invocation`, and no shipped text tells a direct chat to issue `bkit status invocation --standalone=utility --name=...` first (which would also record `by.step` `utility:{name}`, not `manual`); a direct-chat owner decision is refused with no documented route — Fixable: true
