Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: ship-gate-refusal row {type, workflow, at, exitCode, head} from .bkit/core/engine/commands/workflow/runs.ts:2356
SOURCE — TASK 1: allowance-granted row {type, workflow, at, point} from .bkit/core/engine/commands/workflow/counters.ts:1245
SOURCE — TASK 1: frozen limits {"ship.merge": {ask, max}} on workflow-started from .bkit/core/engine/commands/workflow/status.ts:244
SOURCE — TASK 2: gate exit codes from .bkit/core/engine/commands/workflow/runs.ts:1254
SOURCE — TASK 2: PR facts {number, url, state, baseRefName, headRefName, headRefOid, mergeable} from .bkit/core/engine/commands/workflow/prs.test.ts:95
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/counters.test.ts` `routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/runs.test.ts` `runs revalidate exit 21 emits next and limitNext against ship.merge limit`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/prs.test.ts` `prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes stale bases and refused merges through the bounded integration or validation loop`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `routes late revalidation code and gate seventeen through reconciliation before merge`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` `one count covers refusals and failed merges: the workflow holds no routing block of its own`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `MERGE_ATTEMPT is granted via counters grant and routed by the engine`
