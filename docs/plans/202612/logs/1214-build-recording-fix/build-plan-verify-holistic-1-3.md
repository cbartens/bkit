Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, `TASK GROUP 1: Lone fix-task without --by`).

## Integration Gaps

0. The engine change (Task 1) and the workflow text (Task 2) agree:

- `.bkit/core/workflows/bkit-build.md` § Decision Pause, Fix now holds two commands again: the answering form `--by=owner --file=… --answer=Q{n}={letter} --fix-task=Q{n}={N}` (line 298, "For an answer given in this call") and the lone form `--file=… --fix-task=Q{n}={N}` with no `--by` (line 302, "Otherwise"). `apply.run` in `decisions.ts` accepts exactly these two shapes: no `--by` only for a lone `--fix-task`, `--by=owner` refused on the lone form, and `--answer` without `--by` refused with "--answer needs --by=owner".
- `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` as not required, with the summary the spec carries. `dist/commands/workflow/decisions.js` mirrors the source change line for line.
- `.bkit/core/.bkit/workflows.md:1023` ("`decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered") matches the lone form.
- The `decisions-apply-owner` allow tier in `.bkit/core/hooks/guardrails-tiers.js` (kind `decisions-owner`) applies only to the answering form, which still carries `--by=owner`. The lone form no longer names the owner, which is what the plan asks for.
- `git grep -n -- '--fix-task' .bkit/core/workflows .bkit/core/prompts` lists only `bkit-build.md:298` (with `--answer`), `:302` (lone, no `--by`) and `:380` (a checklist line). No workflow passes `--by` with a lone `--fix-task`.

## Previously Attempted

- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-1-1.md`: group 1 verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-1.md`: holistic verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-1-log.md`: fixed the agent-text-ceiling and instructions-coverage failures, and in doing so merged the two Fix now commands into one.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-2.md`: holistic verify, attempt 2, `Verdict: CONCERNS`, one `Fixable: true` gap (Task 2 had one command, not two).
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-2-log.md`: restored the two commands within the workflows word ceiling (commit `ea3465f2a`).

## Notes

- TASK 1 satisfied. At a 1-minute load of 4.50, `vitest run` on `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and `.bkit/core/engine/tools/instructions-coverage.test.ts` passed: 5 files, 396 tests. All 7 `TEST FIRST` tests (the 3 matrix tests, the 2 updated lone `--fix-task` tests and the 2 renamed `--fix-task alone` exit-6 `it.each` rows) were run by name with `-t 'fix-task'` at a load of 4.27: 8 passed, 185 skipped. `docs/testing.md:977` names the lone form "with no `--by`, and refused with `--by`". `dist/commands/workflow/decisions.js` carries the same change as the source. I did not run `pnpm build`, because the agent contract forbids it.
- TASK 2 satisfied. Attempt 2's gap is closed: the source, the render snapshot `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` (lines 270 and 274) and every installed copy (`.claude/commands`, `.cursor/commands`, `.opencode/commands`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`) show the same two commands. The old text "Drop `--answer` when" appears in no file outside `docs/plans`. `render/trackers.test.ts` passes, so the copies match the snapshot.
- The two gate failures from attempt 1 stay closed: `agent-text-ceiling.test.ts` and `instructions-coverage.test.ts` both passed in the run above.
- Derived Test Matrix: all 3 rows are covered by TASK 1's `DONE WHEN` ("the three matrix tests") and pass. Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done; the other rows say no change. `docs/observability.md`: the new refusals use the existing `CommandError` usage path, which reports to the caller, so there is nothing new to log.
- No test-first audit report was among the supplied inputs, and no decision record exists (the `build-decision-*.md` glob matched no file, checked with `ls`).
- The remediation 2 log says the full holistic gate was not run after its fix, only targeted by-file runs, one of them at a 1-minute load of 13.6. The latest holistic gate log (`build-holistic-gate-1-2.md`) predates commit `ea3465f2a`. This is not a gap here: the next holistic gate run covers it.
- Carried from earlier attempts, and not a gap: `--by=headless` or `--by=rerun` together with a lone `--fix-task` still ignores the `--fix-task`. The plan's second Open Questions assumption keeps this on purpose.
- Out-of-scope observation, not a gap: the regenerated symbol counts in `DETAILS.md` and `docs/capabilities.md` (`commands` 2478 to 2479, `worktrees` 88 to 89) are generated diagram output.

## Identified Gaps Log

None

