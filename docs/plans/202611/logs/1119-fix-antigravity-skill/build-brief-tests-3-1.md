# Brief: group 3 — Challenge round 2 findings (tests)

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

- Group 1: Fix Antigravity skill rewrites, swarm protocol, and Codex overlap — done
  - TASK 1: Expand `ANTIGRAVITY_SUBAGENT_PROTOCOL` and `applyAntigravityToolRewrites` for `swarm` limits, worktree `cd`, retry `@bkit-*`, and `bkit-auto` — done
  - TASK 2: Differentiate Codex and Antigravity skill descriptions and add a self-healing redirect to Codex skills — done
  - TASK 3: Make `.bkit/core/.agents/rules.md` § Orchestrator Rules `Workflows / commands` host-neutral and re-render mirrors — done
- Group 2: Challenge round 1 findings — done
  - TASK 4: `bkit-debug` Step 2 leaves stateful `cd "{WORKTREE_PATH}"` / `verify with pwd` and bare `workflows start`, silently writing `status.jsonl` into `{REPO_ROOT}` instead of `{WORKTREE_PATH}` on Antigravity — done
  - TASK 5: `applyCodexSkill` strips only one leading CRLF (`^\r?\n+`), duplicating the Antigravity redirect banner and leaving stray `\r\n` on CRLF inputs with multiple leading blank lines — done
- Group 3: Challenge round 2 findings — this group
  - TASK 6: `bkit-ship` Step 1 sub-step 8 chains `cd "{WORKTREE_PATH}" &&` only onto `status path`, leaving `workflows start --workflow=ship --branch="{SHIP_BRANCH}"` unprefixed so mint-mode Antigravity runs exit 15 (`EXIT_WRONG_BRANCH`) — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `bkit-ship` Step 1 sub-step 8 chains `cd "{WORKTREE_PATH}" &&` only onto `status path`, leaving `workflows start --workflow=ship --branch="{SHIP_BRANCH}"` unprefixed so mint-mode Antigravity runs exit 15 (`EXIT_WRONG_BRANCH`)
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/render/hosts.ts:642` · **Round:** 2
  - **DONE WHEN:** `applyAntigravityToolRewrites` in `.bkit/core/engine/render/hosts.ts` idempotently prefixes `cd "{WORKTREE_PATH}" && ` onto `bkit-ship` Step 1 sub-step 8's `"{BKIT}" workflows start --workflow=ship` block (so `workflows start --branch="{SHIP_BRANCH}"`, `steps done`, `runtime row`, and `runtime assert` execute inside `{WORKTREE_PATH}` on Antigravity's fresh-shell `run_command`, matching `bkit-build`, `bkit-debug`, `bkit-design`, and `bkit-plan`, per `.bkit/providers.md` § Antigravity and `docs/architecture.md` § Package boundaries), `dist/render/hosts.js` and `.agents/plugins/bkit/skills/bkit-ship/SKILL.md` are regenerated, and `pnpm bkit:test:file .bkit/core/engine/render/hosts.test.ts` plus `node dist/cli.js check` exit 0.
  - **TEST FIRST:**
    - `.bkit/core/engine/render/hosts.test.ts` `prefixes worktree cd onto bkit-ship workflows start block` fails on `applyAntigravityToolRewrites` leaving `"{BKIT}" workflows start --workflow=ship` unprefixed in rendered `bkit-ship.md`
<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `applyAntigravityToolRewrites` adds 24-char `swarm` name and reactive-wait guidance, rewrites `{WORKTREE_PATH}` and `{REPO_ROOT}` subagent `cd` `Context:` lines plus `bkit-ship` standalone `cd`, rewrites retry `invoke` `@bkit-*` directives without touching checklists, and rewrites `bkit-auto` in-session execution while keeping `read_file` / `view_file` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 1 |
| Host-neutral `Workflows / commands` rule in `.bkit/core/.agents/rules.md` removes Claude-only hardcoding and stays synced with `### workflows-commands` in `.bkit/instructions.md` | Unit | `.bkit/core/engine/render/hosts.test.ts` | 3 |
| rewrites bkit-debug Step 2 stateful cd and prefixes worktree cd on workflows start | Unit | `.bkit/core/engine/render/hosts.test.ts` | 4 |
| prefixes worktree cd onto bkit-ship workflows start block | Unit | `.bkit/core/engine/render/hosts.test.ts` | 6 |

## Deviations

publish=false
