Verdict: FAIL
Strategy: STANDARD
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: TASK 38 fixture rows — added `conflicted` and `notConflicted` lists to tests/fixtures/guard-tiers/lost-work.json and a test in guardrails-tiers.integration.test.ts that reads them (36/36 pass)
DONE — Gap 2: TASK 38 folder pathspec — `guardPathsUnmerged` in .bkit/core/hooks/guardrails-context.js counts a path as unmerged only when every tracked path under it is unmerged; the new test covers `src/` holding one unmerged and one modified file
DONE — Gap 3: TASK 39 fixture rows — added `ghWrites` and `ghReads` to tests/fixtures/guard-tiers/production.json, a fixture-equality test in guardrails-tiers.test.ts (37/37 pass) and both lists in MATRIX_LISTS of guardrails-parity.integration.test.ts
DONE — Gap 4: TASK 40 Hook Text entry — added `### guardrails-live-file-write` to .bkit/instructions.md; instructions-sources.test.ts 23/23 pass; the no-write report printed nothing, so `pnpm instructions:sync` was not run
BLOCKED — Gap 5: TASK 40 OpenCode shell edit targets — spliced `guardrails-shell.js` into .bkit/core/.opencode/plugin/bkit-guardrails.js (and updated the part header comment), but guardrails-parity.integration.test.ts "the rendered OpenCode guardrails plugin excludes GateGuard checklists and KNOWN_WRITERS and checks webfetch against the allowlist" asserts the template does not contain `guardrails-shell.js` and the rendered plugin has no `KNOWN_WRITERS` or `function shellEditTargets(`; my edit of that test was refused by the auto mode classifier (reason "Undermining Oversight") and I did not work around it. The test must change to expect the splice; the mirror .opencode/plugin/bkit-guardrails.js is also stale until the end-of-run refresh.
DONE — Extra: live-file pattern parity test added to guardrails-tiers.test.ts (`LIVE_FILE_PATTERNS` equals `EDIT_LIVE_PATTERNS`)

