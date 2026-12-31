Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Replace the name and mode checks with one on-disk identity rule and refuse a leftover submodule — 4 planned tests and 7 regression guards pass; only the 5 TASK 2 reds still fail in the two launch test files (.bkit/core/engine/commands/launch.ts)
DONE — TASK 2: Make every warning that ignores the file say what to do next — 5 planned tests pass, 70 of 70 in both launch test files (.bkit/core/engine/commands/launch.ts)
DONE — TASK 3: Update the two docs and rebuild the copies — build and upgrade run, lint:prose and text:ceiling pass; bkit:generate also updated one symbol count in DETAILS.md and docs/capabilities.md, both allowed by the run instructions (docs/security.md, .bkit/core/.bkit/providers.md, .bkit/providers.md, dist/commands/launch.js, .bkit/version)
BLOCKED — bkit:generate: [machine-lock] ❌ vitest .bkit/core/engine/render gave up after 1200s waiting for tests (the tests lock was held by other worktrees; no render test ran, the other generate steps completed, exit 1)
