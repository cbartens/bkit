Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: status row shape (workflow, type, by, assumed) from docs/plans/202611/logs/1019-git-rules-shell/status.jsonl
SOURCE — TASK 1: result shape {text, rewritten, dropped} from .bkit/core/engine/ledgers/migrate.ts:44
WROTE — TASK 1: `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText rewrites old decision-answer by values to worker and owner with why rerun`
WROTE — TASK 1: `.bkit/core/engine/ledgers/migrate.test.ts` `migrateStatusAnswerText leaves other rows, by ship and rewritten rows unchanged and drops an old copy of a rewritten row`
WROTE — TASK 1: `.bkit/core/engine/install/version-file.test.ts` `mergeCanonicalHashes keeps status logs out of canonicalHashes`
SOURCE — TASK 1: worktree listing via git worktree list --porcelain from .bkit/core/engine/commands/workflow/plans.ts:495
WROTE — TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy (via runBkitDocs) rewrites old status rows once and a dry run records the same writes`
WROTE — TASK 1: `.bkit/core/engine/install/modules/core.integration.test.ts` `migrateDecisionAnswerBy rewrites the status logs of a linked worktree`
SOURCE — TASK 2: automatic-Stop skip in a live session from .bkit/core/engine/commands/workflow/open-decision.ts:352
SOURCE — TASK 2: loop branch of continuedByOwner (owner|manager Try again) from .bkit/core/engine/commands/workflow/counters.ts:553
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an automatic Stop by worker stays automatic in a live session`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/counters.test.ts` `a Try again with why rerun does not count as the owner continuing`
SOURCE — TASK 2: gate re-run row match (by rerun only) from .bkit/core/engine/commands/workflow/summary.ts gateRerunPause
SOURCE — TASK 3: choiceLine who = (why, runtime) from .bkit/core/engine/commands/workflow/summary.ts:515
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by owner with why rerun resolves the failed gate`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate re-run answered by manager with why rerun resolves the failed gate`
PASSES — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by owner clears the no-code fixer's FAIL when its gate passes directly`: existing owner row already matches today's reader (not a planned entry; kept as the owner counterpart)
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by worker clears the no-code fixer's FAIL when its gate passes directly`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `a gate-only Try again by manager clears the no-code fixer's FAIL when its gate passes directly`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/summary.test.ts` `a choice line names who decided before how`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager answer in a managed run reaches the build summary`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/summary.test.ts` `a manager Accept is listed as assumed, not confirmed by you, at ship`
SOURCE — TASK 4: marker path <git-common>/bkit-outbox/manage/{N}/active from .bkit/core/engine/commands/lib.ts:1219
WROTE — TASK 4: `.bkit/core/engine/commands/lib.test.ts` `managedRunFor matches a marker line naming the FID or its issue number`
WROTE — TASK 4: `.bkit/core/engine/commands/lib.test.ts` `managedRunFor finds the marker from a linked worktree`
SOURCE — TASK 3: build.verify default ask:false and why = headless|ask:false from .bkit/core/engine/commands/workflow/decisions.ts:1410
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records by worker with why ask:false at an ask:false point`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker records why headless in a headless run`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=worker refuses an ask:true point in an attended run`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply refuses a retired --by value and names owner, manager and worker`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun records Try again by owner with why rerun`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `record writes by worker on every row`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/decisions.test.ts` `route --rerun in a bound managed run records Try again by manager with why rerun`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `the build, debug and design lines end in summaries listing every choice`
