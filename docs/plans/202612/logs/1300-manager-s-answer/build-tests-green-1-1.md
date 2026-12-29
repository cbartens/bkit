Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1300-manager-s-answer-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun" | red | passed |
| 1 | `.bkit/core/engine/ledgers/migrate.test.ts` "migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row" | red | passed |
| 1 | `.bkit/core/engine/install/version-file.test.ts` "mergeCanonicalHashes keeps status logs out of canonicalHashes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes" | red | passed |
| 1 | `.bkit/core/engine/install/modules/core.integration.test.ts` "migrateDecisionAnswerBy rewrites the status logs of a linked worktree" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an automatic Stop by worker stays automatic in a live session" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/counters.test.ts` "a Try again with why rerun does not count as the owner continuing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by owner with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate re-run answered by manager with why rerun resolves the failed gate" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records by worker with why ask:false at an ask:false point" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker records why headless in a headless run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply --by=worker refuses an ask:true point in an attended run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "apply refuses a retired --by value and names owner, manager and worker" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun records Try again by owner with why rerun" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "record writes by worker on every row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a choice line names who decided before how" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager answer in a managed run reaches the build summary" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "a manager Accept is listed as assumed, not confirmed by you, at ship" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "the build, debug and design lines end in summaries listing every choice" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor matches a marker line naming the FID or its issue number" | red | passed |
| 4 | `.bkit/core/engine/commands/lib.test.ts` "managedRunFor finds the marker from a linked worktree" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "route --rerun in a bound managed run records Try again by manager with why rerun" | red | passed |

## Gaps

None.
