Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 18: a line naming the profile is `extends` or `default_permissions` set to `bkit` in either quote style from .bkit/core/engine/install/codex-config.ts:239
SOURCE — TASK 18: the profile tables and keys the merge writes (permissions.bkit, network.enabled, filesystem, :workspace_roots) from .bkit/core/engine/install/codex-config.ts:39
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `removes the whole bkit profile unless a remaining line names it`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `writes the bkit cache and direnv filesystem grants and keeps consumer filesystem keys per key`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `keeps a profile name the consumer chose in default_permissions and extends through merge and strip`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `adds no network or write grant to a bkit profile that extends read-only`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder the consumer denied or made read-only`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `strips every entry that holds bkit's value after the consumer tightened a setting`
WROTE — TASK 18: `.bkit/core/engine/install/codex-config.test.ts` `adds no write grant below a folder closed in an inline table or by an unknown value`
