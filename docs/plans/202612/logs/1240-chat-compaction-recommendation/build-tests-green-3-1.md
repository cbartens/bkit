Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1240-chat-compaction-recommendation-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "finalizeCompactionAdvice stamps statusTimestamp so runStatusRows keeps same-second advice rows" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock measures a forked opencode session peak by member fingerprint without counting its parent" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock classifies an Antigravity db chat with tokenless gen_metadata as sizeUnreadable instead of peak 0" | red | passed |
| 11 | `.bkit/core/engine/shared/chats.test.ts` "readOpencodeContextSize returns unparseable instead of throwing when session_message schema lacks expected columns" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory" | red | passed |

## Gaps

None.
