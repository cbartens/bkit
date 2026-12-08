# Brief: group 1 — Fix Antigravity skill rewrites, swarm protocol, and Codex overlap (tests)

Plan: Fix Antigravity skill rewrites, swarm limits, and Codex overlap Implementation Plan

## Why and what

### Context & Goals

Rendered Antigravity workflow skills (`.agents/plugins/bkit/skills/bkit-*/SKILL.md`), co-installed Codex workflow skills (`.agents/skills/bkit-*/SKILL.md`), and `.bkit/core/.agents/rules.md` leave four execution-breaking gaps on live Antigravity runs: identical dual-install skill descriptions without a redirect on Codex skills, missing 24-character `swarm` worker-name and reactive-wait guidance in `ANTIGRAVITY_SUBAGENT_PROTOCOL`, contradictory stateful `cd` instructions in subagent `Context:` lines and `bkit-ship`, and unrewritten Claude-specific retry `invoke` `@bkit-*` refs, `bkit-auto` exit wording, and `Workflows / commands` rule text. This plan updates `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, and their unit tests and rendered mirrors so Antigravity and Codex coexist cleanly and pass `bkit check`.

**Related Issues:**

- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (parent, open)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114) (closed)

---

### Narrative

When a repository has both `--codex` and `--antigravity` installed, an Antigravity session sees host-tagged skill descriptions (`(Antigravity)` vs `(Codex)`), self-heals to `.agents/plugins/bkit/skills/<name>/SKILL.md` if the Codex skill is opened first, spawns cross-model `swarm` workers within the 24-character name limit while waiting reactively before `kill`, uses stateless `cd "<dir>" && ...` prefixes across every `run_command` and subagent `Context:` line, and executes `bkit-auto` phase skills in-session without conflicting Claude tool names in `.agents/rules.md`.

### Success Criteria

- Antigravity and Codex workflow skill descriptions clearly distinguish their host (`(Antigravity)` vs `(Codex)`), and Codex's rendered `SKILL.md` opens with a one-line redirect after the managed marker instructing Antigravity sessions to read `.agents/plugins/bkit/skills/<name>/SKILL.md` instead.
- `ANTIGRAVITY_SUBAGENT_PROTOCOL` explicitly specifies using a `<= 24`-character lowercase `swarm` worker `name` (dropping the `bkit-<phase>-` prefix) and waiting reactively for the worker's board reply before calling `swarm` with `action: "kill"`.
- Rendered Antigravity skills rewrite `Switch into the working directory with` `cd "{WORKTREE_PATH}"` and `cd "{REPO_ROOT}"` sentences to stateless `run_command` guidance, and combine indented standalone `cd "{WORKTREE_PATH}" || exit 1` in `bkit-ship` with the command that follows it.
- Rendered Antigravity skills rewrite actionable retry and re-ask `invoke` `@bkit-*` references while leaving gate checklists untouched, and rewrite `bkit-auto` Step 2 and Gate 2 so Antigravity reads and executes the phase skill in-session while preserving `read_file` / `view_file` wording.
- `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` is host-neutral, `.bkit/instructions.md` stays in sync via `pnpm instructions:sync`, existing description tests move with the code, and rebuilt `dist/` plus rendered mirrors pass `bkit check`.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Rewriting tool names inside the 40 `.bkit/core/prompts/*.md` bodies | Shared across all five hosts and excluded by the issue specification | Wave 2 issue under #1116 |
| Antigravity tracker advisories, `bkit doctor` checks, and `prompts.md` session setup table | Separate surfaces outside skill rendering and rule wording | Wave 2 issue under #1116 |
| Edits to `.bkit/core/workflows/*.md`, `.bkit/core/engine/install/write.ts`, `.bkit/core/hooks/*`, `.bkit/core/engine/commands/launch.ts`, or `.github/workflows/*` | Outside this issue's render/install/rules scope | Sibling issues under #1116 |

## Where it fits

- Group 1: Fix Antigravity skill rewrites, swarm protocol, and Codex overlap — this group
  - TASK 1: Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` for `swarm` limits, worktree `cd`, retry `@bkit-*`, and `bkit-auto` — open
  - TASK 2: Differentiate Codex and Antigravity skill descriptions and add a self-healing redirect to Codex skills — open
  - TASK 3: Make `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` host-neutral and re-render mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` for `swarm` limits, worktree `cd`, retry `@bkit-*`, and `bkit-auto`
  - **READ:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: current Antigravity subagent and shell cwd protocol bullets
  - **READ:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: current Antigravity workflow skill body rewrites
  - **READ:** `.bkit/core/workflows/bkit-auto.md`: exact Step 2 `Skill` dispatch sentence and Gate 2 session-ownership checklist line (read-only)
  - **READ:** `.bkit/core/workflows/bkit-ship.md`: indented standalone `cd "{WORKTREE_PATH}" || exit 1` block at lines 208-211 (read-only)
  - **READ:** `.bkit/core/workflows/bkit-build.md`: subagent `Context:` `cd "{WORKTREE_PATH}"` lines and retry `invoke` `@bkit-*` lines (read-only)
  - **READ:** `.bkit/core/workflows/bkit-design.md`: close-step `Context:` `cd "{REPO_ROOT}"` line at line 626 (read-only)
  - **READ:** `.bkit/core/engine/commands/install/install.integration.test.ts`: lines 1325-1371 asserting `view_file` in rendered Antigravity `bkit-auto` skill (read-only)
  - **READ:** `docs/architecture.md`: § Package boundaries for `.bkit/core/engine/render/`
  - **READ:** `docs/testing.md`: § Running locally for file-scoped unit test runs
  - **UPDATE:** `ANTIGRAVITY_SUBAGENT_PROTOCOL` in `.bkit/core/engine/render/hosts.ts`: add the `<= 24`-character lowercase `swarm` worker `name` rule (drop the `bkit-<phase>-` prefix) and reactive-wait-before-`kill` guidance (end turn or `swarm_wait` until the worker posts its board reply before calling `swarm` with `action: "kill"`)
  - **UPDATE:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts`: (a) rewrite `Switch into the working directory with` `cd "(\{[A-Z_]+\})"` `, check it with` `pwd` `, and use it for every file operation that follows.` (matching both `{WORKTREE_PATH}` and `{REPO_ROOT}`) to stateless working-directory guidance (`Your working directory is` `$1` + `cd "$1" && ...` on every `run_command`); (b) combine indented standalone `^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")`m lines into `$1cd "{WORKTREE_PATH}" && $2`; (c) rewrite actionable retry and re-ask `\binvoke` `@(bkit-[a-z0-9-]+)` references to `<agentsDir>/$1.md` (`send_message` or fresh spawn) while keeping `- [ ] Subagent invoked` (`@bkit-...`) gate checklists untouched; (d) rewrite `bkit-auto` Step 2 (`then exit.`) and Gate 2 (`Orchestrator exits and the dispatched skill owns the session`) so Antigravity reads and executes `.agents/plugins/bkit/skills/<name>/SKILL.md` in-session while keeping `read_file` / `view_file` wording intact
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add unit tests asserting the 24-char `swarm` name + reactive-wait protocol and the four `applyAntigravityToolRewrites` rewrites across shipped workflows, and ensure idempotence when `applyAntigravityToolRewrites` runs twice
  - **DONE WHEN:** `applyAntigravityToolRewrites` across all six `.bkit/core/workflows/bkit-*.md` sources leaves zero `Switch into the working directory with`, zero standalone `cd "{WORKTREE_PATH}" || exit 1`, zero unrewritten retry `invoke` `@bkit-*` directives, preserves `- [ ] Subagent invoked` (`@bkit-...`) checklists and `read_file` / `view_file` in `bkit-auto` without `then exit`, documents the `<= 24`-char `swarm` worker `name` cap and reactive wait before `kill`, and passes `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `documents swarm 24-char name cap and reactive wait in ANTIGRAVITY_SUBAGENT_PROTOCOL` fails on `ANTIGRAVITY_SUBAGENT_PROTOCOL` omitting the 24-character lowercase worker name cap and reactive board-reply wait before `kill`
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites subagent worktree cd, standalone ship cd, retry @bkit-* refs, and bkit-auto in-session execution` fails on subagent `Switch into the working directory` lines (`{WORKTREE_PATH}` and `{REPO_ROOT}`), indented standalone ship `cd`, retry `invoke` `@bkit-*` lines, and `bkit-auto` exit wording remaining unrewritten

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Differentiate Codex and Antigravity skill descriptions and add a self-healing redirect to Codex skills
  - **READ:** `applyAntigravitySkill` in `.bkit/core/engine/render/hosts.ts`: Antigravity skill frontmatter and body generation
  - **READ:** `applyAntigravityWorkflowSkill` in `.bkit/core/engine/install/modules/antigravity.ts`: Antigravity workflow skill wrapper (read-only)
  - **READ:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`: Codex skill frontmatter and body generation
  - **READ:** `.bkit/providers.md`: § Codex CLI and § Antigravity co-installed skill paths (read-only)
  - **UPDATE:** `applyAntigravitySkill` in `.bkit/core/engine/render/hosts.ts`: tag `description` with ` (Antigravity)` (idempotent when already present) so dual-install skill pickers distinguish plugin skills from Codex skills
  - **UPDATE:** `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts`: tag `description` with ` (Codex)` (in both frontmatter and no-frontmatter fallback branches, idempotent when already present) and prepend a one-line host-guard note at the start of the rendered body (landing right after the `bkit:managed` marker once stamped) instructing Antigravity sessions to read `.agents/plugins/bkit/skills/${skillName}/SKILL.md` instead, without including backticked `view_file`, `spawn_agent`, or `**Subagent spawns:**`
  - **UPDATE:** `.bkit/core/engine/install/modules/antigravity.test.ts`: add the dual-host description + Codex redirect test and update the existing exact-quote assertion in `resolves tracker blocks then emits name + description frontmatter` (`line 61`) to match the `(Antigravity)` suffix
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: update the two existing exact-quote description assertions in `adds the name Codex requires and keeps the description` (`line 111`, `(Codex)`) and `adds name, keeps the description and rewrites invocations in the body` (`line 952`, `(Antigravity)`) without modifying any planned `TEST FIRST` test case
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `applyAntigravitySkill` / `applyAntigravityWorkflowSkill` emit `(Antigravity)` descriptions, `applyCodexSkill` emits `(Codex)` descriptions plus a post-marker redirect to `.agents/plugins/bkit/skills/<skillName>/SKILL.md` free of backticked `view_file`, and `pnpm bkit:test:file .bkit/core/engine/install/modules/antigravity.test.ts .bkit/core/engine/render/hosts.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/antigravity.test.ts` `tags Antigravity and Codex workflow skills distinctly and redirects Antigravity from Codex skills` fails on `applyAntigravityWorkflowSkill` and `applyCodexSkill` emitting identical untagged descriptions and `applyCodexSkill` lacking the `.agents/plugins/bkit/skills/` redirect note

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Make `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` host-neutral and re-render mirrors
  - **READ:** `§ Orchestrator Rules` in `.bkit/core/.agents/rules.md`: current `Workflows / commands` bullet under `Agent Management`
  - **READ:** `§ workflows-commands` in `.bkit/instructions.md`: tracked `Workflows / commands` rule entry and `retired` block
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Before You Save rules for editing `.bkit/core/.agents/rules.md` (read-only)
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions for `dist/` compilation and canonical mirror regeneration (read-only)
  - **READ:** `.bkit/core/engine/tools/instructions.test.ts`: shared wording and rule-copy sync checks (read-only)
  - **READ:** `.bkit/core/engine/audits/repo/rules-sync.test.ts`: managed-block byte-equality gate between `.bkit/core/.agents/rules.md` and `.agents/rules.md` (read-only)
  - **UPDATE:** `§ Orchestrator Rules` in `.bkit/core/.agents/rules.md`: reword `- **Workflows / commands:**` so it directs orchestrators to invoke subagents and skills through the host's native delegation and skill tools (such as Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, or Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on, keeping `The orchestrator provides context; the subagent executes and writes directly.`
  - **UPDATE:** `§ workflows-commands` in `.bkit/instructions.md`: move the previous Claude-specific `Workflows / commands` sentence to `retired` and sync the updated rule entry via `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` then `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/render/hosts.test.ts`: add the unit test asserting that `.bkit/core/.agents/rules.md` carries host-neutral `Workflows / commands` wording and matches `### workflows-commands` in `.bkit/instructions.md`
  - **UPDATE:** `.agents/rules.md`: re-render the managed block and all installed skill mirrors (`.agents/plugins/bkit/skills/bkit-*/SKILL.md`, `.agents/skills/bkit-*/SKILL.md`, `.bkit/version`) via `pnpm build` (`dist/`) and `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `.bkit/core/.agents/rules.md`, `.agents/rules.md`, and `.bkit/instructions.md` carry the synced host-neutral `Workflows / commands` rule, `dist/` and `.agents/plugins/bkit/skills/bkit-*/SKILL.md` plus `.agents/skills/bkit-*/SKILL.md` are rebuilt and re-rendered, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts .bkit/core/engine/install/modules/antigravity.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/commands/install/install.integration.test.ts` and `node dist/cli.js check` exit 0
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `keeps Workflows / commands rule host-neutral across rules template and instructions store` fails on `.bkit/core/.agents/rules.md` and `.bkit/instructions.md` still hardcoding Claude-only `Agent` and `skill` tool names instead of host-native subagent and skill invocation

<!-- bkit:task 3 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `applyAntigravityToolRewrites` adds 24-char `swarm` name and reactive-wait guidance, rewrites `{WORKTREE_PATH}` and `{REPO_ROOT}` subagent `cd` `Context:` lines plus `bkit-ship` standalone `cd`, rewrites retry `invoke` `@bkit-*` directives without touching checklists, and rewrites `bkit-auto` in-session execution while keeping `read_file` / `view_file` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| `applyAntigravityWorkflowSkill` and `applyCodexSkill` append distinct `(Antigravity)` and `(Codex)` description tags and prepend the Antigravity redirect guard in Codex skills | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 2 |
| Host-neutral `Workflows / commands` rule in `.bkit/core/.agents/rules.md` removes Claude-only hardcoding and stays synced with `### workflows-commands` in `.bkit/instructions.md` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |

## Deviations

publish=false
