# Word Agent Instructions as the Action to Take Implementation Plan

## Context & Goals

An agent that reads bkit's rules, prompts, workflows, docs, hook messages and engine text is told what to do, not described as someone who cheats, fakes work or gets around a check. Every rule keeps its meaning and strength; only the wording changes (finding A4 of #1012, owner decision of 2026-12-06 on #1172). The new test `.bkit/core/engine/audits/repo/agent-wording.test.ts` keeps the old wordings from coming back.

**Related Issues:**

- #1172 — Word agent instructions as the action to take — https://github.com/cbartens/bkit/issues/1172
- #1012 — Project goals audit (finding A4) — https://github.com/cbartens/bkit/issues/1012
- #1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo (sibling, changes when the shell-edit advisory fires) — https://github.com/cbartens/bkit/issues/1173
- #1169 — Cut hardening that only stops deliberate bypass (related) — https://github.com/cbartens/bkit/issues/1169

---

## Acceptance Scenario

### Derived Test Matrix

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

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — source-to-mirror layout | `docs/architecture.md` § File placement, § Install Lifecycle | covered | None |
| technology | `docs/technology.md` | yes — TypeScript and vitest conventions for the new test | `docs/technology.md` § Stack, § Conventions | covered | None |
| security | `docs/security.md` | yes — the shell-edit advisory and untrusted-content fence stay | `docs/security.md` § Shell-Edit Inspection (GateGuard hooks), § Untrusted Content & Prompt Injection | covered | None |
| testing | `docs/testing.md` | yes — new unit test file | `docs/testing.md` § Unit, § Test first, § Key test files | covered | Task 1 adds a Key test files row |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None |
| design | `docs/design.md` | no — no UI | none | none | None |
| observability | `docs/observability.md` | no — no logging change | none | none | None |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Rule and clause wording | `.bkit/core/.agents/rules.md` | `rg -l "get around pre-edit gates" .bkit/core`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` report | `.bkit/instructions.md` entries and `instructions:sync` carry shared wording to prompts and workflows | EXTEND | Reword the bullets in place; `instructions:sync` fans them out |
| Shell-edit advisory sentence | `.bkit/core/hooks/guardrails-shell.js` | `rg -n "gets past every one" .bkit/core`, references to `shellEditAdvisory` | `shellEditAdvisory` | EXTEND | Change its third sentence only; its copy in `.bkit/instructions.md` is edited by hand |
| Wording ban per source | `.bkit/core/engine/audits/repo/agent-wording.test.ts` | `rg -l "agent-wording or get around" .bkit/core/engine/audits`, `docs/capabilities.md`, symbol search for banned-pattern tests | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` — banned patterns with per-file exemptions, but for workflow local gates only | NEW | (a) no existing test scans agent-read sources for the swept wordings; `local-gate-audit.test.ts` is the style model, and extending it would mix a different contract into it |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Rules, clauses, prompts, workflows and docs

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Word the **Edit tools** rule and the blocked-call line as the action to take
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

- [x] **TASK 2:** Replace **No fake subagents** with **Subagent work** and rename its id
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

- [x] **TASK 3:** Word the recovery limit as what recovery never does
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

- [x] **TASK 4:** Reword the three doc lines and refresh the installed copies for group 1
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
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Hook and engine text, then mirrors and gates

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Reword the shell-edit advisory's third sentence
  - **UPDATE:** `shellEditAdvisory` in `.bkit/core/hooks/guardrails-shell.js`: line 447, the sentence only, becomes "Pre-edit gates see only the edit and write tools, so none of them checked this command."; when the advisory fires and its other lines stay as they are (#1173 owns when it fires)
  - **UPDATE:** `.bkit/instructions.md`: `### guardrails-shell-edit` (:9467), third paragraph of its text block (:9480), by hand, because `pnpm instructions:sync` does not copy hook text
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: a helper that lists the hook and engine sources (`.bkit/core/hooks/*.js`, `HOOK_SOURCES` from `.bkit/core/engine/tools/instructions-sources.ts`, and `.bkit/core/engine/**/*.ts` without `*.test.ts`, `__fixtures__` and `__snapshots__`)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `guardrails-cursor.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `hook and engine sources never say an agent gets around or past a check` fails on `.bkit/core/hooks/guardrails-shell.js:447` still holding "gets past every one of them" (pattern as in Task 1; exempt `.bkit/core/engine/install/cloud-env.ts`, where a Codex network setting "gets past" a host)

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Reword the two engine comments
  - **UPDATE:** `resolveInvocation` in `.bkit/core/engine/commands/lib.ts`: its doc comment at line 767, "forged" becomes "malformed"
  - **UPDATE:** `detectOpencodeProvider` in `.bkit/core/engine/commands/install/install.ts`: its doc comment at line 149, "smuggle" becomes "send"
  - **UPDATE:** `dist/commands/lib.js`: rebuilt through `pnpm build && git add dist/`, with `dist/commands/install/install.js`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `pnpm bkit:check:dist` passes; no code or exit code changes in either file
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `engine sources never call a refused input forged or smuggled` fails on `.bkit/core/engine/commands/lib.ts:767` and `.bkit/core/engine/commands/install/install.ts:149` still holding "forged" and "smuggle" (patterns `\bforged\b`, `\bsmuggl\w*`, case-insensitive; exempt `.bkit/core/engine/commands/workflow/context.ts` and `.bkit/core/engine/commands/workflow/summary.ts`, whose untrusted-content fence text is about injected input)

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Refresh the installed copies and run the closing checks
  - **UPDATE:** `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: the rendered guardrails hook refreshed through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, with the other hosts' `bkit-guardrails` files and the remaining installed copies
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to change; `pnpm bkit:text:ceiling check` prints ok and `raise` was never run; every test in `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `rules-sync.test.ts` and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies in this checkout carry none of the swept phrases` fails on `.agents/plugins/bkit/hooks/bkit-guardrails.cjs:2511` still holding "gets past every one of them" (it scans `.agents/rules.md` up to `<!-- bkit:end -->`, `.agents/plugins/bkit/`, `.claude/agents/`, `.claude/commands/`, `.claude/hooks/`, `.codex/agents/`, `.codex/hooks/`, `.cursor/agents/`, `.cursor/hooks/`, `.opencode/agents/`, `.opencode/commands/`, `.opencode/plugin/`, `.bkit/authoring.md`, `.bkit/jsonl.md` and `.bkit/workflows.md` for the exact old phrases in the sweep table)

<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->
