Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 25: Managed /bkit-ship Failure Path invoked from the main checkout ignores .worktrees/{FID}/.../status.jsonl — resolved worktree status.jsonl for ship when --file is omitted before falling back to statusLocation (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 26: grantCommand --file path emitted relative to caller cwd — added displayCwd to checkEscalateCap, checked repo/worktree containment with ../ and ..\ boundary checks in grantCommandFilePath, and passed displayCwd: ctx.cwd from failVerb (.bkit/core/engine/commands/workflow/counters.ts, .bkit/core/engine/commands/workflow/workflows.ts)
BLOCKED — TASK 27: test `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation` — source change in failVerb passes Task 27 test, but earlier recorded Task 4 test conflicts at line 325 (AssertionError: expected 'secret-token=<redacted>\\nraw error\\n' to be 'secret-token=ghp_1234567890abcdef1234...') and requires a takeover rewrite without editing the recorded test block
DONE — TASK 28: bkit status row refuses --type=allowance-granted — added allowance-granted to ENGINE_ROW_TYPES, updated status row error message to direct callers to counters grant or decisions route, and documented refusal in .bkit/core/.bkit/workflows.md and .bkit/workflows.md (.bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/status.ts, .bkit/core/.bkit/workflows.md, .bkit/workflows.md)
DONE — TASK 29: Non-transitive sort comparators in activeRunStatusRows, managerUnstickEpisodes, and tsCompare — replaced tsCompare with a strict weak ordering partitioning missing/unparseable values before finite Date.parse timestamps, used startedIdx for unparseable at strings in activeRunStatusRows, and sorted both activeRunStatusRows and managerUnstickEpisodes with tsCompare (.bkit/core/engine/ledgers/status.ts)
