Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 17: bkit's own Git calls work only with the checkout they run in — gitCallEnv for the shared helpers and gitReadEnv for direct calls, including test-identity.ts blobText, at 62 added code lines (limit 65, set by the manager on 31 December 2026; the fix itself is the owner's Q86 A). Six direct calls stay as they are because they start no command, tested on Git 2.56 in a planted folder (manager, 31 December 2026): review.ts headSha, status.ts ledgerOperationsFile, chats.ts repoSlug, placeholders.ts resolveDefaultBranch, project-docs.ts readRepoTags and readOriginSlug. Also left out on purpose: package-roots.ts (rev-parse runs no command; true only for the package root or a folder whose parent holds it), branches.ts direct calls (folder is topLevel), worktrees.ts remoteHas, cleanupRead and hash-object (root from repoRoot), git merge-file (works on temp files), git --version in ledgers.ts (needs no repository), tools/grammar-density.ts (outside this task). pnpm bkit:generate was not run, because this run forbids build and upgrade (.bkit/core/engine/ledgers/telemetry.ts).
DONE — TASK 17: test `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `keeps a newer remote feature tip while closing the landed local tip` — passes unchanged, because update-ref is in HOOK_COMMANDS: it can start the project's reference-transaction hook, and its one call starts from a top folder that a protected lookup found (manager, 31 December 2026). 56 affected test files passed (3778 tests, 3 skipped); typecheck, lint and prettier on the changed files passed.
