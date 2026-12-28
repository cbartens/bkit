# Brief: group 2 — Challenge round 1 findings (tests)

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

- A branch-only symbol resolves from the workflow worktree. Use Serena only when per-chat isolation is verified and switching is available. Otherwise use text search rooted at that worktree and verify the result on each affected host.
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
| `agy mcp remove serena` | Exempt as a machine-local owner step | The Task 5 docs give the steps |

### Sensitive-file changes

**Sensitive-file changes:** None

## Where it fits

- Group 1: Make Serena lookup-only by context, wire it on every host and document it — done
  - TASK 1: Ship the lookup-only context and allow project switching — done
  - TASK 2: Point every host and the setup tip at the context, and ship Antigravity's Serena as a workspace plugin — done
  - TASK 3: Adopt the change in bkit's own checkout — done
  - TASK 4: Have every workflow subagent point the language server at its folder — done
  - TASK 5: Document each host as measured and re-render the mirrors — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: A branch's `.serena/project.yml` runs a shell command outside every guard when a workflow subagent points Serena at its worktree — open
  - TASK 7: A subagent switches Serena into a worktree whose branch still bans `activate_project`, and the chat is locked there: every later switch is refused, so lookups for the main checkout and other worktrees answer from that branch — open
  - TASK 8: After `/bkit-build`, `/bkit-debug` or `/bkit-ship` ends, the chat's Serena is still on the worktree: later lookups in that chat answer from the feature branch without any sign, and fail once ship deletes the worktree — open
  - TASK 9: Two runs in one Cursor or OpenCode window (or one Antigravity workspace) share one Serena, so each run's worktree switch silently moves the other run's lookups onto the wrong branch — open
  - TASK 10: Every agent can now call Serena's `get_current_config`, which lists every project registered on the machine, so consumer repo names reach the transcript and then tracked logs — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A branch's `.serena/project.yml` runs a shell command outside every guard when a workflow subagent points Serena at its worktree
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/.bkit/templates.md:624` · **Round:** 1
  - **DONE WHEN:** Leave workflow worktrees untrusted in the setup instructions. Explain beside the trust step that a trusted project can run `activation_command` and a binary selected by `ls_path`. Explain that untrusted worktrees use bundled defaults and ignore the exact TypeScript version setting. Leave personal settings unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup leaves workflow worktrees untrusted and explains command execution` fails on setup directing users to trust every worktree or omitting the command warning

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A subagent switches Serena into a worktree whose branch still bans `activate_project`, and the chat is locked there: every later switch is refused, so lookups for the main checkout and other worktrees answer from that branch
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/instructions.md:7154` · **Round:** 1
  - **DONE WHEN:** Before switching, the engine checks the target worktree’s `.serena/project.yml`. If it excludes `activate_project`, skip the switch, explain why and use text search rooted at that worktree. Verify that the current project stays unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `the engine skips a target that excludes activate_project and explains the worktree search fallback` fails on a switch into a target that disables switching or a missing explanation and fallback

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** After `/bkit-build`, `/bkit-debug` or `/bkit-ship` ends, the chat's Serena is still on the worktree: later lookups in that chat answer from the feature branch without any sign, and fail once ship deletes the worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:932` · **Round:** 1
  - **DONE WHEN:** `bkit-build`, `bkit-debug` and `bkit-ship` each point the language server back at `{REPO_ROOT}` in their closing step (ship: before the flush removes the worktree), so a chat that ran a workflow answers lookups from the main checkout afterwards.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow that points the language server at the worktree points it back at the repo root before it ends` fails on `bkit-build.md`, `bkit-debug.md` and `bkit-ship.md` ending with the server on `{WORKTREE_PATH}`

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Two runs in one Cursor or OpenCode window (or one Antigravity workspace) share one Serena, so each run's worktree switch silently moves the other run's lookups onto the wrong branch
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/templates/scripts/serena/bkit-serena.context.yml:48` · **Round:** 1
  - **DONE WHEN:** Measure Cursor, OpenCode Desktop and Antigravity first using two chats in the same window or workspace. Record the observed isolation on each host. Allow switching only on hosts with verified per-chat Serena instances. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on each affected host. Check that each chat finds its own branch-only symbol and misses the other branch’s symbol.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `workflows switch only with verified per-chat isolation and otherwise search the target worktree` fails on a switch on an unverified or shared host or a fallback that searches the main checkout
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` fails on a minimal GUI PATH missing Node or npm, a relative project or context, or a shared host with activation enabled
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin` fails on a plugin missing the lookup-only launcher or interfering with global registration
    - `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command` fails on Cursor bypassing the shared launcher or allowing a cross-worktree switch

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** Every agent can now call Serena's `get_current_config`, which lists every project registered on the machine, so consumer repo names reach the transcript and then tracked logs
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.context.yml:15` · **Round:** 1
  - **DONE WHEN:** `get_current_config` is in `excluded_tools` of `.bkit/templates/scripts/serena/bkit-serena.context.yml` and of its byte copy `scripts/serena/bkit-serena.context.yml`, so no host offers it.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the shipped Serena context bans get_current_config` fails on `get_current_config` missing from the context's `excluded_tools` while `single_project` is false

<!-- bkit:task 10 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The shipped context bans every tool the template `.serena/project.yml` bans, except `activate_project`, and sets `single_project: false` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The template `.serena/project.yml` no longer bans `activate_project` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Each host snippet passes the shipped context, and the `/bin/bash -c` lookups hand the stub `serena` the repo-root context path when started in a subfolder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| The Antigravity workspace plugin template round-trips through `listMcpServers` / `missingMcpHosts` with no user-global entry | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 2 |
| Serena setup leaves workflow worktrees untrusted and explains command execution | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 6 |
| the engine skips a target that excludes activate_project and explains the worktree search fallback | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 7 |
| every workflow that points the language server at the worktree points it back at the repo root before it ends | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 8 |
| workflows switch only with verified per-chat isolation and otherwise search the target worktree | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 9 |
| ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| Antigravity Serena ships as a workspace plugin | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 9 |
| live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command | Unit | `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` | 9 |
| the shipped Serena context bans get_current_config | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |

### Planned tests that already exist

- TASK 9 `.bkit/core/engine/audits/templates/templates-content.test.ts` `ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary` — exists at `.bkit/core/engine/audits/templates/templates-content.test.ts:1038`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 9 `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `Antigravity Serena ships as a workspace plugin` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 9 `.bkit/core/engine/audits/templates/mcp-toolsets.test.ts` `live .cursor/mcp.json mcpServers.serena matches the bkit-serena.cursor.json fallback command` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists

## Deviations

1B-a, 2B-a, 3B-b. Measure each host first. Where switching is unavailable or isolation is unverified, use text search in the correct worktree and verify that fallback on each affected host.
