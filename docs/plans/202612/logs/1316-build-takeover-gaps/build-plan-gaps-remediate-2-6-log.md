Verdict: CONCERNS
Fixed: 7

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 a folder named `*.xml` in the report folder crashes the gate — `failingReports` skips an entry that is not a file, in both scripts; the new test `both gates stay green with a folder named like a report in the report folder` failed with `EISDIR` first for the repo gate, then for the template gate, and now passes (scripts/gate/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-gate-changed.mjs)
DONE — Gap 2: TASK 8 a changed number at the start of a wrapped line passes — `marked` reads it as text, so the change is refused and a pure wrap is accepted (.bkit/core/engine/commands/workflow/tests.ts)
DONE — Gap 3: TASK 8 a wrap before `|` or `Decided (owner` is refused — the wrap before `|` is accepted; the wrap before `Decided (owner` is still refused, because the caller's instruction keeps such a line counting on its own (.bkit/core/engine/commands/workflow/tests.ts)
DONE — Gap 4: TASK 8 text after an escaped comment marker is removed — it stays as visible text, so a change in it is refused (.bkit/core/engine/commands/workflow/tests.ts)
DONE — Gap 5: TASK 8 underscores in two table cells are read as one pair — each cell is read on its own (.bkit/core/engine/commands/workflow/tests.ts)
DONE — Gap 6: TASK 8 marks inside a double-backtick span are removed — code spans stay as written (.bkit/core/engine/commands/workflow/tests.ts)
DONE — Gap 7: TASK 8 bare lines that the plan turns into bullets are refused — no code change: the plan names this as a known limit of TASK 8 ("Q67 A"), and the behaviour remains (docs/plans/202612/1316-build-takeover-gaps-plan.md)
NOTE — Reader size: 210 lines before, 55 after, both with comments and blank lines, from the first helper to the end of `markdownBlocks`. The deleted import `nextFence` had no other use in the file.
NOTE — Old against new reader, over all 13157 tracked `.md` files under `docs/plans/`: 2276 hold conditions, 13150 give the same conditions, 7 differ. Six differ only because the dash row under a table header is no longer a condition: 1079-feature-ship-opt/plan-input-1.md, 826-append-routine-workflow/ship-deferred-sweep.md, 1211-unattended-runs-wait-plan.md, 1318-protect-github-token-plan.md, 1172-word-agent-instructions/build-input-1.md and 1318-protect-github-token/build-input-1.md. In 1119-fix-antigravity-skill/build-input-1.md, one condition holds a backslash before a backtick; Markdown ends the code span there, so the new text has one backslash less.
NOTE — Within that set, 176 are `build-input-*.md` and 200 are Markdown files directly under `docs/plans/{YYYYMM}/`; 317 of these 376 hold conditions. Each of the 176 inputs was also checked against its plan: both readers refuse 46 pairs. Two pairs differ in the messages only, for the two reasons above.
NOTE — Not repaired, found while comparing. No stored file changes its result over them. (a) A table row with more cells than its header: Markdown drops the extra cells, so a change in one passes; the old reader refused it. (b) The title of a link whose text equals its address is dropped, so a change in it passes; the old reader refused it. (c) 2000 nested list markers on one line overflow the call stack and the check throws a RangeError; 1000 work, and the old reader handled 2000.
NOTE — Ledger rows in docs/deferrals.jsonl: closed `wrapped-line-number-read-as-list-marker`, `xml-folder-crashes-changed-gate` and `many-unclosed-comments-slow-plan-check` (80,000 unclosed `<!--` lines take 408 ms); `kept-conditions-refused-over-form` stays open with its text cut to the bare lines and the forms under `### Dropped`, because tables without outer pipes now pass.
NOTE — `node dist/cli.js tests plan-check --input=build-input-1.md` on this plan reads both files and exits 1 with one `accepted` problem: the input's criterion "A group gate whose every failing test is named by a later group's task is recorded, …" is worded differently in the plan. The old reader gives the same result.
NOTE — Checks: 677 of 677 tests in seven Vitest files (tests, loops, junit, gate-rerun.integration, dogfood-templates, core.integration, cli-doc) and 28 of 28 in scripts/gate/bkit-gate-changed.test.mjs pass; `tsc --noEmit`, oxlint and Prettier are clean on the changed files; `pnpm bkit:generate` exits 0 (it skipped docs/capabilities.md, because `graphify` is missing). Not run: `bkit tests changed` and every `bkit:gate:*` script, because the caller asked for named test files only.
NOTE — One earlier run of the gate script tests was stopped by a 110-second limit and left two probe folders, `.bkit/core/engine/probe-lint-g05peo` and `scripts/gate/probe-frk47I`; both were deleted.
