Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Step 11 of `bkit-ship-conflict-resolve.md` runs raw `mkdir -p` and `touch` on `"$(dirname "{STATUS}")/.rebase-failed"`, letting a merge-target symlink create or touch arbitrary writable files outside the repository
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-ship-conflict-resolve.md:122`
  - **DONE WHEN:** Step 11 of `.bkit/core/prompts/bkit-ship-conflict-resolve.md` writes `.rebase-failed` without following leaf or ancestor symlinks outside the repository (either via a repo-contained, `O_NOFOLLOW` `bkit` command/flag reusing `resolveSentinelPath` and `writeSentinel` in `.bkit/core/engine/commands/workflow/branches.ts`, or a guard rejecting any symlinked leaf/ancestor and out-of-repo resolution before creating the sentinel without unguarded `touch` or `>`, aligning with `docs/security.md` § Trust boundaries / § Input validation), `.bkit/core/prompts` stays within its word ceiling, `.bkit/instructions.md` and all host mirrors are synced (`pnpm instructions:sync` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`), and `ship-invariants.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` `bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository` fails on executing Step 11's bash block with `{STATUS}` inside a temp repo where `.rebase-failed` is a dangling symlink pointing outside the repo, because raw `touch "$(dirname "{STATUS}")/.rebase-failed"` follows the symlink and creates the external target file

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `resolveSentinelPath` accepts `--sentinel` paths targeting `.git` or files under `.git/`, letting `bkit branches sync` (`--merge` or `--reconcile-feature`) delete or truncate `.git/config`, `.git/hooks/*`, `.git/HEAD`, or a linked worktree's `.git` file
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2507`
  - **DONE WHEN:** Both `resolveSentinelPath` (`branches.ts:2484-2521`) and `sentinelSafeParent` (`branches.ts:2471-2482`) reject any `--sentinel` path containing a `.git` path segment (case-insensitively, blocking both `.git/**` in a standard checkout and `.git` as a regular file in a linked worktree, aligning with `docs/security.md` § Trust boundaries / § Input validation and § Secrets / § Supply-Chain pre-push hook integrity) with `CommandError(EXIT.USAGE, ...)` before `clearSentinel` or `writeSentinel` touches disk, `dist/commands/workflow/branches.js` is rebuilt, and `branches.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel targeting .git metadata or a worktree .git file before deleting or writing` fails on `bkit branches sync --merge --sentinel=.git/config` (and `--reconcile-feature --sentinel=.git/config`, plus `--sentinel=.git` in a linked worktree) accepting the path instead of exiting 2 (`EXIT.USAGE`) and unlinking `.git/config` / `.git` via `clearSentinel`

<!-- bkit:task 2 end -->
