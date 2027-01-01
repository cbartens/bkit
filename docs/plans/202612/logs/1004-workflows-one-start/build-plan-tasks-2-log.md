Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 6: picked branch names the issue, FID and month — an answered branch replaces the prompt's `branch=` and `feat/` names (`featureText`) for the issue parse, the FID recovery and `resolveWorkflowFid` (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 7: ship refuses a named branch when the worktree is on another — the debug-only refusal now covers any `--branch` and names both branches (.bkit/core/engine/commands/workflow/worktrees.ts)
DONE — TASK 8: branch answers are parsed by `readAnswer`; a missing branch is not saved, and ship keeps the question pending for a corrected reply (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 9: a Linear or Jira reply without a key asks again; `unreadIssueAsk` lets a different later reply replace an issue that was never read (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 10: a reply naming more than one issue picks none (.bkit/core/engine/commands/workflow/workflows.ts)
DOCS — `.bkit/core/.bkit/workflows.md` § `bkit workflows start`: "A re-run therefore asks, locks and posts once." was no longer true for a reply that picks nothing or cannot be used — rewritten, with one bullet for those replies.
DOCS — `.bkit/core/.bkit/workflows.md` § Worktree setup: the "Refused (exit 7)" list missed the ship refusal on a worktree on another branch — added (ship and debug).
DOCS — `worktrees setup` exit-code help for the same refusal — added in `worktrees.ts`.
CHECK — `workflows.test.ts`, `workflows-close.test.ts`, `workflows.integration.test.ts`: 443 passed after the last code edit; `branches.test.ts`, `fids.test.ts`, `worktrees.test.ts`, `conventions.test.ts`, `cli-doc.test.ts`, `worktrees.integration.test.ts` passed (3 skipped in the last) before a one-line change to the issue parse in `workflows.ts`.
CHECK — `pnpm typecheck`, prettier, oxlint on the changed files, `pnpm build`, `upgrade` and `pnpm bkit:generate` exit 0. `bkit tests changed` not run: the caller allows no gate, and its fallback is one.
NOTE — the first edit of `workflows.ts` and `worktrees.ts` was made by a script, against `Edit tools`; the guard reported it, the diff was read, and later edits used the edit tool.
