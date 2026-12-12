Verdict: CONCERNS
Failures: 9
Fixable: true
Tasks: 7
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

None for group 2. Group 1's `build-decision-1-1.md` (owner answered B on 2026-12-10: dense wording, ceiling raise left to the owner) is context for the prompts-ceiling gap.

## Notes

- Tests run in this worktree: `question-option-format.test.ts` (1 red: prompts-index mirror), `agent-wording.test.ts` (1 red: `no source keeps a competing tie-break`), `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts` (all green; 614 of 616 passed), `ship-verdict.integration.test.ts` (10 of 10 green). `pnpm bkit:text:ceiling check` exit 1. `instructions.ts` reports missing local entries and one clause drift, all from the prompt edits (Tasks 9-10); no workflow register drift.
- TASK 7 satisfied: debug takes one recommendation for both routes and records `--chose="{LOOP_CHOSE}" --step={LOOP_STEP}` before the handover; both NORMAL to SOAK switches run `decisions record --point=debug.fix --step=3` before `status meta --debug-mode=SOAK`; every used-up ship merge route reaches the Merge Question, whose `MERGE_ASK` = false arm records `--point=ship.merge --step=3` and stops with the handover, never `workflows fail`; assumed-accept and test-exception wording stays owner-only.
- Run-manager check 1 (existing test edits): each edit traces to a Supersession Inventory row 4 change. `owner-wait-rows.test.ts` (LOOP_RECORD, removed narration ordering, guard regex, renamed ship.merge case) and `ship-verdict.integration.test.ts` (`LOOP_CHOSE` / `LOOP_STEP`) follow Task 7's removal of debug's fixed `B) Try again` and ship's unattended Failure Path. `ship-invariants.test.ts` regenerable arm follows Task 7's removal of `MERGE_ASK` = true. `workflow-shape.test.ts` Step 8/10/12 cases follow Task 6's removal of `LIMIT_ASK`, and its soak recommendation text follows Task 7's step-named recommendation. `question-option-format.test.ts` debug recommendation text follows Task 7. No `test-loosened` gap.
- Run-manager check 2: in `bkit-debug.md` Loop Question step 2, the "taken without asking" narration now sits only on the `LOOP_ROUTINE` arm, which returns before any record. The `LOOP_ASK` = false arm records and goes to step 5 (handover). `owner-wait-rows.test.ts` "records on the would-have-asked branch and never on a routine continue" still proves it: the guard line `**If** \`LOOP_ASK\` = false → take step 3's recommendation` sits above the bash fence holding the one record, the routine line holds no record, and the record comes before step 3's ask. `counter-prose-audit.test.ts` also asserts the record carries `--step=`. No gap.
- Run-manager check 3: confirmed, logged as the first TASK 6 gap (unattended `Try again` on a used-up build limit loops past the limit).
- Run-manager check 4: logged as the prompts TEXT CEILING gap. The same check also shows workflows 4 words below its ceiling, logged separately.
- Test-first audit (`build-tests-green-2-1.md`): Enforced true; its two `not-green` gaps (Tasks 9 and 10, `Fixable: true`) stand and are logged. No `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Out-of-scope find, not a gap: `owner-wait-rows.test.ts` `RECORD_LINE` still classifies `ship.merge` as `null` with the doc comment "goes only to the Failure Path"; ship now records an unasked Stop via `decisions record --point=ship.merge`. The ship record is covered by `ship-invariants.test.ts`, but the classification and comment are stale.
- Documentation Updates rows owned by this group: `.bkit/core/.bkit/workflows.md` (Tasks 6-8) done; `.bkit/core/.bkit/prompts.md` design-update row done; `.bkit/core/docs/templates/bkit-plan.md` (Task 10) done; `.bkit/instructions.md` done for the workflows, open for the prompts (TASK 9 / TASK 10 register gaps).

## Identified Gaps Log

Gap count: 9
TASK 6: `.bkit/core/workflows/bkit-build.md` Decision Pause — with `ask` false (or headless) and a used-up verify, holistic or tests limit, the engine's loop recommendation can be `Try again`: `decisions counts` sets `loopRecommended = p.recommend === "stop" ? "Decide" : "Try again"` (`.bkit/core/engine/commands/workflow/decisions.ts:620`), and `loopProgress` gives `try-again` for trend `closing` and `null` for `first-round` / `unknown` (`.bkit/core/engine/commands/workflow/counters.ts:536-541`). Step 3 takes it, step 6 runs `counters grant`, which grants nothing with `ask` false and "both exits go on" (bkit-build.md:350), so `DECISION_ROUTE` = `retry` runs another round past the limit, the limit route exits 1 again and the pause repeats: the used-up limit no longer bounds an unattended run. The plan's "take the recommended answer and hand over resumably on Stop" with "counter allowances" kept needs a used-up limit with `ask` false to recommend (and take) `Stop`, as debug (step 3) and ship already do; add a planned test for the `closing` / `unknown` trend case — Fixable: true
TASK 6: `.bkit/core/workflows/bkit-build.md` Decision Pause step 3 → step 8 — a `Stop` taken from the recommendation without asking goes to step 8, whose first action is "Record the wait (step 4 `owner-pause` block)", so an unattended Stop writes an `owner-pause` row (counted as "build paused for the owner" friction) although nobody was asked. Debug (Loop Question step 2 → step 5) and ship (Merge Question step 1 → Stop handover) skip the wait row on their unattended Stop; build should too — Fixable: true
TASK 8: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `every open-question rule in the prompts index names the lettered option form` — red, so the DONE WHEN file does not pass: the source index `.bkit/core/.bkit/prompts.md` (its `bkit-design-update` row, edited this group) differs from the rendered mirror `.bkit/prompts.md` ("is stale — run the dogfood install"). `bkit:generate` failed at the code step's finish (`.bkit/friction.jsonl` row `steps-finish-generate/build-plan-tasks`), so the mirrors were not re-rendered; re-render once the register and ceiling gaps below are closed — Fixable: true
TASK 9: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` — not-green — Fixable: true
TASK 9: `.bkit/instructions.md` — the design prompt edits have no register entries: `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports "no entry" for the new lines of `bkit-design-brainstorm-ideate-1/-2/-3`, `bkit-design-generate` (lines 77-79, 81) and `bkit-design-review-1` (line 73); stale local entries "Resolve each conflict by picking the stronger side, and justify the pick." (register line 12087, the agent-wording hit) and "Consolidate the `Decisions` table."; the three-prompt line "Lead with the recommended approach, naming its `Decision order` step and goal" is shared but has no clause; and the `end-state-over-diff-size` clause drifted at `bkit-design-brainstorm-ideate-1:47` ("existing code, minimal new infrastructure and the fastest path to ship" was reworded in a carrier instead of in its clause) — Fixable: true
TASK 10: `.bkit/core/engine/audits/repo/agent-wording.test.ts` `no source keeps a competing tie-break` — not-green — Fixable: true
TASK 10: `.bkit/instructions.md` — the plan prompt edits have no register entries: `instructions.ts` reports "no entry" for `bkit-plan-generate` (lines 121, 122, 126), `bkit-plan-review-1` (lines 75-77) and `bkit-plan-update` (line 99), and the stale local entry "`Alternative Approaches & Recommendations`." for `bkit-plan-generate` — Fixable: true
TEXT CEILING (prompts, Tasks 9-10): `pnpm bkit:text:ceiling check` fails — prompts 83493 words, over the 83348 ceiling by 145 (largest growth: `bkit-design-generate.md` +50, `bkit-plan-generate.md` +26, `bkit-design-review-1.md` +13, `bkit-plan-review-1.md` +13, `bkit-design-brainstorm-ideate-3.md` +12). Tighten only the prompt text this build added until prompts are at or under the ceiling; never raise it — Fixable: true
TEXT CEILING (workflows, Tasks 6-8): `pnpm bkit:text:ceiling check` fails — workflows 56692 words, 4 below the 56696 ceiling; the gate rejects shrinkage too, and the runbook's Instruction meter requires each total to equal its ceiling at the group boundary. Bring the workflows total to the ceiling within the touched passages, or take the gate's own `pnpm bkit:text:ceiling lower` in this change if the owner prefers recording the shrink — Fixable: true
