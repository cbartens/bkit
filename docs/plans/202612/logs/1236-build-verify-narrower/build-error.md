Step 2.2 (`worktrees setup` → `branches rebase`) refused automatic conflict resolution during resume rebase onto local `dev` (`ae6295328e940884fb0cffe3a0e4f59657a289e5`):

- Conflicted file: `.bkit/core/engine/install/modules/index.integration.test.ts`
- Reason: `not an append-only ledger, a recognised lockfile, a generated register, a doc embedding one, the install record or a plan file of this feature's own branch`
- `git rebase --abort` restored `feat/1236-build-verify-narrower` at `e19cf11c7b70ed5f8d47dde071b91d0b04746437` (the build record left uncommitted before resume was committed; the 5 uncommitted Group 1 edits were set aside to `.git/bkit-outbox/1236-build-verify-narrower/set-aside/2026-12-27T00-58-16-994Z/leftovers.patch`).
