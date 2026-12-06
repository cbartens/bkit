# Brief: group 2 — Hook and engine text, then mirrors and gates (tests)

Plan: Word Agent Instructions as the Action to Take Implementation Plan

## Why and what

### Context & Goals

An agent that reads bkit's rules, prompts, workflows, docs, hook messages and engine text is told what to do, not described as someone who cheats, fakes work or gets around a check. Every rule keeps its meaning and strength; only the wording changes (finding A4 of #1012, owner decision of 2026-12-06 on #1172). The new test `.bkit/core/engine/audits/repo/agent-wording.test.ts` keeps the old wordings from coming back.

**Related Issues:**

- #1172 — Word agent instructions as the action to take — https://github.com/cbartens/bkit/issues/1172
- #1012 — Project goals audit (finding A4) — https://github.com/cbartens/bkit/issues/1012
- #1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo (sibling, changes when the shell-edit advisory fires) — https://github.com/cbartens/bkit/issues/1173
- #1169 — Cut hardening that only stops deliberate bypass (related) — https://github.com/cbartens/bkit/issues/1169

---

## Where it fits

- Group 1: Rules, clauses, prompts, workflows and docs — done
  - TASK 1: Word the **Edit tools** rule and the blocked-call line as the action to take — done
  - TASK 2: Replace **No fake subagents** with **Subagent work** and rename its id — done
  - TASK 3: Word the recovery limit as what recovery never does — done
  - TASK 4: Reword the three doc lines and refresh the installed copies for group 1 — done
- Group 2: Hook and engine text, then mirrors and gates — this group
  - TASK 5: Reword the shell-edit advisory's third sentence — open
  - TASK 6: Reword the two engine comments — open
  - TASK 7: Refresh the installed copies and run the closing checks — open

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Reword the shell-edit advisory's third sentence
  - **UPDATE:** `shellEditAdvisory` in `.bkit/core/hooks/guardrails-shell.js`: line 447, the sentence only, becomes "Pre-edit gates see only the edit and write tools, so none of them checked this command."; when the advisory fires and its other lines stay as they are (#1173 owns when it fires)
  - **UPDATE:** `.bkit/instructions.md`: `### guardrails-shell-edit` (:9467), third paragraph of its text block (:9480), by hand, because `pnpm instructions:sync` does not copy hook text
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: a helper that lists the hook and engine sources (`.bkit/core/hooks/*.js`, `HOOK_SOURCES` from `.bkit/core/engine/tools/instructions-sources.ts`, and `.bkit/core/engine/**/*.ts` without `*.test.ts`, `__fixtures__` and `__snapshots__`)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `guardrails-cursor.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `hook and engine sources never say an agent gets around or past a check` fails on `.bkit/core/hooks/guardrails-shell.js:447` still holding "gets past every one of them" (pattern as in Task 1; exempt `.bkit/core/engine/install/cloud-env.ts`, where a Codex network setting "gets past" a host)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Reword the two engine comments
  - **UPDATE:** `resolveInvocation` in `.bkit/core/engine/commands/lib.ts`: its doc comment at line 767, "forged" becomes "malformed"
  - **UPDATE:** `detectOpencodeProvider` in `.bkit/core/engine/commands/install/install.ts`: its doc comment at line 149, "smuggle" becomes "send"
  - **UPDATE:** `dist/commands/lib.js`: rebuilt through `pnpm build && git add dist/`, with `dist/commands/install/install.js`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `pnpm bkit:check:dist` passes; no code or exit code changes in either file
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `engine sources never call a refused input forged or smuggled` fails on `.bkit/core/engine/commands/lib.ts:767` and `.bkit/core/engine/commands/install/install.ts:149` still holding "forged" and "smuggle" (patterns `\bforged\b`, `\bsmuggl\w*`, case-insensitive; exempt `.bkit/core/engine/commands/workflow/context.ts` and `.bkit/core/engine/commands/workflow/summary.ts`, whose untrusted-content fence text is about injected input)

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Refresh the installed copies and run the closing checks
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: the rendered guardrails hook refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with the other hosts' `bkit-guardrails` files and the remaining installed copies
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to change; `pnpm bkit:text:ceiling check` prints ok and `raise` was never run; every test in `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `rules-sync.test.ts` and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies in this checkout carry none of the swept phrases` fails on `.agents/plugins/bkit/hooks/bkit-guardrails.cjs:2511` still holding "gets past every one of them" (it scans `.agents/rules.md` up to `<!-- bkit:end -->`, `.agents/plugins/bkit/`, `.claude/agents/`, `.claude/commands/`, `.claude/hooks/`, `.codex/agents/`, `.codex/hooks/`, `.cursor/agents/`, `.cursor/hooks/`, `.opencode/agents/`, `.opencode/commands/`, `.opencode/plugin/`, `.bkit/authoring.md`, `.bkit/jsonl.md` and `.bkit/workflows.md` for the exact old phrases in the sweep table)

<!-- bkit:task 7 end -->

### Earlier tasks this group depends on

- TASK 4 (group 1, done): Reword the three doc lines and refresh the installed copies for group 1 — `.bkit/core/.bkit/authoring.md`, `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/workflows.md`, `.agents/rules.md`, `.bkit/authoring.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Markdown sources never say an agent gets around or past a check | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 1 |
| The **Edit tools** rule still keeps file edits on the edit and write tools | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 1 |
| Markdown sources never call inline subagent work fake or not compliance | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 2 |
| The instructions register names no rule, clause or tag `no-fake-subagents` | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 2 |
| Markdown sources never say recovery bypasses a gate | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 3 |
| bkit docs never call an agent's action faked, fabricated or tampered | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 4 |
| Hook and engine sources never say an agent gets around or past a check | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 5 |
| Engine sources never call a refused input forged or smuggled | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 6 |
| Installed copies in this checkout carry none of the swept phrases | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | 7 |
