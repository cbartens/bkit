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
  - TASK 1: Ship the lookup-only context and allow project switching — done
  - TASK 2: Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin — done
  - TASK 3: Adopt the change in bkit's own checkout — open
  - TASK 4: Have every workflow subagent point the language server at its folder — done
  - TASK 5: Document each host as measured and re-render the mirrors — done

## The work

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

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Ship the lookup-only context and allow project switching — `.bkit/templates/scripts/serena/bkit-serena.context.yml`, `.bkit/templates/.serena/project.yml`, `.bkit/core/engine/audits/templates/templates-content.test.ts`
- TASK 2 (group 1, done): Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin — `.bkit/templates/scripts/serena/bkit-serena.cursor.json`, `.bkit/templates/.agents/plugins/bkit-serena/plugin.json`, `.bkit/templates/.agents/plugins/bkit-serena/mcp_config.json`, `.bkit/templates/scripts/serena/bkit-serena.mcp.json`, `.bkit/templates/scripts/serena/bkit-serena.codex.toml`, `.bkit/templates/scripts/serena/bkit-serena.opencode.json`, `.bkit/templates/scripts/serena/bkit-serena-mcp.sh`, `.bkit/core/.bkit/templates.md`, `.bkit/core/engine/checks/tips/catalogue.ts`, `.bkit/core/engine/audits/templates/templates-content.test.ts`, `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts`, `.bkit/core/engine/checks/tips/catalogue.test.ts`, `.bkit/templates/scripts/serena/bkit-serena.antigravity.json`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Adopted context copy | `scripts/serena/bkit-serena.context.yml` | `ls scripts/serena`, `rg -n "scripts/serena" .bkit/core/engine/audits/repo` | none in the repo | NEW | (a) the dogfood test requires a byte copy of each adopted template |
| Adopted Cursor snippet copy | `scripts/serena/bkit-serena.cursor.json` | same | `scripts/serena/bkit-serena.antigravity.json` — to delete | NEW | (c) the candidate is a `Supersession Inventory` DELETE |
| Adopted plugin manifest copy | `.agents/plugins/bkit-serena/plugin.json` | `ls .agents/plugins` | `.agents/plugins/bkit/` — managed by `bkit install` | NEW | (b) same reason as the template row |
| Adopted plugin server copy | `.agents/plugins/bkit-serena/mcp_config.json` | `ls .agents/plugins` | `.agents/plugins/bkit/` | NEW | (b) same reason |
| Dogfood adoption table | `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` | `rg -n "bkit-serena" .bkit/core/engine/audits/repo` | the `ADOPTED` map and the adoption test | EXTEND | Add the new templates, rename the Cursor snippet entry |

### Architecture entries

#### [MODIFY / new / DELETE] `scripts/serena/`, `.serena/project.yml`, `.agents/plugins/bkit-serena/`, `.mcp.json`, `.cursor/mcp.json`, `.opencode/opencode.json`, `.codex/config.toml`

- **Reuse Check:** `Reuse Inventory` rows "Adopted ..." (a), (b), (c).
- Byte copies of the templates, plus the `serena` entries in the four host configs.
