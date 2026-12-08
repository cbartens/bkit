# Fix Antigravity skill rewrites, swarm limits, and Codex overlap Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan for #1119: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

Rendered Antigravity workflow skills (`.agents/plugins/bkit/skills/bkit-*/SKILL.md`), co-installed Codex workflow skills (`.agents/skills/bkit-*/SKILL.md`), and `.bkit/core/.agents/rules.md` leave four execution-breaking gaps on live Antigravity runs: identical dual-install skill descriptions without a redirect on Codex skills, missing 24-character `swarm` worker-name and reactive-wait guidance in `ANTIGRAVITY_SUBAGENT_PROTOCOL`, contradictory stateful `cd` instructions in subagent `Context:` lines and `bkit-ship`, and unrewritten Claude-specific retry `invoke` `@bkit-*` refs, `bkit-auto` exit wording, and `Workflows / commands` rule text. This plan updates `.bkit/core/engine/render/hosts.ts`, `.bkit/core/engine/install/modules/codex.ts`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, and their unit tests and rendered mirrors so Antigravity and Codex coexist cleanly and pass `bkit check`.

**Related Issues:**

- [#1119 — Fix Antigravity skill rewrites, swarm limits, and Codex overlap](https://github.com/cbartens/bkit/issues/1119) (open)
- [#1116 — Feature: Antigravity parity for hooks, skills, and CLI](https://github.com/cbartens/bkit/issues/1116) (parent, open)
- [#1114 — Antigravity plugin: native subagents, App 2.0 hooks, and shell cwd](https://github.com/cbartens/bkit/issues/1114) (closed)

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a repository has both `--codex` and `--antigravity` installed, an Antigravity session sees host-tagged skill descriptions (`(Antigravity)` vs `(Codex)`), self-heals to `.agents/plugins/bkit/skills/<name>/SKILL.md` if the Codex skill is opened first, spawns cross-model `swarm` workers within the 24-character name limit while waiting reactively before `kill`, uses stateless `cd "<dir>" && ...` prefixes across every `run_command` and subagent `Context:` line, and executes `bkit-auto` phase skills in-session without conflicting Claude tool names in `.agents/rules.md`.

### Success Criteria

- Antigravity and Codex workflow skill descriptions clearly distinguish their host (`(Antigravity)` vs `(Codex)`), and Codex's rendered `SKILL.md` opens with a one-line redirect after the managed marker instructing Antigravity sessions to read `.agents/plugins/bkit/skills/<name>/SKILL.md` instead.
- `ANTIGRAVITY_SUBAGENT_PROTOCOL` explicitly specifies using a `<= 24`-character lowercase `swarm` worker `name` (dropping the `bkit-<phase>-` prefix) and waiting reactively for the worker's board reply before calling `swarm` with `action: "kill"`.
- Rendered Antigravity skills rewrite `Switch into the working directory with` `cd "{WORKTREE_PATH}"` and `cd "{REPO_ROOT}"` sentences to stateless `run_command` guidance, and combine indented standalone `cd "{WORKTREE_PATH}" || exit 1` in `bkit-ship` with the command that follows it.
- Rendered Antigravity skills rewrite actionable retry and re-ask `invoke` `@bkit-*` references while leaving gate checklists untouched, and rewrite `bkit-auto` Step 2 and Gate 2 so Antigravity reads and executes the phase skill in-session while preserving `read_file` / `view_file` wording.
- `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` is host-neutral, `.bkit/instructions.md` stays in sync via `pnpm instructions:sync`, existing description tests move with the code, and rebuilt `dist/` plus rendered mirrors pass `bkit check`.

### Process Sketch

- **WHEN** `bkit install --codex --antigravity` renders workflow skills **→ THEN** `.agents/plugins/bkit/skills/bkit-*/SKILL.md` carries `(Antigravity)` in `description:` and `.agents/skills/bkit-*/SKILL.md` carries `(Codex)` plus a top-of-body redirect to `.agents/plugins/bkit/skills/<name>/SKILL.md`.
- **WHEN** `applyAntigravityToolRewrites` renders phase workflows and `bkit-auto` **→ THEN** `ANTIGRAVITY_SUBAGENT_PROTOCOL` states the 24-character `swarm` worker-name cap and reactive wait before `kill`, `Switch into the working directory with` `cd` (`{WORKTREE_PATH}` and `{REPO_ROOT}`) and `bkit-ship`'s standalone `cd` become stateless `cd "<dir>" && ...` instructions, retry `invoke` `@bkit-*` lines point to `.agents/plugins/bkit/agents/<name>.md`, and `bkit-auto` dispatches in-session via `read_file` / `view_file` without exiting early.
- **IF** a workflow contains a gate checklist item such as `- [ ] Subagent invoked` (`@bkit-build-plan-tasks`, no inline work) **→ THEN** `applyAntigravityToolRewrites` leaves the checklist line unchanged.

### Concrete Example

**Setup:** A repository with both `--codex` and `--antigravity` installed.

**Steps:**

1. Maintainer runs `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade` → the engine re-renders `.agents/plugins/bkit/skills/bkit-*/SKILL.md`, `.agents/skills/bkit-*/SKILL.md`, and `.agents/rules.md`.
2. An Antigravity agent inspects `bkit-build` and `bkit-auto` → plugin skills show `(Antigravity)` descriptions, stateless `cd` guidance, 24-character `swarm` worker rules, rewritten retry agent paths, and in-session `bkit-auto` execution; Codex skills show `(Codex)` descriptions and a one-line redirect for Antigravity sessions.
3. Maintainer runs `bkit check` and the unit and integration suites → drift and test checks exit 0.

**Outcome:** Antigravity sessions select and follow the plugin skills without `spawn_agent` shadowing, invalid >24-char `swarm` names, broken worktree `cd` state, or premature `bkit-auto` exits.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `--codex` is installed without `--antigravity` | Codex skills carry the `(Codex)` host suffix and the redirect note applies conditionally to Antigravity sessions; Codex execution is unchanged |
| Gate checklists such as `- [ ] Subagent invoked` (`@bkit-build-plan-tasks`, no inline work) | Checklists remain untouched; actionable `**Subagent:**` and `invoke` `@bkit-*` directives are rewritten |
| Close-step subagent prompts using `cd "{REPO_ROOT}"` (`bkit-design.md`, `bkit-plan.md`) | Placeholder regex `(\{[A-Z_]+\})` rewrites both `{WORKTREE_PATH}` and `{REPO_ROOT}` `Switch into the working directory` sentences |
| `bkit-auto` rendered for Claude, Cursor, OpenCode, and Codex | Antigravity removes `, then exit.` on the `read_file` / `view_file` dispatch while keeping `view_file` present; Codex keeps `Skill` tool with no `view_file`, `spawn_agent`, or `**Subagent spawns:**` |
| `.bkit/instructions.md` tracks `Workflows / commands` under `### workflows-commands` | `pnpm instructions:sync` updates `.bkit/instructions.md` from `.bkit/core/.agents/rules.md` with the prior wording retired so `instructions.test.ts` and `rules-sync.test.ts` stay green |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `applyAntigravityToolRewrites` adds 24-char `swarm` name and reactive-wait guidance, rewrites `{WORKTREE_PATH}` and `{REPO_ROOT}` subagent `cd` `Context:` lines plus `bkit-ship` standalone `cd`, rewrites retry `invoke` `@bkit-*` directives without touching checklists, and rewrites `bkit-auto` in-session execution while keeping `read_file` / `view_file` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| `applyAntigravityWorkflowSkill` and `applyCodexSkill` append distinct `(Antigravity)` and `(Codex)` description tags and prepend the Antigravity redirect guard in Codex skills | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 2 |
| Host-neutral `Workflows / commands` rule in `.bkit/core/.agents/rules.md` removes Claude-only hardcoding and stays synced with `### workflows-commands` in `.bkit/instructions.md` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |
| rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| deduplicates the Antigravity redirect and strips repeated CRLF blank lines in applyCodexSkill | Unit | `.bkit/core/engine/install/modules/antigravity.test.ts` | 5 |
| prefixes worktree cd onto bkit-ship workflows start block | Unit | `.bkit/core/engine/render/hosts.test.ts` | 6 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None — skill directory names and `name:` frontmatter fields remain `bkit-<workflow>` on both hosts.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

- **Assumption:** Updating `applyCodexSkill` and `applyAntigravitySkill` descriptions changes three existing exact-quote unit assertions (`antigravity.test.ts:61`, `hosts.test.ts:111`, `hosts.test.ts:952`) → Task 2 updates those three existing assertions in the same change while keeping `read_file` / `view_file` intact in `applyAntigravityToolRewrites` and keeping `view_file` out of Codex skills so `install.integration.test.ts:1325-1371` stays green.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Rename Codex or Antigravity skill directories (`bkit-codex-*` or `bkit-ag-*`):** rejected because renaming breaks `$bkit-<workflow>` / `/bkit-<workflow>` invocation parity across hosts and contradicts the issue's non-breaking naming requirement.
- **Edit `.bkit/core/workflows/*.md` directly for `cd` or `Skill` wording:** rejected because `.bkit/core/workflows/*.md` is canonical Claude source shared across all five hosts and is read-only for this change; host-specific differences belong in `.bkit/core/engine/render/hosts.ts` and `.bkit/core/engine/install/modules/codex.ts`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Rewriting tool names inside the 40 `.bkit/core/prompts/*.md` bodies | Shared across all five hosts and excluded by the issue specification | Wave 2 issue under #1116 |
| Antigravity tracker advisories, `bkit doctor` checks, and `prompts.md` session setup table | Separate surfaces outside skill rendering and rule wording | Wave 2 issue under #1116 |
| Edits to `.bkit/core/workflows/*.md`, `.bkit/core/engine/install/write.ts`, `.bkit/core/hooks/*`, `.bkit/core/engine/commands/launch.ts`, or `.github/workflows/*` | Outside this issue's render/install/rules scope | Sibling issues under #1116 |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is requested.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — host renderers and installed skill mirrors | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None |
| technology | `docs/technology.md` | yes — TypeScript engine build (`dist/`), host adaptation, mirror conventions | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None |
| security | `docs/security.md` | yes — trust boundaries for agent-read instructions and external skills | `docs/security.md` § Trust boundaries, § Untrusted Content & Prompt Injection | covered | None — no new credential, network call, or untrusted input surface |
| testing | `docs/testing.md` | yes — unit vs integration tiers and file-scoped Vitest runner | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Running locally | covered | None |
| capabilities | `docs/capabilities.md` | yes — check single-owner register before modifying install/render helpers | `docs/capabilities.md` § Register (`Managed-version marker`, `Tracker block substitution`) | covered | None — existing owners (`version-file.ts`, `trackers.ts`, `hosts.ts`, `codex.ts`) are reused |
| providers | `.bkit/providers.md` | yes — Codex and Antigravity skill paths and transform rules | `.bkit/providers.md` § Codex CLI, § Antigravity, § Subagent invocation | covered | None |
| authoring & instructions | `.bkit/authoring.md` | yes — rules for editing `.bkit/core/.agents/rules.md` and syncing `.bkit/instructions.md` | `.bkit/authoring.md` § All Agent-Read Files, § Docs, § Before You Save; `.bkit/instructions.md` § workflows-commands | covered | Sync `.bkit/instructions.md` via `pnpm instructions:sync` in Task 3 |
| skills | `.agents/skills.md` | yes — Build-phase skill activation boundaries | `.agents/skills.md` § Activation Rules | covered | None |
| data-schema | `docs/data-schema.md` | no — no database or ledger schema change | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no runtime log, metric, or trace change | none | none | None |
| deployments | `docs/deployments.md` | no — no CI workflow or release pipeline change | none | none | None |

## Data Schema Integration

None — no database or JSONL schema changes.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Antigravity `swarm` worker-name limit, reactive wait, stateless `cd`, retry `@bkit-*`, and `bkit-auto` in-session rewrites | `.bkit/core/engine/render/hosts.ts` | `git grep -n "ANTIGRAVITY_SUBAGENT_PROTOCOL\|applyAntigravityToolRewrites" -- .bkit/core/engine/`; checked `docs/capabilities.md` § Register | `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` — already own Antigravity protocol injection and workflow body rewrites | EXTEND | Extend `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` in place so every Antigravity skill transform stays in one owner function |
| Distinct host tags on Antigravity and Codex workflow skills plus Codex-to-Antigravity self-healing redirect | `.bkit/core/engine/render/hosts.ts` | `git grep -n "applyAntigravitySkill\|applyCodexSkill" -- .bkit/core/engine/`; read `stampManagedVersion` in `.bkit/core/engine/install/version-file.ts` | `applyAntigravitySkill` in `.bkit/core/engine/render/hosts.ts` and `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts` — already emit frontmatter and bodies for both hosts' `SKILL.md` files | EXTEND | Tag descriptions in `applyAntigravitySkill` and `applyCodexSkill`, and prepend the one-line redirect in `applyCodexSkill` right after frontmatter so `stampManagedVersion` places it immediately after the managed marker |
| Host-neutral `Workflows / commands` orchestrator rule and shared instruction store parity | `.bkit/core/.agents/rules.md` | `git grep -n "workflows-commands\|Workflows / commands" -- .bkit/ .agents/`; read `.bkit/core/engine/tools/instructions-sources.ts` | `- **Workflows / commands:**` in `.bkit/core/.agents/rules.md` and `### workflows-commands` in `.bkit/instructions.md` | EXTEND | Reword the canonical rule in `.bkit/core/.agents/rules.md`, retire the prior wording in `.bkit/instructions.md` via `pnpm instructions:sync`, and re-render `.agents/rules.md` via `upgrade` |
| Unit tests for Antigravity rewrites, dual-install skill differentiation, and host-neutral rule sync | `.bkit/core/engine/render/hosts.test.ts` | `git grep -n "applyAntigravityToolRewrites\|applyAntigravitySkill\|applyCodexSkill" -- .bkit/core/engine/` | `.bkit/core/engine/render/hosts.test.ts` and `.bkit/core/engine/install/modules/antigravity.test.ts` — already test `applyAntigravityToolRewrites`, `applyAntigravitySkill`, `applyAntigravityWorkflowSkill`, and `applyCodexSkill` | EXTEND | Add unit tests to `hosts.test.ts` and `antigravity.test.ts` and update the three existing exact-quote description assertions in those two files |

## Architecture & Component Changes

**Ledger rows:** None

### Render & Install Engine

#### [MODIFY] `.bkit/core/engine/render/hosts.ts`

- **Existence Check:** the file exists (`ANTIGRAVITY_SUBAGENT_PROTOCOL` at line 568, `applyAntigravityToolRewrites` at line 585, `applyAntigravitySkill` at line 692).
- Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` to require a `<= 24`-character lowercase `swarm` worker `name` (dropping the `bkit-<phase>-` prefix, since 18 of 40 bkit agent names exceed 24 chars) and waiting reactively for the worker's board reply before calling `swarm` (`action: "kill"`).
- Expand `applyAntigravityToolRewrites` to:
  1. Rewrite `Switch into the working directory with` `cd "({[A-Z_]+})"` `check it with` `pwd` sentences (matching both `{WORKTREE_PATH}` and `{REPO_ROOT}`) to stateless working-directory guidance (`Your working directory is` `<dir>`: resolve every file path against it, and prefix every `run_command` with `cd "<dir>" && ...`).
  2. Combine indented standalone `cd "{WORKTREE_PATH}" || exit 1` followed on the next line by `"{BKIT}"` (`bkit-ship.md:209-210`) into `$1cd "{WORKTREE_PATH}" && $2`.
  3. Rewrite actionable retry and re-ask `invoke` `@(bkit-[a-z0-9-]+)` directives outside `**Subagent:**` lines to `<agentsDir>/$1.md` (`send_message` or fresh spawn) while leaving `- [ ] Subagent invoked` (`@bkit-...`) gate checklists untouched.
  4. Rewrite `bkit-auto`'s `Invoke the matching phase skill with the` `Skill` `tool, then exit.` and Gate 2 `- [ ] Orchestrator exits and the dispatched skill owns the session` so Antigravity reads and follows `.agents/plugins/bkit/skills/<name>/SKILL.md` in-session while preserving `read_file` / `view_file` wording (`install.integration.test.ts:1332,1357,1370`).
- Update `applyAntigravitySkill` to suffix `description` with ` (Antigravity)` (idempotently).

#### [MODIFY] `.bkit/core/engine/install/modules/codex.ts`

- **Existence Check:** the file exists (`applyCodexSkill` at line 37).
- Update `applyCodexSkill` to suffix `description` with ` (Codex)` (both frontmatter and bare-markdown fallback branches) and prepend a one-line redirect callout at the start of the rendered body (so `stampManagedVersion` places it right after the `bkit:managed` comment) instructing Antigravity sessions to read `.agents/plugins/bkit/skills/${skillName}/SKILL.md` instead, without containing backticked `view_file`, `spawn_agent`, or `**Subagent spawns:**`.

### Rules, Instruction Store & Tests

#### [MODIFY] `.bkit/core/.agents/rules.md` and `.bkit/instructions.md`

- **Existence Check:** both files exist (`.bkit/core/.agents/rules.md` line 166; `.bkit/instructions.md` `### workflows-commands` at line 2190).
- Reword `- **Workflows / commands:**` in `.bkit/core/.agents/rules.md` so it instructs orchestrators to invoke subagents and skills with the active host's native delegation and skill mechanism rather than hardcoding Claude's `Agent` and `skill` tools, sync `.bkit/instructions.md` via `pnpm instructions:sync` (moving the old wording to `retired`), and rebuild `dist/` plus rendered mirrors (`.agents/rules.md`, `.agents/plugins/bkit/skills/bkit-*/SKILL.md`, `.agents/skills/bkit-*/SKILL.md`, `.bkit/version`).

#### [MODIFY] `.bkit/core/engine/render/hosts.test.ts` and `.bkit/core/engine/install/modules/antigravity.test.ts`

- **Existence Check:** both files exist.
- Add unit tests for the new protocol, rewrite, dual-host description/redirect, and host-neutral rule behaviours, and update the three existing exact-quote description assertions (`antigravity.test.ts:61`, `hosts.test.ts:111`, `hosts.test.ts:952`).

### Cron Jobs & Scheduled Tasks

None

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.agents/rules.md` | Make § Orchestrator Rules `Workflows / commands` host-neutral across Claude, Codex, Antigravity, Cursor, and OpenCode |
| `.bkit/instructions.md` | Sync `### workflows-commands` rule text and retire the old Claude-only wording via `pnpm instructions:sync` |
| `.agents/rules.md` | Re-render the managed block via `pnpm tsx .bkit/core/engine/cli.ts upgrade` |

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Fix Antigravity skill rewrites, swarm protocol, and Codex overlap

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` for `swarm` limits, worktree `cd`, retry `@bkit-*`, and `bkit-auto`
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

- [x] **TASK 2:** Differentiate Codex and Antigravity skill descriptions and add a self-healing redirect to Codex skills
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

- [x] **TASK 3:** Make `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` host-neutral and re-render mirrors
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

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 4 start -->

- [x] **TASK 4:** `bkit-debug` Step 2 leaves stateful `cd "{WORKTREE_PATH}"` / `verify with pwd` and bare `workflows start`, silently writing `status.jsonl` into `{REPO_ROOT}` instead of `{WORKTREE_PATH}` on Antigravity
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/hosts.ts:634` · **Round:** 1
  - **DONE WHEN:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` rewrites `bkit-debug` Step 2's stateful `cd "{WORKTREE_PATH}"` / `verify with pwd` route to fresh-shell `run_command` prefix guidance and prefixes `cd "{WORKTREE_PATH}" && ` onto `bkit-debug`'s Step 2 `Open the run inside the worktree:` `mkdir -p "{OUTBOX}" || exit 1` block (idempotently, matching `bkit-build`, `bkit-design`, and `bkit-plan`, per `.bkit/providers.md` § Antigravity and `docs/architecture.md` § Package boundaries), `dist/render/hosts.js` and `.agents/plugins/bkit/skills/bkit-debug/SKILL.md` are regenerated, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts` plus `node dist/cli.js check` exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start` fails on `applyAntigravityToolRewrites` leaving `verify with pwd` and an unprefixed `mkdir -p "{OUTBOX}" || exit 1` before `workflows start` in rendered `bkit-debug.md`

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [x] **TASK 5:** `applyCodexSkill` strips only one leading CRLF (`^\r?\n+`), duplicating the Antigravity redirect banner and leaving stray `\r\n` on CRLF inputs with multiple leading blank lines
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/modules/codex.ts:48` · **Round:** 1
  - **DONE WHEN:** Both the bare-markdown (`codex.ts:48`) and frontmatter (`codex.ts:55`) branches of `applyCodexSkill` in `.bkit/core/engine/install/modules/codex.ts` strip repeated LF and CRLF leading blank lines with `/^(?:\r?\n)+/` so CRLF inputs with multiple leading blank lines never duplicate the `> **Antigravity host:**` banner or retain leading `\r\n` (per `.bkit/providers.md` § Codex CLI and `docs/testing.md` § Where tests live), `dist/install/modules/codex.js` is rebuilt, and `pnpm bkit:test:file .bkit/core/engine/install/modules/antigravity.test.ts` exits 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/antigravity.test.ts` `deduplicates the Antigravity redirect and strips repeated CRLF blank lines in applyCodexSkill` fails on `applyCodexSkill` emitting two `> **Antigravity host:**` banners and stray `\r\n` when CRLF input has multiple leading blank lines

<!-- bkit:task 5 end -->
<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 2 findings

<!-- bkit:task 6 start -->

- [x] **TASK 6:** `bkit-ship` Step 1 sub-step 8 chains `cd "{WORKTREE_PATH}" &&` only onto `status path`, leaving `workflows start --workflow=ship --branch="{SHIP_BRANCH}"` unprefixed so mint-mode Antigravity runs exit 15 (`EXIT_WRONG_BRANCH`)
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/hosts.ts:642` · **Round:** 2
  - **DONE WHEN:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` idempotently prefixes `cd "{WORKTREE_PATH}" && ` onto `bkit-ship` Step 1 sub-step 8's `"{BKIT}" workflows start --workflow=ship` block (so `workflows start --branch="{SHIP_BRANCH}"`, `steps done`, `runtime row`, and `runtime assert` execute inside `{WORKTREE_PATH}` on Antigravity's fresh-shell `run_command`, matching `bkit-build`, `bkit-debug`, `bkit-design`, and `bkit-plan`, per `.bkit/providers.md` § Antigravity and `docs/architecture.md` § Package boundaries), `dist/render/hosts.js` and `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` are regenerated, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts` plus `node dist/cli.js check` exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `prefixes worktree cd onto bkit-ship workflows start block` fails on `applyAntigravityToolRewrites` leaving `"{BKIT}" workflows start --workflow=ship` unprefixed in rendered `bkit-ship.md`

<!-- bkit:task 6 end -->
<!-- bkit:group 3 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Unit Suites (`.bkit/core/engine/render/hosts.test.ts`, `.bkit/core/engine/install/modules/antigravity.test.ts`, `.bkit/core/engine/tools/instructions.test.ts`, `.bkit/core/engine/audits/repo/rules-sync.test.ts`):** all new and updated assertions pass.
- [ ] **Integration Suite (`.bkit/core/engine/commands/install/install.integration.test.ts`):** combined and sequential `--codex` + `--antigravity` install and `bkit check` scenarios pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Run `pnpm build && node dist/cli.js install --codex --antigravity --tracker=github` in a scratch consumer repo and inspect `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-auto/SKILL.md`, `.agents/skills/bkit-build/SKILL.md`, and `.agents/rules.md`.
