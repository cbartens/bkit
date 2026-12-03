Verdict: CONCERNS
Failures: 5
Fixable: true
Tasks: 5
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

- Judged against the brief's `Deviations`: one record per choice through the existing `decision-answer` rows (no `auto-decision` type), `decisionItems` in `summary.ts`, the 8 `ASK_POINTS` with `build.holistic` classified in `RECORD_LINE`.
- Tests run on the group's final state, each file named: `summary.test.ts`, `workflows.test.ts`, `owner-wait-rows.test.ts`, `status-holes.test.ts`, `workflow-shape.test.ts` (unchanged), `instructions.test.ts` pass. `trackers.test.ts` fails 1 of 109: `bkit-debug: the none render matches its baseline byte for byte`. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and exited 0; `instructions.test.ts` passing backs up that empty result.
- Test-first audit (`build-tests-green-2-1.md`): `Enforced: true`, 23 tests red then green, no `Gaps`, `Unproven`, `Taken over`, `Updated tests` or `Already landed` entries.
- Task 4: DONE WHEN tests pass, but the build line has no question number (gap). Left off `Tasks`.
- Task 5: satisfied. Its six tests pass, `featureRows` is wired in `summaryVerb` (earlier design/build/debug `decision-answer` rows with a `point`, from before the ship run started), and the only `Ship Completed with Assumed Items` match in `.bkit/core/engine` is the absence assertion at `summary.test.ts:2973`. The state-at-ship wording reads `..., written as a needs-decision deferral.` rather than the plan's `; written as ...`. It still uses the ship question's `Default if unanswered` phrase, so this is not a gap.
- Task 6: the build apply line and gate line are done, but the debug Loop Question has 3 gaps and the debug snapshot is stale. Left off.
- Task 7: the design record fence is nested under `- **If** nobody was asked →`, and `deriveContract` gives it `branch: true`. The `classifies every ASK_POINTS entry`, `RED-PROOF` and `ship.merge goes only to the Failure Path` guards pass. The `ship.merge` guard checks the line after each `MERGE_ASK` = true arm, which is the `**Else**` (ask false) branch. Precondition #911 has landed (`b46431c0d`, per `build-plan-current.md`). Left off only because its DONE WHEN names `trackers.test.ts`, which fails on Task 6's debug snapshot.
- Dedupe in `choiceRowsOf` compares the whole row, not the plan's key (workflow, point, artifact, question, choice). A byte-identical union-merge duplicate is still listed once, so this is not a gap.
- Outside the plan: workflow text cut to meet the `bkit:text:ceiling` (workflows ceiling 56692 → 56689) in `bkit-build.md` Step 10 and Held close, `bkit-debug.md` CI question and generation note, `bkit-design.md` grill wording, and `bkit-ship.md` start and sweep notes. The caller reports these as non-shared cuts. The removed debug line `A changed generation restarts at Step 3 ...` is already enforced in the engine (`status.ts:319` filters DONE steps by `ciGeneration`). The diff also carries regenerated mirrors, `dist/`, `docs/capabilities.md`, `DETAILS.md` and `.bkit/version`, which are Group 3 Task 10's outputs.
- No decision record (`build-decision-*.md`) exists for this group.

## Identified Gaps Log

Gaps: 5
TASK 6, TASK 7: `.bkit/core/engine/render/trackers.test.ts` `none render baselines > bkit-debug: the none render matches its baseline byte for byte` fails — `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt` lacks the two blank lines the source `.bkit/core/workflows/bkit-debug.md` Loop Question now holds (after `1. Read the loop's progress:` and before `2. **If** ...`); both tasks' DONE WHEN name `trackers.test.ts`; regenerate with `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u` — Fixable: true
TASK 6: `.bkit/core/workflows/bkit-debug.md` Loop Question sets `LOOP_ROUTINE` = true on a routine continue and never clears it, and the Loop Question runs once per attempt, so after one routine continue a later stuck or worse attempt reads `LOOP_ROUTINE` as held: with `ask` true it narrates `taken without asking` instead of asking the owner (a routing change the plan forbids), and with `ask` false it writes no record; clear `LOOP_ROUTINE` at the start of sub-step 1 — Fixable: true
TASK 6: `.bkit/core/workflows/bkit-debug.md` Loop Question sub-step 2 holds two `decisions record` fences with no condition between them (the second is only labelled `Failed read:`), so a failed read matches both and can write two rows for one choice; the failed-read arm jumps to step 2 before the `Hold ... as LOOP_ARTIFACT` line, so `LOOP_ARTIFACT` is unheld there; and `--artifact` is never left out when no diagnosis or soak log exists (plan § Architecture `bkit-debug.md` `LOOP_ARTIFACT`), so an empty `--artifact=` exits 2 and `|| exit 1` stops a working run; put each fence on its own `**If**` arm, hold `LOOP_ARTIFACT` before the exit routing, drop `--artifact` when there is no file, and quote it — Fixable: true
TASK 6: `.bkit/core/workflows/bkit-debug.md` record lines pass `--question="Loop Question" --chose="another attempt"` instead of the plan's `--question="Q1 — {Fix|Soak}" --chose="B) Try again"` (plan § Architecture `bkit-debug.md` sub-step 3), so the summary line reads `taken as another attempt` and does not match the question's `B) Try again` option, against the goal that the question and the summary line match — Fixable: true
TASK 4: `choiceLine` in `.bkit/core/engine/commands/workflow/summary.ts` renders a build row as `- build.challenge Task 3 [src/a.ts:10]: taken as ...` with no question number, while the plan's Concrete Example step 2 shows `- build.challenge Q1 — Task 3 [src/a.ts:10]: taken as A) Accept ...`; headless rows carry `q` beside `question`, so two items with the same title render alike and the owner cannot find the item in the decision file; the same line feeds Task 5's rolled-up ship lines — Fixable: true
