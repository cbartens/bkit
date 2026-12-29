Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3. The plan has three groups: `TASK GROUP 1` (tasks 1-5), `TASK GROUP 2` (tasks 6-10) and `TASK GROUP 3` (tasks 11-12).

## Integration Gaps

0. The groups' outputs were traced against each other across the feature diff (`tmp/bkit-diff-885-necessity-simplicity-across.md`) and the worktree at 2a01a8663:

- Rule to carriers: the `Smallest change` bullet in `.bkit/core/.agents/rules.md` and `.agents/rules.md` matches the `### smallest-change` store block and the Rules bullet in `bkit-design-review-1`, `bkit-plan-generate` and `bkit-plan-review-1`. A fixed-string count finds it once in each of those three agents in every host tree (`.claude`, `.cursor`, `.opencode`, `.codex`, `.agents/plugins`).
- Design review (group 1) to design update (group 2): the necessity caveat in `bkit-design-review-1` step 8 says "ask in `Risks & Open Questions`; never for a safeguard, test or observability part". `bkit-design-update.md` step 5 applies every `CRITICAL` item, so applying this one adds an owner question and deletes nothing.
- Plan generator (group 1) to plan reviewer (groups 2 and 3): `bkit-plan-generate` `Smallest alternative` cites a design or earlier owner choice, else asks in `Open Questions & Assumptions`. `bkit-plan-review-1:77` exempts a source design and a choice that section already asks, so the owner is asked once. The wording defect in the owner-decision exemption is logged under TASK 12, not as an integration gap, because the three exemptions line up with the generator's routes.
- Grill (groups 1 and 2): the `Q1` bullet, its `[smallest-change]` store line, `bkit-design.none.txt`, the `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` Step 3 rows, and every host command and skill copy carry the same "`Default if unanswered: the issue as written`, headless or at stop" wording.
- Challengers (groups 1-3): the shared `challenge-low-no-real-path` clause (carriers `bkit-build-challenge-*`) is the one home of the LOW and real-path wording. A fixed-string search finds it in 12 files: both source prompts and both agents in the five host trees.
- Intake to conversion (group 1): all six forms, the shape table, the templates catalogue, the audit Step 3 and the converter's step 3 use the same labels, `Smallest fix` and `How it was found`.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (holistic attempt 1, when the plan had only group 1): `PASS`, 0 gaps, `Tasks: 1, 2, 3, 4, 5`.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: the holistic gate's red came from the machine's pnpm changing during the run, not from code. The re-run exited 0.
- Group rounds since then: `build-plan-verify-2-1.md` (`CONCERNS`, 2 gaps), `build-plan-verify-2-2.md` (`FAIL`, 3 gaps, settled by the owner's answers in `build-decision-1-2.md`, which added tasks 11 and 12), and `build-plan-verify-3-1.md` (`PASS`, `Tasks: 11, 12`).

## Notes

- Mode: Holistic, attempt 2. Worktree HEAD is 2a01a8663. The only uncommitted changes are the plan ticks, `status.jsonl` and this report.
- Checks run by this verify:
  - `pnpm exec vitest run` on `.bkit/core/engine/tools/instructions-sources.test.ts`, `.bkit/core/engine/tools/instructions-coverage.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts` and `.bkit/core/engine/render/trackers.test.ts`: 7 files, 880 tests passed. The 1-minute load was 4.04.
  - `pnpm bkit:text:ceiling check`: exit 0, "ok — prompts 79691, workflows 56702". Both totals equal the recorded ceilings, so the TASK 12 fix has no word to spare.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (report only): exit 0, nothing pending.
  - Not run: the two installer integration files of matrix row 10. The holistic gate runs after this report.
- TASK 12 gap: logged as the manager directed, and confirmed in the worktree. All seven copies of the line carry the verb-less "an owner decision". The manager's example wording is 15 words against the current 14, so the gap entry gives a 14-word option.
- TASK 9 is on the `Tasks` line under the owner's answer in `build-decision-1-2.md` ("Tick task 9 with 'gaps carried by task 12'"). Task 9's remaining wording gap is carried by TASK 12.
- TASK 11 departs from task 10's "challenge-2 only" shape. The owner chose that in `build-decision-1-2.md`: Q2 = B, answered by `owner` (`status.jsonl` line 206). This is not an assumed answer. The rewritten planned test reads the shared clause and passes.
- TASK 1 is judged under the recorded `manager-directed-fix` row (`status.jsonl` line 84, departure `plan-task-1-carriers-six-to-three`), as both earlier task-1 rounds judged it. The row says it is the manager's direction and not an owner answer. The DONE WHEN text "after all six initial bullets exist" is not met word for word, because three carriers exist. The challengers get the LOW rule through the shared clause and the converter gets the field carry-over through its step 3 bullet, so every success criterion keeps a carrier.
- TASK 5 and `Documentation Updates`: `.bkit/core/.bkit/prompts.md` has no feature edit, because item 9 of the same manager row trimmed it. Its rows for the changed agents do not contradict the new behaviour. The ceiling record went up to 79691 / 56702. Earlier rounds relied on the manager's relay that the owner raised it, and no owner-answer row for the raise is on record. Two `LOW` challenge deferrals already in `docs/deferrals.jsonl` cover that raise (`885-necessity-simplicity-across-challenge-low-scripts-gate-bkit-text-ceiling-json-3-5156a5a4`, `...-72fabd68`). Neither item is logged as a gap, matching earlier rounds.
- Every other `Documentation Updates` row is done: rules, store, trackers, the audit template, the templates catalogue, the workflows catalogue and the plan template, in source and in the installed copy. Observability does not apply because no logging path changed.
- `Derived Test Matrix`: rows 1-10 map to the named checks in the DONE WHEN of tasks 1-5. Rows 11-17 (tasks 6-12) name their test in each task's `TEST FIRST`, and all of those tests pass in the run above.
- No test-first audit report was supplied to this holistic round. Group 3's audit (`build-tests-green-3-1.md`) was judged in `build-plan-verify-3-1.md`.
- No new bugs or flaky tests were found.

## Identified Gaps Log

TASK 12: `.bkit/core/prompts/bkit-plan-review-1.md:77` reads "unless a source design exists, an owner decision or that section already asks it". The middle exemption "an owner decision" has no verb, so an agent can misread which owner decisions exempt the finding, while the DONE WHEN requires "no owner decision settles the choice". The same wording is in the `[smallest-change]` line for `bkit-plan-review-1` at `.bkit/instructions.md:12397` and in the five host copies (`.claude/agents/bkit-plan-review-1.md:78`, `.cursor/agents/bkit-plan-review-1.md:75`, `.opencode/agents/bkit-plan-review-1.md:76`, `.codex/agents/bkit-plan-review-1.toml:66`, `.agents/plugins/bkit/agents/bkit-plan-review-1.md:75`). Fix: reword the exemption to name all three with verbs in 14 words or fewer counted from "unless" (`pnpm bkit:text:ceiling check` prints prompts 79691, equal to the ceiling, so there is no slack), for example "unless a source design or owner decision settles it, or that section already asks" (14 words; the manager's example "unless a source design or owner decision settles it, or that section already asks it" is 15). Apply it to the source, the store line and the five host copies. Keep `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked" green: the line must match `source design`, `owner decision` and `already asks`, and contain `Open Questions & Assumptions` — Fixable: true
