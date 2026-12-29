Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 20: carrier list (nine names incl. `bkit-debug-failure-reproduce`) from .bkit/instructions.md:684
SOURCE — TASK 20: Sensitive files bullet text from .bkit/core/.agents/rules.md:54
SOURCE — TASK 20: reproduce prompt carries the bullet from .bkit/core/prompts/bkit-debug-failure-reproduce.md:46
PASSES — TASK 20: `.bkit/core/engine/tools/instructions.test.ts` `the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording`: the group 5 code step (commit ff1d39a4a) already added `bkit-debug-failure-reproduce` to the test's CARRIERS list, and TASK 17's code (the `sensitive-files` carry line at .bkit/instructions.md:684 and the rule at .bkit/core/prompts/bkit-debug-failure-reproduce.md:46) is on the branch, so the test as written asserts TASK 17's behaviour and passes; left unchanged
