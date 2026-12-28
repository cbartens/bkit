# Brief: group 1 — Make Serena lookup-only by context, wire it on every host and document it

Plan: Serena lookups on worktrees and Antigravity Implementation Plan

## Why and what

### Context

Two defects in the shipped Serena template (#1308). Agents cannot use Serena on the code a workflow changes, because every worktree lookup is refused as an ignored path and every other lookup answers from the main checkout. Antigravity's Serena opens no project, so it offers editing tools that bypass the Edit / Write guard hooks. The fix ships a lookup-only Serena context file used on every host, allows `activate_project`, points each workflow subagent's language server at its folder, and ships Antigravity's Serena as a workspace plugin.

**Related Issues:**

- #499 — Let agents use Serena for code searches — https://github.com/cbartens/bkit/issues/499
- #1123 — Align MCP tool templates and host configs across all five hosts — https://github.com/cbartens/bkit/issues/1123
- #1282 — Ship aligned smooth-run host settings across all five hosts — https://github.com/cbartens/bkit/issues/1282

---

### Narrative

An agent working in a workflow worktree asks Serena where a symbol lives and gets the answer from the worktree's code, not from `dev`'s. Whichever host and whichever folder Serena opens, it offers lookup tools only. In Antigravity, Serena opens the repo root instead of no project. The plan also updates the "Serena is set up" tip, which names the renamed Cursor file, and adds one test for it (matrix row 6).

### Success Criteria

- In a workflow worktree, a Serena lookup for a symbol that exists only on the branch returns it from the worktree, and no lookup fails with `while the path is ignored`.
- On every host config bkit ships, Serena never offers an editing tool (`excluded_tools` of the template `.serena/project.yml`), whether no project, the main checkout, a worktree or a folder without `.serena/project.yml` is open.
- A chat whose Serena was switched to a worktree can switch back to the main checkout.
- Antigravity's Serena, started from the shipped workspace plugin, opens the workspace's repo root.
- `.bkit/core/.bkit/templates.md` § Serena — symbol lookup and `.bkit/core/.bkit/prompts.md` § Language-server lookups describe each host as measured.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Serena's "read the Instructions Manual" reminder after each `activate_project`, and the 467 `initial_instructions` calls in the logs | Exempt: neither defect needs it, and it only adds to the goal | A follow-up issue |
| `query_project`: needs a separately started `serena start-project-server` on fixed port 24225 plus per-worktree registration, and every worktree is named `bkit`, so names collide (test B1) | Exempt: `activate_project` meets the goal | Rejected in the issue; no follow-up |
| Removing `.worktrees/**` from `ignored_paths`: the main checkout's language server would index every open worktree | Exempt: the context-and-switch route meets the goal without it | Rejected in the issue; no follow-up |
| Each machine's `~/.serena/serena_config.yml` trust pattern and `agy mcp remove serena` | Exempt: machine-local owner steps | The Task 5 docs give the steps |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Make Serena lookup-only by context, wire it on every host and document it — this group
  - TASK 1: Ship the lookup-only context and allow project switching — open
  - TASK 2: Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin — open
  - TASK 3: Adopt the change in bkit's own checkout — open
  - TASK 4: Have every workflow subagent point the language server at its folder — open
  - TASK 5: Document each host as measured and re-render the mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Ship the lookup-only context and allow project switching
  - **CREATE:** `.bkit/templates/scripts/serena/bkit-serena.context.yml`: `excluded_tools` = the template `.serena/project.yml` list minus `activate_project`, plus `read_file`, `find_file`, `list_dir`, `search_for_pattern`; `single_project: false`; `structured_tool_output: false`; a short `prompt` saying Serena is for lookups and edits go through the host's own edit tools
  - **UPDATE:** `.bkit/templates/.serena/project.yml`: remove `activate_project` from `excluded_tools`; keep every other entry, `read_only: true` and `added_modes`
  - **UPDATE:** `.bkit/core/engine/audits/templates/templates-content.test.ts`: the two new tests
  - **DONE WHEN:** both tests pass, and a real `serena start-mcp-server --context <file>` started in a folder without `.serena/project.yml` lists no tool from the template's excluded list, while `activate_project` on a worktree answers a worktree-only symbol
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans every editing tool and allows project switching` fails on the missing context file
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the template project.yml does not ban activate_project` fails on `activate_project` still being in the list

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin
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

- [ ] **TASK 3:** Adopt the change in bkit's own checkout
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
  - **UPDATE:** `.opencode/opencode.json`: the `serena` entry matches the new snippet
  - **UPDATE:** `.codex/config.toml`: the `serena` entry matches the new snippet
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

- [ ] **TASK 4:** Have every workflow subagent point the language server at its folder
  - **UPDATE:** `workflow-subagent-cwd` in `.bkit/instructions.md`: each of the three variants gains a separate sentence after its existing one, "Point the language server at it when it can switch projects." (capability-worded, no Serena name); the existing sentence stays whole, so the Antigravity rewrite in `.bkit/core/engine/render/hosts.ts` keeps matching; the three old lines move to `retired`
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

- [ ] **TASK 5:** Document each host as measured and re-render the mirrors
  - **UPDATE:** `.bkit/core/.bkit/templates.md`: § Serena — symbol lookup: the context file and why it replaces the host context; per-host snippet lines; Antigravity as a workspace plugin with removal of a user-level entry (`agy mcp remove serena`); trust `<repo>/.worktrees/*` in `trusted_project_path_patterns`; each opened worktree gets its own `.serena/cache/` index and a `projects:` entry; `activate_project` no longer in the keep-list; the `--context codex` line at the end of the section rewritten
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: § Language-server lookups: the context, not `excluded_tools`, keeps Serena lookup-only; the Codex, Antigravity and Cursor bullets as measured
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the Antigravity MCP-config rows name the Serena workspace plugin
  - **UPDATE:** `.agents/skills/setup-serena-mcp/SKILL.md`: one pointer line to `templates.md` § Serena (see Open Questions)
  - **UPDATE:** `docs/testing.md`: the `mcp-toolsets.test.ts`, `catalogue.test.ts` and `templates-content.test.ts` rows name the new snippet and plugin
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** no shipped doc names `--context claude-code`, `--context codex` or `--context ide` for Serena, or the user-level Antigravity file as the place to register Serena; `pnpm tsx .bkit/core/engine/cli.ts upgrade` re-renders the mirrors and leaves `.agents/plugins/bkit-serena/` in place
  - **TEST FIRST:** n/a — docs only

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 17; Architecture entries left out: 9 — read them in docs/plans/202612/1308-serena-lookups-fail-plan.md § Reuse Inventory and § Architecture & Component Changes.
