Verdict: PASS
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

SKILL — read: none (`build-brief-3-1.md` names no `Skills to read` path for TASK 11)
RED — Gap 1: before the code, `workflows.test.ts` (last describe block): 16 failed, 29 passed, 321 skipped. All 7 GitHub, 5 Linear and 4 Jira `ships the branch word next to the ... reference` cases failed with `AssertionError: expected { route: 'ask', …(76) } to match object { route: 'go', … }`. The 4 new `asks when a sentence ...` cases passed before the code, as they guard behaviour that stays.
NOTE — `bkit tests changed`, `bkit:generate` and every `bkit:gate:*` script were not run: the caller limited runs to named test files and refreshes `docs/capabilities.md` itself. No holistic gate command is named in Context.
NOTE — checks, all exit 0: `pnpm build`, `workflows.test.ts` (366 passed), `fids.test.ts` with `workflow-shape.test.ts` (672 passed), `ledgers.test.ts` (189 passed), `pnpm typecheck`, prettier check, oxlint, `node dist/cli.js workflows start --help`.
DONE — Gap 1: TASK 11 longer issue references — `shipPromptBranches` takes a word as part of a reference when a span read by `issueRefs` holds all of it; `fids.ts` exports those spans as `explicitRefSpans` from the same patterns, and `issueRefs` returns what it did (`.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/fids.ts`)
