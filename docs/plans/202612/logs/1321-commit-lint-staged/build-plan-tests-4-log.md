Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 8: the catch-all entry of the copy from .lintstagedrc.json:6
SOURCE — TASK 8: the `fill` text from .bkit/templates/lintstagedrc.example.json:6
PASSES — TASK 8: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json`: takeover; it failed before the `edits` list was rewritten (1 failed, 89 passed) and passes after (90 passed), because TASK 4 and TASK 5 already changed the catch-all in .lintstagedrc.json:6
