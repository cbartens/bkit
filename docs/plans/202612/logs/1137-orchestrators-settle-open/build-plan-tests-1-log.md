Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 1: ASK_POINTS from .bkit/core/engine/shared/settings.ts:88
SOURCE — TASK 1: askPoint refusal message from .bkit/core/engine/commands/workflow/counters.ts:68
SOURCE — TASK 1: DecisionRecordRow from .bkit/core/engine/ledgers/status.ts:707
SOURCE — TASK 1: decisions record row shape from .bkit/core/engine/commands/workflow/decisions.ts:929
SOURCE — TASK 1: rulesBelowEnd / hasNoProjectGoals from .bkit/core/engine/checks/tips/detect.ts:800
SOURCE — TASK 1: docs/decisions.jsonl row shape from docs/decisions.jsonl:1
SOURCE — TASK 2: choiceLine format from .bkit/core/engine/commands/workflow/summary.ts:429
SOURCE — TASK 2: featureRows ship filter from .bkit/core/engine/commands/workflow/workflows.ts:2350
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `writes a settled row with its evidence for plan.questions and design.questions`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses a settle point with no --evidence, or evidence naming no repo line, decision key, URL, rung or goal, and writes nothing`
WROTE — TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `accepts goal: evidence only for a goal under Project Goals`
SOURCE — TASK 3: Human questions bullet from .bkit/core/.bkit/authoring.md:652
SOURCE — TASK 4: Owner answers step from .bkit/core/prompts/bkit-design-update.md:75
SOURCE — TASK 4: Owner answers step from .bkit/core/prompts/bkit-plan-update.md:104
SOURCE — TASK 4: Scope rows from .bkit/core/.bkit/prompts.md:345
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/summary.test.ts` `renders a settled-question row with its evidence and keeps a PASS run at PASS`
WROTE — TASK 3: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the shared shape runs open questions through Decision order, and the four writer prompts carry the rule`
WROTE — TASK 4: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it`
WROTE — TASK 2: `.bkit/core/engine/commands/workflow/workflows.test.ts` `ship rolls up the settled-question rows of an earlier plan run`
SOURCE — TASK 9: Scope table header and rows from .bkit/core/.bkit/prompts.md:336
PASSES — TASK 9: `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it`: Task 4 edits in `.bkit/core/prompts/bkit-design-update.md`, `.bkit/core/prompts/bkit-plan-update.md`, and `.bkit/core/.bkit/prompts.md` (Scope rows at lines 345 and 357) already satisfy the rewritten selector
