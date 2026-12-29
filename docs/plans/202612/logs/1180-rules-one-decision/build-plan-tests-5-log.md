Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 18: unbound append refusal (exit != 0) from .bkit/core/engine/commands/workflow/ledgers.ts (writerProblem)
PASSES — TASK 18: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `append records step and goal in decided`: rewritten to append under a verified invocation and to require refusal without one; TASK 17's code already satisfies it
PASSES — TASK 19: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real ledger append refuses supplied attribution without changing bytes`: rewritten to append under a verified invocation and to refuse unbound forged attribution; TASK 17's code already satisfies it
PASSES — TASK 20: `.bkit/core/engine/commands/workflow/ledgers.test.ts` `real appended decision revisions reach only their run summary after resume`: legacy row now seeded on disk, unbound agent row required refused; TASK 17's code already satisfies it
