Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** In a normal workspace, a package whose `node_modules` links to the main checkout gets its links there rewritten to point into the worktree, setup exits 0, and the main checkout's package breaks once the worktree is removed
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1813` · **Goal:** in · **Confidence:** likely · **Evidence:** pnpm 10.34.9 runs its folder check only when the root `node_modules/.modules.yaml` exists (`dist/pnpm.cjs:175126`). `.bkit/core/engine/commands/workflow/worktrees.ts:1813` deletes that file with the root folder, so the second try has nothing left to stop it. pnpm then resolves the package's link to the real folder (`:141477`) and replaces each dependency link there whose target differs (`:103074-103087`) with a relative path into the worktree's own `.pnpm` (`:103010`, `:167250`). The build's real run shows the write: `build-plan-tasks-3-log.md`, "package node_modules is a link (shared lockfile)", exit 0, linked folder 2 -> 6 entries. It counted missing entries, not changed targets, so the rewritten targets are read from the code. The plan's last Edge Cases row expects exit 5 and an untouched folder for a linked package folder. Limits: somebody must have made the link by hand, and an ordinary install from the same store writes through it too; before this change the store mismatch stopped setup first.
  - **DONE WHEN:** either the install is not repeated when a workspace package's `node_modules` is a link that leads outside the worktree, or the owner accepts the rewrite and the Edge Cases row says so. No agent can settle it: the owner's decision `1367-repeat-install-without-ci-after-removing-own-node-modules` chose this way from a table that said "Outside files kept, install succeeds" for this case, without the fact that links there are rewritten, and it dropped the check of package folders. The owner decides between accepting this and a check of links only.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `an install does not repeat when a package's node_modules is a link to a folder outside the worktree` fails on a second call (the worktree has a `pnpm-workspace.yaml` naming `packages/*`, a real root `node_modules`, and `packages/app/node_modules` as a link to a scratch folder)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After the rebuild, a workspace package keeps its link to another workspace package that its `package.json` no longer names, so a forgotten import still passes in the worktree and fails in CI
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1813` · **Goal:** out · **Confidence:** likely · **Evidence:** the resume rebase runs before the install, so `dev` can drop a `workspace:` dependency just before the no-terminal error. pnpm's own rebuild empties the `node_modules` of every package (`dist/pnpm.cjs:174928`), and its ordinary install removes a dropped link by comparing with the last installed lockfile, `node_modules/.pnpm/lock.yaml` (`:164665`). `.bkit/core/engine/commands/workflow/worktrees.ts:1813` deletes that lockfile with the root folder and leaves `packages/*/node_modules` as it was, and `pnpm install` does not ask for a full prune (`:176544`). The old link, for example `packages/app/node_modules/@scope/lib`, still leads to a live folder, and later installs do not know about it. A dropped registry package is harmless, because its link then leads nowhere. Read from the code, not reproduced, because this step may not run an install.
  - **DONE WHEN:** the second try starts with no real `node_modules` folder left in any workspace package of the worktree, or the owner accepts this limit. No agent can settle it: the plan's Task 5 says that `install` never removes any other folder, and the owner's decision `1367-repeat-install-without-ci-after-removing-own-node-modules` says "`node_modules` folders" without naming package folders. The owner decides whether a package's own real folder may be removed too.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `the repeated install finds no link of an earlier install in a workspace package` fails because `packages/app/node_modules/old-lib` is still there on the second call

<!-- bkit:task 2 end -->
