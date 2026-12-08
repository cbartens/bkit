Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit-ship` Step 1 sub-step 8 chains `cd "{WORKTREE_PATH}" &&` only onto `status path`, leaving `workflows start --workflow=ship --branch="{SHIP_BRANCH}"` unprefixed so mint-mode Antigravity runs exit 15 (`EXIT_WRONG_BRANCH`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/hosts.ts:642`
  - **DONE WHEN:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` idempotently prefixes `cd "{WORKTREE_PATH}" && ` onto `bkit-ship` Step 1 sub-step 8's `"{BKIT}" workflows start --workflow=ship` block (so `workflows start --branch="{SHIP_BRANCH}"`, `steps done`, `runtime row`, and `runtime assert` execute inside `{WORKTREE_PATH}` on Antigravity's fresh-shell `run_command`, matching `bkit-build`, `bkit-debug`, `bkit-design`, and `bkit-plan`, per `.bkit/providers.md` § Antigravity and `docs/architecture.md` § Package boundaries), `dist/render/hosts.js` and `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` are regenerated, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts` plus `node dist/cli.js check` exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `prefixes worktree cd onto bkit-ship workflows start block` fails on `applyAntigravityToolRewrites` leaving `"{BKIT}" workflows start --workflow=ship` unprefixed in rendered `bkit-ship.md`

<!-- bkit:task 1 end -->
