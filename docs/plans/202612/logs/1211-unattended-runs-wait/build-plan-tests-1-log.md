Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log
SOURCE — TASK 1: label transition payload and tracker state from .bkit/core/engine/commands/workflow/issues.ts:230
SOURCE — TASK 1: tracker adapter response shapes from .bkit/core/engine/commands/workflow/tracker.ts:1109
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `adds bkit:question while keeping the phase label and setting review state`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:question on phase start, failed, and next transitions`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `rejects --question=on combined with --phase, --failed=on, or --next`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `writes bkit:question with --write across github, linear, and jira`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/issues.test.ts` `clears bkit:failed when --question=on is set`
SOURCE — TASK 2: handover artifacts and comment delivery from .bkit/core/engine/commands/workflow/workflows.ts:1443
SOURCE — TASK 2: failed-label fallback payload from .bkit/core/engine/commands/workflow/workflows.ts:1036
SOURCE — TASK 2: Linear label and state writes from .bkit/core/engine/commands/workflow/tracker.ts:1121
SOURCE — TASK 3: current decision-counts and decision-answer shapes from .bkit/core/engine/ledgers/status.ts:918
SOURCE — TASK 3: automatic Stop and folded current decision matching from .bkit/core/engine/commands/workflow/open-decision.ts:284
SOURCE — TASK 3: permitted owner/manager loop continuation from .bkit/core/engine/commands/workflow/counters.ts:518
SOURCE — TASK 3: allowance-granted record shape from .bkit/core/engine/commands/workflow/counters.ts:980
SOURCE — TASK 3: ship handover question and resume line from .bkit/core/workflows/bkit-ship.md:876
SOURCE — TASK 4: parsed canonical rule and clause bodies from .bkit/core/engine/tools/instructions-sources.ts:150
SOURCE — TASK 4: workflow-labels clause parser from .bkit/core/engine/tools/instructions.ts:153
SOURCE — TASK 4: tracker utility Labels and Status branches from .bkit/core/prompts/bkit-utility-update-tracker.md:122
SOURCE — TASK 4: installed/source managed block byte comparison from .bkit/core/engine/audits/repo/rules-sync.test.ts:60
SOURCE — TASK 3: manager loop authority and owner-only verify-gap acceptance from .bkit/workflows.md:1114
SOURCE — TASK 3: active managed-run marker lookup from .bkit/core/engine/commands/lib.ts:1225
WROTE — TASK 4: `.bkit/core/engine/audits/repo/rules-sync.test.ts` `managed rules block names bkit:question alongside bkit:failed`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question sets bkit:question and prints label transition`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post without --question leaves bkit:question unset`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `handover --post --question --no-comment restores bkit:question without posting a comment`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --post drops bkit:question when adding bkit:failed`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 1 with the handover question when debug or ship stopped without a decision file`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting accepts only a complete answer from the owner or a permitted manager`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting rejects automatic stops and incomplete, unauthorized or unrelated answers`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting locates the feature build from main for ship and debug`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting exits 0 for a completed or failed run`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row`
WROTE — TASK 4: `.bkit/core/engine/tools/instructions.test.ts` `tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure`
WROTE — TASK 4: `.bkit/core/engine/tools/instructions.test.ts` `update-tracker preserves bkit:question in review state without next labels`
