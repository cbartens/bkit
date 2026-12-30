Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 12, 13, 15, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 4`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

Tasks 12, 13, 15 and 18 meet their `DONE WHEN`. Task 11 does so except for one case, logged below.

- **Tests:** the two planned test files pass (510 tests), and so do four related files (441 tests): `open-decision.test.ts`, `workflows.test.ts`, `shell-permissions.test.ts` and `guardrails-tiers.test.ts`. `tsc --noEmit` printed no errors. The test-first audit reports `Enforced: true`, no gaps and nothing unproven. No full suite and no gate was run.
- **Task 11, what works:** the summary names the removed case after a restart, for build and for debug, and an owner's answer to the same question ends the check.
- **Task 11, the gap:** a scratch script called `buildSummary` with a manager's guard fix titled `Task 4` in the earlier run. After a restart the summary names the removed case. When the owner then answers an unrelated question titled `Task 4` in another decision file, it no longer does. When that question is titled `Task 5`, it still does. The script passed the rows directly, not through the command line.
- **Tasks 12, 15 and 18, pattern:** over 15584 tracked files, `namesGuardFile` loses no old match and gains 49. All 49 are hook files, `gateguard-*` or `guardrails-*` tests, or stored copies of hooks. Every shared part that the shell and edit guard hooks include matches, and `src/hooks/useThing.ts` does not.
- **Task 13:** the planned test covers the Claude, Cursor, Codex and OpenCode hook folders. The pattern also matches `.opencode/plugins/` and `.agents/plugins/{name}/hooks/`.
- **Copies:** the guard pattern in `dist/` equals the source, and the diff shows the same change in the other two built files.
- **Limits kept:** the group changes no hook, no "must be blocked" case and no `bkit-text-ceiling.json`. It only adds lines to the two test files.
- **Sensitive files:** `build-decision-1-1.md` (`Q26 A`, by the owner) lists `decisions.ts`, `summary.ts` and `dist/`. `workflows.ts` is not on that list. Its one new field stays inside the manager's limit for Task 11, which the brief quotes; no supplied decision record holds that answer.

## Identified Gaps Log

TASK 11: `earlierGuardFix` in `.bkit/core/engine/commands/workflow/summary.ts:568` — a newer owner answer to a different question ends the guard check when both questions have the same title. The build workflow titles every ordinary verify item only `Task {N}` (`.bkit/core/workflows/bkit-build.md` § Decision Pause) and every plan review `Plan review`, so an owner's answer to another `Task 4` item in a later decision file counts as covering the manager's guard fix, and the summary no longer names the removed "must be blocked" case after a restart. `DONE WHEN` allows this only when the owner answered the same question. Count a title match only when both questions name the same guard file, and add a test with two different questions of one title — Fixable: true
