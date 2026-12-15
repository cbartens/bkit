Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: transcriptFile path layout from .bkit/core/engine/shared/chats.ts:1522
SOURCE — TASK 1: agyTranscriptRecords PLANNER_RESPONSE shape from .bkit/core/engine/shared/chats.ts:1526
SOURCE — TASK 1: opencodeRecords session_message shape from .bkit/core/engine/shared/chats.ts:1076
SOURCE — TASK 1: listOpencode session_v2 schema from .bkit/core/engine/shared/chats.ts:1140
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readAntigravityContextSize reads last PLANNER_RESPONSE tokens via 256 KiB tail read`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readAntigravityContextSize reports missing, unparseable, no-tokens, oversize-record, and invalid id`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `agyTranscriptRecords and opencodeRecords share token validation and reject negative or missing token fields`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize reads last completed assistant message tokens from opencode.db`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `readOpencodeContextSize reports missing, unparseable, no-tokens, and invalid id`
WROTE — TASK 1: `.bkit/core/engine/shared/chats.test.ts` `listOpencode honors ListOptions.opencodeDb override for isolated testing`
SOURCE — TASK 2: ENGINE_ROW_TYPES refusal check from .bkit/core/engine/commands/workflow/status.ts:1211
SOURCE — TASK 2: MARK_ROWS moment row set from .bkit/core/engine/commands/workflow/run-facts.ts:541
SOURCE — TASK 2: rebasePaused gitdir check from .bkit/core/engine/ledgers/journal.ts:55
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/status.test.ts` `status row refuses compaction-advice and points to steps finish`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `stepsBlock skips compaction-advice moment rows`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `compactionStateFor maps every platform and override combination to native, recommend-once, or limitation`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice returns null for kill switch, paused rebase, unknown chat, native host, and limitation host`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice stays silent below window and fires once per chat fingerprint per run with no re-arm`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice carries a pending posted false advice row preserving stepLabel until a later step posts and writes delivered`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice logs and records unreadable once per chat per run with the reason`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice fires identically for an opencode session over the window`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` `prepareCompactionAdvice and finalizeCompactionAdvice fail open on thrown errors with one stderr line`
SOURCE — TASK 3: steps finish buildComment / postForVerb / writeStepRow flow from .bkit/core/engine/commands/workflow/steps.ts:2162
SOURCE — TASK 3: launchedBy pre-warmed ps stub pattern from .bkit/core/engine/commands/workflow/workflows.test.ts:173
SOURCE — TASK 3: vitest.setup.ts host env strip block from vitest.setup.ts:74
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish appends compaction advice sentence to comment and progressLine and commits advice row`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish carries an unposted advice sentence to the next posted step comment and writes delivered`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish records unreadable advice row and stderr line once per chat without failing the step`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/run-facts.test.ts` `vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars`
SOURCE — TASK 7: steps done build-plan-verify refusal guard from .bkit/core/engine/commands/workflow/steps.ts:2503
SOURCE — TASK 7: steps done CODE_STEPS and PLAN_TESTS_STEP refusal guard from .bkit/core/engine/commands/workflow/steps.ts:2472
SOURCE — TASK 7: ALLOWED_FLAGS --allowed flag name from .bkit/core/engine/commands/workflow/steps.ts:524
SOURCE — TASK 7: build/build-plan-current required attempt field from .bkit/core/engine/commands/workflow/steps.ts:632
PASSES — TASK 7: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent`: Task 3 compaction advice wiring in .bkit/core/engine/commands/workflow/steps.ts already advises only in steps finish while steps done and steps gate stay silent
