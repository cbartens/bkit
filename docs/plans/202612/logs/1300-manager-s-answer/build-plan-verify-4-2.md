Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `docs/plans/202612/logs/1300-manager-s-answer/build-plan-verify-4-1.md`: CONCERNS, 4 gaps, all `Fixable: true` (Task 8 test `answers prints a manager answer inside a bound managed run` missing; Task 9 test `counts show is unchanged outside a managed run` missing; `docs/testing.md:803` still said `by` `rerun`; `.bkit/core/.bkit/workflows.md:1089` stale-marker sentence unchanged).
- `docs/plans/202612/logs/1300-manager-s-answer/build-plan-gaps-remediate-4-1-log.md`: PASS, Fixed 4 (commit 10f8b02ac).

## Notes

- All four attempt-1 gaps are closed in the codebase:
  - `.bkit/core/engine/commands/workflow/decisions.test.ts:7638` `answers prints a manager answer inside a bound managed run` exists and passes.
  - `.bkit/core/engine/commands/workflow/decisions.test.ts:7690` `counts show is unchanged outside a managed run` exists and passes.
  - `docs/testing.md:803` now says "a `decision-answer` row with `why` `rerun`". `grep '`by` `rerun`' docs/testing.md` exits 1.
  - `.bkit/core/.bkit/workflows.md:1089` (and the mirror `.bkit/workflows.md:1089`) now says "finished runs never activate Group `2` or Group `3` exceptions". Line 1094 says the engine treats any marker that lists the FID as live, so removing a finished run's marker is the manager's job. The two lines no longer contradict each other, which meets the Q8 UPDATE field.
- Checks run, each with its result:
  - `vitest run decisions.test.ts workflow-shape.test.ts`: 665 passed. This covers all seven `TEST FIRST` tests, both new DONE WHEN tests, `check shows the same who-may-answer lines on resume` and `Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now`. A targeted `-t` run of the four DONE WHEN-named tests: 4 passed.
  - `vitest run` on `render/trackers.test.ts`, `render/hosts.test.ts`, `tools/cli-doc.test.ts`, `tools/instructions.test.ts`, `ask-point-authority.test.ts` and `owner-wait-rows.test.ts`: 465 passed.
  - `node dist/cli.js check`: exit 0, 16 advisories, no drift.
  - `pnpm bkit:text:ceiling check`: ok (rules 5751, prompts 86042, workflows 58512). `git diff d3f16b1a1~1 HEAD -- scripts/gate/bkit-text-ceiling.json` is empty, so this group left the ceiling file unchanged.
  - `tsc --outDir` into a scratch folder, compared with `dist/` by `diff -rq`: no difference. No engine source changed after attempt 1. The remediation commit touched only `decisions.test.ts` and docs.
  - Task 10's DONE WHEN `git grep`: exit 1, no output. The control search for `by=worker` hits `.bkit/core/.agents/rules.md`, `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/jsonl.md`, so the search works.
  - `pnpm bkit:gate:static` was not run as a script (rules: no `bkit:gate:*` runs). Its parts (`bkit check`, `cli-doc.test.ts`, `instructions.test.ts`, `ask-point-authority.test.ts`, `bkit:text:ceiling check`) were each run and passed.
- Derived Test Matrix rows 175-184 (Tasks 8, 9 and 10) each map to a test in its task's DONE WHEN or TEST FIRST, and each test exists and passes.
- The `Documentation Updates` rows for this group are done: `docs/data-schema.md`, `docs/observability.md`, `docs/testing.md`, `.bkit/core/.bkit/workflows.md`, `jsonl.md`, `providers.md`, `.bkit/core/.agents/rules.md` and `bkit-build.md` all show the planned edits in `build-diff-4-2.md`. The mirrors match their sources (`bkit check` exit 0).
- Test-first audit `build-tests-green-4-2.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` section.
- Decision records `build-decision-1-1.md` to `build-decision-1-4.md` cover Groups 1 to 3. None of them accepts a Group 4 gap, and none was needed.
- Carried from attempt 1, not a gap: the `docs/testing.md` `decisions.test.ts` row still says "rerun" in two clauses that describe the `route --rerun` tests.

## Identified Gaps Log

None
