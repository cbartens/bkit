# Serena lookups on worktrees and Antigravity Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Two defects in the shipped Serena template (#1308). Agents cannot use Serena on the code a workflow changes, because every worktree lookup is refused as an ignored path and every other lookup answers from the main checkout. Antigravity's Serena opens no project, so it offers editing tools that bypass the Edit / Write guard hooks. The fix ships a lookup-only Serena context file used on every host, allows `activate_project`, points each workflow subagent's language server at its folder, and ships Antigravity's Serena as a workspace plugin.

**Related Issues:**

- #499 — Let agents use Serena for code searches — https://github.com/cbartens/bkit/issues/499
- #1123 — Align MCP tool templates and host configs across all five hosts — https://github.com/cbartens/bkit/issues/1123
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

### Narrative

An agent working in a workflow worktree asks Serena where a symbol lives and gets the answer from the worktree's code, not from `dev`'s. Whichever host and whichever folder Serena opens, it offers lookup tools only. In Antigravity, Serena opens the repo root instead of no project. The plan also updates the "Serena is set up" tip, which names the renamed Cursor file, and adds one test for it (matrix row 6).

### Success Criteria

- A branch-only symbol resolves from the workflow worktree. Use Serena only when per-chat isolation is verified and switching is available. Otherwise use text search rooted at that worktree and verify the result on each affected host.
- On every host config bkit ships, Serena never offers an editing tool (`excluded_tools` of the template `.serena/project.yml`), whether no project, the main checkout, a worktree or a folder without `.serena/project.yml` is open.
- A chat whose Serena was switched to a worktree can switch back to the main checkout.
- Antigravity's Serena, started from the shipped workspace plugin, opens the workspace's repo root.
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup and `.bkit/core/.bkit/prompts.md` § Language-server lookups describe each host as measured.

### Process Sketch

- **WHEN** a host starts Serena with `--context <repo root>/scripts/serena/bkit-serena.context.yml` **→ THEN** the editing tools are never offered, with or without a project open.
- **WHEN** a workflow subagent starts in `.worktrees/{FID}/` and points the language server there with `activate_project` **→ THEN** a lookup answers from the worktree's code.
- **WHEN** that chat later calls `activate_project` on the main checkout **→ THEN** it switches back, because neither the template `.serena/project.yml` nor the context bans `activate_project`.
- **WHEN** Antigravity starts the `bkit-serena` workspace plugin's server in the plugin folder **→ THEN** the snippet finds the repo root with `git rev-parse --show-toplevel`, and Serena opens it.
- **IF** a consumer copies the new snippet but not `bkit-serena.context.yml` **→ THEN** Serena fails to start with a missing-context error, and agents fall back to text search.

### Concrete Example

**Setup:** The owner runs `/bkit-build` for an issue. The build mints `.worktrees/1234-feature/`. Serena runs from the main checkout, which holds `dev`.

**Steps:**

1. A build subagent starts → its first lines switch into the worktree and point the language server at it.
2. The subagent looks up `askTierRows`, a function that exists only on the branch → Serena answers from the worktree.
3. A later chat step asks for the main checkout → `activate_project` switches back and answers from `dev`.

**Outcome:** No lookup fails with `while the path is ignored`, and no editing tool is ever listed.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Host starts Serena in a subfolder (Antigravity plugin folder) | The snippet finds the context file from the repo root (`git rev-parse --show-toplevel`), not from the start folder. |
| Chat opened in a worktree folder | The repo root is the worktree, whose tracked `scripts/serena/` and `.serena/project.yml` apply. |
| Consumer copies the new snippet but not `bkit-serena.context.yml` | Serena fails to start with a missing-context error; agents fall back to text search, as they do with Serena unwired. |
| Two chats in one window use different worktrees | Switch only when measurements show that each chat has its own Serena. Otherwise search each worktree by its explicit path. |
| Worktree removed after ship | Its entry stays in `projects:` of `~/.serena/serena_config.yml`; Serena still starts (tested). |
| `activate_project` called with a path outside the repo | Opens it, still lookup-only, because the context bans every editing tool. |
| Worktree not trusted in `trusted_project_path_patterns` | Lookups answer on Serena's bundled defaults and `ls_specific_settings` are ignored, as for any untrusted project. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The shipped context bans every tool the template `.serena/project.yml` bans, except `activate_project`, and sets `single_project: false` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The template `.serena/project.yml` no longer bans `activate_project` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Each host snippet passes the shipped context, and the `/bin/bash -c` lookups hand the stub `serena` the repo-root context path when started in a subfolder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| The Antigravity workspace plugin template round-trips through `listMcpServers` / `missingMcpHosts` with no user-global entry | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 2 |
| The `serena` setup tip names the Cursor snippet `bkit-serena.cursor.json` and the Antigravity workspace plugin, and no longer names `bkit-serena.antigravity.json` | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 2 |
| bkit's own `scripts/serena/` copies, `.serena/project.yml` and `.agents/plugins/bkit-serena/` match the templates | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 3 |
| Serena setup leaves workflow worktrees untrusted and explains command execution | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 6 |
| the engine skips a target that excludes activate_project and explains the worktree search fallback | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 7 |
| every workflow that points the language server at the worktree points it back at the repo root before it ends | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 8 |
| workflows switch only with verified per-chat isolation and otherwise search the target worktree | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 9 |
| ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| Antigravity Serena ships as a workspace plugin | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 9 |
| live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 9 |
| the shipped Serena context bans get_current_config | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies | Unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | 11 |
| the locked Serena context sets single_project false so project.yml cannot override its excluded tools | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 12 |
| bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 13 |
| Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 14 |
| template and repo project.yml exclude get_current_config | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 14 |
| serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 15 |
| Serena setup warns about wildcard trust defaults and ls_base_cmd | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 15 |
| every workflow handover and stop exit after switching restores the language server to the repo root | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 16 |
| serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config | Unit | `.bkit/core/engine/checks/tips/catalogue.test.ts` | 17 |
| bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 18 |
| serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 19 |
| workflow restoration and switch context forbid quoting registered project names on activation failure | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 20 |
| ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 21 |
| every workflow handover and stop exit after switching restores the language server to the repo root | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 22 |
| bkit's own workflow, prompt and rules text sits exactly at the committed ceilings | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 23 |
| bkit's own workflow, prompt and rules text sits exactly at the committed ceilings | Unit | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` | 24 |

Row 5 is added by this plan: renaming the Cursor snippet and moving Antigravity to a plugin leaves the setup tip pointing at a file that no longer exists, and no test asserts that text today.

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- `scripts/serena/bkit-serena.antigravity.json` → `bkit-serena.cursor.json`. Snippets are copy-and-own, so consumer copies keep working and nothing migrates (`.agents/rules.md` § bkit migrations).
- New files carry the `bkit-` prefix: `bkit-serena.context.yml`, `.agents/plugins/bkit-serena/`.
- A consumer gets the fix by copying the new files. Old snippets keep today's behaviour.

**Sensitive-file changes:** None

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Q1 — Word ceiling [check this first]:** The shared clause `workflow-subagent-cwd` grows by one sentence in 46 places across the five workflows, so `scripts/gate/bkit-text-ceiling.json` is exceeded and the text-ceiling test fails. Only the owner runs `pnpm bkit:text:ceiling update --reason "<why>"` (`docs/testing.md` § Text ceiling) → the owner resolves it after Task 4.
  - A) Owner raises the ceiling — keeps the capability-worded sentence the issue asks for.
  - B) Shorten the sentence to cut the raise — fewer words per carrier, but looser wording than the issue asks for.
  - Recommended: A) — the issue fixes the wording, and the rule is that new features may raise the ceiling without cuts elsewhere.
  - Default if unanswered: the plan assumes A) and the build stops at the ceiling gate for the owner.
- **Assumption:** one context for all hosts drops each host's Serena prompt → that is wanted: the `claude-code` prompt tells agents Edit is forbidden and to use `replace_symbol_body`, which bkit bans.
- **Assumption:** `structured_tool_output: false` on every host, as Serena's `claude-code` context sets it → plain-text tool answers work on every host. A host that needs structured output would break.
- **Assumption:** Cursor, Codex and OpenCode start Serena in the project folder, as `--project-from-cwd` already relies on (not measured here) → the `git rev-parse --show-toplevel` lookup still finds the repo root from any folder inside it.
- **Assumption:** subagents in one Claude chat share that chat's Serena (14 Serena processes ran for 14 chats) → if each subagent had its own Serena, the switch would be harmless but pointless.
- **Not tested:** whether the Antigravity desktop app (not just `agy`) starts plugin servers in the plugin folder → Task 3's real-Serena check covers `agy` only; the desktop app stays an owner check.
- **Assumption [check this first]:** `.agents/skills/setup-serena-mcp/SKILL.md` is a generic Serena setup guide that names no context, no host file and no Antigravity path, so Task 5 adds one pointer line to `templates.md` § Serena and changes nothing else in it → if the owner wants it left untouched as an installed skill, drop that one line.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (taken):** ship the context file, drop `activate_project` from the template ban list, extend one shared clause and move Antigravity's entry into a workspace plugin. It leaves out the Instructions Manual reminder and gives up nothing measured; each opened worktree costs a fresh index on first lookup. Decision order: Quality code out (lookups hit the branch's code) then Fewer tokens (no wasted failed lookups).
- **`query_project` (rejected):** needs a separately started `serena start-project-server` on fixed port 24225 plus per-worktree registration, and every worktree is named `bkit`, so names collide (test B1). Decision order: Runs finish unattended.
- **Drop `.worktrees/**` from `ignored_paths` (rejected):** the main checkout's language server would index every open worktree. Decision order: Fewer tokens.
- **Keep per-host contexts (`claude-code`, `codex`, `ide`) and add bans in the project file (rejected):** `project.yml` bans apply only once a project opens, so Antigravity's no-project Serena stays unprotected (test A6); Serena's `claude-code` and `ide` contexts also set `single_project: true`, which turns `activate_project` off. Decision order: Checks over instructions.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Serena's "read the Instructions Manual" reminder after each `activate_project`, and the 467 `initial_instructions` calls in the logs | Exempt: neither defect needs it, and it only adds to the goal | A follow-up issue |
| `query_project`: needs a separately started `serena start-project-server` on fixed port 24225 plus per-worktree registration, and every worktree is named `bkit`, so names collide (test B1) | Exempt: `activate_project` meets the goal | Rejected in the issue; no follow-up |
| Removing `.worktrees/**` from `ignored_paths`: the main checkout's language server would index every open worktree | Exempt: the context-and-switch route meets the goal without it | Rejected in the issue; no follow-up |
| `agy mcp remove serena` | Exempt as a machine-local owner step | The Task 5 docs give the steps |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — new files in `scripts/serena/`, `.serena/`, `.bkit/templates/` and `.agents/plugins/` | `docs/architecture.md` § file placement table (`scripts/`, `.serena/`, copy-and-own starters, installed agent instructions) | covered | None |
| technology | `docs/technology.md` | yes — YAML and JSON templates, Vitest tier | `docs/technology.md` § Stack rows (Markdown and copy-and-own templates, Vitest, `yaml` fixture parser) | covered | None |
| security | `docs/security.md` | yes — the context keeps Serena edits (which bypass the Edit / Write guard hooks) off | `docs/security.md` § trust boundaries and § External input; `docs/testing.md` § Text ceiling cites § Word ceiling update | partial | The doc has no Serena section; the lookup-only promise is stated in `templates.md` § Serena, updated in Task 5 |
| testing | `docs/testing.md` | yes — five test files change and the text ceiling applies | `docs/testing.md` rows for `mcp-toolsets.test.ts`, `templates-content.test.ts`, `catalogue.test.ts`, `dogfood-templates.test.ts`, § Text ceiling | covered | Task 5 updates the rows that name `bkit-serena.antigravity.json` |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no new logs or spans | none | none | None |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None |

Each doc update sits in Task 5's `UPDATE` lines.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Lookup-only Serena context | `.bkit/templates/scripts/serena/bkit-serena.context.yml` | `rg -n "serena" .bkit/templates`, `rg -n "context" scripts/serena .bkit/templates/scripts/serena`, `docs/capabilities.md`, Serena built-in contexts (`claude-code`, `codex`, `ide`) | `.bkit/templates/.serena/project.yml` — bans editing tools but applies only once a project opens (test A6); built-in contexts set `single_project: true` and are not ours to edit | NEW | (a) no shipped context file exists; the project file cannot cover the no-project case |
| Template ban list | `.bkit/templates/.serena/project.yml` | `rg -n "activate_project" .bkit .agents docs scripts` | the template itself | EXTEND | Drop `activate_project` from `excluded_tools`; keep `read_only`, `added_modes` and the other entries |
| Claude snippet passes the context | `.bkit/templates/scripts/serena/bkit-serena.mcp.json` | `rg -n "claude-code" .bkit scripts` | the snippet itself | EXTEND | `--context ${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena.context.yml` |
| Codex snippet passes the context | `.bkit/templates/scripts/serena/bkit-serena.codex.toml` | `rg -n '"codex"' .bkit/templates/scripts/serena` | the snippet itself | EXTEND | The `/bin/bash -c` lookup resolves the repo root and passes the context path |
| OpenCode snippet passes the context | `.bkit/templates/scripts/serena/bkit-serena.opencode.json` | `rg -n '"ide"' .bkit/templates/scripts/serena` | the snippet itself | EXTEND | Same lookup change |
| Launcher header names the context | `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` | `rg -n "antigravity" .bkit/templates/scripts/serena` | the script itself | EXTEND | Header comment names the context file and the renamed Cursor snippet |
| Cursor snippet | `.bkit/templates/scripts/serena/bkit-serena.cursor.json` | `rg -n "bkit-serena.antigravity" --hidden . -g '!docs/plans'` | `bkit-serena.antigravity.json` — now used by Cursor only | NEW | (c) the candidate is a `Supersession Inventory` DELETE (rename) |
| Antigravity plugin manifest | `.bkit/templates/.agents/plugins/bkit-serena/plugin.json` | `rg -n "plugins/bkit" .bkit/core/engine/install`, `antigravityPluginMcpMaps` in `.bkit/core/engine/checks/tips/detect.ts` | `.agents/plugins/bkit/plugin.json` — written and rewritten by `bkit install`, so a Serena entry added there would be overwritten | NEW | (b) extending the managed plugin breaks its contract with `bkit upgrade` |
| Antigravity plugin server | `.bkit/templates/.agents/plugins/bkit-serena/mcp_config.json` | same as the row above | `.agents/plugins/bkit/` — writes no `mcp_config.json` (`providers.md` § MCP) | NEW | (b) same reason |
| Setup tip names the new targets | `.bkit/core/engine/checks/tips/catalogue.ts` | `rg -n "bkit-serena\." .bkit/core/engine` | `serenaHostTarget` in the file | EXTEND | The `cursor` and `antigravity` cases name the new files |
| Subagent language-server switch | `.bkit/instructions.md` | `rg -n "workflow-subagent-cwd" .bkit`, `pnpm instructions:show --file bkit-build.md` | clause `workflow-subagent-cwd`, three variants | EXTEND | One added sentence per variant; old wording moves to `retired` |
| Adopted context copy | `scripts/serena/bkit-serena.context.yml` | `ls scripts/serena`, `rg -n "scripts/serena" .bkit/core/engine/audits/repo` | none in the repo | NEW | (a) the dogfood test requires a byte copy of each adopted template |
| Adopted Cursor snippet copy | `scripts/serena/bkit-serena.cursor.json` | same | `scripts/serena/bkit-serena.antigravity.json` — to delete | NEW | (c) the candidate is a `Supersession Inventory` DELETE |
| Adopted plugin manifest copy | `.agents/plugins/bkit-serena/plugin.json` | `ls .agents/plugins` | `.agents/plugins/bkit/` — managed by `bkit install` | NEW | (b) same reason as the template row |
| Adopted plugin server copy | `.agents/plugins/bkit-serena/mcp_config.json` | `ls .agents/plugins` | `.agents/plugins/bkit/` | NEW | (b) same reason |
| Dogfood adoption table | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `rg -n "bkit-serena" .bkit/core/engine/audits/repo` | the `ADOPTED` map and the adoption test | EXTEND | Add the new templates, rename the Cursor snippet entry |
| Docs name each host as measured | `.bkit/core/.bkit/templates.md` | `rg -n -e "--context" .bkit/core/.bkit`, `rg -n "bkit-serena" docs .agents -g '!plans'` | `templates.md` § Serena, `prompts.md` § Language-server lookups, `providers.md`, `docs/testing.md` | EXTEND | Rewrite the lines that name the old contexts and the user-level file |

## Architecture & Component Changes

Ledger rows: None

### Templates (`.bkit/templates/`)

#### [new] `.bkit/templates/scripts/serena/bkit-serena.context.yml`

- **Reuse Check:** `Reuse Inventory` row "Lookup-only Serena context", reason (a).
- `excluded_tools` = the template `.serena/project.yml` list minus `activate_project`, plus `read_file`, `find_file`, `list_dir`, `search_for_pattern`; `single_project: false`; `structured_tool_output: false`; a short `prompt` saying Serena is for lookups and edits go through the host's own edit tools.

#### [MODIFY] `.bkit/templates/.serena/project.yml`

- **Existence Check:** the file exists.
- Remove `activate_project` from `excluded_tools`.

#### [MODIFY] `.bkit/templates/scripts/serena/bkit-serena.mcp.json`, `bkit-serena.codex.toml`, `bkit-serena.opencode.json`, `bkit-serena-mcp.sh`

- **Existence Check:** all four exist.
- Pass `--context` with the repo-root context path.

#### [new] `.bkit/templates/scripts/serena/bkit-serena.cursor.json`

- **Reuse Check:** `Reuse Inventory` row "Cursor snippet", reason (c).

#### [new] `.bkit/templates/.agents/plugins/bkit-serena/plugin.json` and `mcp_config.json`

- **Reuse Check:** `Reuse Inventory` rows "Antigravity plugin manifest" and "Antigravity plugin server", reason (b).
- `mcp_config.json` carries no `${…}` variables: Antigravity plugin configs do not expand them.

#### [DELETE] `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`

- Replaced by `bkit-serena.cursor.json` and the plugin.

### Engine

#### [MODIFY] `.bkit/core/engine/checks/tips/catalogue.ts`

- **Existence Check:** the file exists.
- `serenaHostTarget` names `bkit-serena.cursor.json` for Cursor and the `.agents/plugins/bkit-serena/` copy for Antigravity.

### Instructions and workflows

#### [MODIFY] `.bkit/instructions.md` and `.bkit/core/workflows/bkit-{build,debug,design,plan,ship}.md`

- **Existence Check:** all exist.
- The `workflow-subagent-cwd` clause gains a sentence after the existing one; the carriers follow by `pnpm instructions:sync`.

### bkit's own checkout

#### [MODIFY / new / DELETE] `scripts/serena/`, `.serena/project.yml`, `.agents/plugins/bkit-serena/`, `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`

- **Reuse Check:** `Reuse Inventory` rows "Adopted ..." (a), (b), (c).
- Byte copies of the templates, plus the `serena` entries in the four host configs.

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `.bkit/templates/scripts/serena/bkit-serena.antigravity.json` | `.bkit/templates/scripts/serena/bkit-serena.cursor.json` and `.bkit/templates/.agents/plugins/bkit-serena/mcp_config.json` | DELETE | Only Cursor still merges the snippet; Antigravity takes the workspace plugin |
| `scripts/serena/bkit-serena.antigravity.json` | `scripts/serena/bkit-serena.cursor.json` | DELETE | bkit's own copy follows the template |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/templates.md` | § Serena — symbol lookup: context file, per-host lines, Antigravity plugin, trust and index notes, keep-list |
| `.bkit/core/.bkit/prompts.md` | § Language-server lookups: the context keeps Serena lookup-only; Codex, Antigravity and Cursor bullets |
| `.bkit/core/.bkit/providers.md` | Antigravity MCP-config rows name the Serena workspace plugin |
| `docs/testing.md` | Rows for `mcp-toolsets.test.ts`, `catalogue.test.ts` and `templates-content.test.ts` name the new snippet and plugin |

## Rollback Strategy

Code-only — `git revert` sufficient. A consumer keeps the old snippets until it copies the new files.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Make Serena lookup-only by context, wire it on every host and document it

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Ship the lookup-only context and allow project switching
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.context.yml`: `excluded_tools` = the template `.serena/project.yml` list minus `activate_project`, plus `read_file`, `find_file`, `list_dir`, `search_for_pattern`; `single_project: false`; `structured_tool_output: false`; a short `prompt` saying Serena is for lookups and edits go through the host's own edit tools
  - **UPDATE:** `.bkit/templates/.serena/project.yml`: remove `activate_project` from `excluded_tools`; keep every other entry, `read_only: true` and `added_modes`
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the two new tests
  - **DONE WHEN:** both tests pass, and a real `serena start-mcp-server --context <file>` started in a folder without `.serena/project.yml` lists no tool from the template's excluded list, while `activate_project` on a worktree answers a worktree-only symbol
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans every editing tool and allows project switching` fails on the missing context file
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the template project.yml does not ban activate_project` fails on `activate_project` still being in the list

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.mcp.json`: `--context ${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena.context.yml` instead of `claude-code`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.codex.toml`: the `/bin/bash -c` lookup resolves the repo root with `git rev-parse --show-toplevel` and passes `--context "$root/scripts/serena/bkit-serena.context.yml"`, instead of `codex`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.opencode.json`: the same lookup change, instead of `ide`
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.cursor.json`: the former `bkit-serena.antigravity.json` with the same new lookup, now used by Cursor only
  - **DELETE:** `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`: replaced by the Cursor snippet and the plugin
  - **CREATE:** `.bkit/templates/.agents/plugins/bkit-serena/plugin.json`: name `bkit-serena`, one-line description
  - **CREATE:** `.bkit/templates/.agents/plugins/bkit-serena/mcp_config.json`: `mcpServers.serena` with the same lookup, no `${…}` variables (Antigravity plugin configs do not expand them)
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`: header comment names the context file and the Cursor snippet
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: the Cursor bullet in § Serena names `bkit-serena.cursor.json` (the snippet test reads that bullet); the rest of the section is Task 5
  - **UPDATE:** `serenaHostTarget` in `.bkit/core/engine/checks/tips/catalogue.ts`: `cursor` names `bkit-serena.cursor.json`, `antigravity` names the `.agents/plugins/bkit-serena/` folder copy
  - **READ:** `antigravityPluginMcpMaps` in `.bkit/core/engine/checks/tips/detect.ts`: already counts an enabled `.agents/plugins/<name>/mcp_config.json` for Antigravity
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the snippet test covers every host and the plugin config
  - **UPDATE:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: the plugin round-trip test
  - **UPDATE:** `.bkit/core/engine/checks/tips/catalogue.test.ts`: the setup-tip test
  - **DEPENDS ON:** 1
  - **DONE WHEN:** each snippet and the plugin config, run against the stub `serena` from a subfolder, hands it the repo-root context path; `missingMcpHosts` reports no Antigravity gap for a consumer holding only the plugin; the tip text names the new files; `pnpm build` leaves `dist/checks/tips/catalogue.js` matching the source
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` fails on the old `claude-code` / `codex` / `ide` arguments and on a start folder below the repo root
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin` fails on the missing plugin template
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip names the Cursor snippet and the Antigravity workspace plugin` fails on the tip still naming `bkit-serena.antigravity.json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Adopt the change in bkit's own checkout
  - **CREATE:** `scripts/serena/bkit-serena.context.yml`: byte copy of the template
  - **CREATE:** `scripts/serena/bkit-serena.cursor.json`: byte copy of the template
  - **CREATE:** `.agents/plugins/bkit-serena/plugin.json`: byte copy of the template
  - **CREATE:** `.agents/plugins/bkit-serena/mcp_config.json`: byte copy of the template
  - **DELETE:** `scripts/serena/bkit-serena.antigravity.json`: replaced by the Cursor copy
  - **UPDATE:** `scripts/serena/bkit-serena.mcp.json`: byte copy of the updated template
  - **UPDATE:** `scripts/serena/bkit-serena.codex.toml`: byte copy of the updated template
  - **UPDATE:** `scripts/serena/bkit-serena.opencode.json`: byte copy of the updated template
  - **UPDATE:** `scripts/serena/bkit-serena-mcp.sh`: byte copy of the updated template
  - **UPDATE:** `.serena/project.yml`: `activate_project` removed from `excluded_tools`, the other adopted edits unchanged
  - **UPDATE:** `.mcp.json`: the `serena` entry matches the new snippet
  - **UPDATE:** `.cursor/mcp.json`: the `serena` entry matches the new snippet
  - **UPDATE:** `.opencode/opencode.json`: the `serena` entry matches the new snippet; the owner applies this edit by hand, because the edit guard refuses agent edits to this file
  - **UPDATE:** `.codex/config.toml`: the `serena` entry matches the new snippet; the owner applies this edit by hand, because the edit guard refuses agent edits to this file
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: `ADOPTED` entries for the context, the Cursor snippet and both plugin files; the antigravity entry removed; the adoption test lists the new and renamed files
  - **UPDATE:** `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`: the round-trip test drops the user-global Antigravity stub and expects `missingMcpHosts` to be empty from the live plugin; the Cursor parity test reads `bkit-serena.cursor.json`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the three tests below pass, every adopted copy is byte-equal to its template, and a real `serena start-mcp-server` with the live `.mcp.json` arguments, started inside `.worktrees/1308-serena-lookups-fail/`, lists no editing tool
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` fails on the missing `bkit-serena.context.yml` and `.agents/plugins/bkit-serena/`
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `every template has an entry, and every entry is a template` fails on the `ADOPTED` entries for templates the repo copy lacks
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command` fails on the live entry still holding the old `ide` arguments

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Have every workflow subagent point the language server at its folder
  - **UPDATE:** `workflow-subagent-cwd` in `.bkit/instructions.md`: each of the three variants gains a separate sentence after its existing one, "Point the language server at it when the server can switch projects." (capability-worded, no Serena name); the existing sentence stays whole, so the Antigravity rewrite in `.bkit/core/engine/render/hosts.ts` keeps matching; the three old lines move to `retired`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this clause changing
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this clause changing
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this clause changing
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this clause changing
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check (`pnpm exec tsx .bkit/core/engine/tools/instructions.ts`) shows only this clause changing
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated baseline
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated baseline
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated baseline
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated baseline
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated baseline
  - **READ:** `.bkit/core/engine/render/hosts.ts`: the working-directory rewrite regex around line 630
  - **DONE WHEN:** the no-flag instructions check reports no drift, every `Switch into the working directory` / `Your working directory is` line in the five workflows carries the new sentence, and the render and instructions tests pass; the text-ceiling test is red until the owner raises the ceiling (Q1)
  - **TEST FIRST:** n/a — wording only agents read; `.bkit/core/engine/tools/instructions.test.ts` already checks the clause carriers

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Document each host as measured and re-render the mirrors
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: § Serena — symbol lookup: the context file and why it replaces the host context; per-host snippet lines; Antigravity as a workspace plugin with removal of a user-level entry (`agy mcp remove serena`); leave worktrees untrusted and explain what trusting a path allows; each opened worktree gets its own `.serena/cache/` index and a `projects:` entry; `activate_project` no longer in the keep-list; the `--context codex` line at the end of the section rewritten
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: § Language-server lookups: the context, not `excluded_tools`, keeps Serena lookup-only; the Codex, Antigravity and Cursor bullets as measured
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Antigravity MCP-config rows name the Serena workspace plugin
  - **UPDATE:** `.agents/skills/setup-serena-mcp/SKILL.md`: one pointer line to `templates.md` § Serena (see Open Questions)
  - **UPDATE:** `docs/testing.md`: the `mcp-toolsets.test.ts`, `catalogue.test.ts` and `templates-content.test.ts` rows name the new snippet and plugin
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** no shipped doc names `--context claude-code`, `--context codex` or `--context ide` for Serena, or the user-level Antigravity file as the place to register Serena; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors and leaves `.agents/plugins/bkit-serena/` in place
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** A branch's `.serena/project.yml` runs a shell command outside every guard when a workflow subagent points Serena at its worktree
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/.bkit/templates.md:624` · **Round:** 1
  - **DONE WHEN:** Leave workflow worktrees untrusted in the setup instructions. Explain beside the trust step that a trusted project can run `activation_command` and a binary selected by `ls_path`. Explain that untrusted worktrees use bundled defaults and ignore the exact TypeScript version setting. Leave personal settings unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup leaves workflow worktrees untrusted and explains command execution` fails on setup directing users to trust every worktree or omitting the command warning

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [x] **TASK 7:** A subagent switches Serena into a worktree whose branch still bans `activate_project`, and the chat is locked there: every later switch is refused, so lookups for the main checkout and other worktrees answer from that branch
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/instructions.md:7154` · **Round:** 1
  - **DONE WHEN:** Before switching, the engine checks the target worktree’s `.serena/project.yml`. If it excludes `activate_project`, skip the switch, explain why and use text search rooted at that worktree. Verify that the current project stays unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `the engine skips a target that excludes activate_project and explains the worktree search fallback` fails on a switch into a target that disables switching or a missing explanation and fallback

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** After `/bkit-build`, `/bkit-debug` or `/bkit-ship` ends, the chat's Serena is still on the worktree: later lookups in that chat answer from the feature branch without any sign, and fail once ship deletes the worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:932` · **Round:** 1
  - **DONE WHEN:** `bkit-build`, `bkit-debug` and `bkit-ship` each point the language server back at `{REPO_ROOT}` in their closing step (ship: before the flush removes the worktree), so a chat that ran a workflow answers lookups from the main checkout afterwards.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow that points the language server at the worktree points it back at the repo root before it ends` fails on `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` ending with the server on `{WORKTREE_PATH}`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Two runs in one Cursor or OpenCode window (or one Antigravity workspace) share one Serena, so each run's worktree switch silently moves the other run's lookups onto the wrong branch — gaps carried by TASK 11
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/templates/scripts/serena/bkit-serena.context.yml:48` · **Round:** 1
  - **DONE WHEN:** Measure Cursor, OpenCode Desktop and Antigravity first using two chats in the same window or workspace. Record the observed isolation on each host. Allow switching only on hosts with verified per-chat Serena instances. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on each affected host. Check that each chat finds its own branch-only symbol and misses the other branch’s symbol.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `workflows switch only with verified per-chat isolation and otherwise search the target worktree` fails on a switch on an unverified or shared host or a fallback that searches the main checkout
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` fails on a minimal GUI PATH missing Node or npm, a relative project or context, or a shared host with activation enabled
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin` fails on a plugin missing the lookup-only launcher or interfering with global registration
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command` fails on Cursor bypassing the shared launcher or allowing a cross-worktree switch

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** Every agent can now call Serena's `get_current_config`, which lists every project registered on the machine, so consumer repo names reach the transcript and then tracked logs
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.context.yml:15` · **Round:** 1
  - **DONE WHEN:** `get_current_config` is in `excluded_tools` of `.bkit/templates/scripts/serena/bkit-serena.context.yml` and of its byte copy `scripts/serena/bkit-serena.context.yml`, so no host offers it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans get_current_config` fails on `get_current_config` missing from the context's `excluded_tools` while `single_project` is false

<!-- bkit:task 10 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Verify the Antigravity workspace alias

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Check the exact workspace server name and preserve every other launch byte
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: takes over the Task 3 copy assertion for the workspace plugin.
  - **DONE WHEN:** The test verifies that the template has exactly one server named `serena` and the adopted plugin has exactly one named `serena_ws`. It checks the existing `ADOPTED` policy and compares the full launch configuration byte for byte after replacing only that exact key once. Preserve all other copy and ignore assertions. Leave the host settings, registrations, trust and launcher untouched.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets and .codex / .agents/plugins ignore rules in repo root copies` fails on the existing byte-identity requirement for the explicitly renamed workspace server and must still reject any other key or launch-byte difference

<!-- bkit:task 11 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 12 start -->

- [x] **TASK 12:** A checkout's `.serena/project.yml` or `.serena/project.local.yml` overrides `bkit-serena.locked.context.yml` via `single_project: true`, re-exposing editing, shell, project-switching and `get_current_config` tools on Cursor, OpenCode and Antigravity — gaps carried by TASK 21
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` and its copy `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` while keeping `activate_project` and `get_current_config` in `excluded_tools`, `.bkit/core/.bkit/templates.md:661` matches, and the takeover update to `.bkit/core/engine/audits/templates/templates-content.test.ts:1168` verifies `single_project: false` with `activate_project` excluded so `.serena/project.yml` cannot override the locked context.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the locked Serena context sets single_project false so project.yml cannot override its excluded tools` fails on `bkit-serena.locked.context.yml` setting `single_project: true`

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** An untrusted `.serena/project.yml` overrides `bkit-serena.locked.context.yml` and exposes `execute_shell_command` and file-editing tools auto-approved outside GateGuard — gaps carried by TASK 21
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` and `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` while keeping `activate_project` and `get_current_config` in `excluded_tools` (taking over the `single_project` expectation in `.bkit/core/engine/audits/templates/templates-content.test.ts` and updating the matching sentence in `.bkit/core/.bkit/templates.md:661`), and `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` (plus `scripts/serena/bkit-serena-mcp.sh`) refuses to start Serena when `$root/.serena/project.yml` or `$root/.serena/project.local.yml` sets non-empty `fixed_tools`, `included_optional_tools`, `default_modes`, non-`no-memories` `added_modes`, or `language_backend: JetBrains`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools` fails on `bkit-serena.locked.context.yml` setting `single_project: true` and `bkit-serena-mcp.sh` launching Serena when `.serena/project.yml` sets `fixed_tools`, `included_optional_tools`, custom `added_modes` or `language_backend: JetBrains`

<!-- bkit:task 13 end -->
<!-- bkit:task 14 start -->

- [x] **TASK 14:** Antigravity setup instructions tell users to keep an unrestricted global `serena` active alongside `serena_ws`, leaving 11 editing tools and `get_current_config` bypassing GateGuard across Antigravity chats and subagents
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/templates.md:634` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/templates.md` § Serena (and its rendered `.bkit/templates.md` mirror) warns that a user-level global `serena` registered with `--context ide` opens without a project and exposes editing tools and `get_current_config` outside GateGuard across Antigravity chats and subagents, directs users to remove it with `agy mcp remove serena` (or, if kept for non-bkit workspaces under a `serena_ws` workspace key, to lock that global entry to a lookup-only context), and drops the blanket "Keep global registrations unchanged" instruction; `.bkit/templates/.serena/project.yml` and `.serena/project.yml` also include `get_current_config` in `excluded_tools`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena` fails on `.bkit/core/.bkit/templates.md` instructing users to leave an existing global `serena` in place unchanged without warning about `--context ide` edits or naming `agy mcp remove serena`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `template and repo project.yml exclude get_current_config` fails on `get_current_config` missing from `excluded_tools` in `.bkit/templates/.serena/project.yml` and `.serena/project.yml`

<!-- bkit:task 14 end -->
<!-- bkit:task 15 start -->

- [x] **TASK 15:** `serenaWorktreeCheck` approves worktree `.serena/project.yml` files carrying `activation_command` or `ls_base_cmd` / `ls_path`, running arbitrary branch commands outside GateGuard when `~/.serena/serena_config.yml` inherits Serena's `**` default or a parent `/**` trust glob
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:99` · **Round:** 2
  - **DONE WHEN:** Under owner decision `1B-a` (`build-decision-1-3.md`), `serenaWorktreeCheck` in `.bkit/core/engine/commands/workflow/worktrees.ts` (and built `dist/commands/workflow/worktrees.js`) returns `canSwitch: false` whenever the target `.serena/project.yml` defines a non-empty `activation_command` or any `ls_specific_settings` command-execution key (`ls_path`, `ls_base_cmd`, `ls_args`, `ls_extra_args`) while continuing to allow benign settings such as `typescript_version` and indexing waits; and `.bkit/core/.bkit/templates.md:625` (plus `.bkit/templates.md`) warns explicitly to remove `["**"]` (Serena's upgrade default) and any `/**` glob over the repo or parent folder from `~/.serena/serena_config.yml` (listing only exact checkout paths) and names `ls_base_cmd` alongside `ls_path`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd` fails on `serenaWorktreeCheck` returning `canSwitch: true` for a `.serena/project.yml` with a non-empty `activation_command`, `ls_path`, `ls_base_cmd`, `ls_args` or `ls_extra_args`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup warns about wildcard trust defaults and ls_base_cmd` fails on `.bkit/core/.bkit/templates.md` omitting the `**` / `/**` trust-pattern warning and `ls_base_cmd`

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** After an Owner Stop or automatic Stop handover (or debug CI-run Stop), `/bkit-build`, `/bkit-debug` and `/bkit-ship` exit without restoring `{REPO_ROOT}` on Serena, leaving the parent chat stuck on `{WORKTREE_PATH}` — gaps carried by TASK 22, TASK 23
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:379` · **Round:** 2
  - **DONE WHEN:** `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 each invoke `**If** this chat switched projects → **Restore `{REPO_ROOT}`**.` before handing over or releasing the lock (with host mirrors re-rendered), and `language-server-switch.test.ts` verifies restoration on every close, failure, handover and early-exit stop.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root` fails on `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 omitting the `{REPO_ROOT}` restoration clause

<!-- bkit:task 16 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Verify gaps from Group 4

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Take over the locked-context `single_project` expectation in `templates-content.test.ts`
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: take over line 1180 (`ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`) so it asserts `single_project: false` with `activate_project` excluded for the locked context.
  - **DONE WHEN:** `.bkit/core/engine/audits/templates/templates-content.test.ts:1180` (`ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary`) expects `selectedPolicy.single_project` to be `false` for both the switch and locked contexts while keeping `activate_project` excluded in the locked context, and all tests in `templates-content.test.ts` pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` fails on line 1180 asserting `single_project: true` for the locked context when `bkit-serena.locked.context.yml` sets `single_project: false`

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** Verify `Failure Path` language-server restoration in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`: extend `every workflow handover and stop exit after switching restores the language server to the repo root` to assert that `## 🤖 Failure Path` in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md` also invokes `**If** this chat switched projects → **Restore \`{REPO_ROOT}\`**.`.
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` asserts `**If** this chat switched projects → **Restore \`{REPO_ROOT}\`**.`inside`## 🤖 Failure Path`for`bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md`in addition to the handover and stop exits, and`language-server-switch.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root` fails on missing `Failure Path` restoration assertions in `bkit-build.md`, `bkit-debug.md`, and `bkit-ship.md`

<!-- bkit:task 22 end -->
<!-- bkit:task 23 start -->

- [x] **TASK 23:** Apply the owner-approved `workflows` word ceiling raise to `59357` (`build-decision-1-6.md` Q5)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: raise `workflows.ceiling` from `59325` to `59357` with reason `"1308: add language-server restoration to workflow handover and stop exits"` per owner approval in `build-decision-1-6.md` Q5 (`Fix now`, 2026-12-27).
  - **DONE WHEN:** `scripts/gate/bkit-text-ceiling.json` sets `workflows.ceiling` to `59357` with the restoration reason, `pnpm bkit:text:ceiling check` exits 0, and `agent-text-ceiling.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings` fails on `workflows` (59357 words) exceeding the committed ceiling of 59325

<!-- bkit:task 23 end -->
<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 2 findings

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Adopting the documented Antigravity workspace alias `serena_ws` causes `bkit tips` to falsely fire the `serena` setup tip on every run whenever no global `serena` exists, telling the agent to overwrite `.agents/plugins/bkit-serena/`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/catalogue.ts:420` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/engine/checks/tips/catalogue.ts` (and built `dist/checks/tips/catalogue.js`) treats an enabled Antigravity workspace plugin registering Serena under a workspace alias (such as `serena_ws` in `.agents/plugins/bkit-serena/mcp_config.json`) as wired for the `serena` tip, so `bkit tips` stays quiet on bkit's checkout and any consumer following `.bkit/templates.md:634` even when no user-global `serena` exists.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/tips/catalogue.test.ts` `serena tip stays quiet when an Antigravity workspace plugin registers serena under the serena_ws alias without a global config` fails on `tip("serena").fires(cwd)` returning `true` for `.agents/plugins/bkit-serena/mcp_config.json` declaring `serena_ws` with `BKIT_ANTIGRAVITY_GLOBAL_MCP_CONFIG=""`

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** `bkit-serena-mcp.sh` aborts with exit 127 on non-TypeScript repos lacking `node`/`npm` in three hardcoded dirs and crashes under `set -u` when `HOME` is unset
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh:19` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` (and its repo copy) guards `HOME` expansion (`${HOME:-}`) so unset `HOME` never aborts before system path lookups, still prepends a discovered `node`/`npm` directory when present, and exits 127 on missing `node`/`npm` only when `.serena/project.yml` configures a Node-backed language server (`typescript`, `typescript_vts`, `angular`, `svelte`), allowing non-TypeScript projects to start Serena without `node`/`npm`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME` fails on `bkit-serena-mcp.sh` exiting 127 for a `language_servers: [python]` project without `node`/`npm` and exiting 1 with `HOME: unbound variable` when `HOME` is unset

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** `bkit worktrees serena-check` approves arbitrary directories outside the repository and accepts non-empty `initial_prompt`, enabling out-of-workspace switching and unfenced branch prompt injection into the parent orchestrator
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:104` · **Round:** 2
  - **DONE WHEN:** `serenaWorktreeCheck` (receiving `ctx.cwd` from `bkit worktrees serena-check`) verifies via `git rev-parse --path-format=absolute --git-common-dir` and `fs.realpathSync` that `target` resolves to the current repository's main checkout or a linked worktree under its `.worktrees/` directory (refusing external paths, path traversals and non-worktree directories), and refuses any `.serena/project.yml` whose `initial_prompt` is non-empty, with `dist/commands/workflow/worktrees.js` rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt` fails on `serena-check` returning `canSwitch: true` for a sibling directory outside the repo or a worktree `.serena/project.yml` carrying a non-empty `initial_prompt`

<!-- bkit:task 19 end -->
<!-- bkit:task 20 start -->

- [x] **TASK 20:** A failed `activate_project` call dumps every registered project name on the machine, and workflow restoration directs the chat to report the failure verbatim, leaking consumer repo names into tracked logs
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/instructions.md:7294` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.context.yml` (plus `scripts/serena/bkit-serena.context.yml`) and the shared restoration/switch clauses in `.bkit/instructions.md` (synced to the five workflows and mirrors) instruct agents to pass only a verified existing absolute path to `activate_project` and never quote Serena's `Existing project names` list or other checkouts' paths when reporting a switch or restoration failure.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `workflow restoration and switch context forbid quoting registered project names on activation failure` fails on `bkit-serena.context.yml` and the workflow restoration block omitting the absolute-path check and the prohibition on quoting Serena's `Existing project names` list

<!-- bkit:task 20 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** Apply the owner-approved `workflows` word ceiling raise to `59412` (`build-decision-1-7.md` Q1 / Q223 B)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: raise `workflows.ceiling` from `59357` to `59412` with reason `"1308: Task 20 workflow-lookup-return-failure prohibition across 5 workflows (+55)"` per owner approval in `build-decision-1-7.md` Q1 (`Fix now`, 2026-12-28).
  - **DONE WHEN:** `scripts/gate/bkit-text-ceiling.json` sets `workflows.ceiling` to `59412` with the Task 20 reason, `pnpm bkit:text:ceiling check` exits 0, and `agent-text-ceiling.test.ts` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `bkit's own workflow, prompt and rules text sits exactly at the committed ceilings` fails on `workflows` (59412 words) exceeding the committed ceiling of 59357

<!-- bkit:task 24 end -->
<!-- bkit:group 6 end -->
