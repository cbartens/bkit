# Brief: group 4 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 6: A branch's `.serena/project.yml` runs a shell command outside every guard when a workflow subagent points Serena at its worktree — done
  - TASK 7: A subagent switches Serena into a worktree whose branch still bans `activate_project`, and the chat is locked there: every later switch is refused, so lookups for the main checkout and other worktrees answer from that branch — done
  - TASK 8: After `/bkit-build`, `/bkit-debug` or `/bkit-ship` ends, the chat's Serena is still on the worktree: later lookups in that chat answer from the feature branch without any sign, and fail once ship deletes the worktree — done
  - TASK 9: Two runs in one Cursor or OpenCode window (or one Antigravity workspace) share one Serena, so each run's worktree switch silently moves the other run's lookups onto the wrong branch — gaps carried by TASK 11 — done
  - TASK 10: Every agent can now call Serena's `get_current_config`, which lists every project registered on the machine, so consumer repo names reach the transcript and then tracked logs — done
- Group 3: Verify the Antigravity workspace alias — done
  - TASK 11: Check the exact workspace server name and preserve every other launch byte — done
- Group 4: Challenge round 2 findings — this group
  - TASK 12: A checkout's `.serena/project.yml` or `.serena/project.local.yml` overrides `bkit-serena.locked.context.yml` via `single_project: true`, re-exposing editing, shell, project-switching and `get_current_config` tools on Cursor, OpenCode and Antigravity — open
  - TASK 13: An untrusted `.serena/project.yml` overrides `bkit-serena.locked.context.yml` and exposes `execute_shell_command` and file-editing tools auto-approved outside GateGuard — open
  - TASK 14: Antigravity setup instructions tell users to keep an unrestricted global `serena` active alongside `serena_ws`, leaving 11 editing tools and `get_current_config` bypassing GateGuard across Antigravity chats and subagents — open
  - TASK 15: `serenaWorktreeCheck` approves worktree `.serena/project.yml` files carrying `activation_command` or `ls_base_cmd` / `ls_path`, running arbitrary branch commands outside GateGuard when `~/.serena/serena_config.yml` inherits Serena's `**` default or a parent `/**` trust glob — open
  - TASK 16: After an Owner Stop or automatic Stop handover (or debug CI-run Stop), `/bkit-build`, `/bkit-debug` and `/bkit-ship` exit without restoring `{REPO_ROOT}` on Serena, leaving the parent chat stuck on `{WORKTREE_PATH}` — open
- Group 5: Challenge round 2 findings — next
  - TASK 17: Adopting the documented Antigravity workspace alias `serena_ws` causes `bkit tips` to falsely fire the `serena` setup tip on every run whenever no global `serena` exists, telling the agent to overwrite `.agents/plugins/bkit-serena/` — open
  - TASK 18: `bkit-serena-mcp.sh` aborts with exit 127 on non-TypeScript repos lacking `node`/`npm` in three hardcoded dirs and crashes under `set -u` when `HOME` is unset — open
  - TASK 19: `bkit worktrees serena-check` approves arbitrary directories outside the repository and accepts non-empty `initial_prompt`, enabling out-of-workspace switching and unfenced branch prompt injection into the parent orchestrator — open
  - TASK 20: A failed `activate_project` call dumps every registered project name on the machine, and workflow restoration directs the chat to report the failure verbatim, leaking consumer repo names into tracked logs — open

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A checkout's `.serena/project.yml` or `.serena/project.local.yml` overrides `bkit-serena.locked.context.yml` via `single_project: true`, re-exposing editing, shell, project-switching and `get_current_config` tools on Cursor, OpenCode and Antigravity
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` and its copy `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` while keeping `activate_project` and `get_current_config` in `excluded_tools`, `.bkit/core/.bkit/templates.md:661` matches, and the takeover update to `.bkit/core/engine/audits/templates/templates-content.test.ts:1168` verifies `single_project: false` with `activate_project` excluded so `.serena/project.yml` cannot override the locked context.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the locked Serena context sets single_project false so project.yml cannot override its excluded tools` fails on `bkit-serena.locked.context.yml` setting `single_project: true`

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** An untrusted `.serena/project.yml` overrides `bkit-serena.locked.context.yml` and exposes `execute_shell_command` and file-editing tools auto-approved outside GateGuard
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml:47` · **Round:** 2
  - **DONE WHEN:** `.bkit/templates/scripts/serena/bkit-serena.locked.context.yml` and `scripts/serena/bkit-serena.locked.context.yml` set `single_project: false` while keeping `activate_project` and `get_current_config` in `excluded_tools` (taking over the `single_project` expectation in `.bkit/core/engine/audits/templates/templates-content.test.ts` and updating the matching sentence in `.bkit/core/.bkit/templates.md:661`), and `.bkit/templates/scripts/serena/bkit-serena-mcp.sh` (plus `scripts/serena/bkit-serena-mcp.sh`) refuses to start Serena when `$root/.serena/project.yml` or `$root/.serena/project.local.yml` sets non-empty `fixed_tools`, `included_optional_tools`, `default_modes`, non-`no-memories` `added_modes`, or `language_backend: JetBrains`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools` fails on `bkit-serena.locked.context.yml` setting `single_project: true` and `bkit-serena-mcp.sh` launching Serena when `.serena/project.yml` sets `fixed_tools`, `included_optional_tools`, custom `added_modes` or `language_backend: JetBrains`

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** Antigravity setup instructions tell users to keep an unrestricted global `serena` active alongside `serena_ws`, leaving 11 editing tools and `get_current_config` bypassing GateGuard across Antigravity chats and subagents
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/templates.md:634` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/.bkit/templates.md` § Serena (and its rendered `.bkit/templates.md` mirror) warns that a user-level global `serena` registered with `--context ide` opens without a project and exposes editing tools and `get_current_config` outside GateGuard across Antigravity chats and subagents, directs users to remove it with `agy mcp remove serena` (or, if kept for non-bkit workspaces under a `serena_ws` workspace key, to lock that global entry to a lookup-only context), and drops the blanket "Keep global registrations unchanged" instruction; `.bkit/templates/.serena/project.yml` and `.serena/project.yml` also include `get_current_config` in `excluded_tools`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena` fails on `.bkit/core/.bkit/templates.md` instructing users to leave an existing global `serena` in place unchanged without warning about `--context ide` edits or naming `agy mcp remove serena`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `template and repo project.yml exclude get_current_config` fails on `get_current_config` missing from `excluded_tools` in `.bkit/templates/.serena/project.yml` and `.serena/project.yml`

<!-- bkit:task 14 end -->

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** `serenaWorktreeCheck` approves worktree `.serena/project.yml` files carrying `activation_command` or `ls_base_cmd` / `ls_path`, running arbitrary branch commands outside GateGuard when `~/.serena/serena_config.yml` inherits Serena's `**` default or a parent `/**` trust glob
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:99` · **Round:** 2
  - **DONE WHEN:** Under owner decision `1B-a` (`build-decision-1-3.md`), `serenaWorktreeCheck` in `.bkit/core/engine/commands/workflow/worktrees.ts` (and built `dist/commands/workflow/worktrees.js`) returns `canSwitch: false` whenever the target `.serena/project.yml` defines a non-empty `activation_command` or any `ls_specific_settings` command-execution key (`ls_path`, `ls_base_cmd`, `ls_args`, `ls_extra_args`) while continuing to allow benign settings such as `typescript_version` and indexing waits; and `.bkit/core/.bkit/templates.md:625` (plus `.bkit/templates.md`) warns explicitly to remove `["**"]` (Serena's upgrade default) and any `/**` glob over the repo or parent folder from `~/.serena/serena_config.yml` (listing only exact checkout paths) and names `ls_base_cmd` alongside `ls_path`.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd` fails on `serenaWorktreeCheck` returning `canSwitch: true` for a `.serena/project.yml` with a non-empty `activation_command`, `ls_path`, `ls_base_cmd`, `ls_args` or `ls_extra_args`
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `Serena setup warns about wildcard trust defaults and ls_base_cmd` fails on `.bkit/core/.bkit/templates.md` omitting the `**` / `/**` trust-pattern warning and `ls_base_cmd`

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** After an Owner Stop or automatic Stop handover (or debug CI-run Stop), `/bkit-build`, `/bkit-debug` and `/bkit-ship` exit without restoring `{REPO_ROOT}` on Serena, leaving the parent chat stuck on `{WORKTREE_PATH}`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:379` · **Round:** 2
  - **DONE WHEN:** `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 each invoke `**If** this chat switched projects → **Restore `{REPO_ROOT}`**.` before handing over or releasing the lock (with host mirrors re-rendered), and `language-server-switch.test.ts` verifies restoration on every close, failure, handover and early-exit stop.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` `every workflow handover and stop exit after switching restores the language server to the repo root` fails on `bkit-build.md` Decision Pause step 7, `bkit-debug.md` Loop Question step 5 and Step 2 sub-step 4 Stop, and `bkit-ship.md` Merge Question step 3 omitting the `{REPO_ROOT}` restoration clause

<!-- bkit:task 16 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The shipped context bans every tool the template `.serena/project.yml` bans, except `activate_project`, and sets `single_project: false` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| The template `.serena/project.yml` no longer bans `activate_project` | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 1 |
| Each host snippet passes the shipped context, and the `/bin/bash -c` lookups hand the stub `serena` the repo-root context path when started in a subfolder | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 2 |
| Serena setup leaves workflow worktrees untrusted and explains command execution | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 6 |
| the engine skips a target that excludes activate_project and explains the worktree search fallback | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 7 |
| every workflow that points the language server at the worktree points it back at the repo root before it ends | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 8 |
| workflows switch only with verified per-chat isolation and otherwise search the target worktree | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 9 |
| ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 9 |
| the shipped Serena context bans get_current_config | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 10 |
| the locked Serena context sets single_project false so project.yml cannot override its excluded tools | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 12 |
| bkit-serena.locked.context.yml and bkit-serena-mcp.sh prevent project.yml from re-enabling editing or shell tools | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 13 |
| Antigravity Serena setup warns against keeping an unrestricted global serena and names agy mcp remove serena | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 14 |
| template and repo project.yml exclude get_current_config | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 14 |
| serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 15 |
| Serena setup warns about wildcard trust defaults and ls_base_cmd | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 15 |
| every workflow handover and stop exit after switching restores the language server to the repo root | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 16 |
| bkit-serena-mcp.sh starts Serena for a non-TypeScript project without node or npm and tolerates unset HOME | Unit | `.bkit/core/engine/audits/templates/templates-content.test.ts` | 18 |
| serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 19 |
| workflow restoration and switch context forbid quoting registered project names on activation failure | Unit | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | 20 |
