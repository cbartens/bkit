## Session Prompt — this run's, newer than everything below

/bkit-build #1119 publish=false

## Issue description — oldest

### Narrative

Rendered Antigravity workflow skills (`.agents/plugins/bkit/skills/bkit-*/SKILL.md`) and co-installed Codex skills (`.agents/skills/bkit-*/SKILL.md`) have four execution-breaking gaps on live Antigravity runs:

1. **Codex + Antigravity dual-install skill shadowing:** When both `--codex` and `--antigravity` are installed, Antigravity lists `.agents/skills/bkit-*/SKILL.md` (Codex) first with identical `name` and `description` ahead of `.agents/plugins/bkit/skills/bkit-*/SKILL.md`. An Antigravity agent loading the Codex copy receives `spawn_agent` (`fork_turns: "none"`) instructions and misses all Antigravity rewrites.
2. **Hybrid `swarm` 24-character worker-name limit:** 18 of 40 bkit agents exceed Antigravity `swarm`'s 24-character `name` cap (e.g. `bkit-build-plan-gaps-remediate` is 30 chars, `bkit-design-brainstorm-ideate-1` is 31 chars). `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts` does not warn about the 24-char cap or instruct the orchestrator to wait reactively for board replies before calling `kill`.
3. **Contradictory worktree `cd` instructions:** Every subagent `Context:` line in Antigravity skills still reads `Switch into the working directory with cd "{WORKTREE_PATH}", check it with pwd, and use it for every file operation that follows.` even though `run_command` never persists `cd`, and `bkit-ship` retains a standalone `cd "{WORKTREE_PATH}" || exit 1` block.
4. **Unrewritten Claude-isms:** Retry/re-ask `invoke \`@bkit-...\`` instructions outside `**Subagent:**` lines stay unrewritten; `bkit-auto` became `Invoke the matching phase skill with the read_file / view_file tool (...), then exit` (risking an early stop after reading the file in-session); and `.bkit/core/.agents/rules.md` § Orchestrator Rules hardcodes `Agent` and `skill` tools.

### Success Criteria

- Antigravity and Codex workflow skill descriptions clearly distinguish their host (e.g. `(Antigravity)` vs `(Codex)`), and Codex's rendered `SKILL.md` opens with a one-line redirect instructing Antigravity sessions to read `.agents/plugins/bkit/skills/<name>/SKILL.md` instead.
- `ANTIGRAVITY_SUBAGENT_PROTOCOL` explicitly specifies using a `<= 24`-character lowercase `swarm` worker `name` (dropping the `bkit-<phase>-` prefix) and waiting reactively for the worker's reply before `swarm(action: "kill")`.
- Rendered Antigravity skills rewrite `Switch into the working directory with cd "{WORKTREE_PATH}"...` to stateless `run_command` guidance and rewrite standalone `cd "{WORKTREE_PATH}" || exit 1` in `bkit-ship`.
- Rendered Antigravity skills rewrite retry/re-ask `invoke \`@bkit-*\`` references and rewrite `bkit-auto` Step 2 so it reads and executes the phase skill in-session without "then exit".
- `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` is host-neutral (synced via `pnpm instructions:sync` if tracked in `.bkit/instructions.md`), and all mirrors + `dist/` pass `bkit check`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Only `--codex` is installed (no `--antigravity`) | Codex skills still carry the `(Codex)` host tag and self-healing redirect only applies if running on Antigravity; Codex execution is unchanged |
| Gate checklists like `- [ ] Subagent invoked (\`@bkit-build-plan-tasks\`, no inline work)` | Checklists remain untouched; only actionable `**Subagent:**` and `invoke \`@bkit-*\`` directives are rewritten |
| `bkit-auto` rendered for Claude, Cursor, OpenCode, and Codex | Only Antigravity's `applyAntigravityToolRewrites` removes "then exit" on the `read_file` dispatch; other hosts keep their native `Skill`/`Task`/`skill` hand-off wording |
| `.bkit/instructions.md` carries the `Workflows / commands` rule sentence | `pnpm instructions:sync` keeps `.bkit/instructions.md`, `.bkit/core/.agents/rules.md`, and rendered mirrors in sync so `instructions.test.ts` stays green |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `applyAntigravityToolRewrites` adds 24-char `swarm` name + reactive-wait guidance, rewrites subagent `cd` `Context:`, rewrites retry `invoke \`@bkit-*\``, and fixes `bkit-auto` "then exit" | Unit | `.bkit/core/engine/render/hosts.test.ts` |
| `applyAntigravitySkill` and `applyCodexSkill` distinguish host descriptions and include the Antigravity redirect guard in Codex skills | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` |
| Host-neutral `Workflows / commands` rule stays in sync with `.bkit/instructions.md` | Unit | `.bkit/core/engine/tools/instructions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Fix Antigravity skill rewrites, swarm protocol, and Codex overlap
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` for `swarm` limits, worktree `cd`, retry `@bkit-*`, and `bkit-auto`
  - **READ:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: current Antigravity skill rewrite rules
  - **READ:** `.bkit/core/workflows/bkit-auto.md` and `.bkit/core/workflows/bkit-ship.md`: exact `Skill` dispatch and standalone `cd "{WORKTREE_PATH}"` lines
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: add the `<= 24`-char lowercase `swarm` worker `name` rule (drop `bkit-<phase>-` prefix) and reactive-wait-before-`kill` guidance
  - **UPDATE:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: (a) rewrite `Switch into the working directory with \`cd "{WORKTREE_PATH}"\`, check it with \`pwd\`, and use it for every file operation that follows.` to `Your working directory is \`{WORKTREE_PATH}\`: resolve every file path against it, and prefix every \`run_command\` with \`cd "{WORKTREE_PATH}" && ...\`.`; (b) combine standalone `cd "{WORKTREE_PATH}" || exit 1\n"{BKIT}"` lines into `cd "{WORKTREE_PATH}" && "{BKIT}"`; (c) rewrite `invoke \`@(bkit-[a-z0-9-]+)\`` on retry/re-ask lines to `.agents/plugins/bkit/agents/$1.md` (`send_message` / fresh spawn); (d) rewrite `bkit-auto`'s `Invoke the matching phase skill with the \`Skill\` tool, then exit.` and Gate 2 `Orchestrator exits and the dispatched skill owns the session` so Antigravity reads and executes `.agents/plugins/bkit/skills/<name>/SKILL.md` in-session
  - **DONE WHEN:** All rendered `.agents/plugins/bkit/skills/bkit-*/SKILL.md` files pass unit assertions with zero leftover `Switch into the working directory with cd`, zero unrewritten `invoke \`@bkit-*\``, valid `bkit-auto` in-session dispatch, and explicit 24-char `swarm` name guidance
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL` fails on missing 24-char and reactive-wait wording
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution` fails on those four patterns staying unrewritten
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Differentiate Codex and Antigravity skill descriptions and add a self-healing redirect to Codex skills
  - **READ:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts` and `applyAntigravitySkill` in `.bkit/core/engine/render/hosts.ts`: skill frontmatter and body generation
  - **UPDATE:** `applyAntigravitySkill` in `.bkit/core/engine/render/hosts.ts`: tag description with `(Antigravity)` so dual-install pickers distinguish plugin skills from Codex skills
  - **UPDATE:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`: tag description with `(Codex)` and prepend a one-line host-guard note after the managed marker instructing Antigravity sessions to read `.agents/plugins/bkit/skills/<skillName>/SKILL.md` instead
  - **DEPENDS ON:** 1
  - **DONE WHEN:** Dual-installed Codex and Antigravity skills carry distinct host-tagged descriptions and Codex skills redirect Antigravity sessions to the plugin skill path
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/antigravity.test.ts` `tags Antigravity and Codex workflow skills distinctly and redirects Antigravity from Codex skills` fails on identical descriptions and missing redirect note
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Make `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` host-neutral and re-render mirrors
  - **READ:** `.bkit/core/.agents/rules.md` (`Workflows / commands` rule) and run `pnpm instructions:show --file rules.md`: check shared wording sync
  - **UPDATE:** `.bkit/core/.agents/rules.md` (and `.bkit/instructions.md` if shared): reword `Workflows / commands` so it names the host's native subagent and skill invocation mechanism (e.g. Claude `Agent`/`Skill`, Codex `spawn_agent`, Antigravity `invoke_subagent`/`swarm` and plugin `SKILL.md`) instead of hardcoding Claude's `Agent` and `skill` tools
  - **UPDATE:** `dist/` and rendered mirrors via `pnpm build && pnpm instructions:sync && pnpm bkit upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `instructions.test.ts`, `hosts.test.ts`, `antigravity.test.ts`, and `bkit check` all pass, and `.agents/rules.md` no longer contradicts Antigravity skills
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `shared wording stays in sync after host-neutral Workflows / commands rule update` fails on drift if `.bkit/instructions.md` and `.bkit/core/.agents/rules.md` disagree
<!-- bkit:task 3 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Assumption:** Updating `applyCodexSkill` / `applyAntigravitySkill` descriptions may require updating snapshot assertions in `.bkit/core/engine/render/` or `install/modules/` tests — sweep affected tests in the same change (`Tests move with code`).

### Breaking Changes & Naming

- None. Skill directory names and `name:` frontmatter fields remain `bkit-<workflow>` on both hosts.

### Out of Scope

- Rewriting tool names inside the 40 `.bkit/core/prompts/*.md` bodies (shared across all 5 hosts; documented in Wave 2 issue).
- Antigravity tracker advisories, `bkit doctor` checks, and `prompts.md` session setup table (handled in Wave 2 issue).

### References

- Parent feature: [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114)
- `.bkit/core/engine/render/hosts.ts`
- `.bkit/core/engine/install/modules/codex.ts`
- `.bkit/core/.agents/rules.md`
