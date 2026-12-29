Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- TASK 1 satisfied. `apply` in `.bkit/core/engine/commands/workflow/decisions.ts` drops `required` from `--by`, accepts a missing `--by` only for a lone `--fix-task`, refuses `--by=owner` with a lone `--fix-task` ("--fix-task alone takes no --by: …"), refuses `--answer` without `--by` ("--answer needs --by=owner"), and the summary and flag help match. `dist/commands/workflow/decisions.js` carries the same change. `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` unbolded. The `docs/testing.md` row names the lone form with no `--by`. Ran `vitest run` on `decisions.test.ts`, `tools/cli-doc.test.ts`, `render/trackers.test.ts` and `audits/workflows/workflow-shape.test.ts`: 4 files, 682 tests passed. All 7 `TEST FIRST` tests were run by name with `-t 'fix-task'` and passed.
- TASK 2 satisfied. `git grep -n -- '--fix-task' .bkit/core/workflows` shows `--by=owner` only on the `--answer` form (line 299), and the lone form has no `--by` (line 303). The render snapshot `bkit-build.none.txt` and the installed copies (`.claude`, `.cursor`, `.opencode`, `.agents/skills`, `.agents/plugins`) carry the two commands, and no rendered copy keeps the old one-command text.
- Derived Test Matrix: all 3 rows are named in TASK 1's `DONE WHEN` ("the three matrix tests") and pass. Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done; the rest say no change. `docs/observability.md`: the new refusals are usage errors raised through the existing `CommandError` path, with nothing new to log.
- Test-first audit `build-tests-green-1-1.md`: `Enforced: true`, `Verdict: PASS`, 0 gaps, and no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections. No decision records and no gap-remediation logs were supplied.
- Not a gap under the group-gate rule, but the gate will fail on these two tests, which the group's own changes broke (neither is named in a `DONE WHEN` or `TEST FIRST`):
  - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "bkit's own workflow and prompt folders sit exactly at the committed ceilings" fails: workflows have 56363 words against a ceiling of 56337 (+26, all in `.bkit/core/workflows/bkit-build.md`). `build-plan-tasks-1-log.md` already logs this as BLOCKED. Only the owner can raise the ceiling (`pnpm bkit:text:ceiling update --reason`); the other fix is to shorten the text.
  - `.bkit/core/engine/tools/instructions-coverage.test.ts` "has no coverage findings" fails. `.bkit/instructions.md` has no entry for the new `bkit-build.md` lines 296, 297 and 301, and still lists the removed line "Before `tests plan-check`, record `{N}`, … Drop `--answer` when …". `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` (read-only) reports the same 4 findings. The plan-tasks log does not mention this. An agent can fix it with `pnpm instructions:sync` once that report shows the expected change.
- `.bkit/instructions.md` also changed in the group diff: the `Close squash` row and the `bkit-build:488→493` line shift. This is the upgrade re-rendering text that `.bkit/core/.bkit/workflows.md` already held at the group start (`eab1e861c`), not scope creep. `.bkit/friction.jsonl` gained one engine-written row.
- Out-of-scope observation, from reading the code only (no repro run): `--by=headless` or `--by=rerun` together with a lone `--fix-task` still exits 0 and ignores the `--fix-task`, the same as before this change. The plan's Success Criteria say "a lone `--fix-task` passed together with `--by` is a usage error", but TASK 1's `UPDATE` field and the Edge Cases table cover only `--by=owner`, and no workflow passes those combinations. This is a proposal for a follow-up, not a gap.
- Run-limit note: one test run (`instructions-coverage`, `instructions-sources`, `agent-wording`) started while the 1-minute load was 10.69, above the limit of 10. The coverage test was then re-run at a load of 9.83, with the same result.

## Identified Gaps Log

None
