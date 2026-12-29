Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: plan default {ask:true,max:1} and limitKey from .bkit/core/engine/shared/settings.ts:254
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `plan settings contain ask only and ignore retired maxAttempts`
WROTE — TASK 1: `.bkit/core/engine/shared/settings.test.ts` `plan validation ignores a malformed retired limit while rejecting malformed ask`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan max preserves legacy and ask-only frozen booleans`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `all-points max emits ask-only plan alongside numeric loop allowances`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `numeric route and grant reject ask-only plan without allowance writes`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `malformed plan ask advisory prints ask-only default and ignores retired limit`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `valid plan ask with invalid retired limit emits no finding`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `plan counters read new old-run and old-package ask values`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override`
SOURCE — TASK 1: counters max output keys value/ask/limitsFrom/grants/allowance from .bkit/core/engine/commands/workflow/counters.ts:896-909; headless via BKIT_RUNTIME from runtime.ts:109; frozen row limits from workflows.ts:3219
WROTE — TASK 2: `.bkit/core/engine/install/modules/core.integration.test.ts` `fresh install seeds plan ask without maxAttempts`
WROTE — TASK 3: `.bkit/core/engine/commands/workflow/summary.test.ts` `unreviewed and legacy assumed summaries retain concerns without promising ship questions`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `session ship lists and defers an unreviewed plan without owner pause`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `non-plan assumed items defer without owner acceptance and replay with stable keys`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` `empty pending items skip writes and deferral errors retain the failure route`
SOURCE — TASK 3: deferral row key/reason/summary from .bkit/core/engine/commands/workflow/decisions.ts:517-533; pending --defer behaviour decisions.ts:2070-2125; ship step lines from .bkit/core/workflows/bkit-ship.md:386-430
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `ship reports and defers assumed items without confirm reject or reply instructions`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `plan review is owner-only only when saved ask is enabled`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` `ship and local landing report assumptions without another question`
SOURCE — TASK 4: ask:build.plan and workflow:ship.confirm-assumed rows from .bkit/core/.bkit/workflows.md:1139,1141
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship lists and defers assumed items before unchanged merge safeguards`
