Verdict: FAIL
Failures: 4
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` (all 16 planned tests across Tasks 4–6 recorded `red` and `passed`; no `Taken over`, `Updated tests`, or `Already landed` entries).
- Plan currency (`build-plan-current.md`): `Verdict: PASS`, `Affected: 0`.
- Build tasks log (`build-plan-tasks-2-log.md`): `Verdict: FAIL`, with `BLOCKED — TASK 5` on `.bkit/core/engine/commands/workflow/run-facts.test.ts` (TS2322 on `uncheckedHigh` and `unsettledCrit`).
- Verification runs executed under 1-minute load < 10:
  - Static (`pnpm exec tsc --noEmit`): 0 errors.
  - Static (`pnpm exec tsc -p tsconfig.test.json`): failed with 2 TS2322 errors in `.bkit/core/engine/commands/workflow/run-facts.test.ts:2442` and `:2466` (missing required `Step` properties `status`, `parentSha`, `artifacts` on `StatusEvent` objects of type `"step-done"`).
  - Static (`pnpm bkit:lint:file` on all 20 changed Group 2 TS source/test files): 0 warnings, 0 errors.
  - Unit (`pnpm exec vitest run` naming all 9 `DONE WHEN` test files): 9/9 files passed, 1301/1301 tests passed (`steps.test.ts` 298, `challenge.test.ts` 84, `summary-findings.test.ts` 9, `summary.test.ts` 112, `run-facts.test.ts` 85, `decisions.test.ts` 200, `status.test.ts` 123, `cli-doc.test.ts` 7, `workflow-shape.test.ts` 383).
- Minor non-blocking cleanup notes for Task 4 (`steps.ts`): `steps.ts:1697` passes `[bkit-steps]` inside `ctx.log(...)` (which already prepends `[bkit-steps]`), and `steps.ts:1671` collects `priorIds` across all `build-challenge` rows without filtering `r.round < roundNum` (unlike `challenge.ts:790`).
- Four unresolved gaps across Tasks 4, 5, and 6 (3 `Fixable: true`, 1 `Fixable: false`) are logged below; no task in Group 2 is satisfied on attempt 1.

## Identified Gaps Log

TASK 4: `.bkit/core/engine/commands/workflow/challenge.ts` (`challenge merge`, `resolveAcceptedFindings`) — three integration bugs: (1) `needsValidation` counts all `d.status === "needs-validation"` including `d.overBudget` findings (`challenge.ts:875,910`), so once the per-round check budget (`maxPerGroup`) is spent a re-run routes `validate` a second time (triggering Failure Path) instead of building over-budget unsettled findings (D29); (2) `deriveFindingStatuses` is called without `staleIds` while `checkStaleEvidence` runs only afterward for `widened` (`challenge.ts:860-895`), so round-1 checks whose `evidence.files` were touched stay bound in round 2 instead of resetting to `needs-validation`; (3) `resolveAcceptedFindings` looks only for a non-existent `Attempt:` header (`challenge.ts:183-185`) instead of resolving the pause attempt from the `build-challenge` row preceding that decision file's `decision-counts` row in `activeRunRows`, so renumbered ids resolve against the latest attempt instead of the pause attempt (D8) — Fixable: true
TASK 5: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS` — logged `BLOCKED` in `build-plan-tasks-2-log.md`: `pnpm exec tsc -p tsconfig.test.json` fails with TS2322 at lines 2442 and 2466 (`uncheckedHigh` and `unsettledCrit` are typed as `StatusEvent` with `type: "step-done"` without required `Step` fields `status`, `parentSha`, `artifacts`); requires updating the recorded planned test (which code-remediation steps may not edit) — Fixable: false
TASK 5: `.bkit/core/engine/commands/workflow/summary-findings.ts`, `summary.ts`, and `run-facts.ts` — verdict-floor bypasses: (1) `summary-findings.ts:148` checks raw `latest.verdict !== "PASS"` instead of `challengeRowVerdict(input, latest, tasks) !== "PASS"`, bypassing `reviewVerdict`; (2) `challengeRowVerdict` (`summary-findings.ts:98-101`) and `buildBlock` (`run-facts.ts:290-304`) omit `missingReport: true` when `challengeFindings === null` (unreadable/missing report written by `steps.ts:1725`), leaving raw `PASS` unfloored; (3) `summary.ts:569-579` adds nothing to `fails`/`concerns` when `assessment.effectiveVerdict` is floored to `FAIL`/`CONCERNS` but `assessment.failures`/`assessment.concerns` are empty (e.g. an unsettled High/Critical finding whose plan task was verified without a red test), allowing `buildSummary().verdict` to stay `PASS` — Fixable: true
TASK 6: `.bkit/core/engine/commands/workflow/counters.ts` `continuedByOwner` — unreachable `build.challenge` `UNSETTLED` branch (`counters.ts:315-381`): `LOOPS` (`loops.ts:25-69`) has no `"challenge"` entry, so `title` is `undefined` and `(r.loop as ... )?.title === title` (`counters.ts:332`) matches `undefined === undefined` on any `decision-counts` row lacking `loop` (including the `UNSETTLED` pause itself), causing `if (counts >= 0)` (`counters.ts:334`) to return early before `if (point === "build.challenge")` ever executes; as a result `continuedByOwner` checks only `q === 1`, allows `by: "manager"` (forbidden by Task 6 and D34), ignores `Question: UNSETTLED`, and ignores `lastGrant` (also guard `Number.isInteger(Number(r.questions)) && Number(r.questions) >= 1` at line 356 so missing `questions` cannot pass `NaN < 1 === false`) — Fixable: true
