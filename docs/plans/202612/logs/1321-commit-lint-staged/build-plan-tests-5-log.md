Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 9: GIT_LITERAL_PATHSPECS is set for the commit hook and turns `:(glob)` pathspecs literal (lint-staged unsets it) from node_modules/lint-staged/lib/index.js:90
SOURCE — TASK 9: expect-expect lint rule from .oxlintrc.json:13
SOURCE — TASK 9: staged pathspecs and git environment from scripts/gate/bkit-check-staged.mjs:13
WROTE — TASK 9: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a bad engine file and a bad hook source in a commit made with literal pathspecs`
