Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 3: localLimit(ms, factor) from vitest.timeout-budget.ts:37
PASSES — TASK 3: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error`: passes after the limit edit, because TASK 1's `.lintstagedrc.json` entries already give the asserted behaviour; no red is claimed (the red without this edit is the bare-limit rule in vitest-timeout-budget.test.ts)
PASSES — TASK 3: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged`: passes after the limit edit, because TASK 1's `.lintstagedrc.json` entries already give the asserted behaviour; no red is claimed (the red without this edit is the bare-limit rule in vitest-timeout-budget.test.ts)
PASSES — TASK 3: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file`: passes after the limit edit, because TASK 1's `.lintstagedrc.json` entries already give the asserted behaviour; no red is claimed (the red without this edit is the bare-limit rule in vitest-timeout-budget.test.ts)
