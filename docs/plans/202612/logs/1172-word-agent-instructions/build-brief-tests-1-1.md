# Brief: group 1 — Rules, clauses, prompts, workflows and docs (tests)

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

- Group 1: Rules, clauses, prompts, workflows and docs — this group
  - TASK 1: Word the **Edit tools** rule and the blocked-call line as the action to take — open
  - TASK 2: Replace **No fake subagents** with **Subagent work** and rename its id — open
  - TASK 3: Word the recovery limit as what recovery never does — open
  - TASK 4: Reword the three doc lines and refresh the installed copies for group 1 — open
- Group 2: Hook and engine text, then mirrors and gates — next
  - TASK 5: Reword the shell-edit advisory's third sentence — open
  - TASK 6: Reword the two engine comments — open
  - TASK 7: Refresh the installed copies and run the closing checks — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Word the **Edit tools** rule and the blocked-call line as the action to take
  - **CREATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: a helper that lists the agent-read markdown sources (the `bkit:start` / `bkit:end` block of `.bkit/core/.agents/rules.md`, the other `.bkit/core/.agents/*.md`, `.bkit/core/AGENTS.md`, `.bkit/core/prompts/*.md`, `.bkit/core/workflows/*.md`, `.bkit/core/.bkit/*.md`, `.bkit/core/docs/templates/*.md`), and an exemption list of `{ rel, pattern, why }` entries in the style of `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`. Each failure names `file:line`. It never reads `.bkit/instructions.md`, whose `retired` blocks keep old wording on purpose.
  - **READ:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: the model for banned patterns with per-file exemptions and reasons
  - **UPDATE:** `.bkit/core/.agents/rules.md`: line 49, the **Edit tools** sentence becomes "Change file contents with the edit and write tools, not shell commands, so pre-edit gates see every change." The `Exceptions:` sentence stays
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md`: line 73, "NEVER retry or reword a blocked call."
  - **UPDATE:** `.bkit/instructions.md`: `### edit-tools-only` (:584) text block and `retired` block, through `pnpm instructions:sync` after the dry-run report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** `.bkit/instructions.md`: the local entry at line 11357 for the blocked-call line, and the 31 prompt copies of **Edit tools** in `.bkit/core/prompts/` (`bkit-audit-generate.md:92`, `bkit-build-challenge-1.md:46`, `bkit-build-challenge-2.md:46`, `bkit-build-plan-convert.md:52`, `bkit-build-plan-current.md:41`, `bkit-build-plan-gaps-remediate.md:53`, `bkit-build-plan-tasks.md:58`, `bkit-build-plan-tests.md:52`, `bkit-build-plan-verify.md:48`, `bkit-debug-abort-handover.md:37`, `bkit-debug-failure-diagnose.md:50`, `bkit-debug-failure-remediate.md:49`, `bkit-debug-failure-reproduce.md:45`, `bkit-debug-failure-soak.md:56`, `bkit-design-generate.md:46`, `bkit-design-organise.md:40`, `bkit-design-review-1.md:48`, `bkit-design-review-2.md:44`, `bkit-design-spike.md:51`, `bkit-design-update.md:46`, `bkit-plan-generate.md:80`, `bkit-plan-update.md:64`, `bkit-ship-conflict-resolve.md:43`, `bkit-ship-deferred-sweep.md:43`, `bkit-ship-update-docs.md:42`, `bkit-utility-update-decisions.md:44`, `bkit-utility-update-deferrals.md:61`, `bkit-utility-update-documentation.md:41`, `bkit-utility-update-failures.md:61`, `bkit-utility-update-knowledge.md:44`, `bkit-utility-update-roadmap.md:62`), through `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower` only, after `git add` of the prompt edits; never `raise`
  - **UPDATE:** `docs/testing.md`: § Key test files, one row for `.bkit/core/engine/audits/repo/agent-wording.test.ts` (Unit; which surfaces it scans and which wordings it refuses)
  - **DONE WHEN:** the dry-run report shows only the expected **Edit tools** and blocked-call changes, then after `pnpm instructions:sync` every one of the 31 prompts holds the new sentence and a second report shows nothing left to change; `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; the prompts total is 79487 and `pnpm bkit:text:ceiling check` prints ok after `lower`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never say an agent gets around or past a check` fails on `.bkit/core/.agents/rules.md:49`, the 31 prompt copies and `bkit-audit-generate.md:73` still holding "get around" or "get past" (pattern `\bget(s|ting)? (around|past)\b`, case-insensitive; exempt `.bkit/core/docs/templates/bkit-audit-usability.md`, where users "get past" a blocked task)
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the Edit tools rule still keeps file edits on the edit and write tools` fails on the rules block's **Edit tools** bullet lacking "not shell commands, so pre-edit gates see every change" (it also asserts the bullet still lists its three exceptions)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Replace **No fake subagents** with **Subagent work** and rename its id
  - **UPDATE:** `.bkit/core/.agents/rules.md`: line 164 becomes "**Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself."
  - **UPDATE:** `.bkit/instructions.md`: `### no-fake-subagents` (:2165) text and `retired` blocks through `pnpm instructions:sync` (entries match bullets by position), then rename the heading to `### subagent-work` by hand
  - **UPDATE:** `.bkit/instructions.md`: `### workflow-gate-subagent` (:6721), `- tags: no-fake-subagents` becomes `- tags: subagent-work`
  - **UPDATE:** `.bkit/instructions.md`: lines 10820 and 11111, the local-line tag `[no-fake-subagents]` becomes `[subagent-work]`
  - **READ:** `.bkit/core/.agents/rules.md`: line 163 **Workflows / commands**, the neighbouring rule the new bullet must stay distinct from; if `instructions.test.ts` reports the two as too alike, add `- distinct-from: workflows-commands` to `### subagent-work`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -n no-fake-subagents -- .bkit .agents` prints nothing; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to change; `.bkit/core/engine/tools/instructions.test.ts` (which flags a tag naming no rule) and `.bkit/core/engine/tools/instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never call inline subagent work fake or not compliance` fails on `.bkit/core/.agents/rules.md:164` still holding "No fake subagents" (pattern `\bfake subagents?\b|\bnot compliance\b`, case-insensitive)
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the instructions register names no rule, clause or tag no-fake-subagents` fails on `.bkit/instructions.md:2165`, `:6724`, `:10820` and `:11111` still naming "no-fake-subagents"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Word the recovery limit as what recovery never does
  - **UPDATE:** `.bkit/core/.agents/rules.md`: line 69, last sentence of **Recovery precedence** becomes "Recovery never weakens or skips tests or gates, or grants approval."
  - **UPDATE:** `.bkit/instructions.md`: `### recovery-precedence` (:782) through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/instructions.md`: `### workflow-failure-boundary` (:3006), new text block "Recovery never weakens or skips tests or gates, or grants approval.", old text into a `retired` block, then `pnpm instructions:sync` rewrites the six workflow lines (`.bkit/core/workflows/bkit-auto.md:41`, `bkit-build.md:42`, `bkit-debug.md:42`, `bkit-design.md:41`, `bkit-plan.md:41`, `bkit-ship.md:41`)
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: regenerated through `vitest run .bkit/core/engine/render -u`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-design.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt`: regenerated by the same run
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: regenerated by the same run
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all six workflows hold the new sentence; the workflows total stays 56709 and `pnpm bkit:text:ceiling check` prints ok with no `lower` or `raise` for workflows; `.bkit/core/engine/render/trackers.test.ts`, `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never say recovery bypasses a gate` fails on `.bkit/core/.agents/rules.md:69` and the six workflow lines still saying "bypassing gates" or "bypasses a gate" (pattern `\bbypass(es|ing)? (a |the )?(pre-edit )?gates?\b`, case-insensitive)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Reword the three doc lines and refresh the installed copies for group 1
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: line 560 becomes "Agents NEVER tick a human-confirmation box. Only the owner ticks it; an agent's tick does not count as approval."
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: line 80, "A fabricated past `ts`" becomes "A hand-typed past `ts`"
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: line 45, "missing or tampered captures" becomes "missing or changed captures"
  - **UPDATE:** `.agents/rules.md`: the managed block refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, so the group's gate sees copies that match their sources
  - **UPDATE:** `.bkit/authoring.md`: refreshed by the same `upgrade` run, with `.bkit/jsonl.md`, `.bkit/workflows.md`, and the copies under `.claude/`, `.codex/`, `.cursor/`, `.opencode/` and `.agents/plugins/bkit/`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** the dry-run report shows nothing left to change after the `authoring.md` edit; `.bkit/core/engine/audits/repo/rules-sync.test.ts` passes; `.agents/rules.md`, `.bkit/authoring.md` and `.bkit/jsonl.md` hold the new wording
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `bkit docs never call an agent's action faked, fabricated or tampered` fails on `.bkit/core/.bkit/authoring.md:560`, `.bkit/core/.bkit/jsonl.md:80` and `.bkit/core/.bkit/workflows.md:45` still holding "fakes the owner", "fabricated" and "tampered" (patterns `\bfakes the owner`, `\bfabricat\w*`, `\btamper\w*`, case-insensitive; exempt `.bkit/core/.bkit/workflows.md` "tamper caveat", a security-document topic about outside parties)

<!-- bkit:task 4 end -->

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
