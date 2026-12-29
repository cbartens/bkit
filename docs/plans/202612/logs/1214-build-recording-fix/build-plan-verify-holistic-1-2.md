Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 1
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

1 of 1 (the plan has one group, `TASK GROUP 1: Lone fix-task without --by`).

## Integration Gaps

0. The engine change (Task 1) and the workflow text (Task 2) still agree after the holistic gap fix:

- `bkit-build.md:298` now carries only the lone form (`--file` and `--fix-task`, no `--by`), which `apply.run` in `decisions.ts` accepts. The sentence above it says to add `--by=owner --answer=Q{n}={letter}` for an answer given in the call. The command that results is the answering form, which `apply.run` accepts with `--by=owner` and refuses without it ("--answer needs --by=owner").
- `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` as not required, with the same summary as the spec. `dist/commands/workflow/decisions.js` mirrors the source change line for line.
- The `decisions-apply-owner` allow tier in `.bkit/core/hooks/guardrails-tiers.js` matches only `--by=owner`. The lone form no longer carries that flag, which is the change the plan asks for.
- `git grep -n -- '--fix-task' .bkit/core/workflows .bkit/core/prompts` lists only `bkit-build.md:298` (the lone form) and `:376` (a checklist line). No workflow passes `--by` with a lone `--fix-task`. The old text "Drop `--answer` when" appears only in run log files, never in a source, render snapshot or installed copy.

The shape mismatch in Task 2 (one command where the plan asks for two) is a task `DONE WHEN` gap, logged below. It is not an integration gap.

## Previously Attempted

- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-1-1.md`: group 1 verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-verify-holistic-1-1.md`: holistic verify, attempt 1, `Verdict: PASS`, Tasks 1 and 2.
- `docs/plans/202612/logs/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-1-log.md`: fixed the two gate failures (the agent-text-ceiling test and the instructions-coverage test) in commit `8d92ae353`. The first fix merged the two Fix now commands into one.

## Notes

- TASK 1 satisfied. Ran `vitest run` on `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/tools/cli-doc.test.ts`, `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` and `.bkit/core/engine/tools/instructions-coverage.test.ts` at a 1-minute load of 8.93: 5 files and 396 tests passed. All 7 `TEST FIRST` tests were run by name with `-t 'fix-task'` at a load of 9.57: 8 passed and 185 skipped. `docs/testing.md:977` names the lone form "with no `--by`, and refused with `--by`". `dist/commands/workflow/decisions.js` matches the source change. I did not run `pnpm build`, because the agent contract forbids it.
- TASK 2 not satisfied (gap logged). The UPDATE field says "two commands replace the one command", and the `DONE WHEN` says the snapshot "shows the same two commands". After `8d92ae353`, the source, `bkit-build.none.txt` and every rendered copy show a single bash block. That block holds the lone form, and a prose sentence tells the agent to add `--by=owner --answer=…`. The behaviour is correct: the engine accepts both resulting shapes, and no lone `--fix-task` carries `--by`. But the deliverable no longer has the shape the plan specifies, and no decision record accepts the change. The other two `DONE WHEN` clauses hold: the `git grep` check is clean, and the installed copies match the snapshot (`render/trackers.test.ts` passes). The fix has to stay within the workflows word ceiling of 56337, which the text currently sits at exactly. It is `Fixable: true` because the plan already makes the choice (two commands), so the fix round can restore them by tightening the wording. If that cannot fit, only the owner can raise the ceiling (`pnpm bkit:text:ceiling update --reason`) or accept the one-command form.
- Derived Test Matrix: all 3 rows are covered by TASK 1's `DONE WHEN` ("the three matrix tests") and pass. Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done, and the other rows say no change. `docs/observability.md`: the new refusals use the existing `CommandError` usage path, so there is nothing new to log.
- Both gate failures from attempt 1 are closed. The remediation gate log (`.git/bkit-outbox/1214-build-recording-fix/build-plan-gaps-remediate-holistic-1-1-gate.log`) ends with "every stage passed". I re-ran both tests here, and both passed.
- No test-first audit report and no decision record (`build-decision-*.md`) were supplied. The glob matched no file.
- Out-of-scope observation: `docs/capabilities.md` in the run diff changes the generated `worktrees` symbol count from 88 to 89. That diagram is regenerated and is unrelated to this plan, so it is not a gap.
- Carried from earlier attempts, and not a gap: `--by=headless` or `--by=rerun` together with a lone `--fix-task` still exits 0 and ignores the `--fix-task`. The plan's second Open Questions assumption keeps this on purpose.

## Identified Gaps Log

TASK 2: `.bkit/core/workflows/bkit-build.md` § Decision Pause, Fix now (line 298) and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` show one command (the lone form) plus a sentence telling the agent to add `--by=owner --answer=Q{n}={letter}`, not the two commands the task's UPDATE and DONE WHEN ("shows the same two commands") require; the holistic gap fix (commit 8d92ae353) merged them to stay at the workflows word ceiling (56337) — restore the answering command and the lone command as two command lines within the ceiling — Fixable: true
