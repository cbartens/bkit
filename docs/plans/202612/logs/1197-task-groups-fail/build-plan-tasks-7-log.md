Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 19: A `bkit:generate` script that deletes `package.json` or writes non-object JSON (`null`, `[]`, string or number) and exits 0 bypasses `packageParseProblem`, letting `bkit steps finish` commit a destroyed manifest when `HEAD` lacks `bkit.workflows` or misreport a workflows-key change without restoring `package.json` when `HEAD` has one — already satisfied by Group 3 Task 11 (`packageParseProblem` and restore/refusal in `steps.ts`); verified `steps.test.ts` (327/327 pass), `bkit:check:dist` (exit 0), and `bkit tests changed` (exit 0) (.bkit/core/engine/commands/workflow/steps.ts:1352,2195)
