Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 13: settledQuestionEntries section scan and None. sentinel from .bkit/core/engine/commands/workflow/decisions.ts:755-765
WROTE — TASK 13: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses settled-questions files with subheadings or an empty section instead of silently exiting 0`
SOURCE — TASK 14: hasDecisionKey from .bkit/core/engine/commands/workflow/decisions.ts:567-584 and decision fold/defaultStatus from .bkit/core/engine/ledgers/telemetry.ts:270,949-954,2237-2274
WROTE — TASK 14: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses SUPERSEDED docs/decisions.jsonl keys as settle-point evidence after folding`
SOURCE — TASK 15: redactUrlCredentials and authority check from .bkit/core/engine/commands/workflow/decisions.ts:587-614
WROTE — TASK 15: `.bkit/core/engine/commands/workflow/decisions.test.ts` `redacts embedded credentials on triple-slash http(s):// --evidence URLs and refuses empty userinfo`
SOURCE — TASK 16: --from-settled path handling from .bkit/core/engine/commands/workflow/decisions.ts:1201-1212
WROTE — TASK 16: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses empty or directory --from-settled paths with exit 2 instead of throwing EISDIR`
SOURCE — TASK 17: validateEvidence URL validation from .bkit/core/engine/commands/workflow/decisions.ts:592-614
WROTE — TASK 17: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors`
