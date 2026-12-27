Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

6 of the plan's 6 groups (Group 1: Tasks 1–5; Group 2: Tasks 6–9 and 17; Group 3: Tasks 10–14; Group 4: Tasks 15, 16, 18 and 19; Group 5: Tasks 20–22; Group 6: Tasks 23–26).

## Integration Gaps

1 integration gap.

- **The new exit 81 precedence also outranks the CI wait turn-loop (Task 24 against Task 4).** Task 24 put one sentence in the shared `workflow-commands` clause, and the sync copied it into all six workflows. At `bkit-build.md:36` it now reads: exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included. `bkit runs dispatch` also exits 81. Its `--help` says 81 means "hand the wait back to the agent's turn loop". Its routes send exit 80 or 81 to the **CI wait turn-loop**: `bkit-build.md:1439` (Step 16 sub-step 6) and the two dispatch blocks at `bkit-debug.md:899` and `:917`. The header **CI wait turn-loop** bullet (`bkit-build.md:37`) does the same. That loop runs `runs wait --once` and records `runs handoff` each turn. Read literally, the new sentence is matched first, so the agent re-runs `runs dispatch` each turn and never polls or records a handoff. The plan's Open Questions assumption on Step 16 sub-step 6 warns against exactly this. Two header bullets now claim dispatch exit 81, with no order stated between them. Task 24's `DONE WHEN` still holds, because it covers only the nine routed test and push blocks. The fix is in the clause's one home, `.bkit/instructions.md`, then a sync: exempt the blocks whose 81 has its own **CI wait turn-loop** route, and pin that in `local-gate-audit.test.ts`. The workflow files are protected, so the fix needs the sensitive-file approval that the workflow's Fix now path already provides. The fix itself needs no new design choice, so the gap is `Fixable: true`.

## Previously Attempted

- `build-plan-verify-holistic-2-1.md`: `CONCERNS`, 1 integration gap. Shared Step 9 could run the wrong loop after an in-session Decision Pause (Tasks 3 and 4). `build-plan-gaps-remediate-holistic-2-1-log.md` fixed it in `d7106f0cf` under Q154 A.
- `build-plan-verify-holistic-2-2.md`: `PASS`, 0 gaps, over Groups 1–5. The challenge round (`build-challenge-1.md`) then added Group 6. Group 6 passed at `build-plan-verify-6-3.md` after decision 7 (`build-decision-2-7.md`, Q2–Q5 Fix now) created takeover Tasks 25 and 26.

## Notes

- Partial diff coverage. The run diff `tmp/bkit-diff-1000-build-one-engine.md` covers 20 of 91 files. I read the rest with `git diff` from the merge base `66d8b1548`. For the Group 6 changes I used `git diff 4315bbde6 HEAD` (attempt 2 to now). That covers `decisions.ts`, `status.test.ts`, `local-gate-audit.test.ts`, `.bkit/instructions.md`, `bkit-build.md`, `docs/deferrals.jsonl` and `scripts/gate/bkit-text-ceiling.json`.
- **Tests run here.** I ran `pnpm bkit:test:file` on the 22 unit files that the tasks' `DONE WHEN` fields name. It exited 0 with `Test Files 22 passed (22)` and `Tests 2221 passed | 3 skipped (2224)`. Log: `/private/tmp/claude-501/s/339252897326/scratchpad/holistic3-unit.log`. I also ran `planned-test-lock.integration.test.ts`, `ship-verdict.integration.test.ts`, `progress.integration.test.ts` and `render/hosts.test.ts`. That run exited 0 with `Test Files 4 passed (4)` and `Tests 189 passed (189)`. Log: `holistic3-int.log` in the same folder. A text search found each of the 40 distinct `TEST FIRST` names exactly once in its file.
- **Other checks run here.** The `instructions.ts` dry run exits 0 with no output. `pnpm bkit:text:ceiling check` prints `ok — rules 5844, prompts 86558, workflows 57495`. `node dist/cli.js check` exits 0 with 0 `DRIFT DETECTED`. `bkit-check-dist.mjs` exits 0. `loops next --help` exits 0. `dist/commands/workflow/decisions.js` contains Task 23's `interruptedGateRerun`. I did not run `pnpm build` or any `bkit:gate:*` script. Task 5's and Task 16's full-gate condition rests on the earlier full-gate run (`build-plan-gaps-remediate-4-1-log.md`) and holistic gate attempt 2 (`f77df32ac`). The holistic gate runs after this step.
- **Integration checks that passed.** Task 23 fits Task 2 and the Gate rerun prose (`bkit-build.md:73-75`). `status resume` restores `gateRerun: true`. Gate rerun step 1 re-runs `decisions route --rerun`, which now exits 0 with no second answer. Decision Pause step 6 then jumps to Step 8 sub-step 7 or Step 10 sub-step 4. The single `by: "rerun"` answer keeps the post-Gate-rerun path in `loops next` (Tasks 2, 15 and 17) exact. The recovery check `onVerifyOrHolistic && live === null` still runs before the interrupted branch, so Task 3's missing-commit recovery is kept. Task 19's attempt-line rule holds for the Task 23 fixtures. The Round 1 holistic fix at `bkit-build.md:906` is unchanged.
- **Word ceiling.** Since the merge base, the workflows ceiling went from 58,512 to 57,495, with a changed `reason` (`Q172 A`). Within the run it went 57,432 → 57,511 → 57,495. The `reason` change is the owner's raise, and the last step lowered the ceiling. Neither is a gap.
- **Decision records.** `build-decision-2-1` to `2-7` accept no open gap. `2-7` is the record behind Tasks 25 and 26. No record covers the `runs dispatch` interaction.
- **Test-first audit.** None was supplied to this holistic step, so process step 8 does not apply. `build-tests-green-6-3.md` lists Task 23's and Task 24's planned tests as unproven (`vacuous`). The owner answers those at the end of the build. Tasks 25 and 26 take the two tests over and match their `DONE WHEN` and matrix rows (plan lines 194–195).
- **Mandatory tasks.** Every `Derived Test Matrix` row maps to a task whose `DONE WHEN` names its test or behaviour. The four Group 6 rows map to Tasks 23–26, and every named test passes. Every `Documentation Updates` row is done, as attempt 2 found, and no row targets Group 6. `docs/observability.md` adds no duty, because Task 23 reuses the existing `CommandError` path.
- **Ledgers.** The two new `docs/deferrals.jsonl` rows are LOW deferrals from the build challenge, not task work. I appended failures row `1000-exit-81-precedence-outranks-ci-wait-turn-loop` with `bkit ledgers append` (exit 0, `replayed: false`). Out of scope: `1000-step-9-loop-stale-after-in-session-decision-route` still reads `OPEN`, although `d7106f0cf` fixed it.

## Identified Gaps Log

Gaps: 1
INTEGRATION: Task 24 (Group 6) against Task 4 (Group 1) and the plan's Open Questions assumption on Step 16 sub-step 6 — the synced `workflow-commands` clause at `.bkit/core/workflows/bkit-build.md:36` now says exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, but `bkit runs dispatch` exits 81 to hand the CI wait back to the agent's turn loop, and its routes (`bkit-build.md:1439` `**If** exit 80 **or** 81 → **CI wait turn-loop**`, `bkit-debug.md:899` and `:917`) and the header **CI wait turn-loop** bullet (`bkit-build.md:37`) send that 81 to `runs wait --once` plus `runs handoff`; read literally, the new precedence re-runs `runs dispatch` each turn without polling or recording a handoff, and the two header bullets now both claim dispatch exit 81 with no stated order; exempt the blocks whose 81 has its own **CI wait turn-loop** route from the precedence sentence (in the clause's one home, `.bkit/instructions.md`, then sync) and pin it in `local-gate-audit.test.ts` (failures row `1000-exit-81-precedence-outranks-ci-wait-turn-loop`) — Fixable: true
