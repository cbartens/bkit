Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 19: warning "not written, because git does not ignore it" with the keys file path from .bkit/core/engine/install/cloud-env.ts:383
SOURCE — TASK 19: refusal "resolves outside this checkout" from .bkit/core/engine/commands/lib.ts:930
SOURCE — TASK 19: refusal "not issued in this repository" from .bkit/core/engine/commands/lib.ts:917
WROTE — TASK 19: `.bkit/core/engine/commands/launch.integration.test.ts` `the listing for the shell starts no configured command`
WROTE — TASK 19: `.bkit/core/engine/install/cloud-env.test.ts` `the keys file is not written in a folder that is its own Git folder and does not ignore it`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/status.test.ts` `refuses an invocation whose log folder is a Git folder with its own work tree`
WROTE — TASK 19: `.bkit/core/engine/commands/workflow/status.test.ts` `rebuilds no receipt from a log folder that is a Git folder with its own work tree`
