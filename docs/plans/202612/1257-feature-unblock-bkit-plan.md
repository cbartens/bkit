# Unblock bkit Workflows on Codex CLI and Codex Desktop App Worktrees Implementation Plan

## Context

Unblock bkit workflows running inside Codex CLI (`workspace-write` sandbox) and Codex Desktop App managed worktrees (`~/.codex/worktrees/<id>/<repo>`). Keep standard `<repo>/.worktrees/<fid>` as the unchanged default everywhere `.git` is writable from the main repo root.

**Related Issues:**

- [#1257 — Feature: Unblock bkit workflows on Codex CLI and Codex Desktop App worktrees](https://github.com/cbartens/bkit/issues/1257) (open)
- [#1206 — Area: Workflow engine, dispatch and resume](https://github.com/cbartens/bkit/issues/1206) (parent area)
- [#752 — Area: Agent hosts and model providers](https://github.com/cbartens/bkit/issues/752) (related area)
- [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) (broader cross-host feature, out of scope)

## Narrative

Running bkit workflows in Codex (CLI and Desktop App) currently fails or fragments around worktree creation and discovery for two reasons:

1. **Read-only `.git` in `workspace-write` sandbox:** Codex protects `<writable_root>/.git` as read-only by default, so `bkit worktrees setup` (`git worktree add .worktrees/<fid> -b feat/<fid>`) fails inside the sandbox with `unable to create directory for .git/refs/heads/...`. Verified locally on `codex-cli 0.166.0` (macOS Seatbelt), Codex's beta permission profile extending `:workspace` with `".git" = "write"` and `".git/hooks" = "read"` under `[permissions.bkit.filesystem.":workspace_roots"]` plus `network.enabled = true` (after removing legacy `sandbox_mode`) lets `git worktree add .worktrees/<fid>`, `git commit` inside `.worktrees/<fid>`, and `git worktree remove` all succeed inside the sandbox while `.git/hooks`, `.codex`, `.agents`, `.aws`, and the rest of the filesystem remain protected. Legacy `sandbox_mode` / `[sandbox_workspace_write]` in any loaded config file silently overrides `default_permissions`.
2. **Hardcoded `.worktrees/<fid>` lookups and detached-HEAD host worktrees:** When a session runs inside a Codex Desktop App managed worktree (`<Worktree root>/<id>/<repo>`, default `~/.codex/worktrees/<id>/<repo>`), Codex creates it outside `.worktrees/` in detached `HEAD`. `bkit worktrees setup` currently adopts a host-created linked worktree only when it is already on `feat/<fid>` (and skips bootstrapping `copyListed`, `linkBkitEnv`, `allowDirenv`, and `install` in `adopted` mode), while `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts` reconstruct `.worktrees/<fid>` separately instead of resolving the registered Git worktree holding the branch.

This change unblocks both Codex paths in one PR while keeping standard `<repo>/.worktrees/<fid>` as the unchanged default everywhere `.git` is writable from the main repo root.

## Success Criteria

- `resolveFeatureWorktree(root, fid, branch?)` resolves the registered linked worktree holding `branch` (or `feat/<fid>`) when one exists, falling back to `<repo>/.worktrees/<fid>`, and is used across `worktrees.ts`, `runtime.ts`, `locks.ts`, `workflows.ts`, and `branches.ts`.
- `bkit worktrees setup` adopts a clean detached-`HEAD` linked worktree outside `.worktrees/` by creating/switching to `feat/<fid>` in place and running worktree bootstrapping (`copyListed`, `linkBkitEnv`, `allowDirenv`, `install`) for adopted linked worktrees, while refusing a dirty detached-`HEAD` checkout.
- When `git worktree add` fails on read-only `.git`, `addWorktree` appends the verified Codex `[permissions.bkit]` profile fix (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`, and removing legacy `sandbox_mode`).
- `bkit check` (`detectUserHostSettings` in `host-permissions.ts`) emits a self-contained advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`, and stays silent when a `.git`-writable permission profile or `danger-full-access` is configured.
- `.bkit/core/.bkit/providers.md` documents the verified Codex permission profile, `sandbox_mode` override caveat, and the linked-worktree `.git` pointer limitation, with mirrors refreshed and `dist/` rebuilt.

## Edge Cases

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

## Derived Test Matrix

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
| setup does not hijack a clean detached linked worktree inside .worktrees for another feature | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 6 |
| setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 6 |
| failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 7 |
| setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 8 |
| resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository | Unit | `.bkit/core/engine/commands/workflow/runtime.test.ts` | 9 |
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
| status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 21 |

## Open Questions & Assumptions

0 open questions, 0 blockers.

- **Assumption (verified locally on `codex-cli 0.166.0`):** `default_permissions = "bkit"` with `extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, and `network.enabled = true` lets `git worktree add`, `git commit`, and `git worktree remove` succeed inside macOS Seatbelt when the workspace root is the main repo checkout, while blocking writes to `.git/hooks`.
- **Known Codex-side caveat in Desktop Worktree mode:** When Codex Desktop opens a session directly inside a linked worktree (`~/.codex/worktrees/<id>/<repo>`), `.git` is a pointer file targeting `<main>/.git/worktrees/<id>` outside that worktree root; `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repo root is also in `workspace_roots` (or Codex Desktop grants it on the host). This caveat is documented in `.bkit/core/.bkit/providers.md`.

## Out of Scope

- Cross-host worktree hook scaffolding and parity across Claude Code (`WorktreeCreate`/`WorktreeRemove`), Cursor (`.cursor/worktrees.json`), `.worktreeinclude` sync, Codex `.codex/environments/environment.toml` Setup/Cleanup scripts, OpenCode, and Antigravity — tracked in [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258).
- Modifying the user's `~/.codex/config.toml` automatically (bkit never writes user-level host config files).
- Any edits under `.bkit/core/workflows/`, `.bkit/core/prompts/`, or `scripts/gate/bkit-text-ceiling.json`.

## Breaking Changes & Naming Review

None. `worktreeDir(root, fid)` stays exported and unchanged for callers that want the default `.worktrees/<fid>` path; `resolveFeatureWorktree` is additive.

**Sensitive-file changes:** None

## Alternative Approaches & Recommendations

- **Smallest fix (selected by owner — Option B):** Option B as specified above: one shared `resolveFeatureWorktree` helper across the 5 workflow engine modules, safe detached-HEAD linked-worktree adoption with bootstrapping, `bkit check` advisory for Codex's `.git` sandbox settings, inline `addWorktree` remediation text, and `.bkit/core/.bkit/providers.md` documentation — all in one PR with 5 tasks and 13 unit tests. (Owner selected **Option B** in issue comment 4, incorporating `".git/hooks" = "read"` and linked-worktree bootstrapping on adoption; Decision order step 1 — owner decision.)
- **How it was found:** Seen during real workflow runs on a consumer repository in Codex Desktop App, and verified locally via `codex sandbox` (`codex-cli 0.166.0`) against `extends = ":workspace"` with `".git" = "write"`, `".git/hooks" = "read"`, and `network.enabled = true`.
- **Rejected — `prefix_rule` escalation for `git worktree add`:** Matches only literal top-level command prefixes, so chained shell calls or wrapper CLIs like `bkit worktrees setup` do not match, and subsequent `git commit` / `git rebase` calls still hit read-only `.git` (Decision order step 5 — inferior end-state usability).
- **Rejected — Recommending `sandbox_mode = "danger-full-access"`:** Drops OS-level filesystem and network sandboxing on the host unnecessarily when a narrow `:workspace_roots` permission profile keeps `.git/hooks`, `.codex`, and `.agents` protected (Decision order step 1 — weakens security).
- **Deferred — Broader 5-host worktree hook parity:** Deferred to [#1258 — Feature: Cross-host worktree support across CLI and desktop apps](https://github.com/cbartens/bkit/issues/1258) to keep #1257 focused on unblocking Codex immediately (Decision order step 1 — owner scope decision).

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None — all changes extend existing engine commands, after-checks, and `.bkit/core/.bkit/providers.md`, then refresh mirrors and `dist/`. |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — TypeScript ESM compiled to `dist/`, colocated `*.test.ts` Vitest unit tests, canonical source edits mirrored via `bkit upgrade`. |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Shell Injection, § Public repo content | covered | None — read-only user config inspection (`BKIT_CODEX_USER_CONFIG`), argv-safe `runGit` / `git` helpers, no consumer names in tracked files, `.git/hooks` kept read-only in recommended Codex profile. |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Where tests live, § Test data, § Running locally | covered | None — unit tests use isolated temporary git repos and `BKIT_CODEX_USER_CONFIG` scratch paths (`vitest.setup.ts`); static verification uses `pnpm bkit:gate:static` and `pnpm bkit:check:dist`. |
| providers | `.bkit/core/.bkit/providers.md` | yes | `.bkit/core/.bkit/providers.md` § Codex CLI — three deviations, § Permissions / auto-approve | partial | Missing verified `[permissions.bkit]` Codex profile, `sandbox_mode` override caveat, and linked-worktree `.git` pointer limitation — updated in TASK 5. |
| capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register, § Architecture — modules | covered | None — no new capability rules or bypasses; refresh via `bkit-graphify.sh` in TASK 5 if needed. |
| data-schema | `docs/data-schema.md` | no — no database or JSONL ledger schema changes | none | none | None. |
| design | `docs/design.md` | no — CLI engine and docs only, no UI | none | none | None. |
| observability | `docs/observability.md` | no — no new telemetry events or spans | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI workflow or release pipeline changes | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Registered linked-worktree resolution, detached-HEAD adoption with bootstrapping, and read-only `.git` error guidance | `.bkit/core/engine/commands/workflow/worktrees.ts` | `git grep -l -E 'worktreeDir\|worktreeHolding\|\.worktrees' -- .bkit/core/engine/`; read `docs/capabilities.md` § Architecture — modules; read `worktreeDir`, `worktreeHolding`, `addWorktree`, `copyListed`, `linkBkitEnv`, `allowDirenv`, `install`, `worktreesCommand` | `.bkit/core/engine/commands/workflow/worktrees.ts` already owns `worktreeDir`, `worktreeHolding`, `addWorktree`, and worktree setup/bootstrapping | EXTEND | Export `resolveFeatureWorktree` reusing `worktreeHolding` and `worktreeDir`, extend `worktreesCommand` `setup` for clean detached-HEAD linked worktrees and adopted linked-worktree bootstrapping, and append inline Codex guidance in `addWorktree`. |
| Active feature worktree resolution in runtime detection | `.bkit/core/engine/commands/workflow/runtime.ts` | `git grep -n 'worktreePath' -- .bkit/core/engine/commands/workflow/runtime.ts`; read `runtime.ts` | `.bkit/core/engine/commands/workflow/runtime.ts` owns `worktreePath` and `runtimeCommand` | EXTEND | Update `worktreePath` to call `resolveFeatureWorktree(root, fid)` when `worktrees` is true instead of hardcoding `path.join(root, ".worktrees", fid)`. |
| Active feature worktree resolution in workflow lock liveness checks | `.bkit/core/engine/commands/workflow/locks.ts` | `git grep -n '\.worktrees' -- .bkit/core/engine/commands/workflow/locks.ts`; read `liveReason` | `.bkit/core/engine/commands/workflow/locks.ts` owns `liveReason` | EXTEND | Update `liveReason` to resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid, rel)`. |
| Active feature worktree resolution in workflow failure recovery | `.bkit/core/engine/commands/workflow/workflows.ts` | `git grep -n 'failState\|\.worktrees' -- .bkit/core/engine/commands/workflow/workflows.ts`; read `failState` | `.bkit/core/engine/commands/workflow/workflows.ts` owns `failState` | EXTEND | Update `failState` to resolve the feature worktree via `resolveFeatureWorktree(root, fid)` instead of hardcoding `path.join(root, ".worktrees", fid)`. |
| Active feature worktree resolution in branch landing and stray/uncommitted checks | `.bkit/core/engine/commands/workflow/branches.ts` | `git grep -n 'worktreeDir\|strayCheck\|uncommitted\|landVerb' -- .bkit/core/engine/commands/workflow/branches.ts`; read `strayCheck`, `uncommitted`, `landVerb` | `.bkit/core/engine/commands/workflow/branches.ts` owns `strayCheck`, `uncommitted`, and `landVerb` | EXTEND | Update `uncommitted`, `strayCheck`, and `landVerb` to resolve the feature worktree via `resolveFeatureWorktree(root, fid, branch)` and report the resolved worktree path. |
| Codex user-config `.git` sandbox and `sandbox_mode`/`default_permissions` advisories | `.bkit/core/engine/checks/after/host-permissions.ts` | `git grep -l -E 'codexTopLevel\|sandbox_mode\|default_permissions' -- .bkit/core/engine/`; read `host-permissions.ts` | `.bkit/core/engine/checks/after/host-permissions.ts` already inspects `~/.codex/config.toml` via `USER_FILES` / `BKIT_CODEX_USER_CONFIG`, `codexTopLevel`, `codexValue`, and `alignmentFindings` | EXTEND | Extend `alignmentFindings` for `host === "codex"` to emit self-contained advisories for `sandbox_mode = "workspace-write"` and `sandbox_mode` shadowing `default_permissions`. |
| Codex permission profile and linked-worktree `.git` pointer documentation | `.bkit/core/.bkit/providers.md` | `git grep -n -E 'Codex\|sandbox\|worktree\|permissions' -- .bkit/core/.bkit/providers.md`; read § Codex CLI and § Permissions / auto-approve | `.bkit/core/.bkit/providers.md` is the canonical host-differences doc mirrored to `.bkit/providers.md` | EXTEND | Document the verified `[permissions.bkit]` profile, `sandbox_mode` override caveat, and linked-worktree `.git` pointer limitation, then run `bkit upgrade`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | Document verified Codex `[permissions.bkit]` profile (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`), `sandbox_mode` override caveat, and linked-worktree `.git` pointer limitation. |
| `.bkit/providers.md` (and host mirrors) | Regenerated via `pnpm tsx .bkit/core/engine/cli.ts upgrade`. |
| `docs/capabilities.md` / `DETAILS.md` | Refreshed via `scripts/graphify/bkit-graphify.sh` if module graph counts change. |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Registered worktree resolution, detached-HEAD adoption, and Codex sandbox advisories

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add `resolveFeatureWorktree`, detached-HEAD linked-worktree adoption with linked-worktree bootstrapping, and read-only `.git` error guidance in `worktrees.ts`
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

- [x] **TASK 2:** Wire `resolveFeatureWorktree` into `runtime.ts` and `locks.ts`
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

- [x] **TASK 3:** Wire `resolveFeatureWorktree` into `workflows.ts` and `branches.ts`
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

- [x] **TASK 4:** Add Codex user-config `.git` sandbox advisories in `host-permissions.ts`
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

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Document the verified Codex permission profile in `.bkit/core/.bkit/providers.md`, refresh mirrors, and rebuild `dist/`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: document the verified `[permissions.bkit]` profile (`extends = ":workspace"`, `".git" = "write"`, `".git/hooks" = "read"`, `network.enabled = true`), the requirement to remove legacy `sandbox_mode` / `[sandbox_workspace_write]`, and the linked-worktree `.git` pointer limitation (in Codex Desktop Worktree mode, `<main>/.git` sits outside the linked worktree root unless the main repo is also writable).
  - **READ:** `docs/architecture.md`: canonical source mirroring and `dist/` build boundaries.
  - **READ:** `docs/testing.md`: static gate and dist freshness requirements.
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm build`, `pnpm bkit:check:dist`, and `pnpm bkit:gate:static` pass with zero drift and fresh `dist/`.
  - **TEST FIRST:** n/a — documentation update, mirror sync, and `dist/` build covered by static gates (`pnpm bkit:gate:static` and `pnpm bkit:check:dist`).

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Running `bkit worktrees setup` from inside a mid-rebase `.worktrees/{fid}` aborts recovery with `EXIT_REFUSED`, and running it from a clean detached `.worktrees/{other}` hijacks that other feature's worktree onto `feat/{fid}`
      **Severity:** CRITICAL · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2108` · **Round:** 1
  - **DONE WHEN:** `detachedLinked` in `.bkit/core/engine/commands/workflow/worktrees.ts` applies only when `worktrees` is true, `sessionCheckout(ctx.cwd)` lies outside `path.join(root, ".worktrees")` (compared by `real()`), and `!rebaseInProgress(checkout)`, and `worktreeHolding(root, target) === null` is checked before refusing dirty detached state, so invoking `setup` from a mid-rebase `.worktrees/{fid}` resumes it and returns `EXIT_REBASE_CONFLICT`, invoking `setup` from a detached `.worktrees/{other}` mints `.worktrees/{fid}` without mutating `.worktrees/{other}`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup does not hijack a clean detached linked worktree inside .worktrees for another feature` fails on `detachedLinked` matching `.worktrees/99-other` on detached HEAD, setting `adoptDetached = true`, and switching `.worktrees/99-other` onto `feat/42-thing` instead of minting `.worktrees/42-thing`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED` fails on `detachedLinked` treating the conflicted mid-rebase `.worktrees/42-thing` as a dirty detached host worktree and throwing `EXIT_REFUSED` (7) before reaching `mode = "resumed"` and `rebaseInProgress` (`EXIT_REBASE_CONFLICT`, 3)

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** Running `bkit workflows fail` from the main checkout for a feature in a registered linked worktree outside `.worktrees/` appends `workflow-failed` to the main checkout's `status.jsonl` (dirtying `dev`) and leaves the linked worktree's run stuck `IN_PROGRESS`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:327` · **Round:** 1
  - **DONE WHEN:** `statusLocation` in `.bkit/core/engine/commands/lib.ts` (keeping `lib.ts` free of `commands/workflow/*` imports per `docs/architecture.md` § Package boundaries, or `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` alongside `statusLocation`) checks the registered linked worktree holding `feat/{fid}` (falling back to `.worktrees/{fid}`) before falling back to `root`, so `failState` writes `workflow-failed` and reads `soak` from the linked worktree's `status.jsonl` without touching the main checkout, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main` fails on `statusLocation` hardcoding `.worktrees/{fid}` and resolving `status` to the main checkout's committed `status.jsonl` (dirtying `dev` while leaving the linked worktree's `status.jsonl` without a `workflow-failed` row)

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Running `bkit worktrees setup --worktrees` from the main checkout or a new detached worktree after a host linked worktree outside `.worktrees/` already holds `feat/{fid}` crashes with `EXIT_WORKTREE_ADD` because `setup` hardcodes `worktreeDir(root, fid)` instead of `resolveFeatureWorktree`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2138` · **Round:** 1
  - **DONE WHEN:** `worktreesCommand` `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts` resolves `wtDir` via `resolveFeatureWorktree(root, fid, target)` (after `git worktree prune`) so that when a registered linked worktree outside `.worktrees/` already holds `target`, `setup` resumes it (`mode: "resumed"`, `worktreePath` pointing to that linked worktree, matching `runtime detect`) instead of calling `git worktree add .worktrees/{fid}` and failing with `already used by worktree`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees` fails on `setup` setting `wtDir = worktreeDir(root, fid)` and calling `addWorktree` against `.worktrees/42-thing`, exiting `EXIT_WORKTREE_ADD` (8) with `already used by worktree` instead of exiting 0 with `mode: "resumed"` and `worktreePath` equal to the registered linked worktree

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Stale or replaced external worktree paths in `resolveFeatureWorktree` and `parseWorktreeHolding` redirect destructive failure recovery, lock checks, and agent sessions into an unrelated repository or main checkout
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/runtime.ts:185` · **Round:** 1
  - **DONE WHEN:** `parseWorktreeHolding` parses complete `git worktree list --porcelain` stanzas before evaluating `branch` or `detached`, skips `prunable` stanzas when resolving a live worktree, and `resolveFeatureWorktree` verifies before returning any holder (and before spawning `git` inside a `detached` worktree directory) that the path exists, is not a symbolic link, has `--show-toplevel` equal to the path's real path, is a linked worktree (`--git-dir` != `--git-common-dir`), and shares `root`'s `--git-common-dir` (matching `.bkit/core/engine/commands/workflow/worktrees.ts:2148-2171` and `docs/security.md` § Trust boundaries); otherwise it falls back to `<root>/.worktrees/<fid>`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/runtime.test.ts` `resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository` fails on `resolveFeatureWorktree` returning an unrelated repository created at a stale unpruned linked-worktree path instead of falling back to `.worktrees/{fid}`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState does not abort a rebase in an unrelated repository at a stale worktree path` fails on `failState` running `git rebase --abort` against an unrelated repository located at a stale linked-worktree path

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Recommended Codex `[permissions.bkit]` profile leaves `.git/config` writable while claiming `.git/hooks` protection, enabling prompt-injected sandbox escape to unsandboxed host code execution via Git configuration directives
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:417` · **Round:** 1
  - **DONE WHEN:** Keep `.git/config` writable in `[permissions.bkit]` (do not add `".git/config" = "read"` and do not edit `bkit-guardrails.cjs`), drop any OS-sandbox overclaim on `.git/hooks`, and document the `.git/config` writability and guardrail caveat in `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and the Codex sandbox advisory in `.bkit/core/engine/checks/after/host-permissions.ts`, then refresh mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and rebuild `dist/` (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation` fails on `CODEX_WORKTREE_GUIDANCE` omitting the `.git/config` caveat or overclaiming `.git/hooks` sandbox isolation
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat` fails on `alignmentFindings` omitting the `.git/config` caveat in the Codex sandbox advisory

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Starting a brand-new or remote-only feature branch under Codex's read-only `.git` sandbox fails inside `addWorktree`'s `fetchBranch` call on `.git/FETCH_HEAD` (`EXIT_FETCH`) before reaching `git worktree add`, silently omitting the inline Codex `[permissions.bkit]` guidance
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:452` · **Round:** 1
  - **DONE WHEN:** `fetchBranch` (and `adoptDetached`'s `git switch` error path) in `.bkit/core/engine/commands/workflow/worktrees.ts` appends `CODEX_WORKTREE_GUIDANCE` whenever `isReadOnlyGitError(res.stderr)` matches, so read-only `.git` failures on brand-new branches (`fetchBranch(root, DEV)`), remote branches (`fetchBranch(root, branch)`), resumed worktrees, and linked-worktree switches all include the inline `[permissions.bkit]` remediation (matching `.bkit/core/.bkit/providers.md` § Codex sandbox profile for worktrees), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch` fails on `fetchBranch(root, DEV)` throwing `EXIT_FETCH` (4) on read-only `.git/FETCH_HEAD` without `[permissions.bkit]` or `sandbox_mode` in stderr when `feat/{fid}` does not yet exist locally

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Adopting a detached-HEAD linked worktree for `design` or `plan` creates and checks out `feat/{fid}` before the `DOCS_ONLY_WORKFLOWS` unpushed-`dev` guard refuses, leaving a newly created unlandable branch and mutating the worktree off detached HEAD on an `EXIT_REFUSED` call
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:2218` · **Round:** 1
  - **DONE WHEN:** For `DOCS_ONLY_WORKFLOWS` in `adoptDetached` inside `.bkit/core/engine/commands/workflow/worktrees.ts`, `inheritedDevCommits` is checked against the target candidate ref (`refs/heads/${target}`, `refs/remotes/origin/${target}`, or `HEAD`) before executing `runGit(adoptRoot, swArgs)`, so a refused `design` or `plan` setup leaves the detached linked worktree on detached HEAD with no new `feat/{fid}` branch created, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}` fails on `adoptDetached` running `git switch -c feat/42-thing` at line 2218 before line 2296 throws `EXIT_REFUSED`, leaving `feat/42-thing` created and checked out in the worktree after the refused call

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** A deleted-on-disk (`prunable`) worktree entry holding `feat/{fid}` causes `resolveFeatureWorktree` to return a non-existent path and prevents `worktrees setup` from adopting a fresh detached-HEAD linked worktree because `worktreeHolding` runs before `git worktree prune`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/runtime.ts:185` · **Round:** 1
  - **DONE WHEN:** `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` parses `git worktree list --porcelain` per stanza and skips stanzas marked `prunable` (or `resolveFeatureWorktree` ignores non-existent/prunable holders), and `worktreesCommand` `setup` in `.bkit/core/engine/commands/workflow/worktrees.ts` runs `runGit(root, ["worktree", "prune"])` before checking `worktreeHolding(root, target)` in the `detachedLinked` path so a stale deleted worktree neither blocks `adoptDetached` nor makes `git switch` fail, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk` fails on `parseWorktreeHolding` returning immediately on `branch refs/heads/feat/42-thing` without checking the stanza's `prunable` line, making `resolveFeatureWorktree` return the deleted path instead of `.worktrees/42-thing`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable` fails on `setup` calling `worktreeHolding` at line 2122 before `git worktree prune` at line 2147, leaving `adoptDetached = false` and minting `.worktrees/42-thing` instead of adopting the fresh detached-HEAD linked worktree

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Prescribing global `default_permissions = "bkit"` with unrestricted `network.enabled = true` in `~/.codex/config.toml` disables Codex's default outbound network sandbox across every repository on the workstation, widening prompt-injection secret exfiltration
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/checks/after/host-permissions.ts:283` · **Round:** 1
  - **DONE WHEN:** Keep `network.enabled = true` in `[permissions.bkit]` (do not touch `egress.ts`), add an explicit workstation-wide warning that `default_permissions = "bkit"` in `~/.codex/config.toml` applies across all Codex repositories, and note per-project `.codex/config.toml` and `codex --profile bkit` opt-in across `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/engine/commands/workflow/worktrees.ts`, and `.bkit/core/.bkit/providers.md`, then refresh mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and rebuild `dist/` (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in` fails on `alignmentFindings` omitting the workstation-wide warning or per-project `.codex/config.toml` / `--profile` opt-in note
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in` fails on `CODEX_WORKTREE_GUIDANCE` omitting the workstation-wide warning or per-project `.codex/config.toml` / `--profile` opt-in note

<!-- bkit:task 14 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 15 start -->

- [x] **TASK 15:** `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a stale detached external worktree replaced by an unrelated repository to execute `git` inside that repository and block detached-HEAD adoption and worktree/branch cleanup
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1768` · **Round:** 2
  - **DONE WHEN:** `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` validates worktree ownership against `rootCommon` before returning a match or spawning `git` in a `detached` stanza (supporting an explicit main-checkout option so `worktreeHolding` still recognizes the main checkout when its `.git` directory realpath equals `rootCommon`, while rejecting symlinks and unrelated repositories whose `.git` prevents `git worktree prune`), `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` passes `root`'s `--git-common-dir`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding` calling `parseWorktreeHolding(result.stdout, branch)` without `rootCommon`, spawning `git` inside the unrelated repository at the unpruned stale path and returning that unrelated repository's path instead of `null`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}` fails on `worktreeHolding(root, target)` returning the unrelated repository, clearing `adoptDetached` and minting `.worktrees/{fid}` instead of adopting the clean detached host worktree

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Codex per-session opt-in instructions direct users to omit `default_permissions` and run `codex --profile bkit`, which crashes `codex-cli 0.166.0` on startup or silently leaves `.git` read-only
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:420` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` accurately document per-session opt-in for `codex-cli 0.166.0` (putting `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and running `codex --profile bkit`, or keeping `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and passing `codex -c default_permissions=bkit`, never omitting `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`), mirrors are refreshed via `pnpm tsx .bkit/core/engine/cli.ts upgrade`, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `CODEX_WORKTREE_GUIDANCE` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in` fails on `alignmentFindings` printing bare `codex --profile bkit` without naming `~/.codex/bkit.config.toml` or `-c default_permissions=bkit`

<!-- bkit:task 16 end -->
<!-- bkit:task 17 start -->

- [x] **TASK 17:** `failState` checks `fs.existsSync(worktreeStatus)` before `abortRebase(tree)`, silently dropping the `workflow-failed` row when a mid-rebase worktree paused at a commit before `status.jsonl` existed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:328` · **Round:** 2
  - **DONE WHEN:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts` resolves `worktreeStatus` and `status` after `abortRebase(tree, ctx.log)` finishes restoring the branch tree, so a worktree whose `status.jsonl` was committed after a conflicting earlier commit still receives its `workflow-failed` row (and reads `soak`), and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees` fails on `failState` checking `fs.existsSync(worktreeStatus)` before `abortRebase`, falling back to the main checkout's absent `status.jsonl` and returning `row: null` while leaving the restored linked worktree's `status.jsonl` without `workflow-failed`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `statusLocation` in `lib.ts` still hardcodes `.worktrees/{fid}`, causing `bkit status route` (debug Step 1), `bkit status path`, `bkit workflows input`, and `resolveActiveRun` to miss `status.jsonl` in a registered linked worktree outside `.worktrees/` — gaps carried by TASK 21
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/lib.ts:1251` · **Round:** 2
  - **DONE WHEN:** `statusLocation` in `.bkit/core/engine/commands/lib.ts` resolves the registered linked worktree holding `feat/{fid}` (moving `parseWorktreeHolding` / `resolveFeatureWorktree` into `lib.ts` and re-exporting them from `runtime.ts` and `worktrees.ts` so `lib.ts` imports no `commands/workflow/*` module per `docs/architecture.md` § Package boundaries) before falling back to `<root>/.worktrees/{fid}` and `root`, so `bkit status route`, `bkit status path`, `bkit workflows input`, `failState`, and `resolveActiveRun` all locate `status.jsonl` in an external linked worktree from the main checkout, and `dist/` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/lib.test.ts` `statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout` fails on `statusLocation` checking only `path.join(root, ".worktrees", opts.fid)` and returning `{ bookRoot: root }` instead of the external linked worktree holding `feat/{fid}`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` fails on `routeFile` calling `statusLocation`, missing the external linked worktree's in-progress debug run and returning `debugAttempt: 1` / `debugMode: "NORMAL"` instead of the active attempt and mode

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** Codex sandbox docs, `bkit check` advisory, and `addWorktree` guidance falsely instruct operators to rely on `bkit-guardrails.cjs` to protect writable `.git/config`, allowing prompt-injected Git config directives (`core.fsmonitor`, `core.sshCommand`, `credential.helper`, `diff.external`) or direct `.git/config` writes to bypass guardrails and trigger unsandboxed host code execution
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:82` · **Round:** 2
  - **DONE WHEN:** Under owner decision `Q1` in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` keep `.git/config` writable without editing `bkit-guardrails.cjs`, remove the claim to rely on `bkit-guardrails.cjs` / `bkit guardrails` for `.git/config`, and accurately state the guardrail caveat (`bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor` / `core.sshCommand` / `credential.helper` / `diff.external`, so use `[permissions.bkit]` only on trusted repositories), then mirrors are refreshed (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and `dist/` is rebuilt (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `CODEX_WORKTREE_GUIDANCE` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it` fails on `alignmentFindings` claiming operators can rely on `bkit guardrails` for `.git/config` and omitting that guardrails do not block direct `.git/config` writes or non-`hooksPath` directives

<!-- bkit:task 19 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Takeover fix for Task 18 recorded test

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Rewrite the `status.test.ts` fixture for `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` so it seeds two closed `debug` runs before the open `debug` run (matching `debugStart`'s `runNumber(runs, "debug") === 3` calculation alongside `debugMode: "SOAK"`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: update the `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` test fixture to seed 2 closed `debug` runs before the active `debug` run so `debugAttempt` is `3` and `debugMode` is `"SOAK"` when `routeFile` reads the external linked worktree's `status.jsonl` from the main checkout.
  - **DONE WHEN:** `vitest run .bkit/core/engine/commands/workflow/status.test.ts` passes with `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` asserting `debugAttempt: 3` and `debugMode: "SOAK"` green.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` fails on `statusLocation` missing the external linked worktree and returning `debugAttempt: 1` / `debugMode: "NORMAL"` instead of `debugAttempt: 3` / `debugMode: "SOAK"`

<!-- bkit:task 21 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Documented per-session `codex --profile bkit` opt-in mitigation for workstation-wide `network.enabled = true` breaks Codex configuration loading or silently leaves `[permissions.bkit]` inactive, pushing operators back to global outbound network access across untrusted repositories
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/providers.md:80` · **Round:** 2
  - **DONE WHEN:** Under owner decision `Q2` in `docs/plans/202612/logs/1257-feature-unblock-bkit/build-decision-1-1.md`, `.bkit/core/.bkit/providers.md`, `CODEX_WORKTREE_GUIDANCE` in `.bkit/core/engine/commands/workflow/worktrees.ts`, and both Codex sandbox advisories in `.bkit/core/engine/checks/after/host-permissions.ts` keep `network.enabled = true` and replace the broken instruction to omit `default_permissions` in `~/.codex/config.toml` with the working `codex-cli 0.166.0` opt-in setup: place `default_permissions = "bkit"` and `[permissions.bkit]` either in a trusted repository's `.codex/config.toml` or in `~/.codex/bkit.config.toml` (leaving `~/.codex/config.toml` without `[permissions.bkit]` or legacy `sandbox_mode`) and run `codex --profile bkit`, then refresh mirrors (`pnpm tsx .bkit/core/engine/cli.ts upgrade`) and rebuild `dist/` (`pnpm build`).
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in` fails on `alignmentFindings` naming `codex --profile bkit` without instructing operators to place the profile in `~/.codex/bkit.config.toml`
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in` fails on `CODEX_WORKTREE_GUIDANCE` naming `codex --profile bkit` without instructing operators to place the profile in `~/.codex/bkit.config.toml`

<!-- bkit:task 20 end -->
<!-- bkit:group 6 end -->
