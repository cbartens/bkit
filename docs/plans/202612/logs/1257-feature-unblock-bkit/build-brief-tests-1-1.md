# Brief: group 1 — Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories (tests)

Plan: Unblock bkit Workflows on Codex CLI and Codex Desktop App Worktrees Implementation Plan

## Why and what

### Context

Unblock bkit workflows running inside Codex CLI (`workspace-write` sandbox) and Codex Desktop App managed worktrees (`~/.codex/worktrees/<id>/<repo>`). Keep standard `<repo>/.worktrees/<fid>` as the unchanged default everywhere `.git` is writable from the main repo root.

**Related Issues:**

- [#1257 — Feature: Unblock bkit workflows on Codex CLI and Codex Desktop App worktrees](https://github.com/cbartens/bkit/issues/1257) (open)
- [#1206 — Area: Workflow engine, dispatch and resume](https://github.com/cbartens/bkit/issues/1206) (parent area)
- [#752 — Area: Agent hosts and model providers](https://github.com/cbartens/bkit/issues/752) (related area)
- [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) (broader cross-host feature, out of scope)

### Narrative

Running bkit workflows in Codex (CLI and Desktop App) currently fails or fragments around worktree creation and discovery for two reasons:

1. **Read-only `.git` in `workspace-write` sandbox:** Codex protects `<writable_root>/.git` as read-only by default, so `bkit worktrees setup` (`git worktree add .worktrees/<fid> -b feat/<fid>`) fails inside the sandbox with `unable to create directory for .git/refs/heads/...`. Verified locally on `codex-cli 0.166.0` (macOS Seatbelt), Codex's beta permission profile extending `:workspace` with `".git" = "write"` and `".git/hooks" = "read"` under `[permissions.bkit.filesystem.":workspace_roots"]` plus `network.enabled = true` (after removing legacy `sandbox_mode`) lets `git worktree add .worktrees/<fid>`, `git commit` inside `.worktrees/<fid>`, and `git worktree remove` all succeed inside the sandbox while `.git/hooks`, `.codex`, `.agents`, `.aws`, and the rest of the filesystem remain protected. Legacy `sandbox_mode` / `[sandbox_workspace_write]` in any loaded config file silently overrides `default_permissions`.
2. **Hardcoded `.worktrees/<fid>` lookups and detached-HEAD host worktrees:** When a session runs inside a Codex Desktop App managed worktree (`<Worktree root>/<id>/<repo>`, default `~/.codex/worktrees/<id>/<repo>`), Codex creates it outside `.worktrees/` in detached `HEAD`. `bkit worktrees setup` currently adopts a host-created linked worktree only when it is already on `feat/<fid>` (and skips bootstrapping `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` in `adopted` mode), while `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts` reconstruct `.worktrees/<fid>` separately instead of resolving the registered Git worktree holding the branch.

This change unblocks both Codex paths in one PR while keeping standard `<repo>/.worktrees/<fid>` as the unchanged default everywhere `.git` is writable from the main repo root.

### Success Criteria

- `resolveFeatureWorktree(root, fid, branch?)` resolves the registered linked worktree holding `branch` (or `feat/<fid>`) when one exists, falling back to `<repo>/.worktrees/<fid>`, and is used across `worktrees.ts`, `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts`.
- `bkit worktrees setup` adopts a clean detached-`HEAD` linked worktree outside `.worktrees/` by creating/switching to `feat/<fid>` in place and running worktree bootstrapping (`copyListed`, `linkBkitEnv`, `allowDirenv`, `install`) for adopted linked worktrees, while refusing a dirty detached-`HEAD` checkout.
- When `git worktree add` fails on read-only `.git`, `addWorktree` appends the verified Codex `[permissions.bkit]` profile fix (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, and removing legacy `sandbox_mode`).
- `bkit check` (`detectUserHostSettings` in `host-permissions.ts`) emits a self-contained advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`, and stays silent when a `.git`-writable permission profile or `danger-full-access` is configured.
- `.bkit/core/.bkit/providers.md` documents the verified Codex permission profile, `sandbox_mode` override caveat, and the linked-worktree `.git` pointer limitation, with mirrors refreshed and `dist/` rebuilt.

### Out of Scope

- Cross-host worktree hook scaffolding and parity across Claude Code (`WorktreeCreate`/`WorktreeRemove`), Cursor (`.cursor/worktrees.json`), `.worktreeinclude` sync, Codex `.codex/environments/environment.toml` Setup/Cleanup scripts, OpenCode, and Antigravity — tracked in [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258).
- Modifying the user's `~/.codex/config.toml` automatically (bkit never writes user-level host config files).
- Any edits under `.bkit/core/workflows/`, `.bkit/core/prompts/`, or `scripts/gate/bkit-text-ceiling.json`.

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories — this group
  - TASK 1: Add `resolveFeatureWorktree`, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only `.git` error guidance in `worktrees.ts` — open
  - TASK 2: Wire `resolveFeatureWorktree` into `runtime.ts` and `locks.ts` — open
  - TASK 3: Wire `resolveFeatureWorktree` into `workflows.ts` and `branches.ts` — open
  - TASK 4: Add Codex user-config `.git` sandbox advisories in `host-permissions.ts` — open
  - TASK 5: Document the verified Codex permission profile in `.bkit/core/.bkit/providers.md`, refresh mirrors, and rebuild `dist/` — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `resolveFeatureWorktree`, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only `.git` error guidance in `worktrees.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: export `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)`returning the registered linked worktree holding`branch`(excluding`root`) or `worktreeDir(root, fid)`(keeping`worktreeDir(root, fid)` exported and unchanged).
  - **UPDATE:** `addWorktree` in `.bkit/core/engine/commands/workflow/worktrees.ts`: append inline Codex `[permissions.bkit]` profile guidance (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, removing legacy `sandbox_mode`) when `git worktree add` fails due to read-only `.git`.
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: allow `setup` in `design`, `plan`, and `build` to adopt a clean detached-`HEAD` linked worktree (`inLinkedWorktree(ctx.cwd)` and `session === ""`) by switching/creating `target` in place when `target` is not held by another worktree (refusing with `EXIT_REFUSED` when dirty); run `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` when adopting a linked worktree (`mode === "adopted" && real(wt) !== real(root)`).
  - **READ:** `worktreeDir` in `.bkit/core/engine/commands/workflow/worktrees.ts`: default `.worktrees/<fid>` path helper (kept unchanged).
  - **READ:** `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts`: registered worktree lookup helper reused by `resolveFeatureWorktree`.
  - **READ:** `copyListed` in `.bkit/core/engine/commands/workflow/worktrees.ts`: worktree copy bootstrap helper.
  - **READ:** `linkBkitEnv` in `.bkit/core/engine/commands/workflow/worktrees.ts`: `.bkit/.env` linking helper.
  - **READ:** `allowDirenv` in `.bkit/core/engine/commands/workflow/worktrees.ts`: direnv trust helper.
  - **READ:** `install` in `.bkit/core/engine/commands/workflow/worktrees.ts`: dependency install bootstrap helper.
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/worktrees.test.ts` passes with all 5 new tests green and existing tests unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees` fails on `resolveFeatureWorktree` not being exported or always returning `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch` fails on `resolveFeatureWorktree` not existing
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap` fails on `setup` trying to mint `.worktrees/{fid}` and skipping `worktree.copy` entries in adopted mode
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup refuses to adopt a dirty detached-HEAD linked worktree` fails on `setup` not refusing dirty detached-HEAD linked checkouts with `EXIT_REFUSED`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git` fails on the `EXIT_WORKTREE_ADD` error omitting the `[permissions.bkit]` fix

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Wire `resolveFeatureWorktree` into `runtime.ts` and `locks.ts`
  - **UPDATE:** `worktreePath` in `.bkit/core/engine/commands/workflow/runtime.ts`: when `worktrees` is true, resolve the active feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid)`.
  - **UPDATE:** `runtimeCommand` in `.bkit/core/engine/commands/workflow/runtime.ts`: update `detect` output description to reflect resolved registered linked worktrees.
  - **UPDATE:** `liveReason` in `.bkit/core/engine/commands/workflow/locks.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid, rel)`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/runtime.test.ts .bkit/core/engine/commands/workflow/locks.test.ts` passes with both new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees` fails on `worktreePath` hardcoding `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `liveReason reads status.jsonl from a registered linked worktree outside .worktrees` fails on `liveReason` checking only `.worktrees/{fid}`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Wire `resolveFeatureWorktree` into `workflows.ts` and `branches.ts`
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid)`.
  - **UPDATE:** `strayCheck` in `.bkit/core/engine/commands/workflow/branches.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid, branch)` and report the resolved worktree path instead of hardcoding `.worktrees/${fid}`.
  - **UPDATE:** `uncommitted` in `.bkit/core/engine/commands/workflow/branches.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid, branch)` instead of `worktreeDir(root, fid)`.
  - **UPDATE:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: pass resolved worktree path into `strayCheck`, `uncommitted`, and uncommitted/removal messages instead of hardcoding `.worktrees/${fid}`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/branches.test.ts` passes with both new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState aborts an in-progress rebase in a registered linked worktree outside .worktrees` fails on `failState` checking only `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `land detects uncommitted work in a registered linked worktree outside .worktrees` fails on `uncommitted` checking only `worktreeDir(root, fid)`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Add Codex user-config `.git` sandbox advisories in `host-permissions.ts`
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: inspect `~/.codex/config.toml` (via existing `BKIT_CODEX_USER_CONFIG` / `USER_FILES`) for `sandbox_mode = "workspace-write"` (which locks `.git` read-only and blocks `git worktree add`) and for `sandbox_mode` co-existing with `default_permissions` (since `sandbox_mode` silently overrides permission profiles). Emit a self-contained advisory naming the verified `[permissions.bkit]` profile (`default_permissions = "bkit"`, `extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, and removing `sandbox_mode`). Emit no sandbox advisory when `default_permissions` selects a profile that grants `".git" = "write"` with no `sandbox_mode`, or when `sandbox_mode = "danger-full-access"`.
  - **READ:** `USER_FILES` in `.bkit/core/engine/checks/after/host-permissions.ts`: existing `BKIT_CODEX_USER_CONFIG` user-file lookup spec.
  - **READ:** `codexTopLevel` in `.bkit/core/engine/checks/after/host-permissions.ts`: existing top-level TOML section extractor.
  - **READ:** `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts`: existing top-level TOML key parser.
  - **READ:** `detectUserHostSettings` in `.bkit/core/engine/checks/after/host-permissions.ts`: caller invoking `alignmentFindings`.
  - **DONE WHEN:** `vitest run .bkit/core/engine/checks/after/host-permissions.test.ts` passes with all 4 new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile` fails on `alignmentFindings` ignoring `sandbox_mode`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advises when Codex config sets both sandbox_mode and default_permissions` fails on `alignmentFindings` not detecting `sandbox_mode` shadowing `default_permissions`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode` fails on the check over-firing on valid `.git`-writable permission profiles
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"` fails on the check treating `danger-full-access` as read-only

<!-- bkit:task 4 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveFeatureWorktree` returns registered linked worktree holding `feat/{fid}` when outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `resolveFeatureWorktree` falls back to `.worktrees/{fid}` when no linked worktree holds the branch | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `setup` adopts a clean detached-HEAD linked worktree outside `.worktrees` by creating `feat/{fid}` in place and running worktree copy/bootstrap | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `setup` refuses to adopt a dirty detached-HEAD linked worktree | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `addWorktree` appends Codex permission-profile guidance when `git worktree add` fails on read-only `.git` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `runtime detect` reports the registered linked worktree holding `feat/{fid}` when outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/runtime.test.ts` | 2 |
| `liveReason` in `locks.ts` reads `status.jsonl` from a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` | 2 |
| `failState` in `workflows.ts` aborts an in-progress rebase in a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `branches` (`land` / `uncommitted` check) detects uncommitted work in a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` | 3 |
| `detectUserHostSettings` advises when Codex config sets `sandbox_mode = "workspace-write"` without a `.git`-writable permission profile | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` advises when Codex config sets both `sandbox_mode` and `default_permissions` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` emits no sandbox advisory when Codex config uses `default_permissions` with `".git" = "write"` and no `sandbox_mode` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` emits no sandbox advisory when Codex config sets `sandbox_mode = "danger-full-access"` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
