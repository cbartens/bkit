Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: hooks keys of the template from .bkit/shared/.cursor/hooks.json:3-8
SOURCE — TASK 1: hooks keys of the template from .bkit/shared/.cursor/hooks.json:3-8
SOURCE — TASK 2: echo entry and da97be38 shape from tests/fixtures/shipped-text/da97be38/.cursor/hooks.json:7
SOURCE — TASK 3: advisory id and action wording from the brief's Task 3 UPDATE line (checks/before/files.ts not yet written)
WROTE — TASK 1: `.bkit/core/engine/install/write.test.ts` `every hooks key of the shipped Cursor template is a documented Cursor event`
WROTE — TASK 1: `.bkit/core/engine/install/write.integration.test.ts` `every hooks key of the installed Cursor template is a documented Cursor event`
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `prunes the shipped sessionStop echo entry and drops the emptied key`
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `keeps a consumer entry under sessionStop and an edited echo command`
WROTE — TASK 2: `.bkit/core/engine/install/write.test.ts` `prints one retired-entry line for the Cursor sessionStop entry`
WROTE — TASK 2: `.bkit/core/engine/install/modules/core.integration.test.ts` `upgrade from the da97be38 Cursor hooks file leaves only documented events`
WROTE — TASK 2: `.bkit/core/engine/install/modules/core.integration.test.ts` `second upgrade of the migrated Cursor hooks file is a no-op`
WROTE — TASK 3: `.bkit/core/engine/checks/before/index.test.ts` `advises on an unknown Cursor hooks event key`
WROTE — TASK 3: `.bkit/core/engine/checks/before/index.test.ts` `no advisory when every Cursor hooks key is documented`
