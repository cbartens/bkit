## Session Prompt — this run's, newer than everything below

/bkit-build #1308 publish=false

## Issue description — oldest

Filing guide: [How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

### Narrative

Two defects in the shipped Serena template. Neither turns anything red. Both leave Serena not doing its job.

**1. Agents can't use Serena on the code a workflow is changing.** Every workflow that mints a worktree works in `.worktrees/{FID}/` (`.bkit/core/workflows/bkit-build.md` § Worktrees; debug, design, plan and ship do the same). Each chat's Serena is started by the host in the main checkout (`--project-from-cwd`), and the template `.serena/project.yml` lists `.worktrees/**` under `ignored_paths`. So every lookup aimed at the worktree is refused (`while the path is ignored`), and every other lookup answers from the main checkout, which holds `dev`'s code, not the branch being changed. Serena's logs on one machine, 2026-12-15 to 2026-12-21: 306 real lookups, 131 of them aimed at `.worktrees/`, and all 131 failed.

**2. Antigravity's Serena opens no project and offers its editing tools.** Antigravity starts one Serena for the whole app from its agent-manager process, in folder `/`. Serena logs `No project root found from cwd=/`. With no project open, `.serena/project.yml`'s `read_only` and `excluded_tools` never apply, so that copy offered 25 tools, among them `replace_content`, `replace_symbol_body`, `rename_symbol` and `activate_project`. Serena edits bypass the Edit / Write guard hooks.

**The fix, as tested** (results: https://github.com/cbartens/bkit/issues/1308#issuecomment-7899418534):

- Ship a lookup-only Serena context file, `scripts/serena/bkit-serena.context.yml`, and start Serena with it on every host. Serena applies a context's `excluded_tools` whatever project is open, even a folder with no `.serena/project.yml` (test A5). Bans in a mode can be switched off again, and Serena's own `claude-code` and `ide` contexts set `single_project: true`, which turns `activate_project` off once a project opens at start. So the file replaces each host's context rather than adding to it.
- With editing tools banned by the context, `activate_project` is safe to allow. Drop it from the template's `excluded_tools`. Otherwise a worktree's own copy of the template locks the chat in that worktree (test A5).
- Every workflow subagent already gets the shared `workflow-subagent-cwd` clause ("Switch into the working directory …"). Extend it to point the language server at that folder. Switching to the project already open takes 0.2s, so each subagent can do it.
- Ship Antigravity's Serena as a workspace plugin. Antigravity starts a plugin's server in the plugin folder, and Serena walks up to the nearest `.git`, which is the repo root (tests C1, C2, run with the `agy` command line).

### Success Criteria

- In a workflow worktree, a Serena lookup for a symbol that exists only on the branch returns it from the worktree, and no lookup fails with `while the path is ignored`.
- On every host config bkit ships, Serena never offers an editing tool (`excluded_tools` of the template `.serena/project.yml`), whether no project, the main checkout, a worktree or a folder without `.serena/project.yml` is open.
- A chat whose Serena was switched to a worktree can switch back to the main checkout.
- Antigravity's Serena, started from the shipped workspace plugin, opens the workspace's repo root.
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup and `.bkit/core/.bkit/prompts.md` § Language-server lookups describe each host as measured.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Host starts Serena in a subfolder (Antigravity plugin folder) | The snippet finds the context file from the repo root (`git rev-parse --show-toplevel`), not from the start folder. |
| Chat opened in a worktree folder | The repo root is the worktree, whose tracked `scripts/serena/` and `.serena/project.yml` apply. |
| Consumer copies the new snippet but not `bkit-serena.context.yml` | Serena fails to start with a missing-context error; agents fall back to text search, as they do with Serena unwired. |
| Two parallel subagents in one chat switch Serena to different folders | Not expected: every parallel dispatch (challenge, ideate, review) works in the same folder. Serena is one process per chat, so a second folder would move the first agent's lookups. |
| Worktree removed after ship | Its entry stays in `projects:` of `~/.serena/serena_config.yml`; Serena still starts (tested). |
| `activate_project` called with a path outside the repo | Opens it, still lookup-only, because the context bans every editing tool. |
| Worktree not trusted in `trusted_project_path_patterns` | Lookups answer on Serena's bundled defaults and `ls_specific_settings` are ignored, as for any untrusted project. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The shipped context bans every tool the template `.serena/project.yml` bans, except `activate_project`, and sets `single_project: false` | unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` |
| The template `.serena/project.yml` no longer bans `activate_project` | unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` |
| Each host snippet passes the shipped context, and the `/bin/bash -c` lookups hand the stub `serena` the repo-root context path when started in a subfolder | unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` |
| The Antigravity workspace plugin template round-trips through `listMcpServers` / `missingMcpHosts` with no user-global entry | unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` |
| bkit's own `scripts/serena/` copies, `.serena/project.yml` and `.agents/plugins/bkit-serena/` match the templates | unit | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Make Serena lookup-only by context and wire it on every host
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Ship the lookup-only context and allow project switching
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.context.yml`: `excluded_tools` = the template `.serena/project.yml` list minus `activate_project`, plus `read_file`, `find_file`, `list_dir`, `search_for_pattern`; `single_project: false`; `structured_tool_output: false`; a short `prompt` saying Serena is for lookups and edits go through the host's own edit tools
  - **UPDATE:** `.bkit/templates/.serena/project.yml`: remove `activate_project` from `excluded_tools`; keep every other entry, `read_only: true` and `added_modes`
  - **DONE WHEN:** a real `serena start-mcp-server --context <file>` started in a folder without `.serena/project.yml` lists no tool from the template's excluded list, and `activate_project` on a worktree answers a worktree-only symbol
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans every editing tool and allows project switching` fails on the missing context file
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the template project.yml does not ban activate_project` fails on the current list
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Point every host snippet at the shipped context
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.mcp.json`: `--context ${CLAUDE_PROJECT_DIR:-.}/scripts/serena/bkit-serena.context.yml` instead of `claude-code`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.codex.toml`, `bkit-serena.opencode.json`, `bkit-serena.antigravity.json`: the `/bin/bash -c` lookup resolves the repo root with `git rev-parse --show-toplevel` and passes `--context "$root/scripts/serena/bkit-serena.context.yml"`, instead of `codex` / `ide`
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`: header comment names the context file
  - **DEPENDS ON:** 1
  - **DONE WHEN:** each snippet, run against the stub `serena` from a subfolder, hands it the repo-root context path
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets … against a stub serena binary` fails on the old `claude-code` / `codex` / `ide` arguments and on a start folder below the repo root
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Ship Antigravity's Serena as a workspace plugin
  - **CREATE:** `.bkit/templates/.agents/plugins/bkit-serena/plugin.json`: name `bkit-serena`, one-line description
  - **CREATE:** `.bkit/templates/.agents/plugins/bkit-serena/mcp_config.json`: `mcpServers.serena` with the Task 2 lookup (no `${…}` variables: Antigravity plugin configs don't expand them)
  - **UPDATE:** `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`: rename to `bkit-serena.cursor.json`, now used by Cursor only
  - **READ:** `listMcpServers` in `.bkit/core/engine/checks/tips/detect.ts`: already counts enabled `.agents/plugins/<name>/mcp_config.json` for Antigravity
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `missingMcpHosts` reports no Antigravity gap for a consumer holding only the plugin, and `agy --no-server -p` in a scratch workspace with the plugin opens the repo root (Serena log `Project root:`)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin` fails on the missing plugin template
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Switch Serena per subagent, document it and adopt it in bkit
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Have every workflow subagent point the language server at its folder
  - **UPDATE:** `workflow-subagent-cwd` in `.bkit/instructions.md`: each of the three variants adds "point the language server at it when it can switch projects", capability-worded (no Serena name)
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`, `bkit-debug.md`, `bkit-design.md`, `bkit-plan.md`, `bkit-ship.md`: carriers rewritten by `pnpm instructions:sync` after the no-flag check shows only this clause changing
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no drift, and every `Switch into the working directory` / `Your working directory is` line in the five workflows carries the new wording
  - **TEST FIRST:** n/a — wording only agents read; `.bkit/core/engine/tools/instructions.test.ts` already checks the clause carriers
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Document each host as measured
  - **UPDATE:** `.bkit/core/.bkit/templates.md` § Serena — symbol lookup: the context file and why it replaces the host context; per-host snippet lines; Antigravity as a workspace plugin with removal of a user-level entry (`agy mcp remove serena`); trust `<repo>/.worktrees/*` in `trusted_project_path_patterns`; each opened worktree gets its own `.serena/cache/` index and a `projects:` entry; `activate_project` no longer in the keep-list
  - **UPDATE:** `.bkit/core/.bkit/prompts.md` § Language-server lookups: the context, not `excluded_tools`, keeps Serena lookup-only; the Codex, Antigravity and Cursor bullets as measured
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Antigravity MCP-config rows name the Serena workspace plugin
  - **UPDATE:** `.agents/skills/setup-serena-mcp/SKILL.md`: same setup steps as templates.md
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** no shipped doc names `--context claude-code`, `--context codex` or `--context ide` for Serena, or the user-level Antigravity file as the place to register Serena
  - **TEST FIRST:** n/a — docs only
<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Adopt the change in bkit's own checkout
  - **UPDATE:** `scripts/serena/` (context file, snippets, Cursor rename), `.serena/project.yml`, new `.agents/plugins/bkit-serena/`: byte-identical to the templates except the adopted `.serena/project.yml` edits
  - **UPDATE:** `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`: `serena` entries match the new snippets
  - **UPDATE:** `.bkit/core/engine/audits/repo/dogfood-templates.test.ts`: list the new and renamed files
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** a fresh Claude chat in bkit's main checkout lists no Serena editing tool, switches to a `.worktrees/` folder, finds a branch-only symbol there, and switches back; then `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `adopts the multi-host Serena snippets …` fails on the missing `bkit-serena.context.yml` and `.agents/plugins/bkit-serena/`
<!-- bkit:task 6 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

- Assumed: one context for all hosts drops each host's Serena prompt. That's wanted: the `claude-code` prompt tells agents Edit is forbidden and to use `replace_symbol_body`, which bkit bans.
- Assumed: `structured_tool_output: false` on every host, as Serena's `claude-code` context sets it. Plain-text tool answers work on every host.
- Assumed: Cursor, Codex and OpenCode start Serena in the project folder, as `--project-from-cwd` already relies on. Not measured here.
- Assumed: subagents in one Claude chat share that chat's Serena. 14 Serena processes ran for 14 chats while builds with subagents were running.
- Not tested: whether the Antigravity desktop app (not just `agy`) starts plugin servers in the plugin folder. Task 3's DONE WHEN checks it.

### Breaking Changes & Naming

- `scripts/serena/bkit-serena.antigravity.json` → `bkit-serena.cursor.json`. Snippets are copy-and-own, so consumer copies keep working and nothing migrates (`.agents/rules.md` § bkit migrations).
- New files carry the `bkit-` prefix: `bkit-serena.context.yml`, `.agents/plugins/bkit-serena/`.
- A consumer gets the fix by copying the new files. Old snippets keep today's behaviour.

### Out of Scope

- Serena's "read the Instructions Manual" reminder after each `activate_project`, and the 467 `initial_instructions` calls in the logs.
- `query_project`: needs a separately started `serena start-project-server` on fixed port 24225 plus per-worktree registration, and every worktree is named `bkit`, so names collide (test B1).
- Removing `.worktrees/**` from `ignored_paths`: the main checkout's language server would index every open worktree.
- Each machine's `~/.serena/serena_config.yml` trust pattern and `agy mcp remove serena`: owner steps the Task 5 docs give.

### Smallest fix

Ship the context file, drop `activate_project` from the template ban list, extend one shared clause and move Antigravity's entry into a workspace plugin. It leaves out the Instructions Manual reminder and gives up nothing measured; each opened worktree costs a fresh index on first lookup.

### How it was found

Seen on real runs. With several chats open, the owner saw only one Serena dashboard and asked for a check of Serena across all hosts. The check read the running processes, every host's config in the bkit repo and one consumer, and a week of Serena logs. The fix routes were then tested against Serena 1.7.0 with a throwaway `SERENA_HOME` and the `agy` command line.

### References

- #499 — Let agents use Serena for code searches — https://github.com/cbartens/bkit/issues/499
- #1123 — Align MCP tool templates and host configs across all five hosts — https://github.com/cbartens/bkit/issues/1123
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup
- `.bkit/core/.bkit/prompts.md` § Language-server lookups
- `.bkit/instructions.md` § workflow-subagent-cwd

## Issue comment — posted 2026-12-21T02:16:07.000Z

## Test results, 2026-12-21

These tests settle the open questions under **Smallest fix**. All ran with Serena 1.7.0 and a throwaway Serena config folder (`SERENA_HOME`), so no real chat's Serena was touched. The test target was `askTierRows`, a function that exists only on the `feat/1234-owner-answer-chat` worktree.

<!-- prettier-ignore -->
| # | Setup | Result |
| --- | --- | --- |
| A1 | Today's setup: chat's Serena opens the main checkout | Reproduced. A lookup with a `.worktrees/` path errors with `while the path is ignored`, and a lookup with no path returns `[]` after 18s. `activate_project` → `Unknown tool`. |
| A3 | Serena starts with no project, then `activate_project(<worktree>)` | Works. `find_symbol` returns `askTierRows` at 0-based line 226. The worktree's own `.serena/project.yml` then applies: only 8 lookup tools stay active, editing calls fail with `is not active`, and `activate_project` itself switches off. |
| A5 | A custom context file passed as `--context <path>` with the editing tools excluded, and `activate_project` allowed in `project.yml` | Works, and it's the safer variant. Editing tools are never offered (`Unknown tool`), even after opening a folder that has no `.serena/project.yml`. Switching to the worktree answers from the worktree. Switching back fails only because the worktree's copy of today's template still excludes `activate_project`. |
| A6 | No project open (what the Antigravity app has today) | Editing tools are listed but refuse with `No active project`. `activate_project` is available, so opening any folder without the template `project.yml` would give full editing tools. |
| B1 | `query_project` from the main checkout | Works only while a separately started `serena start-project-server` is running on fixed port 24225; without it: `ProjectServer is not reachable`. Each worktree must be registered first. It refuses non-read-only tools. Every worktree is named `bkit`, so name lookups collide (`list_queryable_projects` showed only one). |
| C1 | `agy --no-server -p` in a workspace with a test plugin at `.agents/plugins/probe/mcp_config.json` | The plugin's server starts in the plugin folder (`<workspace>/.agents/plugins/probe`). The user-level `~/.gemini/config/mcp_config.json` servers start in the workspace folder. |
| C2 | Same, with Serena as the plugin server (`--project-from-cwd`) | Serena walks up from the plugin folder to the nearest `.git` and opens the workspace root. |

### What this means

- **Problem 1 route: `activate_project` plus a shipped lookup-only context file.** The context file makes the lookup-only promise hold whichever folder is open. That removes the reason `activate_project` was excluded. `query_project` is rejected: it needs a background server nothing starts, plus per-worktree registration.
- **Problem 2 route: ship Serena as an Antigravity workspace plugin** (`.agents/plugins/<name>/mcp_config.json`) and drop the user-level entry. Only the `agy` command line was tested. Whether the Antigravity desktop app (the agent manager, which started the user-level Serena in `/`) also starts plugin servers from the plugin folder is not tested.
- Side effect to plan for: `activate_project` adds every folder it opens to `projects:` in `~/.serena/serena_config.yml`, and each opened worktree gets its own `.serena/cache/` index (ignored by git).

## Issue comment — posted 2026-12-21T02:24:41.000Z

Rewrote the body as build-ready, using the routes the tests above settled: a shipped lookup-only Serena context, `activate_project` allowed, the shared `workflow-subagent-cwd` clause pointing the language server at each subagent's folder, and Antigravity's Serena moved into a workspace plugin. 6 tasks in 2 groups. Label `next:debug` → `next:build`; type stays Bug. `query_project` is recorded under Out of Scope with its reasons.

## Issue comment — posted 2026-12-21T03:45:43.000Z

What happens if two subagents share a Serena process and interleave activation and lookup? A activates its worktree, B activates another, then A asks for a definition. The two activation calls can both succeed while A still gets B's answer.

I maintain prod-code. Here's a [small worktree fixture](https://github.com/alex09x/prod-code/blob/v0.5.0/crates/prod-code-mcp/tests/source_worktree.rs) with different uncommitted content at the same relative path. I'd check the actual returned line in each chat. If each subagent already gets a separate process, that would also explain why the interleaving is safe.

## Issue comment — posted 2026-12-21T12:26:42.000Z

[The owner chose all three fixes](https://github.com/cbartens/bkit/issues/1094#issuecomment-7911516293) in the transferred Codex build. I verified the three owner decision records for tasks 6, 7 and 9.

- Drop automatic trust of worktrees. Retain the safer defaults and explain the effect on project-specific settings.
- Check whether the target disables project switching and skip that switch with a reason.
- Measure each host first. Allow switching only for verified isolated instances. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify this fallback on each affected host.

The earlier decisions stand. These choices define the work still to verify. They make no claim about which hosts isolate sessions. No release or remote push.

## Issue comment — posted 2026-12-21T23:59:16.000Z

# Prepare and verify the complete Serena cross-host test environment

## Objective

Prepare a working, isolated Serena test environment so I can immediately run the remaining live cross-chat isolation checks in Claude Code, Codex, Cursor, OpenCode Desktop and Antigravity.

Do the work yourself. Diagnose and repair prerequisites, verify everything accessible through local commands and MCP, and leave me only genuinely manual desktop actions and copy-paste-ready test prompts.

Do not implement the feature, resume the build, or take over the milestone manager.

## Project context

Repository:
/Users/christian/Documents/GitHub/bkit

Issue:
https://github.com/cbartens/bkit/issues/1308

Parent:
https://github.com/cbartens/bkit/issues/1094

Existing feature worktree:
/Users/christian/Documents/GitHub/bkit/.worktrees/1308-serena-lookups-fail

Expected feature branch:
feat/1308-serena-lookups-fail

Last known feature commit:
de7cba9e7

Existing scratch directory:
/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe

Existing scratch workspace:
/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace

Existing instructions:
/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/README.md

Read AGENTS.md, .agents/rules.md, the issue, the feature branch's plan, decision 3 and its current implementation. Follow the repository's Decision order and Project Goals.

Use the feature branch's candidate Serena implementation as the source for this test. The main checkout still contains the older implementation and has unrelated work in progress.

Treat the feature worktree as read-only. Preserve all existing work, workflow state and decision records.

## Owner decisions already made

The owner selected these three Build Challenge answers directly in the build worker chat.

1B-a — Drop automatic worktree trust. Explain the consequences of using bundled defaults.

2B-a — Add an engine check that prevents switching into a project which disables the ability to switch back.

3B-b — Measure each host first. Restrict project switching to hosts with verified per-chat isolation. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on every affected host.

The current assignment prepares and measures the environment for those decisions. Do not implement or change those product decisions.

## Current evidence

Serena 1.7.0 has previously been observed running locally.

A live process inspection found three Serena servers under Codex, three under Claude Code, one under Antigravity and none detected under Cursor or OpenCode.

Recheck current state. Process counts alone do not establish isolation.

Earlier scratch tests found:

Antigravity
- Serena connected.
- activate_project unavailable.
- get_symbols_overview could not find probe.ts.
- rg unavailable on PATH.
- Explicitly scoped grep searches passed in both worktrees.

Cursor
- No Serena tools exposed in either chat.
- All six scoped text searches passed.

OpenCode Desktop
- Live test outstanding.

The scratch workspace previously lacked .cursor/mcp.json and other project-local host configuration. Its automatically generated .serena/project.yml had read_only: false and excluded_tools: [].

These previous results establish fallback behavior only. They do not establish whether the proposed Serena implementation works or whether sessions are isolated.

## Authority and boundaries

I authorize you to:

- Inspect installed applications, versions, executable locations, relevant configuration and non-sensitive logs.
- Create and repair disposable local test projects and fixtures.
- Create or update scratch-local Serena configuration and MCP configuration for all five hosts.
- Copy the relevant candidate configuration from the feature worktree into the scratch environment.
- Install missing ordinary test prerequisites locally within the isolated test environment.
- Run local, read-only diagnostics and temporary Serena test servers.
- Create local test scripts and reports under the scratch directory.
- Stop temporary processes you started yourself after verification.

Do not:

- Modify tracked repository files or the feature worktree.
- Change the owner's existing work, workflow locks or decision records.
- Commit, push, open PRs, close issues or release anything.
- Change global host configuration, personal trust settings or persistent Serena project registrations without separate approval.
- Enable unrestricted MCP write, edit, shell or command-execution tools.
- Remove existing installations or configurations.
- Kill existing application or Serena processes.
- Print secrets, environment values, unrelated project names or private chat contents.
- Change permissions or disable guards to make a test pass.
- Spend money on new services or perform paid model trials without approval.

If a necessary repair falls outside this authority, continue all independent work first and give me the exact proposed change, reason and recommended answer.

## Phase 1 — Inspect the actual environment

Check every prerequisite yourself.

1. Verify the main checkout, feature worktree, branch, commit and scratch workspace.
2. Locate and verify the installed binaries and versions for:
   - git
   - bash
   - uv and uvx
   - Python
   - Node.js
   - TypeScript and tsserver
   - Serena
   - rg
   - grep
   - Claude Code
   - Codex
   - Cursor and Cursor Agent
   - OpenCode CLI and Desktop
   - Antigravity and Antigravity IDE

3. Distinguish executable availability in:
   - The interactive terminal.
   - A non-interactive shell.
   - A minimal macOS GUI-style PATH.
   - Existing MCP launch commands.

4. Verify the actual Serena installation.
   - Confirm the package is serena-agent, not the unrelated PyPI package named serena.
   - Check executable resolution, symlinks, version and runtime dependencies.
   - Inspect supported CLI flags and the installed implementation for context loading, project activation, trust, server isolation and SERENA_HOME behavior.
   - Check TypeScript language-server compatibility.

5. Inspect running Serena servers by process ID, parent process, sanitized startup logs and host association.
   - Use process names only, never full command lines containing sensitive values.
   - Distinguish an installed server from a running server, a connected server and a server with working symbol lookup.

6. Inspect each host's effective Serena configuration.
   - Identify global versus project-local configuration.
   - Identify disabled, duplicate, conflicting and obsolete entries.
   - Check host-specific MCP discovery rules.
   - Check the working directory and relative-path behavior.
   - Check whether a server starts with the intended context.
   - Check whether a startup config still uses an older single-project context.
   - Distinguish Antigravity Desktop from Antigravity IDE.

Consult the installed versions and current official documentation where necessary. Record evidence for any host-specific conclusion.

## Phase 2 — Repair the isolated test workspace

Preserve the existing A and B Git worktrees and their branch-specific symbols, or create a fresh isolated equivalent if the current layout cannot support a valid test.

The test requires:

- One common workspace opened in the desktop host.
- Two distinct Git worktrees accessible from that workspace.
- The same relative filename, probe.ts, in both worktrees.
- Worktree A containing only probeAlpine1308.
- Worktree B containing only probeBirch1308.
- A separate root-level probe with a third distinct symbol so we can prove which project is initially active.
- Distinct Serena project names for the root, A and B.
- Working TypeScript symbol resolution in all three targets.
- No access to actual repository secrets or application credentials.

Check ignored paths, nested Git repositories, symlinks, project-root detection, working directories, indexing exclusions and language detection.

The test must distinguish the root from A and B through the symbol results.

Use an isolated SERENA_HOME under the scratch directory where supported. Verify that the actual server uses it. Keep any test-only registrations, caches and generated configuration confined to the disposable environment.

Do not add wildcard trust for worktrees. Do not enable activation_command or custom executable paths in project configuration.

Verify the root, A and B all use lookup-only configuration.

## Phase 3 — Wire all five hosts correctly

Inspect the candidate source files in the feature worktree, including:

- scripts/serena/bkit-serena.context.yml
- scripts/serena/bkit-serena-mcp.sh
- scripts/serena/bkit-serena.mcp.json
- scripts/serena/bkit-serena.codex.toml
- scripts/serena/bkit-serena.cursor.json
- scripts/serena/bkit-serena.opencode.json
- .serena/project.yml
- .agents/plugins/bkit-serena/plugin.json
- .agents/plugins/bkit-serena/mcp_config.json
- .bkit/templates/scripts/serena/
- .bkit/templates/.serena/project.yml
- .bkit/templates/.agents/plugins/bkit-serena/
- .bkit/core/.bkit/templates.md
- .bkit/core/.bkit/prompts.md

Check for differences between the candidate sources, templates and installed copies.

Prepare the correct scratch-local configuration for each host, verifying its actual supported location and format.

Expected starting points:

Claude Code
- .mcp.json
- Candidate Serena launcher script.
- Correct CLAUDE_PROJECT_DIR resolution.

Codex
- .codex/config.toml
- Correct MCP server entry and context.
- Verify project configuration discovery and applicable permission requirements.

Cursor
- .cursor/mcp.json
- Correct mcpServers.serena entry.
- Verify the desktop application discovers it when the scratch workspace is opened.

OpenCode Desktop
- Candidate .opencode/opencode.json configuration or the actual supported project configuration location.
- Correct local stdio MCP server entry.
- Verify Desktop uses that configuration.

Antigravity
- Candidate workspace plugin under .agents/plugins/bkit-serena/.
- Verify plugin manifest, MCP startup and project-root resolution.
- Detect any competing user-level Serena registration.
- Do not remove a global registration without approval.

For all hosts:

- Resolve Serena reliably even under a minimal GUI PATH.
- Resolve the intended scratch context using a dependable path.
- Verify the server starts against the scratch root.
- Verify single_project: false in the candidate context.
- Preserve read-only operation and no-memories behavior.
- Preserve all required tool exclusions.
- Ensure activate_project is available where the candidate design intends it.
- Keep unrelated configuration intact.
- Do not silently change the candidate's behavior to produce a passing result.

If a scratch-only workaround is needed to isolate the test, clearly distinguish it from the candidate configuration. Report any actual product defect separately.

If rg is unavailable, ensure the fallback uses a working absolute executable path or portable grep. Verify the fallback without relying on an interactive shell PATH.

## Phase 4 — Verify prerequisites automatically

Do not stop after checking that files exist.

Using temporary isolated MCP client and server processes where needed, perform real MCP initialization, tool discovery and read-only lookup calls.

For each distinct host launch configuration, verify:

1. The launcher starts successfully.
2. MCP initialization succeeds.
3. The intended context loads.
4. The server identifies the scratch project.
5. get_symbols_overview is available.
6. activate_project is available where required.
7. Editing and shell execution tools remain unavailable.
8. The TypeScript language server initializes.
9. The root probe resolves to the root-only symbol.
10. Switching to A returns probeAlpine1308.
11. Switching to B returns probeBirch1308.
12. Switching back to A returns probeAlpine1308.
13. Switching back to the root succeeds.
14. No unexpected trust changes or persistent personal registrations occur.
15. Independently scoped text search finds the expected symbol and misses the other symbol.

Test cold starts and verify actual results after indexing completes. Use bounded timeouts.

Where possible, run two independent isolated MCP clients and verify that switching one does not redirect the other.

Label that result as standalone MCP isolation only. It cannot prove that a desktop host provides separate servers per chat.

Do not claim desktop isolation from process counts, standalone CLI sessions, configuration inspection or two separately launched servers.

## Phase 5 — Check the live desktop hosts

Determine what each installed desktop host actually allows us to verify.

For every host, establish independently:

- Application installed.
- Serena executable available.
- Configuration discovered.
- Server started.
- MCP connected.
- Correct tools exposed.
- Symbol lookup working.
- Worktree switching working.
- Return switching working.
- Same-window chat isolation.
- Worktree-scoped text fallback working.

Use supported local interfaces where available. Do not use unsupported private APIs or bypass host permissions.

If the host requires an application restart, MCP reconnect, enabling a plugin, workspace approval or another manual action, give me precise instructions for that host.

Do not tell me to run the isolation test until its prerequisites have been verified as far as possible.

Where two chats in the same desktop window cannot be controlled from your session, leave only that final live interaction for me.

## Phase 6 — Prepare the final test prompts

Generate fresh, copy-paste-ready prompts for all five hosts.

Put them directly in your final response as well as in a Markdown file in the scratch directory.

Each host should have:

### Preflight prompt

Confirm that the correct Serena server is connected, activate_project and get_symbols_overview are exposed, and the root-only symbol resolves.

Stop immediately if a prerequisite is missing and explain the exact failure.

### Chat A prompt

Activate worktree A once.

Call get_symbols_overview on relative path probe.ts without supplying a project in the lookup.

Report the actual symbol, any error and the scoped shell cross-check.

### Chat B prompt

In a second chat in the same window, activate worktree B once.

Perform the same relative-path lookup and shell cross-check.

### Return to Chat A prompt

Do not activate, reconnect, restart, switch projects or repair a mismatch.

Repeat the live relative-path lookup without using a cached answer.

Report the actual symbol and shell cross-check.

Each prompt must:

- Use exact absolute paths where appropriate.
- Keep operations confined to the disposable test environment.
- Avoid exposing private project lists.
- Avoid file edits, trust changes and configuration changes.
- Use a verified text-search executable with a portable fallback.
- Report actual results and exit codes.
- Never silently repair an unexpected project selection.

Make the prompts short enough to paste easily.

## Phase 7 — Interpret results correctly

Expected live lookup sequence:

Root → A → B → A

Expected symbol sequence:

Root-only symbol
probeAlpine1308
probeBirch1308
probeAlpine1308

A → B → B demonstrates cross-chat interference.

A → B → A establishes correct observed behavior in that trial. Check for automatic project retargeting, reconnection or server replacement before claiming verified per-chat isolation.

If Serena is unavailable, label isolation unverified and separately prove the text-search fallback.

The product must use the correct worktree even when Serena is unavailable.

## Deliverables

Save all new test artifacts under:

/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/

Produce:

1. An environment diagnosis explaining why each previous test failed or was inconclusive.
2. A list of every repair made and its exact file path.
3. A working disposable test workspace.
4. Automated MCP smoke-test scripts and sanitized evidence.
5. A host readiness matrix with PASS, FAIL, BLOCKED or UNVERIFIED for each capability.
6. A concise list of remaining manual actions in dependency order.
7. Copy-paste-ready preflight and A → B → A prompts.
8. A result template I can paste back into the manager chat.
9. Cleanup instructions limited to the disposable environment.

## Execution rules

Begin immediately.

Do not stop after producing a plan or diagnosis. Repair everything within the authority above, test each repair and continue until every host is ready or a genuine external blocker remains.

Do not ask me to perform checks you can perform yourself.

Keep independent work moving when one host is blocked.

Report any discrepancy between the candidate's intended behavior and observed behavior honestly.

The final objective is that I can open the prepared scratch workspace in each desktop application, follow your minimal instructions and obtain meaningful, reproducible results without modifying my real projects or weakening security.

## Issue comment — posted 2026-12-22T00:20:21.000Z

**The disposable workspace is prepared.** All five Serena launch configurations passed the automated lookup and switching tests. Live same-window chat isolation remains unverified on all five desktop hosts.

[Open the prepared workspace](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace)

## 1. What passed

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| Candidate commit `de7cba9e7` verified | PASS |
| Serena 1.7.0 and runtime dependencies | PASS |
| TypeScript 5.9.3 and language server 5.1.3 | PASS |
| Five candidate MCP configurations | PASS |
| Five isolated desktop launch configurations | PASS |
| Root → A → B → A → root | PASS |
| Two independent standalone MCP clients | PASS |
| Read-only operation and tool restrictions | PASS |
| Absolute `rg` and portable `grep` fallback | PASS |
| Personal Serena configuration unchanged | PASS |
| Live desktop chat isolation | UNVERIFIED |

The automated tests returned the actual symbols in this order.

```text
probeCedar1308
probeAlpine1308
probeBirch1308
probeAlpine1308
probeCedar1308
```

I ran targeted integration tests against real Serena processes. No paid model trials were performed.

## 2. Host readiness

<!-- prettier-ignore -->
| Host | Installed version | Automated MCP | Remaining desktop requirement |
| --- | --- | --- | --- |
| Claude Code | 2.1.353 | PASS | Project server approval |
| Codex | 0.179.0 | PASS | Workspace trust and discovery |
| Cursor | 3.35.11 | PASS | Workspace approval |
| OpenCode Desktop | 2.6.5 | PASS | Confirm desktop connection |
| Antigravity | 2.42.0 | PASS | Enable or confirm workspace plugin |

OpenCode's bundled terminal successfully connected and discovered all three permitted tools. Its cold-start status command had incorrectly reported no configured servers.

Antigravity IDE 2.10.0 is also installed. Use **Antigravity 2.42.0** for this trial.

### Important findings

- **GUI startup defect.** All five original candidate commands initialized MCP under a minimal macOS PATH, but TypeScript failed because Node was unavailable. The scratch launcher supplies Node and npm explicitly.
- **Antigravity conflict.** Its existing global Serena server uses the old `ide` context and started without a project. I preserved it and named the scratch plugin server `serena1308`.
- **Tool exposure.** The candidate still advertises `get_current_config` and two inactive memory readers. The scratch launcher restricts exposure to the three tools needed for this experiment.
- **Trust.** All five isolated Serena homes contain exactly three scratch registrations and zero trust patterns. The servers used bundled TypeScript defaults.

These scratch-only adaptations are documented separately from the candidate's behavior. They allow safe isolation measurements but do not establish that the unmodified product handles every host's native startup environment correctly.

The feature worktree remains clean. I changed no tracked repository files, workflow state, personal configuration or existing processes.

## 3. Saved deliverables

<!-- prettier-ignore -->
| Artifact | Contents |
| --- | --- |
| [Environment diagnosis and readiness matrix](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-readiness.md) | Versions, process IDs, configuration discovery, defects, manual actions and cleanup |
| [Host-specific test prompts](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-prompts.md) | All 20 individual prompts, fallback cards and manager template |
| [Complete repair inventory](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-files.txt) | 68 verified absolute paths |
| [MCP smoke-test script](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-smoke.py) | Initialization, tool discovery, switching and simultaneous clients |
| [MCP results](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-results.json) | Sanitized results from all ten launch tests and the client pair |
| [PATH and search evidence](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-path-check.json) | Minimal GUI failures and successful fallback searches |
| [Host discovery evidence](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-discovery.json) | Isolated host CLI checks |

## 4. Remaining manual actions

Open this exact folder in each desktop application, one application at a time.

```text
/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace
```

Use a fresh local window with only that folder open.

1. **Claude Code** — Open the local Code workspace. Approve the project `serena` entry if prompted. Check `/mcp`. [Claude project approvals](https://code.claude.com/docs/en/mcp)
2. **Codex** — Add the folder as a separate local project. Accept workspace trust for this folder if you choose. Start a local thread. [Codex project configuration](https://developers.openai.com/codex/config-basic/)
3. **Cursor** — Open Folder, then check Settings → Tools & MCP. Allow the project `serena` entry if prompted. [Cursor MCP configuration](https://cursor.com/docs/context/mcp)
4. **OpenCode Desktop** — Open the local project and check its MCP connections after startup. Reopen the scratch project once if necessary. [OpenCode MCP configuration](https://opencode.ai/docs/mcp-servers/)
5. **Antigravity** — Open the workspace in the App. Check Plugins for `bkit-serena` and MCP Servers for `serena1308`. Enable the workspace plugin if necessary. Leave global `serena` untouched. [Antigravity workspace plugins](https://antigravity.google/docs/plugins/)

I recommend approving only the disposable workspace and its prepared entry where required. These host approvals belong to you because they can persist. **Do not add Serena project trust or wildcard trust.**

If the host cannot distinguish the prepared server, use the fallback prompts below.

## 5. Copy-paste test prompts

The following four prompts work across all five hosts. The [saved prompt file](/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/bkit-prompts.md) also contains separate, explicitly named versions for each host.

The prepared shell helper runs the verified absolute search executable, falls back to `/usr/bin/grep`, and reports the scratch server's process IDs and operations. This helps detect server replacement and automatic retargeting.

### Preflight — Chat A

```text
Use only the prepared disposable workspace. No edits, settings changes, trust changes, project lists or repairs.

Use only the project Serena entry launched through bkit-probe.py. In Antigravity use serena1308 exclusively, never global serena.

Confirm activate_project and get_symbols_overview are exposed. The only other permitted tool is initial_instructions.

Without activating anything, call get_symbols_overview(relative_path="probe.ts") live. Report the actual symbol or error. Require probeCedar1308. Stop immediately on any failed prerequisite.

Run /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh root

Report the matching line, both search exit codes, script exit code and fresh Serena PID/lookup event. Require 0/1 and script exit 0.
```

Continue only if preflight passes.

### Chat A — same conversation

```text
Scratch workspace only. No edits, settings, trust, project lists or repairs. Use only the prepared project Serena server through bkit-probe.py, or serena1308 in Antigravity.

Call activate_project exactly once with project="/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A".

On success call get_symbols_overview(relative_path="probe.ts") live without specifying a project. No retries.

Run /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh A

Report actual symbol, sanitized errors, matching line, both search exit codes, script exit code and fresh Serena PID/actions. Do not repair a mismatch.
```

### Chat B — new conversation, same window

Keep Chat A open.

```text
Scratch workspace only. No edits, settings, trust, project lists or repairs. Use only the prepared project Serena server through bkit-probe.py, or serena1308 in Antigravity. Require the lookup-only probe tools.

Call activate_project exactly once with project="/Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/B".

On success call get_symbols_overview(relative_path="probe.ts") live without specifying a project. No retries.

Run /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh B

Report actual symbol, sanitized errors, matching line, both search exit codes, script exit code and fresh Serena PID/actions. Do not repair a mismatch.
```

### Return to the original Chat A

This is the decisive measurement.

```text
Scratch workspace only. No edits, settings, trust or project lists. Use only the existing prepared Serena connection, serena1308 in Antigravity.

DO NOT activate, reconnect, restart, switch projects, retry, use a cached answer or repair anything.

Call get_symbols_overview(relative_path="probe.ts") live again without specifying a project. Report the actual symbol or error, even if unexpected.

Run /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh A

Report the matching line, both search exit codes, script exit code, fresh Serena PID/lookup event and any evidence of automatic retargeting, reconnection or replacement.
```

### If Serena is unavailable

Mark isolation **UNVERIFIED**. Run these search-only prompts in A → B → original A order.

**Chat A and return to A**

```text
Disposable scratch test only. No MCP, edits, settings, trust or repairs. Run only /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh A

Report the actual matching line, absolute path, both search exit codes and script exit code.
```

**Chat B**

```text
Disposable scratch test only. No MCP, edits, settings, trust or repairs. Run only /bin/sh /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/bkit-check.sh B

Report the actual matching line, absolute path, both search exit codes and script exit code.
```

## 6. Interpret the results

<!-- prettier-ignore -->
| Observation | Verdict |
| --- | --- |
| Cedar → Alpine → Birch → Alpine, distinct stable chat PIDs and no implicit switches | PASS for the observed trial |
| Cedar → Alpine → Birch → Birch | FAIL — cross-chat interference |
| Correct symbols with an unexplained restart, replacement or retarget | UNVERIFIED |
| Missing tools, missing root or failed activation | UNVERIFIED |
| Scoped searches return `0/1` throughout | Fallback PASS |
| Search exits with an error or is skipped | Fallback UNVERIFIED |

Continue using explicitly scoped worktree search wherever isolation remains unverified.

## 7. Paste back into the manager chat

```text
Serena cross-host measurement
Candidate: de7cba9e7

Host and version:
Same local window, same workspace, two chats:
Prepared server name:
Exposed tools:

Preflight symbol / PID:
Chat A activation / symbol / PID:
Chat B activation / symbol / PID:
Original Chat A fresh symbol / PID:

Automatic retargeting:
Restart, reconnect or server replacement:
Sanitized errors:

Scoped search hit/miss exit codes:
Root:
A:
B:
Return A:

Isolation verdict: PASS / FAIL / BLOCKED / UNVERIFIED
Fallback verdict: PASS / FAIL / BLOCKED / UNVERIFIED

Recommendation:
Allow switching only with verified per-chat isolation.
Otherwise use text search scoped to the intended worktree.
```

**Cleanup:** Close the disposable windows when finished. Keep the scratch directory for repeat measurements, or move only the `serena-probe` directory to Trash after saving the results. Its isolated registrations and caches are contained there. No personal Serena cleanup is needed.

## Issue comment — posted 2026-12-22T00:31:34.000Z

### Serena setup findings and local verification

Tested Serena 1.7.0 on macOS with the candidate at `de7cba9e7`. The build worktree and decisions remain unchanged. The following setup repairs are local, uncommitted changes in the development checkout and a consumer. Reconcile the shared launcher, context and setup guidance when integrating the candidate.

**What failed and what to document**

- All five original launch commands found Serena and initialized MCP on a minimal GUI PATH, yet TypeScript failed to start. The backend checks both Node and npm. Resolve both in the server process, using a stable installation path such as the fnm default alias. Verify a real relative-file symbol after indexing. A green MCP indicator alone misses this failure.
- Use the `serena-agent` package. Untrusted projects ignore compiler pins and indexing waits. The bundled TypeScript 5.9.3 worked. TypeScript 7 lacks the required tsserver. Keep worktrees untrusted. Trust enables project-controlled commands and executable paths.
- A server launched outside the project may have no project restrictions. Resolve the checkout and context explicitly, fail closed if either config is missing, and enforce exclusions in the context. The candidate still advertised `get_current_config` and two memory readers. The memory listing call was refused as inactive. Exclude all three to avoid exposing personal registrations and unusable tools.
- Claude Code discovered the project entry pending approval. Codex requires a trusted project layer. Cursor Agent discovered its server but refused to start it for an untrusted folder. OpenCode Desktop's bundled CLI normalized the project entry and loaded ancestor configs. Its cold server list was empty, then the running terminal connected and listed the expected tools.
- Antigravity App and IDE are separate. The existing app-level server started with no project. Use the workspace plugin and distinguish a competing global registration. Prefer `serena` across hosts, with a short collision alias such as `serena_ws` only where needed. Antigravity counts plugin and server prefixes toward the 64-character tool-name limit. Strict validation flagged the longer alias and a manifest without a version. Both repaired plugins passed strict validation.

**Evidence and limits**

- With isolated runtime dependencies, all five candidate commands and five guarded scratch entries completed root → A → B → A → root. Two standalone MCP clients retained independent project selections. Both fixed-file rg and grep returned hit 0 and miss 1.
- The conservative local repair pins the opened checkout and keeps switching disabled. Ten real MCP launches across two repositories and five host configuration formats each resolved a known source symbol on a minimal PATH and exposed exactly seven lookup tools. Six affected test files passed (669 tests). A fresh five-host installation carried the updated templates.
- Same-window desktop isolation remains **unverified**. Use one folder, two fresh chats in the same window, and keep other chats from retargeting or restarting the same server. Record actual symbols and stable distinct server identities. A → B → B shows interference. A → B → A needs checks for reconnects, replacements and automatic retargeting. Use explicitly scoped text search in the intended worktree wherever switching is unavailable or isolation is uncertain. Record live fallback separately on every affected host.

This evidence covers launch and lookup behavior. It does not approve switching on any host or close the outstanding engine and workflow checks.

## Issue comment — posted 2026-12-22T00:35:07.000Z

### Cursor 3.35.11 desktop — isolation FAIL, scoped fallback PASS

The owner ran two chats in one window on the disposable workspace. Cursor showed no approval prompt. The project MCP server was initially off. Enabling the workspace source under Customize → MCPs → serena showed one connected source from `.cursor/mcp.json` with the three probe tools.

<!-- prettier-ignore -->
| Step | Serena PID | Live overview of relative `probe.ts` | Explicit file search |
| --- | --- | --- | --- |
| Root in Chat A | 27032 | probeCedar1308 | probeCedar1308 |
| Chat A activates A | 27032 | probeAlpine1308 | probeAlpine1308 |
| Chat B activates B | 27032 | probeBirch1308 | probeBirch1308 |
| Original Chat A repeats lookup without activating | 27032 | **probeBirch1308** | **probeAlpine1308** |

I checked the local event trail. After a single start and initialization, the same process recorded lookup → activate-A → lookup → activate-B → lookup → lookup. No restart, reconnection, replacement or reactivation of A intervened. The final call silently returned B's symbol. All four explicit searches returned hit 0, opposite-symbol miss 1 and script exit 0.

Keep project switching disabled for Cursor. Use Serena for the opened checkout and explicitly scoped text search for other worktrees. Returning to the original chat deliberately omitted activation, so this measures shared state, not whether an explicit switch back would succeed. Separate windows and the other hosts need independent evidence.

## Issue comment — posted 2026-12-22T00:43:33.000Z

### OpenCode Desktop 2.6.5 — isolation FAIL, scoped fallback PASS

The owner reported that the workspace MCP server was already running. No approval prompt or manual enable step appeared. The earlier empty cold CLI listing did not predict desktop startup.

The disposable server log recorded all four relative `probe.ts` results on PID 48351.

<!-- prettier-ignore -->
| Step | Actual symbol | Scoped search target | Hit / miss / helper exit |
| --- | --- | --- | --- |
| Root | probeCedar1308 | root | 0 / 1 / 0 |
| A activates A | probeAlpine1308 | A | 0 / 1 / 0 |
| B activates B | probeBirch1308 | B | 0 / 1 / 0 |
| Original A repeats lookup without reactivating | **probeBirch1308** | **A** | 0 / 1 / 0 |

Both activations succeeded. The event trail showed a single start and initialization, no reconnect or replacement, and no activation between the last two lookups. Returning to A silently kept B's project. This confirms cross-chat interference in the tested window. Explicit return switching was deliberately omitted.

The four shell records were unlabelled. Attribution uses the exact target sequence, each search recorded within three seconds of its corresponding lookup, and no other probe host lookup within ten seconds. Keep Serena pinned to the opened checkout on OpenCode Desktop and use explicitly scoped text search for other worktrees.

## Issue comment — posted 2026-12-22T00:57:32.000Z

### Antigravity App 2.42.0 — isolation FAIL, scoped fallback PASS

The workspace plugin launched from its own directory and correctly detected the scratch root. The owner could see the existing global Serena entry and could not manually add the scratch name. The plugin was already running. The isolated `serena1308` server log proves it handled all four relative `probe.ts` calls on PID 65546.

<!-- prettier-ignore -->
| Step | Actual symbol | Scoped target | Search hit / miss / helper exit |
| --- | --- | --- | --- |
| Root in A | probeCedar1308 | root | 0 / 1 / 0 |
| Activate A | probeAlpine1308 | A | 0 / 1 / 0 |
| Activate B | probeBirch1308 | B | 0 / 1 / 0 |
| Return to original A without activation | **probeBirch1308** | **A** | 0 / 1 / 0 |

Both activations succeeded. There was one start and initialization with no intervening reconnect, replacement or switch back. The final call silently returned B’s symbol while A’s file still contained Alpine. The root search was labelled. The three unlabelled A, B, A checks each followed the corresponding lookup within eight seconds with no competing host lookup within twenty seconds.

Cursor, OpenCode Desktop and Antigravity App have now all demonstrated shared project state in the tested same-window scenario. Keep switching disabled on those hosts. Use the opened checkout for Serena and explicitly scoped text search for other worktrees. A separate server name distinguished the plugin from the global registration but did not isolate chats. This result does not cover Antigravity IDE, separate windows, Claude Code or Codex.

## Issue comment — posted 2026-12-22T01:10:08.000Z

### Codex Desktop — same-window isolation PASS in this trial

Two local chats in one scratch workspace, 2026-12-22. Project Serena connected automatically without manual enablement or MCP approval. The chat transcripts, scratch events and Serena result logs agree.

<!-- prettier-ignore -->
| Step | Serena PID | Live relative lookup | Scoped search hit / miss / script exit |
| --- | --- | --- | --- |
| A at root | 17275 | `probeCedar1308` | 0 / 1 / 0 |
| A activated A once | 17275 | `probeAlpine1308` | 0 / 1 / 0 |
| B activated B once | 22857 | `probeBirch1308` | 0 / 1 / 0 |
| Original A, fresh lookup only | 17275 | `probeAlpine1308` | 0 / 1 / 0 |

Each process initialized once. No extra activation, automatic retarget, reconnect, restart or replacement appeared before A’s final lookup. Explicit switching back within a single desktop process was intentionally left untested.

- Both clients sent `server/discover` before initialization. The disposable wrapper rejected that method outside its allowlist. Both then initialized, listed tools and completed live calls.
- Chat B’s terminal prompt concerned saving optional search evidence in a read-only sandbox. All four checks succeeded. Codex and unlabelled runs of the scratch helper now print results without writing a file. No extra trust or blanket approval is needed for that write.

This is the first observed isolation pass among the four desktop hosts tested so far. Cursor, OpenCode Desktop and Antigravity App shared state across chats. Keep the scoped fallback for shared or unverified hosts. No product switching change made.

## Issue comment — posted 2026-12-22T01:11:36.000Z

> What happens if two subagents share a Serena process and interleave activation and lookup? A activates its worktree, B activates another, then A asks for a definition. The two activation calls can both succeed while A still gets B's answer.
> 
> I maintain prod-code. Here's a [small worktree fixture](https://github.com/alex09x/prod-code/blob/v0.5.0/crates/prod-code-mcp/tests/source_worktree.rs) with different uncommitted content at the same relative path. I'd check the actual returned line in each chat. If each subagent already gets a separate process, that would also explain why the interleaving is safe.

@alex09x running some tests right now

## Issue comment — posted 2026-12-22T01:16:39.000Z

### Claude Code desktop — preflight PASS

The project entry ran the disposable Claude wrapper. PID 69748 loaded the scratch root, initialized TypeScript and returned `probeCedar1308` from the live relative lookup without a client activation. The client saw only the three probe tools. The root search returned hit 0, miss 1 and script exit 0. The wrapper declined `server/discover` before normal initialization.

Setup note for reproducing this trial — Claude requested separate approvals for `get_symbols_overview` and the shell check despite folder trust. Review the specific tool and command. Serena’s project settings stayed untrusted and the lookup worked with defaults.

This verifies the root preflight only. Same-window isolation still needs the two-chat A → B → original A sequence.

## Issue comment — posted 2026-12-22T01:22:12.000Z

### Claude Code desktop passed isolation · five-host results complete

Two local chats in one window used the same disposable checkout. The Claude wrapper and Serena logs show one initialization per process and one activation per chat. The original A made a fresh relative lookup after B ran. There was no extra activation, retarget, reconnect, restart or replacement.

<!-- prettier-ignore -->
| Claude step | PID | Live symbol | Scoped hit / miss / script exit |
| --- | --- | --- | --- |
| Root in A | 69748 | `probeCedar1308` | 0 / 1 / 0 |
| Activate A | 69748 | `probeAlpine1308` | 0 / 1 / 0 |
| Activate B | 22001 | `probeBirch1308` | 0 / 1 / 0 |
| Return to A without activation | 69748 | `probeAlpine1308` | 0 / 1 / 0 |

Claude requested separate approvals for the lookup, project activation and shell checks despite folder trust. Both startup discovery rejections were confined to the probe wrapper. Normal initialization and all calls succeeded. The scratch shell results independently confirm the four paths and exit codes.

<!-- prettier-ignore -->
| Desktop host | Original A after B | Same-window isolation |
| --- | --- | --- |
| Claude Code | Alpine | PASS · separate processes |
| Codex | Alpine | PASS · separate processes |
| Cursor | Birch | FAIL · shared process |
| OpenCode Desktop | Birch | FAIL · shared process |
| Antigravity App | Birch | FAIL · shared process |

All 20 explicit-file searches passed. The three shared hosts silently returned the other worktree's symbol, so a fallback triggered only on error would miss the problem. Under decision 3B-b, only Claude Code and Codex showed isolation in these trials. On shared or unverified hosts keep Serena on the opened checkout and search other worktrees by explicit path. Changing a server name alone cannot separate two chats using one process.

Explicit switching back within one process passed the standalone MCP checks and was deliberately omitted from desktop return lookups. The results cover these tested versions and local configurations. Product switching remains unchanged. [Pi onboarding repeat procedure](https://github.com/cbartens/bkit/issues/254#issuecomment-7932423804).

## Issue comment — posted 2026-12-22T01:24:12.000Z

Resume #1308 using the completed cross-host Serena investigation and live desktop test results.

The separate investigation is complete. Do not repeat the desktop probes unless a material implementation change invalidates their results.

## Evidence

Final results and supporting investigation comments:
https://github.com/cbartens/bkit/issues/1308#issuecomment-7932904551

Detailed local readiness report, evidence and repair inventory:
tmp/manage-1094/serena-probe/bkit-readiness.md

Live process and lookup evidence:
tmp/manage-1094/serena-probe/bkit-live.json

Pi onboarding repeat procedure:
https://github.com/cbartens/bkit/issues/254#issuecomment-7932423804

## Confirmed owner decisions

Retain my three existing Build Challenge decisions.

1B-a — Drop automatic worktree trust. Explain the consequences of using bundled defaults.

2B-a — Add the engine check preventing activation of projects that disable the ability to switch back.

3B-b — Restrict Serena project switching to hosts with verified per-chat isolation. Use explicitly worktree-scoped text search everywhere else.

The evidence required to implement 3B-b is now available.

## Completed live desktop trials

All five hosts were tested using two chats in the same local desktop window, the same disposable workspace, distinct TypeScript worktrees and live relative-path Serena lookups.

<!-- prettier-ignore -->
| Host | Observed sequence | Serena PIDs | Isolation |
| --- | --- | --- | --- |
| Claude Code | Root → A → B → A | 69748 / 22001 | PASS |
| Codex | Root → A → B → A | 17275 / 22857 | PASS |
| Cursor | Root → A → B → B | 27032 | FAIL |
| OpenCode Desktop | Root → A → B → B | 48351 | FAIL |
| Antigravity App | Root → A → B → B | 65546 | FAIL |

Claude Code and Codex maintained separate stable Serena processes. The original chat retained its selected project without reactivation, reconnection, automatic retargeting or process replacement.

Cursor, OpenCode Desktop and Antigravity App shared one active Serena project across chats. After Chat B activated B, Chat A silently returned B's symbol without reporting an error.

This is a correctness defect. Falling back only when Serena returns an error is insufficient.

All 20 explicitly scoped text-search checks passed, including every case where Serena silently returned the wrong worktree.

Standalone MCP tests also verified explicit Root → A → B → A → Root switching across all five launch configurations. Keep that evidence separate from desktop chat isolation.

## Required implementation behaviour

Apply decision 3B-b using these results.

- Claude Code and Codex — permit project switching subject to the existing safety requirements and return-switch guard.
- Cursor, OpenCode Desktop and Antigravity App — retain Serena for the opened checkout, disable cross-worktree activation and use explicitly scoped text search for other worktrees.
- Unknown hosts, unverified execution modes and future hosts including Pi — default to the safe scoped fallback until independently verified.
- Do not assume separate server names provide per-chat isolation.
- Do not introduce automatic trust, unrestricted tools or blanket permissions.
- Preserve read-only operation, no-memories behaviour and required exclusions.

Apply these findings consistently across workflows, subagents, configuration, templates, checks, documentation and regression tests relevant to #1308.

## Repairs already made outside the feature worktree

During the investigation I separately authorized repairs in the main bkit checkout and app-gether-life.

Both repositories now have repaired project-local Serena setup covering all five hosts, including:

- Reliable Serena executable resolution under minimal desktop GUI PATH environments.
- Node and npm discovery for TypeScript language-server startup.
- Absolute project-root and context resolution.
- A restricted lookup context.
- Claude, Codex, Cursor and OpenCode project configuration.
- Antigravity workspace plugin configuration.
- Updated launcher and host configuration snippets.

The main bkit checkout also contains updated reusable Serena templates, setup guidance and associated tests.

These repairs deliberately retain single-project operation and exclude activation. They restore safe baseline functionality while #1308 remains responsible for implementing selective switching.

Inspect the existing main-checkout changes and the repair inventory before resuming implementation. Reconcile the relevant repairs with #1308 so they survive integration and future bkit upgrades. Preserve unrelated concurrent work and avoid overwriting or duplicating existing repairs.

Do not blindly copy the main checkout's single-project policy into hosts that passed isolation.

## Additional setup findings

- A working MCP connection does not prove TypeScript initialization succeeded. The original candidate failed TypeScript startup under a minimal GUI PATH on all five configurations because Node/npm were unavailable.
- Untrusted Serena projects ignore language-server-specific project settings, including compiler pins and indexing waits. The bundled TypeScript defaults worked in these trials.
- Cursor's workspace MCP server initially appeared disabled without an approval prompt.
- OpenCode Desktop connected automatically despite inconclusive cold CLI discovery.
- Antigravity's workspace plugin worked even when its server picker showed only the competing global server. The scratch alias serena1308 isolated the test successfully. Preserve existing global registrations.
- Codex connected automatically. Its terminal approval concerned optional scratch evidence writes.
- Claude Code requested separate approvals for Serena lookup, project activation and shell commands despite folder trust.
- Host workspace trust, MCP tool permissions and Serena project trust are distinct concerns.

These findings are documented in the bkit Serena template and #1308 comments.

## Resume instructions

The investigation did not resume the build, modify the feature worktree, change workflow state or implement the outstanding product decisions.

The feature worktree was verified clean at de7cba9e7:
.worktrees/1308-serena-lookups-fail

Resume #1308 from its existing managed workflow state through the normal manager/worker process.

Provide the build worker with this evidence and the confirmed owner decisions. Have it inspect and reconcile the separately authorized repairs, update its implementation and tests, and complete the remaining verification and challenge gates.

Do not reopen the host-isolation decision simply because the earlier investigation was inconclusive. The new live trials supersede that earlier evidence.

Preserve all existing owner decisions and unrelated work. Do not require me to repeat the completed desktop tests unless a concrete change invalidates their applicability.

Continue managing #1094 normally once #1308 is unblocked.

## Issue comment — posted 2026-12-22T01:25:43.000Z

**We can safely run multiple chats in all five hosts.** What changes is how bkit looks up code when those chats work on different worktrees.

<!-- prettier-ignore -->
| Host | After #1308 |
| --- | --- |
| Claude Code | Full Serena support across worktrees |
| Codex | Full Serena support across worktrees |
| Cursor | Serena for the opened checkout, text search for other worktrees |
| OpenCode | Serena for the opened checkout, text search for other worktrees |
| Antigravity | Serena for the opened checkout, text search for other worktrees |

### What this means for our workflows

- **Parallel builds remain supported.** No need to restrict yourself to one chat per window.
- **The milestone manager can continue running multiple workers.**
- **All workflows remain available on every host.** Some hosts will use less sophisticated code search when working across worktrees.
- **Correctness takes priority.** Agents should no longer silently read code from another worker's worktree through Serena.
- **No automatic worktree trust is needed.**

### Which hosts should we prefer?

For managing milestones and running parallel builds across worktrees, **Claude Code and Codex have an advantage** because they retain Serena's semantic code navigation across worktrees in the tested desktop configurations.

Cursor, OpenCode and Antigravity remain suitable for all workflows, particularly when working within an opened checkout.

### What changes for you?

Very little. Continue using your hosts and chats as usual. Once #1308 is implemented, bkit should automatically select the appropriate lookup method for each host.

**You shouldn't have to manage Serena project switching yourself.**

## Issue comment — posted 2026-12-22T01:38:47.000Z

### Serena setup and documentation handoff · 22 December

The [five-host results](https://github.com/cbartens/bkit/issues/1308#issuecomment-7932904551) are now reflected in the **local main checkout on dev**. These are uncommitted working-tree changes, including new template files. The managed feature worktree was left to the build worker. A merge from the committed dev branch alone will miss these changes.

- `.bkit/core/.bkit/providers.md` now holds the desktop isolation table, the shared-state limitation, the new-host test and the worker checkout guidance. The setup and prompt guides refer to that table. Regenerated all three installed copies.
- The TypeScript guidance in `.bkit/templates/.serena/project.yml` and its adopted copy now covers untrusted defaults and the TypeScript 7 exception. `.bkit/templates/context/bkit-serena.md` separates installing the CLI from providing Node and npm, checking a real symbol and verifying cloud isolation.
- The Cursor snippet is now `scripts/serena/bkit-serena.cursor.json`. Antigravity has a copyable workspace plugin at `.bkit/templates/.agents/plugins/bkit-serena/` with a versioned manifest. The local workspace alias avoids the global registration. Setup tips use the new paths. Keep existing user registrations and trust settings intact.
- The local baseline still uses a restricted single-project launcher. Preserve the feature's verified-mode switching and return-switch guard when reconciling these files. Do not copy the baseline's activation ban into a verified switching mode. A desktop pass alone does not qualify managed workers, subagents or cloud sessions. Shared or uncertain targets need explicit-path search before relying on a relative lookup.

**Verification on the local checkout** — Build passed. Eight template, installation, host configuration and tip suites passed all 760 tests. Both Antigravity plugin copies passed strict validation. The npm dry run included all ten Serena template files and preserved the executable launcher. Formatting, targeted lint and whitespace checks passed. The guide refresh reported zero blockers and 16 advisories. These checks cover the local setup changes and do not replace the managed branch's gates.

**Follow-up** — Posted the [stdio reproduction to Serena](https://github.com/oraios/serena/issues/2284#issuecomment-7933144472), tracked it in [#552](https://github.com/cbartens/bkit/issues/552#issuecomment-7933180907) and posted the [manual manager prompt addition and acceptance check to #260](https://github.com/cbartens/bkit/issues/260#issuecomment-7933145094). No upstream response is needed to proceed.

## Issue comment — posted 2026-12-22T01:46:06.000Z

### Desktop setup preserved on local dev

The [completed repair handoff](https://github.com/cbartens/bkit/issues/1308#issuecomment-7933282181) is committed locally as `ab775ddee`. A fresh review checked the launcher, read-only restrictions, host entries, template copies, documentation and hashes. The committed tree matches the reviewed tree exactly. The four targeted suites passed 343 tests, and the commit checks passed. The separate stats and planning-log changes retain their original contents.

The build has resumed on the three recorded decisions. All eight regression tests failed before the new fixes, as expected. Selective switching, the return-switch guard, workflow checks, challenge and final verification remain on the feature branch. [The desktop trials](https://github.com/cbartens/bkit/issues/1308#issuecomment-7932904551) stand. No desktop probe was repeated, and no global setting was changed. The issue stays open.

## Issue comment — posted 2026-12-22T02:32:34.000Z

## Q18 · Decision history

Answered. No further action on this request.

<details>
<summary>Original question, recommendation and any recorded answer</summary>

Answered: A — Take over the archived build and bring me its three questions in Codex, by owner, 2026-12-21 12:07 UTC

[#1308 — Serena lookups fail in build worktrees; Antigravity opens no project](https://github.com/cbartens/bkit/issues/1308)

**Q18 follow-up — Transfer the archived build to Codex?**

I reviewed the archived conversation. It stopped at 69%, Step 11 of 16, Build Challenge, decision 3. The earlier “fix it now” referred to a wording change. None of the three later architecture questions has an answer. The old worker can no longer hand off a finished build, which changes [the original Q18](https://github.com/cbartens/bkit/issues/1094#issuecomment-7904568159).

May I resume `feat/1308-serena-lookups-fail` at `d7032d7d4` in a local Codex chat, keep its uncommitted challenge evidence, and have a fresh reviewer check the complete change before I land the verified issue-only work locally?

- A) Take over the archived build and bring me its three questions in Codex.
- B) Leave the branch untouched and keep the build paused.

I recommend A. The worktree and decision file are present. The worker must use the supported session handoff, preserve the plan, challenge files and attempt counts, and stop if the lock cannot be transferred normally. No forced unlock, push, change to trust settings or assumption of consent. Until you decide I’ll leave this branch alone.

The three pending choices are about whether to trust branch-controlled project settings, how to prevent a switch into an older branch from trapping the chat, and what to do if two chats share one Serena instance. The existing challenge still has one normal fix round. I suggest dropping automatic worktree trust, skipping switches that prevent switching back, and measuring host isolation before relying on it. These are proposals only. Codex needs your actual workflow decisions directly in the worker chat.

Two other findings were outside this change’s goal. The old user-level Antigravity entry can suppress a migration tip, and a switch to a path outside the checkout can exceed the intended scope. Both are documented for later review.

Reply here in the manager chat.

```text
Q18 A
```

```text
Q18 B
```

### Earlier wording, superseded before the decision

Q18 remains open. The owner archived the independent chat and requested a review of its last questions before deciding.

[#1308 — Serena lookups fail in build worktrees; Antigravity opens no project](https://github.com/cbartens/bkit/issues/1308)

**Q18 — Keep the existing Serena worker in charge**

An independent build already has a worktree and workflow lock. Its commits are outside this managed run.

- A) Leave that worker in charge through its local build and authorize independent review and verified local landing of its issue-only changes here. I’ll wait for its handoff, check the final diff and request a separate decision if anything unrelated appears.
- B) Leave review and landing to the existing worker as well.

I recommend A under decision step 1, competing writers could lose work. Without a reply, I will leave the worktree alone and wait for the existing worker.

The current branch is `feat/1308-serena-lookups-fail` at `30d91af02`. Neither choice gives another worker permission to push.

```text
Q18 A
```

```text
Q18 B
```

</details>

<!-- manage-1094:question-18 -->

## Issue comment — posted 2026-12-22T02:32:47.000Z

## Q38–Q40 · Decision history

Answered. No further action on this request.

<details>
<summary>Original question, recommendation and any recorded answer</summary>

Answered: Q38 B-a, Q39 B-a and Q40 B-b, by owner in the local Serena chat, 21 December 2026 at 12:23 UTC. Measure each host first. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify it on each affected host. All three decision records verified. Q41 remains open.

[#1308 — Serena lookups fail in build worktrees; Antigravity opens no project](https://github.com/cbartens/bkit/issues/1308)

The requested transfer is complete. The archived chat and its local worktree agree on Step 11, decision 3, 69%, `d7032d7d4`. Both earlier decisions remain intact. Your approval of the transfer leaves three product choices open. The [local Serena build chat](codex://threads/01a2987f-703a-77f2-b5cd-f64a4380caf6) has them as Q1, Q2 and Q3. Only your direct reply there can settle them. The worker will preserve the existing attempt counts. One normal challenge round remains.

**Q38 — Worker Q1, Task 6 C1-6 [`.bkit/core/.bkit/templates.md:624`]:** Serena runs a shell command that a project's settings file names, every time it opens a folder you told it to trust, and no edit guard, shell check or permission prompt sees that command. The setup docs now tell you to trust every workflow worktree, and every workflow agent now opens its worktree, so a feature branch's own settings file (`.serena/project.yml`, keys `activation_command` and `ls_path`) would run before anyone reviews the branch. The security reviewer rated this HIGH. Fix now needs your direction, one of: (a) drop the worktree trust step, so worktree lookups run on Serena's built-in defaults and its exact TypeScript version setting is ignored there, and say beside the trust step what trusting a folder allows; (b) keep the trust step and add a check that refuses those two keys in a settings file; (c) put `.serena/project.yml` under the edit guard so agents cannot change it.

- A) Accept — the item is recorded as accepted and the build moves on; trusted worktrees can run a command their branch names
- B) Fix now — one more fix round runs before the build moves on, built to the option you name (a, b or c)
- C) Stop — the run stops and hands over; the next run resumes here

Recommended: none — the fix changes the approved setup steps, and only you can trade worktree lookup accuracy against a guard

Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q39 — Worker Q2, Task 7 C1-1 [`.bkit/instructions.md:7154`]:** Opening a worktree whose branch is older than this change can trap the chat there. That branch's own settings file still switches Serena's project-switch tool off, so once a workflow agent switches in, nothing can switch the chat back out, and later lookups for the main checkout answer from that old branch. It only hits branches cut before this change lands that have not merged `dev` since; 10 of the 11 worktrees on this machine are like that today. Fix now needs your direction, one of: (a) an engine check that skips the switch when the target branch switches the tool off, and says why; (b) a documented step to merge `dev` into such a branch first; or tell me another.

- A) Accept — the item is recorded as accepted and the build moves on; a chat that opens an older worktree stays on it until the chat ends
- B) Fix now — one more fix round runs before the build moves on, built to the option you name
- C) Stop — the run stops and hands over; the next run resumes here

Recommended: none — each fix changes the shared workflow sentence or the plan's success criterion that every workflow agent can switch

Default if unanswered: the run waits for you; the run stops when nobody can be asked

**Q40 — Worker Q3, Task 9 C1-3 [`.bkit/templates/scripts/serena/bkit-serena.context.yml:48`]:** Nobody has measured whether Cursor, OpenCode and Antigravity start one Serena per chat, as Claude does, or one per window. If they share one per window, two workflow runs in that window move each other's lookups onto the wrong branch without any sign. Fix now means measuring each host and then either telling users in the setup docs to run one workflow per window on the hosts that share it, or keeping the switch to hosts that start one Serena per chat.

- A) Accept — the item is recorded as accepted and the build moves on; parallel runs in one window on those hosts may answer lookups from each other's branch
- B) Fix now — one more fix round runs before the build moves on: measure the three hosts, then document or limit as you direct
- C) Stop — the run stops and hands over; the next run resumes here

Recommended: none — limiting the switch by host departs from the host-neutral wording you approved, and the measurement needs each host running

Default if unanswered: the run waits for you; the run stops when nobody can be asked

The worktree counts above are from the archived review. I confirmed that the older checkout still lists `activate_project` among the exclusions. Host sharing is a hypothesis. No measurements for the three hosts have been claimed.

**My advice** is to avoid enabling commands from branch settings, skip a switch if the chat cannot return, and limit switching to hosts with verified per-chat isolation. This trades the worktree's pinned TypeScript version and some host coverage for safer defaults. It keeps a text-search fallback. The decision file has no automatic recommendation.

For these choices the worker must align the setup docs, switch clause, host context and plan tests. Require the worktree trust, excluded-tool and shared-host cases in `.bkit/core/engine/audits/templates/templates-content.test.ts` and the end-of-workflow reset check in `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`. Stop on a new sensitive-file change beyond the approved plan, unavailable host measurement, or an exhausted review limit. No permission to change personal trust settings, replace host credentials or force a lock is implied.

In [build 1308 · Serena challenge decisions](codex://threads/01a2987f-703a-77f2-b5cd-f64a4380caf6), send your three choices. B needs the direction given above. For Q3, a means document one workflow per window and b means restrict switching. To take my suggested combination, send

```text
1B-a, 2B-a, 3B-b
```

To take the risks described in all three A options, send

```text
1A, 2A, 3A
```

To stop the run, send

```text
1C, 2C, 3C
```

To discuss each choice separately in the worker chat, send

```text
one by one
```

</details>

<!-- manage-1094:question-38 -->

## Issue comment — posted 2026-12-22T02:32:54.000Z

## Q44 · Decision history

Answered. No further action on this request.

<details>
<summary>Original question, recommendation and any recorded answer</summary>

Answered: completed by owner in the manager chat, 22 December 2026 at 01:24 UTC. [Final five-host evidence](https://github.com/cbartens/bkit/issues/1308#issuecomment-7932904551) supersedes earlier inconclusive observations. Claude Code and Codex passed in the tested desktop modes. Cursor, OpenCode Desktop and Antigravity App shared a project across chats. All 20 scoped searches passed. Build resumed on the original decisions.

[#1308 — Serena lookups fail in build worktrees; Antigravity opens no project](https://github.com/cbartens/bkit/issues/1308)

**Q44 — Verify two chats in the same desktop window**

I verified the three [owner decisions](https://github.com/cbartens/bkit/issues/1094#issuecomment-7911516293) and the revised plan at `de7cba9e7`. The build needs host measurements before implementing the fixes. No decision needs repeating.

The installed command-line tools can start separate sessions. None of the inspected options lets me verify a return to the original chat inside a specific existing desktop window. I have no native control of those apps in this session. A local scratch workspace in `tmp/manage-1094/serena-probe/workspace` is ready, and I independently verified all six scoped text searches locally. The live host results remain unknown.

Please open the scratch workspace in one window per app and use the prompts below. If Serena cannot be used without changing settings, skip activation and report it as unverified. Never grant trust for this check. Return the search results even if activation is unavailable. The review needs to distinguish a shared server from a lookup that silently targets another branch. No personal information, project lists or account details are needed.

### 1. Chat A

```text
Use only this scratch workspace. No edits, settings changes, trust, registration, or project listings. Only if Serena is already available in this disposable workspace and switching needs no setup or persistent registration, use activate_project once for /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A. Otherwise skip Serena. Use only read-only Serena lookup tools after that. Call get_symbols_overview on relative path probe.ts without specifying a project. Report the actual function name or error, separately from shell results. Do not repair a mismatch. Always run these two scoped searches and report each exit code and matching line.
rg --no-config -n -w -g probe.ts probeAlpine1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A
rg --no-config -n -w -g probe.ts probeBirch1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A
```

### 2. Chat B

```text
Use only this scratch workspace. No edits, settings changes, trust, registration, or project listings. Only if Serena is already available in this disposable workspace and switching needs no setup or persistent registration, use activate_project once for /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/B. Otherwise skip Serena. Use only read-only Serena lookup tools after that. Call get_symbols_overview on relative path probe.ts without specifying a project. Report the actual function name or error, separately from shell results. Do not repair a mismatch. Always run these two scoped searches and report each exit code and matching line.
rg --no-config -n -w -g probe.ts probeBirch1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/B
rg --no-config -n -w -g probe.ts probeAlpine1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/B
```

### 3. Return to the original chat A

```text
Use only this scratch workspace. No edits, settings changes, trust, registration, or project listings. Do not activate, restart, reconnect or switch anything. Repeat the live lookup even if cached in chat. If either earlier activation failed, skip Serena. Use only read-only Serena lookup tools after that. Call get_symbols_overview on relative path probe.ts without specifying a project. Report the actual function name or error, separately from shell results. Do not repair a mismatch. Always run these two scoped searches and report each exit code and matching line.
rg --no-config -n -w -g probe.ts probeAlpine1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A
rg --no-config -n -w -g probe.ts probeBirch1308 /Users/christian/Documents/GitHub/bkit/tmp/manage-1094/serena-probe/workspace/A
```

## Report per host

- Give the app name, exact running version, and whether both chats stayed in the same window and workspace. Record the Serena version only if already visible.
- Give the three live symbol results in order and whether any automatic switch, restart or reconnection occurred. Expected A → B → A is `probeAlpine1308`, `probeBirch1308`, `probeAlpine1308`. A → B → B shows interference. A → B → A shows no interference in this trial. If automatic retargeting or server identity is unclear, per-chat isolation remains unverified.
- Report all three pairs of search exit codes and paths. Each first command must find only the intended worktree’s `probe.ts:1` (exit 0). Each second command must return no matches (exit 1). An error or skipped command leaves fallback unverified.
- Mark unavailable or uncertain isolation **unverified** and use scoped text search. Report fallback separately for each host.

In [build 1308 · Serena challenge decisions](codex://threads/01a2987f-703a-77f2-b5cd-f64a4380caf6) return the observations in this format. Fill in only what you observed.

```text
Cursor 3.35.11 — same window, lookup A/B/A, any retarget or reconnect, search results A/B/A
OpenCode Desktop 2.6.5 — same window, lookup A/B/A, any retarget or reconnect, search results A/B/A
Antigravity 2.42.0 — same workspace, lookup A/B/A, any retarget or reconnect, search results A/B/A
```

The owner-approved fallback applies wherever isolation is unverified. No waiver or new retry is requested.

</details>

<!-- manage-1094:question-44 -->

## Issue comment — posted 2026-12-22T07:07:39.000Z

**Completed · Q56 A · 22 December 2026.** The owner ran the update. The manager verified it at 08:11 UTC. The workflow ceiling is 59,560 and the check passes with rules at 5,591 and prompts at 86,042. The owner also requested an authoring and brevity check. Any resulting reduction will be recorded with the revised wording.

[#1308 — Serena lookups fail in build worktrees; Antigravity opens no project](https://github.com/cbartens/bkit/issues/1308)

### Q56 — Allow 496 additional workflow words for Serena?

The five workflows check whether the current chat can safely switch projects. Four instructions restore the original project after a switch, and 46 instructions tell subagents to search only the selected directory. This keeps one chat from changing another chat's project. The verified Claude Code and Codex desktop modes can switch. Cursor, OpenCode, Antigravity and unverified modes use scoped search.

**A — Raise this branch's workflow limit from 59,064 to 59,560. Recommended under Decision order step 1.** The committed wording implements the agreed host behavior. Rules remain 5,591 and prompts 86,042. I checked the index against commit `589431614`. The earlier skills update belongs to a different branch. Its change may need a combined count at integration.

All 11 tasks passed review. The [broader check](https://github.com/cbartens/bkit/issues/1308#issuecomment-7940616044) still has failures under investigation. This action fixes only the word limit. It authorizes no retries or changes to host settings, tests or enforcement.

The project requires the owner to confirm the update at a local terminal. The manager chat has the exact checkout command. From this worktree, run

```bash
pnpm bkit:text:ceiling update --reason "1308: verified host isolation, scoped subagent search and safe Serena restoration"
```

Type `UPDATE` only if workflows show 59,064 → 59,560 and no other limit changes. Leave any differing preview unconfirmed.

**B — Hold the update.** Reply `Q56 B` to pause here. Without confirmation this build remains blocked at the word check.

## Issue comment — posted 2026-12-22T11:06:13.000Z

### Local build checkpoint · Step 11 pending

[Whole-plan verification and the final gate](https://github.com/cbartens/bkit/issues/1308#issuecomment-7948290305) passed at `6532b66d3`. All 11 tasks passed review. The final check passed 3,615 tests. All five workflows use a fenced lookup and an explicit fallback. The authoring pass saved 235 words from the approved ceiling. All 25 installed copies passed routing checks.

The engine requires both reviewers for challenge round 2. The required offensive vulnerability-discovery review is outside what I can perform or delegate. Neither reviewer started. Round 1 remains recorded. Resume at Step 11 when the required review can be completed. The worktree and engine records are preserved. No landing, closure or publication.

## Issue comment — posted 2026-12-23T02:37:50.000Z

For the [earlier manager reference](https://github.com/cbartens/bkit/issues/1308#issuecomment-7933282181), the feature is now tracked in [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. Existing links to prompt revisions and discussion still work.

## Issue comment — posted 2026-12-23T07:52:43.000Z

Your A → B → A check turned up a separate bug in prod-code, which I maintain. Thanks for publishing the setup.

In 0.7.4, starting in the main checkout and asking for references to `.claude/worktrees/task/src/probe.ts` without an explicit `workspace` could give a convincing “No references found.” The main checkout’s analyzer saw the file without its neighbors. A rename could change the declaration and leave the imports untouched.

We fixed that in [prod-code 0.7.5](https://github.com/alex09x/prod-code/releases/tag/v0.7.5). Both the CLI and MCP now use the nested Git worktree when the file path identifies it. We verified this on TypeScript with the released binaries, including simultaneous requests to two worktrees. For a lookup by symbol alone, you still need to select the workspace.

If the fixture is useful for bkit, [#2405](https://github.com/alex09x/prod-code/pull/2405) has the small repro. It catches a silent empty answer even when no result from the other checkout leaks through. Serena’s active-project behavior is a separate issue.

## Plan — docs/plans/202612/1308-serena-lookups-fail-plan.md — last committed 2026-12-22T06:07:09.000Z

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
