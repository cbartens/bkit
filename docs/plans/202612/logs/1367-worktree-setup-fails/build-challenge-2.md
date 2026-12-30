Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** In a workspace with one shared lockfile, when a package's `node_modules` links to the main checkout, the repeated install points the main checkout's own package links at the worktree, and they break when the worktree is removed
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1813` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/worktrees.ts:1813` removes the root `node_modules` with its `.modules.yaml`. pnpm 10.34.9 asks before it empties a package's folder only when that file exists (`dist/pnpm.cjs:175126`), so the second try no longer stops. It resolves the package's link (`:141477`) and replaces links of the same name behind it (`:103021-103084`). The real run in `docs/plans/202612/logs/1367-worktree-setup-fails/build-plan-tasks-3-log.md:17` ended with exit 0 and wrote into the linked folder (2 to 6 entries), while the plan's Edge Cases row (`docs/plans/202612/1367-worktree-setup-fails-plan.md:39`) expects exit 5 and an untouched folder. That log line does not say whether the linked folder held links of the same name. A scratch probe did hold one: with this branch's `dist/` and a stub that called pnpm's own link function, `install` returned 0, the outside link led into the worktree, and it was broken once the worktree was gone. No real pnpm install was run for this finding. `LOW` because the default copy list holds only `.env` files, a text search found nothing in bkit that links a package's `node_modules`, and by pnpm's code any ordinary install through such a link writes there too.
  - **DONE WHEN:** the owner has chosen between two end states, and the plan's Edge Cases row matches the choice: `install` does not repeat when a workspace package's `node_modules` leads outside `wt`, or this limit is accepted. No agent can settle it: decision `1367-repeat-install-without-ci-after-removing-own-node-modules` dropped the check of package folders, and the table the owner decided on says "Outside files kept, install succeeds" for this case, without saying that links there can be replaced.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `a repeated install keeps the links in a folder outside the worktree that a package's node_modules links to` fails because the outside `dep` link changes its target (the worktree has a real `node_modules`, and `packages/app/node_modules` links to a scratch folder that holds the link `dep`; the stub's first call stops with the no-terminal error, and its second call points `packages/app/node_modules/dep` into the worktree, as pnpm does)

<!-- bkit:task 1 end -->
