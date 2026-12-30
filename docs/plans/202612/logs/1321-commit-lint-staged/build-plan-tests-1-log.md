Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
SOURCE — TASK 1: script `bkit:lint:file` from package.json:68
SOURCE — TASK 1: rule `vitest/expect-expect` on `**/*.test.ts` from .oxlintrc.json:13
SOURCE — TASK 1: config under test from .lintstagedrc.json:1
SOURCE — TASK 1: lint-staged bin and scratch-repo run from .bkit/core/engine/audits/repo/../../install/template-copies.integration.test.ts:65
WROTE — TASK 1: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a staged engine file with a lint error`
WROTE — TASK 1: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a badly formatted hook source and leaves it unchanged`
WROTE — TASK 1: `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `ignores a lint error in an unstaged file`
WROTE — TASK 1: `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `lintstagedrc.example.json`
