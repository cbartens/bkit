Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a stale detached external worktree replaced by an unrelated repository to execute `git` inside that repository and block detached-HEAD adoption and worktree/branch cleanup
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1768` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/worktrees.ts:1761-1769`, `.bkit/core/engine/commands/workflow/worktrees.ts:1867`, `.bkit/core/engine/commands/workflow/worktrees.ts:2128`, `.bkit/core/engine/commands/workflow/runtime.ts:247-279`; `docs/security.md` § Trust boundaries · **Prior:** C1-8
  - **DONE WHEN:** `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` validates worktree ownership against `rootCommon` before returning a match or spawning `git` in a `detached` stanza (supporting an explicit main-checkout option so `worktreeHolding` still recognizes the main checkout when its `.git` directory realpath equals `rootCommon`, while rejecting symlinks and unrelated repositories whose `.git` prevents `git worktree prune`), `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` passes `root`'s `--git-common-dir`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding` calling `parseWorktreeHolding(result.stdout, branch)` without `rootCommon`, spawning `git` inside the unrelated repository at the unpruned stale path and returning that unrelated repository's path instead of `null`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding(root, target)` returning the unrelated repository, clearing `adoptDetached` and minting `.worktrees/{fid}` instead of adopting the clean detached host worktree

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Codex per-session opt-in instructions direct users to omit `default_permissions` and run `codex --profile bkit`, which crashes `codex-cli 0.166.0` on startup or silently leaves `.git` read-only
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:420` · **Goal:** in · **Confidence:** proven · **Evidence:** `codex --help` on `codex-cli 0.166.0` (`--profile <CONFIG_PROFILE_V2>` layers `$CODEX_HOME/<name>.config.toml`), live `CODEX_HOME=/var/empty codex sandbox --profile bkit -c 'permissions.bkit.extends=":workspace"' /usr/bin/true` exiting 1 with `Error: config defines [permissions] profiles but does not set default_permissions`, and `--profile bkit` leaving `:workspace` active when `default_permissions = ":workspace"` while `-c default_permissions=bkit` activates `[permissions.bkit]`; `.bkit/core/.bkit/providers.md:80`, `.bkit/core/engine/commands/workflow/worktrees.ts:420`, `.bkit/core/engine/checks/after/host-permissions.ts:277,283`
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` accurately document per-session opt-in for `codex-cli 0.166.0` (putting `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and running `codex --profile bkit`, or keeping `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and passing `codex -c default_permissions=bkit`, never omitting `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`), mirrors are refreshed via `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `CODEX_WORKTREE_GUIDANCE` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `alignmentFindings` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `failState` checks `fs.existsSync(worktreeStatus)` before `abortRebase(tree)`, silently dropping the `workflow-failed` row when a mid-rebase worktree paused at a commit before `status.jsonl` existed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:328` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:327-351`
  - **DONE WHEN:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` resolves `worktreeStatus` and `status` after `abortRebase(tree, ctx.log)` finishes restoring the branch tree, so a worktree whose `status.jsonl` was committed after a conflicting earlier commit still receives its `workflow-failed` row (and reads `soak`), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees` fails on `failState` checking `fs.existsSync(worktreeStatus)` before `abortRebase`, falling back to the main checkout's absent `status.jsonl` and returning `row: null` while leaving the restored linked worktree's `status.jsonl` without `workflow-failed`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `statusLocation` in `lib.ts` still hardcodes `.worktrees/{fid}`, causing `bkit status route` (debug Step 1), `bkit status path`, `bkit workflows input`, and `resolveActiveRun` to miss `status.jsonl` in a registered linked worktree outside `.worktrees/`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:1251` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/lib.ts:593`, `.bkit/core/engine/commands/lib.ts:1239-1262`, `.bkit/core/engine/commands/workflow/status.ts:473`, `.bkit/core/engine/commands/workflow/status.ts:585`, `.bkit/core/workflows/bkit-debug.md:301`; `docs/architecture.md` § Package boundaries
  - **DONE WHEN:** `statusLocation` in `.bkit/core/engine/commands/lib.ts` resolves the registered linked worktree holding `feat/{fid}` (moving `parseWorktreeHolding` / `resolveFeatureWorktree` into `lib.ts` and re-exporting them from `runtime.ts` and `worktrees.ts` so `lib.ts` imports no `commands/workflow/*` module per `docs/architecture.md` § Package boundaries) before falling back to `<root>/.worktrees/{fid}` and `root`, so `bkit status route`, `bkit status path`, `bkit workflows input`, `failState`, and `resolveActiveRun` all locate `status.jsonl` in an external linked worktree from the main checkout, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout` fails on `statusLocation` checking only `path.join(root, ".worktrees", opts.fid)` and returning `{ bookRoot: root }` instead of the external linked worktree holding `feat/{fid}`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` fails on `routeFile` calling `statusLocation`, missing the external linked worktree's in-progress debug run and returning `debugAttempt: 1` / `debugMode: "NORMAL"` instead of the active attempt and mode

<!-- bkit:task 4 end -->
