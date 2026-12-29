## Session Prompt — this run's, newer than everything below

/bkit-build #1257 publish=false

## Issue description — oldest

### Narrative

Running bkit workflows in Codex (CLI and Desktop App) currently fails or fragments around worktree creation and discovery for two reasons:

1. **Read-only `.git` in `workspace-write` sandbox:** Codex protects `<writable_root>/.git` as read-only by default, so `bkit worktrees setup` (`git worktree add .worktrees/<fid> -b feat/<fid>`) fails inside the sandbox with `unable to create directory for .git/refs/heads/...`.
   - Verified locally on `codex-cli 0.166.0` (macOS Seatbelt): Codex's beta permission profile extending `:workspace` with `".git" = "write"` and `".git/hooks" = "read"` under `[permissions.bkit.filesystem.":workspace_roots"]` plus `network.enabled = true` (after removing legacy `sandbox_mode`) lets `git worktree add .worktrees/<fid>`, `git commit` inside `.worktrees/<fid>`, and `git worktree remove` all succeed inside the sandbox while `.git/hooks`, `.codex`, `.agents`, `.aws`, and the rest of the filesystem remain protected.
   - Important caveat from OpenAI's permissions docs: legacy `sandbox_mode` / `[sandbox_workspace_write]` in any loaded config file silently overrides `default_permissions`.
2. **Hardcoded `.worktrees/<fid>` lookups and detached-HEAD host worktrees:** When a session runs inside a Codex Desktop App managed worktree (`<Worktree root>/<id>/<repo>`, default `~/.codex/worktrees/<id>/<repo>`), Codex creates it outside `.worktrees/` in detached `HEAD`. `bkit worktrees setup` currently adopts a host-created linked worktree only when it is already on `feat/<fid>` (and skips bootstrapping `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` in `adopted` mode), while `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts` reconstruct `.worktrees/<fid>` separately instead of resolving the registered Git worktree holding the branch.

This change unblocks both Codex paths in one PR while keeping standard `<repo>/.worktrees/<fid>` as the unchanged default everywhere `.git` is writable from the main repo root.

### Success Criteria

- `resolveFeatureWorktree(root, fid, branch?)` resolves the registered linked worktree holding `branch` (or `feat/<fid>`) when one exists, falling back to `<repo>/.worktrees/<fid>`, and is used across `worktrees.ts`, `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts`.
- `bkit worktrees setup` adopts a clean detached-`HEAD` linked worktree outside `.worktrees/` by creating/switching to `feat/<fid>` in place and running worktree bootstrapping (`copyListed`, `linkBkitEnv`, `allowDirenv`, `install`) for adopted linked worktrees, while refusing a dirty detached-`HEAD` checkout.
- When `git worktree add` fails on read-only `.git`, `addWorktree` appends the verified Codex `[permissions.bkit]` profile fix (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, and removing legacy `sandbox_mode`).
- `bkit check` (`detectUserHostSettings` in `host-permissions.ts`) emits a self-contained advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`, and stays silent when a `.git`-writable permission profile or `danger-full-access` is configured.
- `.bkit/core/.bkit/providers.md` documents the verified Codex permission profile, `sandbox_mode` override caveat, and the linked-worktree `.git` pointer limitation, with mirrors refreshed and `dist/` rebuilt.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Main checkout on `dev`, Codex `[permissions.bkit]` active | `bkit worktrees setup` mints `<repo>/.worktrees/<fid>` via standard `git worktree add`, identical to other hosts |
| Host linked worktree outside `.worktrees/` already on `feat/<fid>` | `resolveFeatureWorktree` returns that path; `runtime detect`, `locks`, `workflows` (`failState`), and `branches` (`uncommitted`, `strayCheck`, `landVerb`) all operate on that worktree instead of `.worktrees/<fid>` |
| Clean host linked worktree outside `.worktrees/` on detached `HEAD` (e.g. fresh Codex Desktop Worktree) | `bkit worktrees setup` (for `design`, `plan`, `build`) switches/creates `feat/<fid>` in place (if `feat/<fid>` is not already held elsewhere), adopts the worktree, and runs `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` |
| Dirty host linked worktree on detached `HEAD` | `bkit worktrees setup` refuses with `EXIT_REFUSED` rather than switching branches over uncommitted changes |
| Detached `HEAD` in the main checkout (not a linked worktree) | Existing refusal behaviour is preserved — never adopts or switches the main checkout in place |
| `bkit worktrees remove` on a host-owned worktree (no ownership marker) | Existing ownership guard leaves the host worktree in place (`reason: "not-owned"`) |
| `~/.codex/config.toml` has both `sandbox_mode = "workspace-write"` and `default_permissions = "bkit"` | `bkit check` emits an advisory warning that `sandbox_mode` silently overrides `default_permissions` and shows the exact fix inline |
| `~/.codex/config.toml` has `default_permissions = "bkit"` with `".git" = "write"` and no `sandbox_mode` | `bkit check` emits no Codex worktree sandbox advisory |
| `git worktree add` fails with `unable to create directory for .git/` or `Operation not permitted` on `.git` | `bkit worktrees setup` still exits `EXIT_WORKTREE_ADD` and appends inline Codex permission-profile guidance |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `resolveFeatureWorktree` returns registered linked worktree holding `feat/{fid}` when outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` |
| `resolveFeatureWorktree` falls back to `.worktrees/{fid}` when no linked worktree holds the branch | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` |
| `setup` adopts a clean detached-HEAD linked worktree outside `.worktrees` by creating `feat/{fid}` in place and running worktree copy/bootstrap | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` |
| `setup` refuses to adopt a dirty detached-HEAD linked worktree | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` |
| `addWorktree` appends Codex permission-profile guidance when `git worktree add` fails on read-only `.git` | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` |
| `runtime detect` reports the registered linked worktree holding `feat/{fid}` when outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/runtime.test.ts` |
| `liveReason` in `locks.ts` reads `status.jsonl` from a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/locks.test.ts` |
| `failState` in `workflows.ts` aborts an in-progress rebase in a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` |
| `branches` (`land` / `uncommitted` check) detects uncommitted work in a registered linked worktree outside `.worktrees` | Unit | `.bkit/core/engine/commands/workflow/branches.test.ts` |
| `detectUserHostSettings` advises when Codex config sets `sandbox_mode = "workspace-write"` without a `.git`-writable permission profile | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| `detectUserHostSettings` advises when Codex config sets both `sandbox_mode` and `default_permissions` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| `detectUserHostSettings` emits no sandbox advisory when Codex config uses `default_permissions` with `".git" = "write"` and no `sandbox_mode` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| `detectUserHostSettings` emits no sandbox advisory when Codex config sets `sandbox_mode = "danger-full-access"` | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Add `resolveFeatureWorktree`, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only `.git` error guidance in `worktrees.ts`
  - **UPDATE:** `worktreeDir` / `resolveFeatureWorktree` / `addWorktree` / `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: export `resolveFeatureWorktree(root, fid, branch = \`feat/${fid}\`)` returning the registered linked worktree holding `branch` (excluding `root`) or `worktreeDir(root, fid)`; allow `setup` in `design`, `plan`, and `build` to adopt a clean detached-`HEAD` linked worktree (`inLinkedWorktree(ctx.cwd)` and `session === ""`) by switching/creating `target` in place when `target` is not held by another worktree (refusing when dirty); run `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` when adopting a linked worktree (`mode === "adopted" && real(wt) !== real(root)`); append inline Codex `[permissions.bkit]` profile guidance in `addWorktree` when `git worktree add` fails due to read-only `.git`.
  - **READ:** `.bkit/core/engine/commands/workflow/worktrees.ts`: existing `worktreeDir`, `worktreeHolding`, `addWorktree`, and `setup` adoption paths.
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/worktrees.test.ts` passes with all 5 new tests green and existing tests unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees` fails because `resolveFeatureWorktree` is not exported or always returns `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch` fails because `resolveFeatureWorktree` does not exist
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap` fails because `setup` tries to mint `.worktrees/{fid}` and skips copying `worktree.copy` entries in adopted mode
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup refuses to adopt a dirty detached-HEAD linked worktree` fails because `setup` does not refuse dirty detached-HEAD linked checkouts with `EXIT_REFUSED`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git` fails because the `EXIT_WORKTREE_ADD` error omits the `[permissions.bkit]` fix
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Wire `resolveFeatureWorktree` into `runtime.ts` and `locks.ts`
  - **UPDATE:** `worktreePath` / `runtimeCommand` in `.bkit/core/engine/commands/workflow/runtime.ts`: when `worktrees` is true, resolve the active feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid)`.
  - **UPDATE:** `liveReason` in `.bkit/core/engine/commands/workflow/locks.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid, rel)`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/runtime.test.ts .bkit/core/engine/commands/workflow/locks.test.ts` passes with both new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees` fails because `worktreePath` hardcodes `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/locks.test.ts` `liveReason reads status.jsonl from a registered linked worktree outside .worktrees` fails because `liveReason` only checks `.worktrees/{fid}`
<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Wire `resolveFeatureWorktree` into `workflows.ts` and `branches.ts`
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid)`.
  - **UPDATE:** `uncommitted` / `strayCheck` / `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts`: resolve the feature worktree via `resolveFeatureWorktree(root, fid, branch)` and report the resolved worktree path in uncommitted/removal/stray messages instead of hardcoding `.worktrees/${fid}`.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/branches.test.ts` passes with both new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState aborts an in-progress rebase in a registered linked worktree outside .worktrees` fails because `failState` checks only `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `land detects uncommitted work in a registered linked worktree outside .worktrees` fails because `uncommitted` checks only `worktreeDir(root, fid)`
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Add Codex user-config `.git` sandbox advisories in `host-permissions.ts`
  - **UPDATE:** `alignmentFindings` in `.bkit/core/engine/checks/after/host-permissions.ts`: inspect `~/.codex/config.toml` (via existing `BKIT_CODEX_USER_CONFIG` / `USER_FILES`) for `sandbox_mode = "workspace-write"` (which locks `.git` read-only and blocks `git worktree add`) and for `sandbox_mode` co-existing with `default_permissions` (since `sandbox_mode` silently overrides permission profiles). Emit a self-contained advisory naming the verified `[permissions.bkit]` profile (`default_permissions = "bkit"`, `extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, and removing `sandbox_mode`). Emit no sandbox advisory when `default_permissions` selects a profile that grants `".git" = "write"` with no `sandbox_mode`, or when `sandbox_mode = "danger-full-access"`.
  - **READ:** `.bkit/core/engine/checks/after/host-permissions.ts`: existing `codexTopLevel`, `codexValue`, and `alignmentFindings` patterns.
  - **DONE WHEN:** `vitest run .bkit/core/engine/checks/after/host-permissions.test.ts` passes with all 4 new tests green.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile` fails because `alignmentFindings` ignores `sandbox_mode`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advises when Codex config sets both sandbox_mode and default_permissions` fails because `alignmentFindings` does not detect `sandbox_mode` shadowing `default_permissions`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode` fails if the check over-fires on valid profiles
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"` fails if the check treats `danger-full-access` as read-only
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Document the verified Codex permission profile in `.bkit/core/.bkit/providers.md`, refresh mirrors, and rebuild `dist/`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document the verified `[permissions.bkit]` profile (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`), the requirement to remove legacy `sandbox_mode` / `[sandbox_workspace_write]`, and the linked-worktree `.git` pointer limitation (in Codex Desktop Worktree mode, `<main>/.git` sits outside the linked worktree root unless the main repo is also writable).
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm build`, and `pnpm bkit:gate:static` pass with zero drift and fresh `dist/`.
  - **TEST FIRST:** n/a — documentation update, mirror sync, and `dist/` build covered by static gates (`pnpm bkit:gate:static` and `pnpm bkit:check:dist`).
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption (verified locally on `codex-cli 0.166.0`):** `default_permissions = "bkit"` with `extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, and `network.enabled = true` lets `git worktree add`, `git commit`, and `git worktree remove` succeed inside macOS Seatbelt when the workspace root is the main repo checkout, while blocking writes to `.git/hooks`.
- **Known Codex-side caveat in Desktop Worktree mode:** When Codex Desktop opens a session directly inside a linked worktree (`~/.codex/worktrees/<id>/<repo>`), `.git` is a pointer file targeting `<main>/.git/worktrees/<id>` outside that worktree root; `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repo root is also in `workspace_roots` (or Codex Desktop grants it on the host). This caveat will be documented in `.bkit/core/.bkit/providers.md`.

### Breaking Changes & Naming

- None. `worktreeDir(root, fid)` stays exported and unchanged for callers that want the default `.worktrees/<fid>` path; `resolveFeatureWorktree` is additive.

### Out of Scope

- Cross-host worktree hook scaffolding and parity across Claude Code (`WorktreeCreate`/`WorktreeRemove`), Cursor (`.cursor/worktrees.json`), `.worktreeinclude` sync, Codex `.codex/environments/environment.toml` Setup/Cleanup scripts, OpenCode, and Antigravity — tracked in #1258 — Feature: Cross-host worktree support across CLI and desktop apps.
- Modifying the user's `~/.codex/config.toml` automatically (bkit never writes user-level host config files).

### Smallest fix

Option B as specified above: one shared `resolveFeatureWorktree` helper across the 5 workflow engine modules, safe detached-HEAD linked-worktree adoption with bootstrapping, `bkit check` advisory for Codex's `.git` sandbox settings, inline `addWorktree` remediation text, and `.bkit/core/.bkit/providers.md` documentation — all in one PR with 5 tasks and 13 unit tests.

### How it was found

Seen during real workflow runs on a consumer repository in Codex Desktop App, and verified locally via `codex sandbox` (`codex-cli 0.166.0`) against `extends = ":workspace"` with `".git" = "write"`, `".git/hooks" = "read"`, and `network.enabled = true`.

### References

- Parent area: #1206 — Area: Workflow engine, dispatch and resume
- Related area: #752 — Area: Agent hosts and model providers
- Broader cross-host feature: #1258 — Feature: Cross-host worktree support across CLI and desktop apps
- Official Codex Permissions docs: https://learn.chatgpt.com/docs/permissions
- Official Codex Rules docs: https://learn.chatgpt.com/docs/agent-configuration/rules
- Official Codex Worktrees docs: https://learn.chatgpt.com/docs/environments/git-worktrees
- Engine files: `.bkit/core/engine/commands/workflow/worktrees.ts`, `.bkit/core/engine/commands/workflow/runtime.ts`, `.bkit/core/engine/commands/workflow/locks.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/branches.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/.bkit/providers.md`

## Issue comment — posted 2026-12-15T23:04:44.000Z

Updated scope and title to cover both **Codex CLI** and **Codex Desktop App** with full alignment to bkit's worktree lifecycle on other hosts, adding Codex Desktop App's Local Environment hooks (`.codex/environments/environment.toml` Setup script with `$CODEX_WORKTREE_PATH` and Cleanup script), `.worktreeinclude` parity with `bkit.workflows.worktree.copy`, and Codex retention/fetch settings (`Fetch before creating worktrees`, `Ask before deleting worktrees`, `Automatically delete old worktrees`, `Worktrees to keep`) into the design scope.

## Issue comment — posted 2026-12-15T23:14:44.000Z

Possible solutions 

---

Yes. Codex supports this without disabling the sandbox.

The problem is that `git worktree add` needs to write to `.git/worktrees/`, and Codex makes `.git` read-only by default.

There are three options.

<!-- prettier-ignore -->
| Approach | Unattended | Trade-off |
| --- | --- | --- |
| Request elevated permissions for the command | Depends on approval policy | No configuration changes |
| Permanently allow `git worktree add` | Yes | Only covers direct invocations |
| Custom permission profile allowing `.git` writes | Yes | Grants broader Git access |

**For bkit, I'd recommend the third option.** Its engine invokes Git internally, so allowing the standalone Git command won't cover it.

Codex now supports extending its default workspace permissions in `~/.codex/config.toml`:

```toml
default_permissions = "bkit"

[permissions.bkit]
extends = ":workspace"

[permissions.bkit.filesystem.":workspace_roots"]
".git" = "write"
```

This preserves the other sandbox protections while allowing Git metadata writes across workspace roots.

[OpenAI permissions documentation](https://learn.chatgpt.com/docs/permissions) · [Command approval rules](https://learn.chatgpt.com/docs/agent-configuration/rules)

I'd verify this against a real bkit workflow before adopting it. The configuration mechanism is documented, but I haven't tested it locally.

**So the sandbox restriction is configurable. We don't need to abandon worktrees or enable unrestricted access.**

---

Yes — there are ways around it, depending on how much of `.git` you are willing to open up to the agent.

### Why Codex blocks it
In Codex's default writable **sandbox** (the OS-enforced boundary that limits where shell commands can write, such as Seatbelt on macOS or Bubblewrap on Linux), the workspace folder is writable, **but `.git`, `.codex`, and `.agents` are automatically carved out as read-only**. That stops an agent from editing git hooks (`.git/hooks`) or repo config.

Because `git worktree add` has to write into `.git/` (`.git/worktrees/`, `.git/refs/heads/`, `.git/logs/`), it fails inside that default sandbox. Verified locally on `codex-cli 0.166.0`:
`fatal: cannot lock ref 'refs/heads/feat/w1': unable to create directory for .git/refs/heads/feat/w1`.

---

### Ways around it (narrowest to broadest)

#### 1. Open `.git` in a Codex permission profile, while re-locking `.git/hooks` (best balance inside the sandbox)
Codex's **permission profiles** (`[permissions.<name>.filesystem]` in `~/.codex/config.toml` or a trusted repo's `.codex/config.toml`) let you override the default `.git` carve-out with a narrower rule using `:workspace_roots` (the active repo roots, so no hardcoded absolute path is needed):

```toml
default_permissions = "worktrees"

[permissions.worktrees.filesystem]
":minimal" = "read"
"/" = "read"
":workspace_roots" = { "." = "write", ".git" = "write", ".git/hooks" = "read" }
```

Verified locally on `codex-cli 0.166.0` (macOS Seatbelt):
- `git worktree add`, `git commit` inside the new worktree, and `git worktree remove` all succeed **inside the sandbox**.
- Writes to `.git/hooks`, `.codex`, and `.agents` stay blocked (`Operation not permitted`).
- **One caveat:** If you also lock `".git/config" = "read"`, `git worktree add --no-track` works cleanly, but `git worktree add --track` prints `could not write config file .git/config: Operation not permitted` when setting upstream tracking. Leaving `.git/config` writable avoids that, at the cost of relying on hooks/guardrails (not the OS sandbox) to stop a `core.hooksPath` edit.
- *(Legacy `sandbox_mode = "workspace-write"` alternative:)* Adding the exact `.git` path to `sandbox_workspace_write.writable_roots` also overrides the read-only carve-out, but it requires an absolute path per repo and opens `.git/hooks` too.

#### 2. Let Codex create the worktree before the shell starts (`codex --worktree` / `/worktree`)
Codex can create a **managed worktree** outside the sandbox when starting a session (`codex --worktree`, or `/worktree` interactively).
- **Good for:** One session per feature branch (and in bkit, `bkit worktrees setup` adopts a host-created **linked worktree** — a worktree whose `.git` is a pointer file back to the main repo's `.git/` — when it is already on `feat/{FID}`, instead of calling `git worktree add` again).
- **Limit:** It does not let an already-running session create *new* worktrees mid-run (for example, switching features, running `bkit branches land`, or spinning up scratch worktrees). Also, git commits inside a linked worktree still hit the `.git` read-only carve-out unless `.git` is writable.

#### 3. Allowlist only `git worktree` for outside-sandbox escalation via `prefix_rule`
Codex **rules files** (`~/.codex/rules/default.rules` or a trusted project's `.codex/rules/*.rules`) control **escalation** (letting a specific command run outside the sandbox when the model asks to retry a sandbox-blocked command):

```python
prefix_rule(
    pattern = ["git", "worktree", "add"],
    decision = "allow",
    justification = "Allow creating git worktrees outside the sandbox",
)
```

- **Trade-offs:**
  - The project `.codex/` layer must be trusted (or the rule must live in `~/.codex/rules/`), and approval policy must allow escalation (`on-request`, not `never`).
  - `prefix_rule` matches literal command prefixes, so chained shell calls (`cd ... && git worktree add ...` or `bash -c '...'`) or wrapper CLIs (like `bkit worktrees setup`, which calls `git worktree add` internally) will not match unless you allow the wrapper prefix itself.
  - Only covers the allowlisted command; later `git commit` / `git rebase` calls still hit `.git` read-only unless also handled.

#### 4. Turn off the Codex sandbox (`--sandbox danger-full-access`)
Setting `sandbox_mode = "danger-full-access"` (or running `--dangerously-bypass-approvals-and-sandbox` inside an external Docker container or VM) removes the `.git` block completely.
- **Trade-off:** Drops OS-level filesystem and network sandboxing on the host, so you rely entirely on an outer container/VM or on hooks and rules (such as `bkit-guardrails.cjs` and `.codex/rules/bkit.rules`).

---

### Bottom line
If you want to keep Codex's OS sandbox on and run unattended local workflows that call `git worktree add` (and commit inside those worktrees), **option 1** (a permission profile opening `.git` under `:workspace_roots` while keeping `.git/hooks` read-only) is the cleanest way around it. If you only need one worktree per session, **option 2** (`codex --worktree`) avoids calling `git worktree add` inside the shell at all.

## Issue comment — posted 2026-12-15T23:14:51.000Z

Narrowed #1257 strictly to the immediate Codex worktree blocker (broader 5-host worktree parity moved to #1258) and added live `codex sandbox` verification results for Codex's beta permission profile (`extends = ":workspace"` with `".git" = "write"` under `":workspace_roots"`).

## Issue comment — posted 2026-12-15T23:21:56.000Z

Owner selected **Option B**. Converted #1257 to `change` shape with 1 task group (5 tasks, 13 unit tests), incorporated the `".git/hooks" = "read"` refinement from [comment 7753023765](https://github.com/cbartens/bkit/issues/1257#issuecomment-7753023765) (verified live via `codex sandbox` on `codex-cli 0.166.0`), added linked-worktree bootstrapping on adoption, and switched queue label from `next:design` to `next:build`.
