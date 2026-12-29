Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

SKILL — read: `.agents/skills/node/SKILL.md`
SKILL — read: `.agents/skills/node/rules/error-handling.md`
SKILL — read: `.agents/skills/vitest/SKILL.md`
SKILL — read: `.agents/skills/vitest/references/core-test-api.md`
SKILL — read: `.agents/skills/test-driven-development/SKILL.md`
SKILL — read: `.agents/skills/verification-before-completion/SKILL.md`
DONE — TASK 1: Prune one feature — `prune --fid` and `pruneFeature` added; 7 planned tests and cli-doc pass, `bkit stats` report unchanged on a throwaway repo (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 2: Prune every finished feature — `--all`, `issueClosed` and exported `fidShipped`; the planned tests in plans.integration.test.ts and plans.test.ts pass (.bkit/core/engine/commands/workflow/plans.ts)
DONE — TASK 3: Update the docs and the installed copies — docs, dist/ and installed copies updated; bkit check and text ceiling pass (no limit change), a packed install pruned a finished feature; capability register skipped (graphify not installed); 2 no-direnv cases in husky-pre-push.integration.test.ts fail with exit 127, templates unchanged (docs/failures.jsonl)
NOTE — restored the `plans` noun summary and the plans.ts header comment to their HEAD text, then regenerated cli.md, dist/ and the installed copies; plans.test.ts, plans.integration.test.ts, cli-doc.test.ts and bkit check pass
