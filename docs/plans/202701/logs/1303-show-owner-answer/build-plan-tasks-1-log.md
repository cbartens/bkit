Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/testing.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Print the ready command for the owner in the standard form, and only on the owner's machine — plans.test.ts 38/38 and workflows.integration.test.ts pass; also updated 4 unplanned tests that expected the old comment path or bare bkit (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 3: Print one owner command on every host, and make the engine's own hints put --by=owner first — decisions.test.ts 367/367 pass; host-file bullet removed (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 2: Correct the other places that show the command — search for the old form and the host file is empty; workflow-shape.test.ts 454/454 pass unchanged (.claude/commands/manage.md)
DONE — TASK 4: Refresh the built and installed copies — pnpm build, upgrade and bkit:generate ran; bkit check 0 writes; instructions tool reports nothing; changed gate PASS; packed package check passed; dist/ left unstaged because this run may not git add; bkit:generate also updated DETAILS.md and docs/capabilities.md (.bkit/version)
