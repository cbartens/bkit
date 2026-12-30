Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/typescript.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Make a manager answer show its working — --runner-up, --ruled-out and --overturns on apply and record; two existing calls in decisions.test.ts gained --ruled-out=B=2, assertions unchanged (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 2: Let the three-part test decide who may answer — protected Fix now and listed plan-review Accept go to the manager; routeProblem accepts that Accept; --words optional (.bkit/core/engine/commands/workflow/open-decision.ts)
DONE — TASK 3: Refuse a guard fix that changed a must-block case — mustBlockProblem exported and run before a manager answer is written (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 4: Show each manager decision in the summary — pick, runner-up and step listed; FAIL on a changed must-block case (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 5: Count the manager's words per issue — --manager-issue, 250 cap, managerRaises kept by lower and merge (scripts/gate/bkit-text-ceiling.mjs)
