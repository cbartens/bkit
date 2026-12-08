Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: BKIT_CURSOR_BIN override read from env, and the not-found message naming the candidate path, from .bkit/core/engine/commands/launch.ts:111
SOURCE — TASK 1: merged environment returned by loadBkitEnv(repoRoot, baseEnv) from .bkit/core/engine/commands/launch.ts:86
WROTE — TASK 1: `.bkit/core/engine/commands/launch.test.ts` `loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env`
WROTE — TASK 1: `.bkit/core/engine/commands/launch.test.ts` `launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins`
WROTE — TASK 1: `.bkit/core/engine/commands/launch.test.ts` `launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env`
SOURCE — TASK 2: plugin listing and linked-config reads from .bkit/core/engine/checks/tips/detect.ts (listMcpServers, readJsonObject, isSafePluginDirName)
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `reads a symlinked .mcp.json and a config under a symlinked folder`
WROTE — TASK 2: `.bkit/core/engine/checks/tips/detect.test.ts` `lists a plugin folder whose name has a space or a leading dot`
SOURCE — TASK 3: refusal text "refusing to traverse symlinked directory inside checkout" from .bkit/core/engine/commands/workflow/tests.ts:462 and .bkit/core/engine/commands/workflow/tests-base.ts:997
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests.test.ts` `tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `tests base accepts --out under a linked folder and keeps its accident refusals`
SOURCE — TASK 4: Step 11 fenced block and lead line from .bkit/core/prompts/bkit-ship-conflict-resolve.md:120-137
SOURCE — TASK 4: sentinel and writeSentinel callers from .bkit/core/engine/commands/workflow/branches.ts:2556
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/branches.test.ts` `sync writes --sentinel under a linked folder inside the repository`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/branches.test.ts` `sync reports a failed --sentinel write as sentinelError and keeps its exit code`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 writes the marker with one mkdir -p and touch line`
SOURCE — TASK 5: touchedTests result shape from .bkit/core/engine/commands/workflow/tests.ts:1379; exit 11 and json.tests shape from the existing test at .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts:1732
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/tests.test.ts` `a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11`
