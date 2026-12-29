Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2 (`TASK GROUP 1: Lone fix-task without --by`, `TASK GROUP 2: Challenge round 1 findings`). `tests plan-check --existence=report --no-packing` on the current plan lists both groups, 0 problems and 0 existence findings.

## Integration Gaps

0. The engine change (Task 1) and the workflow text (Tasks 2 and 3) agree:

- `.bkit/core/workflows/bkit-build.md` § Decision Pause step 5, Fix now (lines 296-303) holds two commands: the answering form `--by=owner --file=… --answer=Q{n}={letter} --fix-task=Q{n}={N}` headed "Owner's step-4 answer:", and the lone form `--file=… --fix-task=Q{n}={N}` with no `--by`, introduced by "**If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:". `apply.run` in `.bkit/core/engine/commands/workflow/decisions.ts` (lines 1109-1131) accepts exactly these two shapes: no `--by` only for a lone `--fix-task`, `--by=owner` refused on the lone form ("--fix-task alone takes no --by…"), and `--answer` without `--by` refused with "--answer needs --by=owner".
- Step 6's `decisions apply --by=owner --answer=…` records only owner answers "that step 5 did not record", so it does not double-record the answering form's row.
- `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` as not required, with the summary the spec carries. `dist/commands/workflow/decisions.js` (lines 773, 896-907) carries the same change as the source.
- `.bkit/core/.bkit/workflows.md:1023` ("`decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered") matches the lone form.
- The guard tier `decisions-apply-owner` (`.bkit/core/hooks/guardrails-tiers.js:207`, kind `decisions-owner`) matches only `--by=owner`, so it applies to the answering form alone. The lone form no longer names the owner, which is what the plan asks for.
- `git grep -n -- '--fix-task' .bkit/core/workflows .bkit/core/prompts .bkit/core/.bkit` lists only `bkit-build.md:298` (with `--answer`), `:302` (lone, no `--by`), `:380` (a checklist line), and the two catalog lines. No workflow passes `--by` with a lone `--fix-task`.

## Previously Attempted

- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-1-1.md`: group 1 verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-1.md`: holistic attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-1-log.md`: fixed the agent-text-ceiling and instructions-coverage gate failures.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-2.md`: holistic attempt 2, `Verdict: CONCERNS`, one `Fixable: true` gap (Task 2 had one command, not two).
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-2-log.md`: restored the two commands.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-3.md`: holistic attempt 3, `Verdict: PASS`, Tasks 1 and 2 (group 1 only; group 2 did not exist yet).
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-2-1.md`: group 2 verify, attempt 1, `Verdict: PASS`, Task 3.

## Notes

- TASK 1 satisfied. At a 1-minute load of 1.80, `vitest run` on `decisions.test.ts`, `tools/cli-doc.test.ts`, `audits/workflows/workflow-shape.test.ts`, `render/trackers.test.ts`, `audits/repo/agent-text-ceiling.test.ts`, `tools/instructions-coverage.test.ts` and `tools/instructions.test.ts` passed: 7 files, 915 tests. All 7 Task 1 `TEST FIRST` tests ran by name (`-t 'fix-task'`) and passed: the 3 matrix tests, the 2 updated lone `--fix-task` tests and the 2 renamed `--fix-task alone` exit-6 `it.each` rows. `docs/testing.md:977` names the lone form with no `--by`. I did not run `pnpm build`, because the agent contract forbids it; `dist/commands/workflow/decisions.js` carries the change by text comparison.
- TASK 2 satisfied. The source, the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and every installed copy (`.claude/commands`, `.cursor/commands`, `.opencode/commands`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.bkit/instructions.md`) carry the same two commands (text search, 8 files hit). The old wording ("Drop `--answer` when", "For an answer given in this call") appears in no file outside `docs/plans`. `render/trackers.test.ts` passes. `node dist/cli.js check` printed no drift.
- TASK 3 satisfied. Step 5 names the check that picks the form, If → lone form, Else → answering form. Its `TEST FIRST` test, `workflow-shape.test.ts` "Decision Pause step 5 takes the lone --fix-task form when decisions answers already lists the item answered Fix now", passes.
- Derived Test Matrix: rows 1-3 are named by Task 1's `DONE WHEN` ("the three matrix tests pass"). Row 4 maps to Task 3. Task 3's `DONE WHEN` names the step-5 behaviour, not the test by name, and the row's test is in Task 3's `TEST FIRST`. That test asserts exactly that behaviour, and the engine's `matrix` plan-check passes. I judged this as covered, not a gap.
- Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done; the other rows say no change. `docs/observability.md`: the new refusals use the existing `CommandError` usage path (exit 2, error text to standard error, per § the command result row), so there is nothing new to log.
- Wording observation, not a gap, carried from group 2 verify: the line "**If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:" ends in a colon that introduces the lone block below, which is the **If** branch's form. With the "no `--by`" cue it reads correctly, and a misread fails safe: the lone form on an item with no recorded `Fix now` is refused ("has no recorded Fix now answer") and writes no row. The condition is also inline rather than on its own line with sub-bullets, as `.bkit/authoring.md` "Conditions on their own lines" asks.
- No test-first audit report was among the supplied inputs. For reference, `build-tests-green-2-1.md` reads `Enforced: true`, `Verdict: PASS`, `Gaps: 0`. No decision record exists: the `build-decision-*.md` glob matched no file (`ls` exit 1).
- The latest holistic gate log (`build-holistic-gate-1-3.md`, every stage passed) predates group 2's changes. This is not a gap: the next holistic gate run covers it.
- Carried, not a gap: `--by=headless` or `--by=rerun` together with a lone `--fix-task` still ignores the `--fix-task`. The plan's second Open Questions assumption keeps this on purpose, and `docs/deferrals.jsonl` holds the build-challenge LOW row for it (`decisions.ts:1125`).
- Out-of-scope observation, not a gap: the symbol counts regenerated in `DETAILS.md` and `docs/capabilities.md` are generated diagram output.

## Identified Gaps Log

None
