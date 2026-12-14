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

- `bkit-build.md` § Decision Pause, Fix now passes `--by=owner --answer=… --fix-task=…` (line 299) only for an answer given in the call, and the lone form with only `--file` and `--fix-task` (line 303). `apply.run` in `decisions.ts` accepts exactly these two shapes: no `--by` only for a lone `--fix-task`, `--by=owner` refused on the lone form, `--answer` without `--by` refused with "--answer needs --by=owner".
- `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` unbolded and the same summary as the spec. `.bkit/core/.bkit/workflows.md:1023` already describes the fix task as "passed alone when the answer is already recorded".
- The `decisions-apply-owner` allow tier in `.bkit/core/hooks/guardrails-tiers.js` matches only `--by=owner`. The lone form no longer carries it, which is the change the plan asks for. No other workflow, prompt or catalog line calls `decisions apply` with a lone `--fix-task` (`git grep -n 'decisions apply'` over `.bkit/core/workflows`, `.bkit/core/prompts` and the catalogs).
- The `dist/commands/workflow/decisions.js` change mirrors the source change line for line.

## Previously Attempted

- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-1-1.md`: group 1 verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.

## Notes

- TASK 1 satisfied. Ran `vitest run` on `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`, `.bkit/core/engine/render/trackers.test.ts` and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: 4 files, 682 tests passed. All 7 `TEST FIRST` tests (the 3 matrix tests, the 2 updated lone `--fix-task` tests and the 2 renamed `--fix-task alone` exit-6 `it.each` rows) were run by name with `-t 'fix-task'` and passed (8 passed, 185 skipped). `docs/testing.md:977` names the lone form "with no `--by`, and refused with `--by`".
- TASK 2 satisfied. `git grep -n -- '--fix-task' .bkit/core/workflows` shows `--by=owner` only on the `--answer` form. The old step text ("Drop `--answer` when") is gone from the source, the render snapshot `bkit-build.none.txt` and every rendered copy (`.claude`, `.cursor`, `.opencode`, `.agents/skills`, `.agents/plugins`). The new text is in each of them.
- Derived Test Matrix: all 3 rows are covered by TASK 1's `DONE WHEN` ("the three matrix tests") and pass. Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done, and the other rows say no change. `docs/observability.md` § Error tracking: the command reports its failure to the caller. The new refusals use the existing `CommandError` usage path, so there is nothing new to log.
- No test-first audit report, decision record or gap-remediation log was supplied (none exist under the run's log folder).
- Two tests fail on this branch, and the branch's own `bkit-build.md` edit causes both. Neither is named in a `DONE WHEN` or `TEST FIRST`, so neither is a gap here: the holistic gate and the build's final test run cover them. Both were re-run in this attempt at a 1-minute load of 7.79:
  - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow and prompt folders sit exactly at the committed ceilings": workflows have 56363 words against a ceiling of 56337 (+26). `build-plan-tasks-1-log.md` logs it as BLOCKED. Only the owner can raise the ceiling (`pnpm bkit:text:ceiling update --reason`). The other way out is to shorten the text.
  - `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings": 4 findings. `.bkit/instructions.md` still lists the removed "Drop `--answer` when" line and has no entry for the new Fix now lines. An agent can close this with `pnpm instructions:sync` once the read-only `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report shows the expected change.
- Out-of-scope observation, carried from the group verify and from reading the code (no repro run): `--by=headless` or `--by=rerun` together with a lone `--fix-task` still exits 0 and ignores the `--fix-task`. The plan's second Open Questions assumption keeps that on purpose, so it is not a gap.

## Identified Gaps Log

None
