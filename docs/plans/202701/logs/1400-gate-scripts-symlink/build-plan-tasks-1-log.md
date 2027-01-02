Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/modules.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-cli.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
BLOCKED — TASK 1: test `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every template script with a start check runs through a symlinked folder` — its helper scriptsWithStartCheck needs `if (` and `process.argv[1]` on one line, and Prettier splits the approved start check; required rewrite: line 571 regex becomes `/^\s*if \(\s*.*process\.argv\[1\]/m` (all 3 start-check tests pass with it in a scratch copy; source changes are complete)
BLOCKED — TASK 1: test `.bkit/core/engine/audits/templates/ci-scripts.test.ts` `every bkit-own script with a start check runs through a symlinked folder` — its helper scriptsWithStartCheck needs `if (` and `process.argv[1]` on one line, and Prettier splits the approved start check; required rewrite: line 571 regex becomes `/^\s*if \(\s*.*process\.argv\[1\]/m` (all 3 start-check tests pass with it in a scratch copy; source changes are complete)
DONE — TASK 3: Keep spike code out of the slop and dead-code checks — pattern in both slop configs, guide line added and re-rendered, bkit check 0 writes, prose lint and templates-content test pass (.bkit/templates/slop-scan.config.json, .bkit/core/.bkit/templates.md)
DONE — TASK 2: Run each test file once in the changed-files gate — both gates leave out what a passing related run reported, 35/35 gate tests pass, testing.md bullet updated (scripts/gate/bkit-gate-changed.mjs, .bkit/templates/scripts/ci/bkit-gate-changed.mjs)
DONE — TASK 4: Let the upgrade replace the older wrapper — hash entry added, migrations row updated, dist rebuilt, 185/185 core integration tests pass (.bkit/core/engine/install/modules/core.ts)
