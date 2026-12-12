Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 8, 9, 10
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

- `build-plan-verify-2-1.md` (CONCERNS, 9 gaps, Tasks: 7) and `build-plan-gaps-remediate-2-1-log.md` (9 fixed, prompts ceiling BLOCKED, then raised to 83455 in commit `ac90638a4`).
- `build-plan-verify-2-2.md` (CONCERNS, 3 gaps, Tasks: 9, 10), the group's pause `build-decision-1-2.md` (Q2-Q4, each recommended `B) Fix now`) and `build-plan-gaps-remediate-2-2-log.md` (3 gaps fixed plus manager items 1 and 2). All three attempt-2 gaps are closed in the current tree; see Notes.
- Group 1's `build-decision-1-1.md` (owner answered B on 2026-12-10) is context for the ceiling.

## Notes

- Tests run in this worktree, all green: `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `agent-wording.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `decisions.test.ts` (7 files, 789 of 789 passed); `ship-verdict.integration.test.ts`, `counters.test.ts`, `instructions.test.ts` (3 files, 235 of 235 passed). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing, exit 0. `pnpm bkit:text:ceiling check`: "ok — prompts 83455, workflows 56696", exit 0. Not run: `pnpm build`, `bkit check`, `bkit upgrade` (Task 12, group 3).
- Attempt-2 gaps closed: build § Limits (bkit-build.md:117) now sends a used-up limit with `ask` false or headless to the Decision Pause; debug § Limits (:96) names the Loop Question and ship § Limits (:82) the Merge Question; bkit-plan.md Step 5 sub-step 1 re-runs the decisions save with `--limit` set to `total` when `nextCursor` is set. Host mirrors (`.claude`, `.cursor`, `.opencode`, `.agents/skills`) carry all three edits; `.bkit/workflows.md` differs from its source only in the managed-marker line.
- Manager items from remediation 2-2 checked: `decisions counts --loop` recommends `Stop` (options `Try again` / `Stop`) on a second used-up pause of the same loop and group with nobody to ask (`earlierUsedUpPause` in `decisions.ts`, covered by "a second used-up pause with nobody to ask recommends Stop even with items of its own"); `applyRecommendations` skips the items when the loop answer is `Stop`; Decision Pause step 3 routes `loop` = `Stop` to step 8, which records `owner-pause` only when `PAUSE_ASK` = true and builds `build-handover.md` from `PAUSE_SHOW` (held at step 2; empty on the resume branch at bkit-build.md:72, where the decision file still follows). This closes attempt-2 observations (a) and (b).
- Test-first audit `build-tests-green-2-3.md`: Enforced true, Verdict PASS, Gaps 0, Unproven 0; no `Taken over`, `Updated tests` or `Already landed` section.
- Existing-test edits since attempt 2: the `decisions.test.ts` additions (`usedUpVerify(..., earlierPause)` and the new second-pause case) only add expectations. No `test-loosened` gap.
- TASK 8 satisfied: `question-option-format.test.ts` passes, including its combined Recommended-line test; design Step 4 saves `related-decisions.md` "(also on resume)" and passes it to all three brainstorms and to generate; plan Step 5 saves it in full and passes it to plan-review-1 on both review rounds; contradicted settled grill answers are asked again.
- TASKS 9 and 10 satisfied, unchanged since attempt 2 (`agent-wording.test.ts` green).
- TASKS 6 and 7 meet their `DONE WHEN` tests but stay off the `Tasks` line: each task's "align ... route descriptions" field leaves index rows, and for build two gate checklist lines, that still route a used-up limit to the Failure Path (logged below). The text ceiling covers only `.bkit/core/workflows` and `.bkit/core/prompts` (`scripts/gate/bkit-text-ceiling.mjs:37`), so the index edits are not limited by it.
- Observation, not logged: the debug Loop Question gate line (bkit-debug.md:210) "Asked only with `ask` = true, not headless, and `trend` stuck or worse ..., or the soak limit used up" can be read as asking at a used-up soak limit when `ask` is false. The step itself is unambiguous.
- Documentation Updates rows owned by this group: `.bkit/instructions.md` done (sync check clean); `.bkit/core/.bkit/workflows.md` done for Task 8, partly done for Tasks 6 and 7 (the gaps below); `.bkit/core/.bkit/prompts.md` and `.bkit/core/docs/templates/bkit-plan.md` done.

## Identified Gaps Log

Gap count: 2
TASK 6: build route descriptions still give the old used-up-limit route that Task 6 removed ("align build routes and pause descriptions"). `.bkit/core/.bkit/workflows.md` Step 8 row (:996, twice: "used up → § Decision Pause with the loop question when `ask` is true in a session, else Failure Path" and "Group gate FAIL alone ... used up → the same pause when `ask` is true in a session, else Failure Path"), Step 10 row (:998, "when `ask` is true in a session, else Failure Path"), Step 12 row (:1000, "none left → § Decision Pause (`TESTS_LOOP`) when `ask` is true in a session, else Failure Path"), § Decision Pause intro (:1010, "a used-up verify or tests limit in a session") and its Try again bullet (:1024, "in a session only"); and the source gate checklists `.bkit/core/workflows/bkit-build.md:898` ("Exhausted fix loop asked in a session, or sent to the Failure Path") and `:1220` ("Exhausted test loop asked in a session, or sent to the Failure Path"). The steps now send every used-up verify, holistic and tests limit to the Decision Pause (bkit-build.md:882, :1045, :1204), and :1046 / the escalation table already say so, so the index and the gates contradict the steps. Rewrite each to the Decision Pause route (recommendation taken when `ask` is false or headless; a recommended Stop hands over resumably); the two bkit-build.md gate lines word-neutral, because workflows sit at their 56696 ceiling (the index is outside the ceiling folders) — Fixable: true
TASK 7: debug route descriptions in `.bkit/core/.bkit/workflows.md` still give the old used-up soak route that Task 7 removed ("align both route descriptions"): the Local discovery loop (:1087, "soak attempts used up → Failure Path") and the Step 3 Run Tests row (:1100, "used up with `debug.soak.ask` true in a session → Loop Question (`LOOP_LIMIT`) → Step 4; else → Failure Path"). `bkit-debug.md:486` now sends every used-up soak limit to the Loop Question, whose `LOOP_ASK` = false arm records `A) Stop` with `--step` and hands over (steps 2 and 5), and the escalation table row (:1899) already says so. Rewrite both to that route — Fixable: true
