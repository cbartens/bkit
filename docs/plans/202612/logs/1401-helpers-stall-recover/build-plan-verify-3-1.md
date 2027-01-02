Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 3`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Tests run here, one file at a time:** `local-gate-audit.test.ts` 57 passed and 3 skipped, `workflow-shape.test.ts` 458 passed, `tests.test.ts` 342 passed. The four planned tests are in these files. The test-first audit reports 0 gaps and 0 unproven tests. No gate, build or typecheck was run here.
- **Other checks run here:** `pnpm bkit:text:ceiling check` passes (rules 6095, prompts 90039, workflows 59145). `.bkit/core/engine/tools/instructions.ts` in report mode exits 0 and prints no change.
- **Task 7:** the step, its entry in `.bkit/instructions.md` and the five host copies carry the command. `bkit-build-plan-tests.md` is unchanged. A scratch project ran the shipped Vitest example's command line directly with `sh`, not through `pnpm`: with `BKIT_TEST_REPORT="$(mktemp)"` the test file stayed byte for byte the same, and without it the XML report replaced the test file.
- **Task 8:** in a scratch repository, two idle helpers polled `dist/cli.js tests progress` at the same time, 27 times each. `extendedMs` stayed 0 and both budgets fell. A new ordinary JSON file then restored the budget. The planned test covers the fall to 0 and staying there. `docs/data-schema.md` names every helper snapshot.
- **Task 8, possible race (not a gap, not seen in the probe):** a snapshot is first written in a temporary `.bkit-helper-progress-*` folder beside it. If another helper's check lists that file and it is gone before the check reads it, the check counts it as a deleted file, which can restore the budget. This needs two checks at the same moment and snapshots inside the checkout in a folder that Git does not ignore.
- **Task 9:** the four prompts, the clause `helper-run-log-line`, the local entry and all host copies, the `-raised` copies included, hold the agreed words.
- **Task 10:** the clause, the four workflows, both § Helper fallback accounting sections, the render snapshots and the host copies name `ps -Ao pid,comm`. The bullet keeps every rule. The header limit test in `workflow-shape.test.ts` passes (below 20,000 characters). No `manage` prompt is in the group diff.
- **Word limits:** this group raises `scripts/gate/bkit-text-ceiling.json` (prompts 90024 to 90039, workflows 59139 to 59145) without changing either `reason`. This is no gap, because the supplied records accept it: `build-decision-1-1.md` Q1 lists the file and the limits (assumed, not the owner's acceptance), and `build-decision-1-2.md` Q1, Q3 and Q4 list this exact raise. Those three questions are titled with the prompt or workflow file, not with the ceiling file. Against `dev` the branch adds 199 prompt words of the approved 200, and 266 workflow words of the approved 400, and both reasons there already name "Q45 A". One prompt word is left.
- **Approval:** `build-decision-1-2.md` Q1 to Q4 are `Fix now` by `manager`, and the changed files match their lists. The answers were read from the run's `status.jsonl` rows. `bkit decisions answers` was run only on a scratch copy, where it flags the manager's answers as outside an active managed run, so its check of the manager's authority is not confirmed here.

## Identified Gaps Log

None

