Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1102-ledgers-summaries-good-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate requires a single-line non-empty summary across all 11 kinds with no length cap" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "older rows without summary remain readable through parse fold and queryLedger" | red | passed |
| 1 | `.bkit/core/engine/commands/comply.test.ts` "buildComplianceRows writes a one-sentence summary per rule row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "restateOutcome writes an updated summary and handles older summaryless outcome rows" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "append refuses missing or blank summary across all append ledgers and accepts long summaries" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "triage backfills summary when adjudicating an older summaryless deferral row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` "auditLedgerRows backfills summary when carrying an older summaryless failure row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/roadmap.test.ts` "roadmap feature stamps summary on new feature rows and refuses summaryless row input" | red | passed |
| 3 | `.bkit/core/engine/ledgers/journal.test.ts` "appendFrictionRow backfills summary while preserving triaged fields on an older summaryless winner" | red | passed |
| 3 | `scripts/harvest/bkit-harvest.test.mjs` "chatRow and runRows stamp privacy-safe one-sentence summaries" | red | passed |
| 3 | `scripts/harvest/bkit-harvest.test.mjs` "writableRows skips a chat or run row missing a summary" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger update utilities check and repair row summaries across all four ledgers" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "ledger-query-each states why cross-ledger impact queries whole rows" | red | passed |
| 5 | `.bkit/core/engine/tools/instructions.test.ts` "prompt and workflow ledger reads use brief with key or state why whole rows are needed" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/context.test.ts` "ledger-scan help states why whole matching ledger lines are written" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` "auditLedgerRows replaces multiline prior summary and sanitizes title newlines so rows pass validate" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief and key filter resolve null or empty key on composite stats rows to composite identity" | red | passed |
| 9 | `.bkit/core/engine/ledgers/telemetry.test.ts` "queryLedger matches composite identity when a stats row carries an empty string key" | red | passed |
| 10 | `.bkit/core/engine/commands/comply.test.ts` "buildComplianceRows sanitizes large whitespace-padded evidence in linear time without ReDoS" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` "auditLedgerRows sanitizes large whitespace-padded finding titles in linear time without ReDoS" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS" | red | passed |

## Gaps

None.
