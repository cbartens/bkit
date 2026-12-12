Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1180-rules-one-decision-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/tools/instructions-sources.test.ts` "decision-order and decide-or-ask match their rules.md master" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "every decision-order carrier holds the rule and no prompt holds decide-or-ask" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "Decision order preserves floors and ordered goal decisions" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "check refuses a new Recommended line without a step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "strict new recommendation checks preserve both historical pause layouts" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "headless apply and record carry the step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "assumed grill rows keep each question's reason" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/summary.test.ts` "decisions taken without you print the step" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "new recommendations reject invalid steps and preserve unresolved blockers" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "generated loop recommendations carry a deciding step" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "CLI decision provenance survives persistence and resume" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "decided.by follows the writer kind" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "a hand-written decided.by is refused" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append records step and goal in decided" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "agent-written decision rows are listed for the owner" | red | passed |
| 5 | `.bkit/core/engine/ledgers/telemetry.test.ts` "optional decided provenance validates its new fields without requiring a legacy backfill" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real ledger append refuses supplied attribution without changing bytes" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "real appended decision revisions reach only their run summary after resume" | red | passed |

## Gaps

None.
