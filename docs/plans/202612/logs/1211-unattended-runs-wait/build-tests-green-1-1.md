Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "adds bkit:question while keeping the phase label and setting review state" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "clears bkit:question on phase start, failed, and next transitions" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "rejects --question=on combined with --phase, --failed=on, or --next" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "writes bkit:question with --write across github, linear, and jira" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "clears bkit:failed when --question=on is set" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question sets bkit:question and prints label transition" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post without --question leaves bkit:question unset" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question --no-comment restores bkit:question without posting a comment" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "fail --post drops bkit:question when adding bkit:failed" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 1 with the handover question when debug or ship stopped without a decision file" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting accepts only a complete answer from the owner or a permitted manager" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting rejects automatic stops and incomplete, unauthorized or unrelated answers" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting locates the feature build from main for ship and debug" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 0 for a completed or failed run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "update-tracker preserves bkit:question in review state without next labels" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` "managed rules block names bkit:question alongside bkit:failed" | red | passed |

## Gaps

None.
