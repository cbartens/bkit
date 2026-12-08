Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) `Reuse Inventory` has no row for the round-trend reader that task 5 introduces. `Architecture & Component Changes` (plan line 401) and TASK 5 (line 608) add a new helper in `.bkit/core/engine/commands/workflow/challenge.ts` that reads the active build run's rows from `status.jsonl` ("rows after the last `workflow-started` for `build`"), picks the first recorded round's `build-challenge` `step-done` row, checks its `challengeFindings` snapshot and counts the in-goal ones. The engine already has each piece: `activeRunStart` (`.bkit/core/engine/commands/workflow/counters.ts:139`, the module task 5 already imports for `loopTrend`), `runStatusRows` (`.bkit/core/engine/commands/workflow/run-facts.ts:109`), the same `workflow-started` slicing in `gateFailuresOf` (`counters.ts:340-346`), and the snapshot shape check inside `challengeResolution` (`.bkit/core/engine/commands/workflow/summary-findings.ts:104-117`), which the trend reader would otherwise copy. Add a `Reuse Inventory` row (searches run, candidates, `EXTEND` decision naming the file) and name the reused symbols on TASK 5's `READ:` / `UPDATE:` lines; if the snapshot check is shared, add the `summary-findings.ts` edit to the task.
- (plan edit) Some `Edge Cases` rows have a build task but no `Derived Test Matrix` row and no `TEST FIRST` test, so nothing verifies them: (a) "An extra round granted by the owner (round 3) → the trend compares the first recorded round with round 3" (TASK 5 builds "first recorded round" but its six tests cover rounds 1 and 2 only); (b) "A `LOW` finding marked `out` → a `low-severity` row, as today: severity routes `LOW` first" and "`unnamed-attacker` … at `LOW` → a `low-severity` deferral row" (TASK 2's `findingGoal` tests cover `HIGH` / `MEDIUM` only, and TASK 3's `challengeDeferrals` tests never pass a `LOW` finding that carries an `out` or `unnamed-attacker` mark, so a reason-precedence slip that writes it as `out-of-goal` stays green); (c) "The merge re-runs on the same reports → … the same route and trend" (TASK 3's re-run test checks only that no second row is written). Add one matrix row per behaviour with its `Task` cell, and the matching `TEST FIRST` line in TASK 5 (a, c) and TASK 3 (b), within the per-task cap of 10 tests.

## OPTIONAL

- `Narrative` (plan lines 40-42) is four sentences told from the system's side, chosen as one paragraph out of the issue's longer `Narrative`, and opens with a preface line ("From the issue's Narrative, `Outcome` paragraph, word for word:") inside the section. Drop the preface line, or move it to a note, so the section holds only the quoted text.
- TASK 6 `DEPENDS ON:` lists 1 and 4 but uses `outOfGoalDeferralKey`, which TASK 3 creates; add 3. Group order hides this today, because TASK 3 is in Group 1.
- TASK 9's `DONE WHEN` ("names every section in `BRIEF_SECTIONS`") and its test depend on `BRIEF_SECTIONS`, a non-exported `const` at `.bkit/core/engine/commands/workflow/context.ts:1045`. Either list the export as an `UPDATE:` on TASK 9 or say the test hard-codes the four names.
- TASK 8 verifies only that Step 11 holds `CHALLENGE_TREND` / `CHALLENGE_OVERFLOW_LOCATIONS`. Nothing checks the new Decision Pause item rule (one item per `CHALLENGE_TASKS` task naming the counts when the trend is `stuck` or `worse`, and a `Fix now` with no direction keeps the task as written), which is how Success Criteria 3's "pauses for the owner" reaches the owner. Consider widening the `workflow-shape.test.ts` assertion to that rule.
- Q5 A also changes the existing `LOW` route (an overflow merge starts writing `LOW` rows), which the issue did not ask for. The plan surfaces this openly as a choice for the owner, so it is not hidden scope creep, but the `Recommended` line should say plainly that A changes `LOW` behaviour beyond the issue, so the owner can weigh it against `Scope discipline`.
- Q4's question names identifiers (`Out of Scope`, `/bkit-plan`, `@bkit-build-plan-convert`) before it explains the decision in plain English; **Open questions** asks for the plain-English question, options and reason first.
- The `inGoalCounts` output value uses a Unicode arrow (`2 → 3`) and Step 11 holds it as `CHALLENGE_IN_GOAL_COUNTS`. A machine-read value held in a workflow variable is safer in ASCII (`2,3` or `2->3`).
- TASK 1 edits `.bkit/core/docs/templates/bkit-audit-deferrals.md` (a `bkit-audit-*` template) and `.bkit/core/.bkit/jsonl.md`, and TASKS 4 and 6 edit `.bkit/core/.bkit/workflows.md`. None of the three tasks has a `READ:` for `.bkit/authoring.md` § Which Sections Apply / § Before You Save (`Authoring sections` rule), and TASK 1 has no `pnpm instructions:show --file bkit-audit-deferrals.md` step (`Shared instructions` rule). TASKS 7-9 already carry these reads.
- The merge's log line (`challenge.ts:764`, "`{n}` LOW deferral row(s) written") will miscount once out-of-goal rows are written. Name the wording change on TASK 3's `challengeCommand` line.
- The plan does not say what happens when a reviewer marks a finding `out` at the location and severity of an open in-goal task, which today's merge reopens (`challenge.ts:687-691`). Under the plan, the `out` mark would defer it instead of reopening the task. Add an `Edge Cases` row stating which wins.
- The plan does not say whether a round-2 overflow merge prints `trend` / `inGoalCounts` (TASK 5 describes the trend only on the non-overflow path). It routes `pause` either way, but the Decision Pause's count text depends on it.
- The plan-check (`plan-generate-check.md`) reports no problems and no existence findings. Its one reported-only note (TASK 4 reuses the existing test name "preserves challenge findings in the event when a later round overwrites the report") is already handled: TASK 4's `TEST FIRST` names that test as an updated existing test.

## OUT OF SCOPE

- `Suggested Scope Expansion` row 3: out-of-goal findings are missing from the `outcome` row's `build.challenge.findings` counts (`buildBlock` in `.bkit/core/engine/commands/workflow/run-facts.ts`). The owner's planned re-measurement of round-1 growth may want these counts in `bkit stats`. Raise it as an owner question or a follow-up issue rather than leave it as "needs a decision" with no route.
- #1047 (location-keyed deferral keys duplicate when a line moves) now affects `outOfGoalDeferralKey` as well as `lowDeferralKey`. Note that on #1047 so both key shapes are fixed together.
