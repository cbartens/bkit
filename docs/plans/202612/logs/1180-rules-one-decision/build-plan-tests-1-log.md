Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: Decision order/Decide or ask bullets are single-line "- **Label:**" bullets from .bkit/core/.agents/rules.md:32
SOURCE — TASK 2: carrier names come from the store entry `carry:` line in .bkit/instructions.md:119
WROTE — TASK 1: `.bkit/core/engine/tools/instructions-sources.test.ts` `decision-order and decide-or-ask match their rules.md master`
WROTE — TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `every decision-order carrier holds the rule and no prompt holds decide-or-ask`
WROTE — TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `Decision order preserves floors and ordered goal decisions`
SOURCE — TASK 4: new Recommended form "step {n}: {why}" and "step 6 (goal: {goal}): {why}" from plan-v2-reviewed.md:422 (goal syntax chosen by this test); counts/check refusal exit EXIT_BAD_DECISION from .bkit/core/engine/commands/workflow/decisions.ts:153; grill line form "- Q{n} {title}: {answer} — step {n}: {reason}" chosen by this test, legacy form from decisions.ts:411
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `check refuses a new Recommended line without a step`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `strict new recommendation checks preserve both historical pause layouts`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `headless apply and record carry the step`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `assumed grill rows keep each question's reason`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `new recommendations reject invalid steps and preserve unresolved blockers`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `generated loop recommendations carry a deciding step`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/summary.test.ts` `decisions taken without you print the step`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `CLI decision provenance survives persistence and resume`
SOURCE — TASK 5: decided.by checks run through validate() (writer kind from the row by block: subagent -> agent, orchestrator -> owner) since DONE WHEN names no exported derivation function; row path validate(row) then writerProblem(row) from .bkit/core/engine/commands/workflow/ledgers.ts:1960
WROTE — TASK 5: `.bkit/core/engine/ledgers/telemetry.test.ts` `decided.by follows the writer kind`
WROTE — TASK 5: `.bkit/core/engine/ledgers/telemetry.test.ts` `a hand-written decided.by is refused`
WROTE — TASK 5: `.bkit/core/engine/ledgers/telemetry.test.ts` `optional decided provenance validates its new fields without requiring a legacy backfill`
SOURCE — TASK 5: concurrent runs modelled as two status logs (months 202611/202612, same workflow and feature) sharing one ledger, because a stale-run invocation is refused in one log (ledgers.ts invocation check "stale: a newer build run has started"); private receipts live under <git common dir>/bkit-outbox from .bkit/core/engine/ledgers/status.ts:860
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume`
SOURCE — TASK 5: SummaryInput field `agentDecisions` (the run's linked canonical agent ledger rows) chosen by this test; SummaryInput has no such field at .bkit/core/engine/commands/workflow/summary.ts:140
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/summary.test.ts` `agent-written decision rows are listed for the owner`
