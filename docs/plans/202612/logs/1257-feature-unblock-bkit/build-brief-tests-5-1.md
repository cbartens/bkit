# Brief: group 5 — Takeover fix for Task 18 recorded test (tests)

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

- Group 1: Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories — done
  - TASK 1: Add `resolveFeatureWorktree`, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only `.git` error guidance in `worktrees.ts` — done
  - TASK 2: Wire `resolveFeatureWorktree` into `runtime.ts` and `locks.ts` — done
  - TASK 3: Wire `resolveFeatureWorktree` into `workflows.ts` and `branches.ts` — done
  - TASK 4: Add Codex user-config `.git` sandbox advisories in `host-permissions.ts` — done
  - TASK 5: Document the verified Codex permission profile in `.bkit/core/.bkit/providers.md`, refresh mirrors, and rebuild `dist/` — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: Running `bkit worktrees setup` from inside a mid-rebase `.worktrees/{fid}` aborts recovery with `EXIT_REFUSED`, and running it from a clean detached `.worktrees/{other}` hijacks that other feature's worktree onto `feat/{fid}` — done
  - TASK 7: Running `bkit workflows fail` from the main checkout for a feature in a registered linked worktree outside `.worktrees/` appends `workflow-failed` to the main checkout's `status.jsonl` (dirtying `dev`) and leaves the linked worktree's run stuck `IN_PROGRESS` — done
  - TASK 8: Running `bkit worktrees setup --worktrees` from the main checkout or a new detached worktree after a host linked worktree outside `.worktrees/` already holds `feat/{fid}` crashes with `EXIT_WORKTREE_ADD` because `setup` hardcodes `worktreeDir(root, fid)` instead of `resolveFeatureWorktree` — done
  - TASK 9: Stale or replaced external worktree paths in `resolveFeatureWorktree` and `parseWorktreeHolding` redirect destructive failure recovery, lock checks, and agent sessions into an unrelated repository or main checkout — done
  - TASK 10: Recommended Codex `[permissions.bkit]` profile leaves `.git/config` writable while claiming `.git/hooks` protection, enabling prompt-injected sandbox escape to unsandboxed host code execution via Git configuration directives — done
- Group 3: Challenge round 1 findings — done
  - TASK 11: Starting a brand-new or remote-only feature branch under Codex's read-only `.git` sandbox fails inside `addWorktree`'s `fetchBranch` call on `.git/FETCH_HEAD` (`EXIT_FETCH`) before reaching `git worktree add`, silently omitting the inline Codex `[permissions.bkit]` guidance — done
  - TASK 12: Adopting a detached-HEAD linked worktree for `design` or `plan` creates and checks out `feat/{fid}` before the `DOCS_ONLY_WORKFLOWS` unpushed-`dev` guard refuses, leaving a newly created unlandable branch and mutating the worktree off detached HEAD on an `EXIT_REFUSED` call — done
  - TASK 13: A deleted-on-disk (`prunable`) worktree entry holding `feat/{fid}` causes `resolveFeatureWorktree` to return a non-existent path and prevents `worktrees setup` from adopting a fresh detached-HEAD linked worktree because `worktreeHolding` runs before `git worktree prune` — done
  - TASK 14: Prescribing global `default_permissions = "bkit"` with unrestricted `network.enabled = true` in `~/.codex/config.toml` disables Codex's default outbound network sandbox across every repository on the workstation, widening prompt-injection secret exfiltration — done
- Group 4: Challenge round 2 findings — done
  - TASK 15: `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a stale detached external worktree replaced by an unrelated repository to execute `git` inside that repository and block detached-HEAD adoption and worktree/branch cleanup — done
  - TASK 16: Codex per-session opt-in instructions direct users to omit `default_permissions` and run `codex --profile bkit`, which crashes `codex-cli 0.166.0` on startup or silently leaves `.git` read-only — done
  - TASK 17: `failState` checks `fs.existsSync(worktreeStatus)` before `abortRebase(tree)`, silently dropping the `workflow-failed` row when a mid-rebase worktree paused at a commit before `status.jsonl` existed — done
  - TASK 18: `statusLocation` in `lib.ts` still hardcodes `.worktrees/{fid}`, causing `bkit status route` (debug Step 1), `bkit status path`, `bkit workflows input`, and `resolveActiveRun` to miss `status.jsonl` in a registered linked worktree outside `.worktrees/` — gaps carried by TASK 21 — done
  - TASK 19: Codex sandbox docs, `bkit check` advisory, and `addWorktree` guidance falsely instruct operators to rely on `bkit-guardrails.cjs` to protect writable `.git/config`, allowing prompt-injected Git config directives (`core.fsmonitor`, `core.sshCommand`, `credential.helper`, `diff.external`) or direct `.git/config` writes to bypass guardrails and trigger unsandboxed host code execution — done
- Group 5: Takeover fix for Task 18 recorded test — this group
  - TASK 21: Rewrite the `status.test.ts` fixture for `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` so it seeds two closed `debug` runs before the open `debug` run (matching `debugStart`'s `runNumber(runs, "debug") === 3` calculation alongside `debugMode: "SOAK"`) — open
- Group 6: Challenge round 2 findings — next
  - TASK 20: Documented per-session `codex --profile bkit` opt-in mitigation for workstation-wide `network.enabled = true` breaks Codex configuration loading or silently leaves `[permissions.bkit]` inactive, pushing operators back to global outbound network access across untrusted repositories — open

## The work

<!-- bkit:task 21 start -->

- [ ] **TASK 21:** Rewrite the `status.test.ts` fixture for `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` so it seeds two closed `debug` runs before the open `debug` run (matching `debugStart`'s `runNumber(runs, "debug") === 3` calculation alongside `debugMode: "SOAK"`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: update the `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` test fixture to seed 2 closed `debug` runs before the active `debug` run so `debugAttempt` is `3` and `debugMode` is `"SOAK"` when `routeFile` reads the external linked worktree's `status.jsonl` from the main checkout.
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/status.test.ts` passes with `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` asserting `debugAttempt: 3` and `debugMode: "SOAK"` green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` fails on `statusLocation` missing the external linked worktree and returning `debugAttempt: 1` / `debugMode: "NORMAL"` instead of `debugAttempt: 3` / `debugMode: "SOAK"`

<!-- bkit:task 21 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 18 |
| status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 21 |

### Planned tests taken over from earlier tasks

- TASK 21 `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` — taken over from TASK 18; rewrite that test case so it fails until this task's code exists
