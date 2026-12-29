Verdict: FAIL
Strategy: STANDARD
Fixed: 2

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 6 readAncestry ps limit — readAncestry caps ps at 250 ms as planned; the test helper withPs runs its fake ps once untimed before the timed call so a cold macOS start cannot hit the limit; lib.test.ts readAncestry passes 3 of 3 runs (.bkit/core/engine/commands/lib.ts, .bkit/core/engine/commands/lib.test.ts)
DONE — Gap 2: TASK 7 Codex and OpenCode host outside the managed markers — the shared part records the host from the host argument, else from a RULES_HOST constant that the Codex, OpenCode and Antigravity hook files now declare inside bkit:start / bkit:end, so a consumer driver that passes no host still writes its host record after bkit upgrade; this repo's installed .codex/hooks/bkit-rules.cjs and .opencode/plugin/bkit-rules.js now carry it; new test "a consumer driver that names no host still records its host from the managed block" and the file's 28 tests pass (.bkit/core/hooks/session-rules-advisory.js, .bkit/core/.codex/hooks/bkit-rules.cjs, .bkit/core/.opencode/plugin/bkit-rules.js, .bkit/core/.agents/plugins/bkit/hooks/bkit-rules.cjs, .bkit/core/.bkit/providers.md, .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts)
BLOCKED — Gap 3: TASK 10 stats.test.ts "renderStatsMarkdown shows host, model and effort per run" not-green — the code renders the hosts table correctly; the planned test takes the first line starting "| build |", which is the Rows table's "| build | 1 |" printed before every run section, so a correct fix needs a planned-test rewrite (locate the row after the "### Hosts and models per run" heading), which only the tests step may make
DONE — Local test fix: the workflows.test.ts helper launchedBy runs its fake ps once untimed before readAncestry reads it, as lib.test.ts withPs does; "start records the chat that runs the workflow" 6 of 6 pass (.bkit/core/engine/commands/workflow/workflows.test.ts)
BLOCKED — Local tests: bkit tests changed --fallback=bkit:gate:static-unit exit 1 on both runs; run 1 failed on the Gap 3 planned test, on tests.test.ts change-form tests (ENOENT .github/ISSUE_TEMPLATE/bkit-change.yml, already in docs/failures.jsonl key change-form-test-reads-removed-bkit-change-yml), on two workflows.test.ts session tests (fixed above), on a shared-checkout.integration.test.ts timeout, and on a crashed named stage with mass workflows.test.ts failures; run 2 hit ENOSPC (117 MiB free on /System/Volumes/Data), test workers crashed and no shell command can start, so no clean result exists
