Verdict: PASS
Failures: 0
Fixable: false
Tasks: 8, 9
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

None

## Notes

- Mode `Group`, judged against `build-diff-4-1.md` (commit `bd5a71064`). Both tasks change only `detectCursorHooksUnknownEvent` and a new `quoteKey` helper in `.bkit/core/engine/checks/before/files.ts`, with `dist/checks/before/files.js` rebuilt to match. The brief's `Deviations` (no `guardrails-tiers.js` edit, no live Cursor checks) are kept: neither file is touched.
- TASK 8: at most `CURSOR_UNKNOWN_EVENTS_SHOWN = 5` keys are named, each cut to 80 characters, then `and {N} more`. A scratch probe with 300 keys of 80 control characters each gave `detect` 2471 and `action` 2593 characters with no raw control character, so the text has a fixed upper bound for any number and length of keys. The 200-key test is in `.bkit/core/engine/checks/before/index.test.ts` and passes.
- TASK 9: each key prints JSON-quoted. `JSON.stringify` escapes C0 controls, and the regex escapes U+007F-U+009F, U+2028, U+2029 and U+FEFF. A probe printed `"beforeShellExecution "`, `"\ufeffbeforeShellExecution"` and `"afterFileEdit　"` (U+3000), so no printed name equals a `CURSOR_HOOK_EVENTS` name. Both TEST FIRST tests are present and pass.
- `pnpm exec vitest run .bkit/core/engine/checks/before/index.test.ts -t "Cursor hooks"`: 6 passed, 19 skipped. All three earlier `runPreflight — Cursor hooks event keys` tests pass, Task 7's line-break test included.
- Test-first audit `build-tests-green-4-1.md`: `Enforced: true`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- The Derived Test Matrix rows for Tasks 8 and 9 each map to a test named in that task. The plan has no `Documentation Updates` section.
- Decision record `build-decision-1-6.md` (Q1 and Q2 of the challenge round, recommended B, fix now) sets these two tasks. No supplied decision record accepts a gap in this group.
- Out-of-scope observation, offered as a proposal and not counted as a gap: zero-width format characters that are neither whitespace nor control characters (for example U+200B or U+2060) are not escaped. A key with one at either end prints inside quotes but looks the same as the documented name. Task 9's `DONE WHEN` names only whitespace, a byte-order mark and control characters, so this is outside it.
- The Serena language server returned no diagnostics for `files.ts`. Its project may be set to the main checkout and not this worktree, so this is not counted as a clean type check. The group gate runs the static checks.

## Identified Gaps Log

None

