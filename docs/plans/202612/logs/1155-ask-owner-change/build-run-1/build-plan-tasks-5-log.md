Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 13: headless debug sensitive-file question routes on RUNTIME_HEADLESS — Step 2 holds runtimeHeadless from runtime assert; Step 6 sub-step 5 takes Loop Question steps 5-6 with no owner-pause row when it is true (.bkit/core/workflows/bkit-debug.md)
DONE — TASK 14: debug sensitive-file question re-asks on a reply that is neither Approve nor Stop — explicit Stop branch, plain-text re-ask with a fresh owner-pause row, "yes" never answers line; Step 8 sub-step 3 routes the same way (.bkit/core/workflows/bkit-debug.md)
DONE — TASK 15: owner sensitive-file Fix now stays readable after a later Decision Pause — plan-tasks and both gaps-remediate Read lines add each older build-decision file with an owner Fix now on a Sensitive files question, read only for that approval (.bkit/core/workflows/bkit-build.md)
DONE — TASK 16: debug approval covers only the asked change — Step 6 holds each file with its approved change, Step 8 clears SENSITIVE_APPROVED on entry, remediate and soak block a sensitive-file change the approval does not name (.bkit/core/workflows/bkit-debug.md, .bkit/core/prompts/bkit-debug-failure-remediate.md, .bkit/core/prompts/bkit-debug-failure-soak.md)
DONE — TASK 17: bkit-debug-failure-reproduce carries the Sensitive files rule verbatim and logs BLOCKED — {test} — Sensitive files: {file} not approved through the shared sensitive-file-blocked clause (now "makes a sensitive-file change", synced into the build prompts); its Test-only files line is specialised without the tsconfig.json example; the carrier assertion in instructions.test.ts lists nine carriers (.bkit/instructions.md, .bkit/core/prompts/bkit-debug-failure-reproduce.md, .bkit/core/engine/tools/instructions.test.ts)
BLOCKED — bkit:generate: [graph] graphify 0.9.127 is installed; the register is built with 0.9.111. (bkit:graph:refresh exit 1; build, cli:sync, instructions:sync, upgrade and render snapshots ran)
DONE — TASK 17: restored the recorded name and body of the instructions.test.ts test "the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording"; its rewrite belongs to takeover TASK 20; the CARRIERS list outside the test body keeps bkit-debug-failure-reproduce (.bkit/core/engine/tools/instructions.test.ts)
