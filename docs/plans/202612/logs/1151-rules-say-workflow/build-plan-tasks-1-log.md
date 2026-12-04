Verdict: FAIL

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Add the guard test and its helper — universalWorkflowSentences added beside ruleBullets, docs/testing.md row updated, pnpm build refreshed dist; the three guard tests pass (.bkit/core/engine/tools/instructions-sources.ts)
DONE — TASK 2: Give five prompts a BLOCKED route — routes cited: bkit-build-plan-tasks.md:100, bkit-build-plan-tests.md:101, bkit-build-plan-gaps-remediate.md:105, bkit-debug-failure-reproduce.md:79, bkit-debug-failure-soak.md:104, bkit-debug-failure-remediate.md:85; already routed: bkit-design-generate.md:150, bkit-design-update.md:81, bkit-plan-generate.md:48, bkit-plan-update.md:40, bkit-design-spike.md:72, bkit-audit-generate.md:70; clause forbidden-step-blocked added to .bkit/instructions.md; prompts.md needed no row change; instructions report clean
DONE — TASK 3: Move the workflow sentences into Auto-apply and sync the copies — six sentences deleted, Auto-apply carries the route text, sync rewrote 18 prompts and the seven entries, bkit upgrade refreshed .agents/rules.md and host copies; instructions tests (3 files, 174) pass (.bkit/core/.agents/rules.md)
BLOCKED — TASK 3: scripts/gate/bkit-text-ceiling.json — pnpm bkit:text:ceiling lower counts only staged text and I may not git add; prompts total is 79439, below the ceiling of 79598, so the caller stages the changes and runs pnpm bkit:text:ceiling lower
