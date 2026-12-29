# Brief: group 4 — Challenge round 2 findings (tests)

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
- Group 4: Challenge round 2 findings — this group
  - TASK 15: `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a stale detached external worktree replaced by an unrelated repository to execute `git` inside that repository and block detached-HEAD adoption and worktree/branch cleanup — open
  - TASK 16: Codex per-session opt-in instructions direct users to omit `default_permissions` and run `codex --profile bkit`, which crashes `codex-cli 0.166.0` on startup or silently leaves `.git` read-only — open
  - TASK 17: `failState` checks `fs.existsSync(worktreeStatus)` before `abortRebase(tree)`, silently dropping the `workflow-failed` row when a mid-rebase worktree paused at a commit before `status.jsonl` existed — open
  - TASK 18: `statusLocation` in `lib.ts` still hardcodes `.worktrees/{fid}`, causing `bkit status route` (debug Step 1), `bkit status path`, `bkit workflows input`, and `resolveActiveRun` to miss `status.jsonl` in a registered linked worktree outside `.worktrees/` — open
  - TASK 19: Codex sandbox docs, `bkit check` advisory, and `addWorktree` guidance falsely instruct operators to rely on `bkit-guardrails.cjs` to protect writable `.git/config`, allowing prompt-injected Git config directives (`core.fsmonitor`, `core.sshCommand`, `credential.helper`, `diff.external`) or direct `.git/config` writes to bypass guardrails and trigger unsandboxed host code execution — open
- Group 5: Challenge round 2 findings — next
  - TASK 20: Documented per-session `codex --profile bkit` opt-in mitigation for workstation-wide `network.enabled = true` breaks Codex configuration loading or silently leaves `[permissions.bkit]` inactive, pushing operators back to global outbound network access across untrusted repositories — open

## The work

<!-- bkit:task 15 start -->
- [ ] **TASK 15:** `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a stale detached external worktree replaced by an unrelated repository to execute `git` inside that repository and block detached-HEAD adoption and worktree/branch cleanup
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1768` · **Round:** 2
  - **DONE WHEN:** `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` validates worktree ownership against `rootCommon` before returning a match or spawning `git` in a `detached` stanza (supporting an explicit main-checkout option so `worktreeHolding` still recognizes the main checkout when its `.git` directory realpath equals `rootCommon`, while rejecting symlinks and unrelated repositories whose `.git` prevents `git worktree prune`), `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` passes `root`'s `--git-common-dir`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding` calling `parseWorktreeHolding(result.stdout, branch)` without `rootCommon`, spawning `git` inside the unrelated repository at the unpruned stale path and returning that unrelated repository's path instead of `null`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding(root, target)` returning the unrelated repository, clearing `adoptDetached` and minting `.worktrees/{fid}` instead of adopting the clean detached host worktree
<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->
- [ ] **TASK 16:** Codex per-session opt-in instructions direct users to omit `default_permissions` and run `codex --profile bkit`, which crashes `codex-cli 0.166.0` on startup or silently leaves `.git` read-only
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:420` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` accurately document per-session opt-in for `codex-cli 0.166.0` (putting `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and running `codex --profile bkit`, or keeping `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and passing `codex -c default_permissions=bkit`, never omitting `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`), mirrors are refreshed via `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `CODEX_WORKTREE_GUIDANCE` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `alignmentFindings` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`
<!-- bkit:task 16 end -->

<!-- bkit:task 17 start -->
- [ ] **TASK 17:** `failState` checks `fs.existsSync(worktreeStatus)` before `abortRebase(tree)`, silently dropping the `workflow-failed` row when a mid-rebase worktree paused at a commit before `status.jsonl` existed
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:328` · **Round:** 2
  - **DONE WHEN:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` resolves `worktreeStatus` and `status` after `abortRebase(tree, ctx.log)` finishes restoring the branch tree, so a worktree whose `status.jsonl` was committed after a conflicting earlier commit still receives its `workflow-failed` row (and reads `soak`), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees` fails on `failState` checking `fs.existsSync(worktreeStatus)` before `abortRebase`, falling back to the main checkout's absent `status.jsonl` and returning `row: null` while leaving the restored linked worktree's `status.jsonl` without `workflow-failed`
<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->
- [ ] **TASK 18:** `statusLocation` in `lib.ts` still hardcodes `.worktrees/{fid}`, causing `bkit status route` (debug Step 1), `bkit status path`, `bkit workflows input`, and `resolveActiveRun` to miss `status.jsonl` in a registered linked worktree outside `.worktrees/`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:1251` · **Round:** 2
  - **DONE WHEN:** `statusLocation` in `.bkit/core/engine/commands/lib.ts` resolves the registered linked worktree holding `feat/{fid}` (moving `parseWorktreeHolding` / `resolveFeatureWorktree` into `lib.ts` and re-exporting them from `runtime.ts` and `worktrees.ts` so `lib.ts` imports no `commands/workflow/*` module per `docs/architecture.md` § Package boundaries) before falling back to `<root>/.worktrees/{fid}` and `root`, so `bkit status route`, `bkit status path`, `bkit workflows input`, `failState`, and `resolveActiveRun` all locate `status.jsonl` in an external linked worktree from the main checkout, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout` fails on `statusLocation` checking only `path.join(root, ".worktrees", opts.fid)` and returning `{ bookRoot: root }` instead of the external linked worktree holding `feat/{fid}`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` fails on `routeFile` calling `statusLocation`, missing the external linked worktree's in-progress debug run and returning `debugAttempt: 1` / `debugMode: "NORMAL"` instead of the active attempt and mode
<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->
- [ ] **TASK 19:** Codex sandbox docs, `bkit check` advisory, and `addWorktree` guidance falsely instruct operators to rely on `bkit-guardrails.cjs` to protect writable `.git/config`, allowing prompt-injected Git config directives (`core.fsmonitor`, `core.sshCommand`, `credential.helper`, `diff.external`) or direct `.git/config` writes to bypass guardrails and trigger unsandboxed host code execution
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:82` · **Round:** 2
  - **DONE WHEN:** Under owner decision `Q1` in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` keep `.git/config` writable without editing `bkit-guardrails.cjs`, remove the claim to rely on `bkit-guardrails.cjs` / `bkit guardrails` for `.git/config`, and accurately state the guardrail caveat (`bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor` / `core.sshCommand` / `credential.helper` / `diff.external`, so use `[permissions.bkit]` only on trusted repositories), then mirrors are refreshed (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and `dist/` is rebuilt (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `CODEX_WORKTREE_GUIDANCE` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `alignmentFindings` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives
<!-- bkit:task 19 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `resolveFeatureWorktree` returns registered linked worktree holding `feat/{fid}` when outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `resolveFeatureWorktree` falls back to `.worktrees/{fid}` when no linked worktree holds the branch | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `setup` adopts a clean detached-HEAD linked worktree outside `.worktrees` by creating `feat/{fid}` in place and running worktree copy/bootstrap | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `setup` refuses to adopt a dirty detached-HEAD linked worktree | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `addWorktree` appends Codex permission-profile guidance when `git worktree add` fails on read-only `.git` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |
| `failState` in `workflows.ts` aborts an in-progress rebase in a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `detectUserHostSettings` advises when Codex config sets `sandbox_mode = "workspace-write"` without a `.git`-writable permission profile | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` advises when Codex config sets both `sandbox_mode` and `default_permissions` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` emits no sandbox advisory when Codex config uses `default_permissions` with `".git" = "write"` and no `sandbox_mode` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| `detectUserHostSettings` emits no sandbox advisory when Codex config sets `sandbox_mode = "danger-full-access"` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 4 |
| setup does not hijack a clean detached linked worktree inside .worktrees for another feature | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 6 |
| setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 6 |
| failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 8 |
| failState does not abort a rebase in an unrelated repository at a stale worktree path | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 9 |
| addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 10 |
| advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 10 |
| addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 11 |
| setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 12 |
| resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 13 |
| setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 13 |
| advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 14 |
| addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 14 |
| worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 15 |
| setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 15 |
| addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 16 |
| advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 16 |
| failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 17 |
| statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout | Unit | `.bkit/core/engine/commands/lib.test.ts` | 18 |
| status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 18 |
| addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 19 |
| advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 19 |
| advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 20 |
| addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 20 |
