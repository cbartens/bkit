Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 21: `changedTestItemMatches` falls back to bare `title.includes(testName)` and enforces rigid `[file, name]` span order on line 1 only — matched `(file, testName)` in either span order across title and prose lines before diff fence or option lines, rejected cross-file matches, and replaced substring fallback with exact normalized test-name matching (`.bkit/core/engine/commands/workflow/tests.ts`)
DONE — TASK 22: Approving one legacy `CHANGED_TESTS` item with a prose or single-span title silently clears unrelated unapproved `changedTests` entries — removed `title.includes(testName)` and `otherSpans.length === 0` wildcard, required exact normalized file and test-name match, and rejected empty `testName` in `lockBaselines` (`.bkit/core/engine/commands/workflow/tests.ts`)
DONE — TASK 23: A `changedTests` row appended to `status.jsonl` after an earlier `CHANGED_TESTS` decision is retroactively approved without owner review — bound each `CHANGED_TESTS` approval to its `status.jsonl` decision row index so only preceding `changedTests` rows are approved (`.bkit/core/engine/commands/workflow/tests.ts`)
