Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 30, 31, 33, 34
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Group 9 (attempt 1) verifies Tasks 30–34 against `build-diff-9-1.md`, `build-tests-green-9-1.md`, `build-plan-tasks-9-log.md`, `build-plan-tests-9-log.md`, `build-plan-current.md`, and live codebase inspection. Test-first audit (`build-tests-green-9-1.md`, `Enforced: true`, `Verdict: CONCERNS`, `Gaps: 1`, `Unproven: 0`) ran the integration suite `.bkit/core/engine/commands/workflow/review.integration.test.ts`: 4 of 5 Group 9 planned tests passed (Tasks 30, 31, 33, 34) and 1 failed (Task 32, `not-green`). Supplied decision records (`build-decision-1-1.md` through `build-decision-1-4.md`) cover Plan Review and Groups 1, 3, and 6; none accept Group 9 gaps. No `bkit-text-ceiling.json` changes occurred in Group 9.

- **Task 30 (satisfied):** `candidateAdditionBacked` and `isChallengeDecisionFile` in `.bkit/core/engine/commands/workflow/context.ts` (and built `dist/commands/workflow/context.js`) accept owner `Fix now` rows with `assumed` omitted or `false` (rejecting `assumed === true`, non-boolean `assumed`, and `rejected === true`) and `row.fixTask === task.task` (keeping `^Fix task: {task}$` fallback only when `row.fixTask === undefined`), ignore `decision-answer` rows before the canonical contained file's first `decision-counts` row, and require both `Question: CHALLENGE` and `From: challenge` in the decision header. Planned integration test passed.
- **Task 31 (satisfied):** `openTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts` and `finish` in `.bkit/core/engine/commands/workflow/steps.ts` (and built `dist/`) permit an open takeover group's `build-plan-tests`, `build-plan-tasks`, `build-plan-verify`, `build-group-gate`, and `build-plan-gaps-remediate` steps while an unrelated group or holistic pending full review exists, and track `satisfiedPendingFull` so `shouldClearPendingFull` clears only the specific pending entries actually satisfied by that invocation. Planned integration test passed.
- **Task 32 (not satisfied — Fixable: true):** Production changes in `.bkit/core/engine/commands/workflow/context.ts` (and built `dist/commands/workflow/context.js`) anchor `candidateHeadingSections` to `^## ${heading}[ \t]*$`, classify closed markdown code fences separately from untrusted-content fences so fenced `===== BEGIN UNTRUSTED =====` markers never terminate a section, and update `candidateIdentifiedGaps` to skip ignored fenced lines and the leading `CANDIDATE_GAP_COUNT_LINE` matching `steps.ts:1541`. However, the planned integration test `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` is `not-green` because its `proseReport` fixture omits the required `## Notes` section (`bkit steps finish` exits 6 after `candidateCompletionProblem` passes); fixable via a takeover task.
- **Task 33 (satisfied):** `pendingCandidateFullReviews` and `candidateFullCompletionProblem` in `.bkit/core/engine/commands/workflow/context.ts` (and built `dist/commands/workflow/context.js`) bind `coverage.plan` to the active run's canonical contained plan path and `coverage.run` to the active build run number when `pending.input === null`, normalize `link.group` to `null` unless `Number.isSafeInteger(link.group) && link.group > 0`, and enforce `candidateUnresolvedGapProblems(read.text, coverage.unresolved)` in both branches. Planned integration test passed.
- **Task 34 (satisfied):** `classifyCandidateLines`, `ignoredCandidateLines`, `openCodeFenceAtEnd`, and `writeCandidateSection` in `.bkit/core/engine/commands/workflow/context.ts` (and built `dist/commands/workflow/context.js`) ignore only closed markdown code fences and closed untrusted-content blocks (`FENCE_OPEN` with a later `FENCE_CLOSE`), and close any open code fence before writing `## Full Review Handover` or `## Pending Full Review` so unclosed fences or stray openers cannot hide coverage or persisted handovers. Planned integration test passed.

## Identified Gaps Log

TASK 32: `.bkit/core/engine/commands/workflow/review.integration.test.ts` `prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching` — not-green — Fixable: true
