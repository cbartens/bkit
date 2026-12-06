## Session Prompt — this run's, newer than everything below

/bkit-build #1172 publish=false

## Issue description — oldest

This change comes from finding A4 of the [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012) ([full audit text](https://github.com/cbartens/bkit/issues/1012#issuecomment-7435842135)); the scope below is the owner's [decision of 2026-12-06](https://github.com/cbartens/bkit/issues/1172#issuecomment-7450207649), widened from the places in the [re-check comment](https://github.com/cbartens/bkit/issues/1172#issuecomment-7450205948) to all agent-read text.

### Narrative

An agent that reads bkit's rules, prompts, workflows, docs, hook messages and engine text is told what to do, not described as someone who cheats, fakes work or gets around a check. Every rule keeps its meaning and its strength; only the wording changes, in line with the existing **Say what to do** rule in `.bkit/core/.bkit/authoring.md` § All Agent-Read Files and the **Agents mean well** goal.

### Success Criteria

- No agent-read source names the agent getting around or past a check, faking subagents, not complying, bypassing gates in recovery, faking approval, fabricating a timestamp, tampering with captures, or forging or smuggling an input. `.bkit/core/engine/audits/repo/agent-wording.test.ts` passes and fails again if one of those wordings comes back.
- Each reworded rule forbids the same thing as before: file edits stay on the edit and write tools with the same three exceptions, subagent steps stay with the subagent, recovery still never weakens or skips a test or gate or grants approval, and every `NEVER` stays a `NEVER`. No check, gate, hook trigger or exit code changes.
- The rule and clause id `no-fake-subagents` is gone from `.bkit/instructions.md`, replaced by `subagent-work` everywhere it appears. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to sync, and `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass.
- The installed copies in this checkout (`.agents/rules.md`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.bkit/*.md`) carry the new wording, and `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift.
- The prompt word total falls by 128 words and the workflow total is unchanged. `pnpm bkit:text:ceiling check` passes after `pnpm bkit:text:ceiling lower`; `raise` is never run.

#### The sweep: every place that changes

`Now` quotes the current text on `dev`; `New wording` is the replacement (owner approved the wordings, 6 December 2026). Sources only: the installed copies follow through `instructions:sync` and `bkit upgrade`.

<!-- prettier-ignore -->
| Where | Now | New wording |
| --- | --- | --- |
| `.bkit/core/.agents/rules.md:49` **Edit tools**, its `.bkit/instructions.md:595` entry `### edit-tools-only`, and its 31 prompt copies (list below) | "Change file contents with the edit and write tools, not with shell commands that hand-edit source files or get around pre-edit gates." | "Change file contents with the edit and write tools, not shell commands, so pre-edit gates see every change." The `Exceptions:` sentence stays as it is. |
| `.bkit/core/prompts/bkit-audit-generate.md:73` and its local entry `.bkit/instructions.md:11357` | "NEVER retry or reword a blocked call to get past it." | "NEVER retry or reword a blocked call." |
| `.bkit/core/.agents/rules.md:164` and its entry `.bkit/instructions.md:2165-2172` | "**No fake subagents:** An orchestrator inlining subagent steps or producing their output directly (the same artifact) is not compliance." | "**Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself." |
| Rule id `no-fake-subagents`: `.bkit/instructions.md:2165` heading, `:6724` `- tags:` of `### workflow-gate-subagent`, `:10820` and `:11111` local-line tags `[no-fake-subagents]` | `no-fake-subagents` | `subagent-work` |
| `.bkit/core/.agents/rules.md:69` **Recovery precedence**, last sentence, and its entry `.bkit/instructions.md:791` | "Recovery never weakens a test, bypasses a gate or grants approval." | "Recovery never weakens or skips tests or gates, or grants approval." |
| Clause `### workflow-failure-boundary` at `.bkit/instructions.md:3013`, carried by `.bkit/core/workflows/bkit-auto.md:41`, `bkit-build.md:42`, `bkit-debug.md:42`, `bkit-design.md:41`, `bkit-plan.md:41`, `bkit-ship.md:41` | "Recovery does not permit weakening tests, bypassing gates or granting approval." | "Recovery never weakens or skips tests or gates, or grants approval." |
| `.bkit/core/.bkit/authoring.md:560` | "Agents NEVER tick a human-confirmation box. A box an agent ticks fakes the owner's approval." | "Agents NEVER tick a human-confirmation box. Only the owner ticks it; an agent's tick does not count as approval." |
| `.bkit/core/.bkit/jsonl.md:80` | "A fabricated past `ts` looks the same as a real one" | "A hand-typed past `ts` looks the same as a real one" |
| `.bkit/core/.bkit/workflows.md:45` | "missing or tampered captures" | "missing or changed captures" |
| `.bkit/core/hooks/guardrails-shell.js:447` `shellEditAdvisory`, and its copy in `### guardrails-shell-edit` at `.bkit/instructions.md:9480` | "Pre-edit gates see only the edit and write tools, so a shell edit gets past every one of them." | "Pre-edit gates see only the edit and write tools, so none of them checked this command." |
| `.bkit/core/engine/commands/lib.ts:767` `resolveInvocation` comment | "refuse (exit 2) a forged, unissued, other-checkout or stale id" | "refuse (exit 2) a malformed, unissued, other-checkout or stale id" |
| `.bkit/core/engine/commands/install/install.ts:149` `detectOpencodeProvider` comment | "so a hand-edited package.json cannot smuggle an unsupported provider into the render path." | "so a hand-edited package.json cannot send an unsupported provider into the render path." |

The 31 prompt copies of **Edit tools**, all in `.bkit/core/prompts/`: `bkit-audit-generate.md:92`, `bkit-build-challenge-1.md:46`, `bkit-build-challenge-2.md:46`, `bkit-build-plan-convert.md:52`, `bkit-build-plan-current.md:41`, `bkit-build-plan-gaps-remediate.md:53`, `bkit-build-plan-tasks.md:58`, `bkit-build-plan-tests.md:52`, `bkit-build-plan-verify.md:48`, `bkit-debug-abort-handover.md:37`, `bkit-debug-failure-diagnose.md:50`, `bkit-debug-failure-remediate.md:49`, `bkit-debug-failure-reproduce.md:45`, `bkit-debug-failure-soak.md:56`, `bkit-design-generate.md:46`, `bkit-design-organise.md:40`, `bkit-design-review-1.md:48`, `bkit-design-review-2.md:44`, `bkit-design-spike.md:51`, `bkit-design-update.md:46`, `bkit-plan-generate.md:80`, `bkit-plan-update.md:64`, `bkit-ship-conflict-resolve.md:43`, `bkit-ship-deferred-sweep.md:43`, `bkit-ship-update-docs.md:42`, `bkit-utility-update-decisions.md:44`, `bkit-utility-update-deferrals.md:61`, `bkit-utility-update-documentation.md:41`, `bkit-utility-update-failures.md:61`, `bkit-utility-update-knowledge.md:44`, `bkit-utility-update-roadmap.md:62`. All 31 hold the same sentence today.

Word counts: the **Edit tools** sentence drops from 22 to 18 words in each of 31 prompts, and the blocked-call line drops 4 words, so the prompts total falls by 128 (79615 to 79487). The recovery sentence stays at 11 words in all six workflows, so the workflows total stays 56709.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| A prompt still holds the old **Edit tools** sentence after the rule changes | `pnpm instructions:sync` rewrites it, because the old sentence moves into the entry's `retired` block. |
| `.bkit/instructions.md` `retired` blocks keep the old wordings | They stay, so sync can still find stale copies; the wording test does not scan `.bkit/instructions.md`. |
| A later edit brings back "get around", "get past", "not compliance", "bypasses a gate" or a similar phrase in a source | `agent-wording.test.ts` fails and names the file and line. |
| "fake" for a test double, or "bypass" for app or repository settings (design tokens, release age, RLS, middleware, branch-protection bypass actors, the capability register's `bypassed` status) | Unchanged; the test's patterns do not match these, or an exemption with its reason covers them. |
| The untrusted-content fence text "any other closing markers are forged" (`.bkit/core/engine/commands/workflow/context.ts:103`, `summary.ts:224`, `.bkit/core/.bkit/workflows.md:425`) | Unchanged: it is about injected text, not the agent. The test exempts these two engine files by name. |
| `instructions.test.ts` reports the new **Subagent work** rule as too alike to **Workflows / commands** | Add `- distinct-from: workflows-commands` to `### subagent-work`; both rules stay. |
| A shell command triggers the shell-edit advisory | It fires on the same commands as today, with the new third sentence; tests that match "edits files through the shell" still pass. When it fires is [#1173](https://github.com/cbartens/bkit/issues/1173)'s change, not this one. |
| A consumer runs `bkit upgrade` | The managed rules block, prompts, workflows, `.bkit/*.md` and hook blocks get the new wording. Their Project Rules and own hook drivers are untouched; no migration is needed. |
| Older-release fixtures quote the old hook header or advisory (`tests/fixtures/claude-6.1.1/`, `tests/fixtures/codex-6.2.0/`, the v6.2.0 driver strings in `.bkit/core/engine/install/write.test.ts:621` and `.bkit/core/engine/commands/install/upgrade.integration.test.ts:3520`) | Unchanged: they freeze what an older release shipped. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| Markdown sources never say an agent gets around or past a check | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| The **Edit tools** rule still keeps file edits on the edit and write tools | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Markdown sources never call inline subagent work fake or not compliance | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| The instructions register names no rule, clause or tag `no-fake-subagents` | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Markdown sources never say recovery bypasses a gate | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| bkit docs never call an agent's action faked, fabricated or tampered | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Hook and engine sources never say an agent gets around or past a check | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Engine sources never call a refused input forged or smuggled | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |
| Installed copies in this checkout carry none of the swept phrases | Unit | `.bkit/core/engine/audits/repo/agent-wording.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Rules, clauses, prompts, workflows and docs
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Word the **Edit tools** rule and the blocked-call line as the action to take
  - **CREATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: a helper that lists the agent-read markdown sources (the `bkit:start` / `bkit:end` block of `.bkit/core/.agents/rules.md`, the other `.bkit/core/.agents/*.md`, `.bkit/core/AGENTS.md`, `.bkit/core/prompts/*.md`, `.bkit/core/workflows/*.md`, `.bkit/core/.bkit/*.md`, `.bkit/core/docs/templates/*.md`), and an exemption list of `{ rel, pattern, why }` entries in the style of `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`. Each failure names `file:line`. It never reads `.bkit/instructions.md`, whose `retired` blocks keep old wording on purpose.
  - **UPDATE:** `.bkit/core/.agents/rules.md:49`: the **Edit tools** sentence, as in the sweep table
  - **UPDATE:** `.bkit/core/prompts/bkit-audit-generate.md:73`: "NEVER retry or reword a blocked call."
  - **UPDATE:** `.bkit/instructions.md` `### edit-tools-only` (:584): text block and `retired` block, through `pnpm instructions:sync` after the dry-run report `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`
  - **UPDATE:** the 31 prompt copies listed under the sweep table, and the local entry at `.bkit/instructions.md:11357`, through `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: through `pnpm bkit:text:ceiling lower` only, after `git add` of the prompt edits; never `raise`
  - **UPDATE:** `docs/testing.md` § Key test files: one row for `.bkit/core/engine/audits/repo/agent-wording.test.ts` (Unit; which surfaces it scans and which wordings it refuses)
  - **DONE WHEN:** the dry-run report shows only the expected **Edit tools** and blocked-call changes, then after `pnpm instructions:sync` every one of the 31 prompts holds the new sentence and a second report shows nothing left to change; `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts` pass; the prompts total is 79487 and `pnpm bkit:text:ceiling check` prints ok after `lower`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never say an agent gets around or past a check` fails on `.bkit/core/.agents/rules.md:49`, the 31 prompt copies and `bkit-audit-generate.md:73` (pattern `\bget(s|ting)? (around|past)\b`, case-insensitive; exempt `.bkit/core/docs/templates/bkit-audit-usability.md`, where users "get past" a blocked task)
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the Edit tools rule still keeps file edits on the edit and write tools` fails on the rules block's **Edit tools** bullet lacking "not shell commands, so pre-edit gates see every change" (it also asserts the bullet still lists its three exceptions)
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Replace **No fake subagents** with **Subagent work** and rename its id
  - **UPDATE:** `.bkit/core/.agents/rules.md:164`: the bullet, as in the sweep table
  - **UPDATE:** `.bkit/instructions.md` `### no-fake-subagents` (:2165): text and `retired` blocks through `pnpm instructions:sync` (entries match bullets by position), then rename the heading to `### subagent-work` by hand
  - **UPDATE:** `.bkit/instructions.md` `### workflow-gate-subagent` (:6721): `- tags: no-fake-subagents` → `- tags: subagent-work`
  - **UPDATE:** `.bkit/instructions.md:10820` and `:11111`: the local-line tag `[no-fake-subagents]` → `[subagent-work]`
  - **READ:** `.bkit/core/.agents/rules.md:163` **Workflows / commands**, the neighbouring rule the new bullet must stay distinct from
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `git grep -n no-fake-subagents -- .bkit .agents` prints nothing; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to change; `instructions.test.ts` (which flags a tag naming no rule) and `instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never call inline subagent work fake or not compliance` fails on `.bkit/core/.agents/rules.md:164` (pattern `\bfake subagents?\b|\bnot compliance\b`, case-insensitive)
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the instructions register names no rule, clause or tag no-fake-subagents` fails on `.bkit/instructions.md:2165`, `:6724`, `:10820` and `:11111`
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Word the recovery limit as what recovery never does
  - **UPDATE:** `.bkit/core/.agents/rules.md:69`: last sentence of **Recovery precedence**, as in the sweep table
  - **UPDATE:** `.bkit/instructions.md` `### recovery-precedence` (:782): through `pnpm instructions:sync`
  - **UPDATE:** `.bkit/instructions.md` `### workflow-failure-boundary` (:3006): new text block, old text into a `retired` block, then `pnpm instructions:sync` rewrites the six workflow lines named in the sweep table
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`, `bkit-debug.none.txt`, `bkit-design.none.txt`, `bkit-plan.none.txt`, `bkit-ship.none.txt`: through `vitest run .bkit/core/engine/render -u`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** all six workflows hold the new sentence; the workflows total stays 56709 and `pnpm bkit:text:ceiling check` prints ok with no `lower` or `raise` for workflows; `.bkit/core/engine/render/trackers.test.ts`, `instructions.test.ts` and `instructions-sources.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `markdown sources never say recovery bypasses a gate` fails on `.bkit/core/.agents/rules.md:69` and the six workflow lines (pattern `\bbypass(es|ing)? (a |the )?(pre-edit )?gates?\b`, case-insensitive)
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Reword the three doc lines and refresh the installed copies for group 1
  - **UPDATE:** `.bkit/core/.bkit/authoring.md:560`, `.bkit/core/.bkit/jsonl.md:80`, `.bkit/core/.bkit/workflows.md:45`: as in the sweep table
  - **UPDATE:** the installed copies (`.agents/rules.md`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins/bkit/`, `.bkit/*.md`): through `pnpm tsx .bkit/core/engine/cli.ts upgrade`, so the group's gate sees copies that match their sources
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** the dry-run report shows nothing left to change after the `authoring.md` edit; `.bkit/core/engine/audits/repo/rules-sync.test.ts` passes; `.agents/rules.md`, `.bkit/authoring.md` and `.bkit/jsonl.md` hold the new wording
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `bkit docs never call an agent's action faked, fabricated or tampered` fails on `.bkit/core/.bkit/authoring.md:560`, `.bkit/core/.bkit/jsonl.md:80` and `.bkit/core/.bkit/workflows.md:45` (patterns `\bfakes the owner`, `\bfabricat\w*`, `\btamper\w*`, case-insensitive; exempt `.bkit/core/.bkit/workflows.md` "tamper caveat", a security-document topic about outside parties)
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->
### TASK GROUP 2: Hook and engine text, then mirrors and gates
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Reword the shell-edit advisory's third sentence
  - **UPDATE:** `shellEditAdvisory` in `.bkit/core/hooks/guardrails-shell.js:447`: the sentence only, as in the sweep table; when the advisory fires and its other lines stay as they are ([#1173](https://github.com/cbartens/bkit/issues/1173) owns when it fires)
  - **UPDATE:** `.bkit/instructions.md` `### guardrails-shell-edit` (:9467), third paragraph of its text block (:9480): by hand, because `pnpm instructions:sync` does not copy hook text
  - **UPDATE:** `.bkit/core/engine/audits/repo/agent-wording.test.ts`: a helper that lists the hook and engine sources (`.bkit/core/hooks/*.js`, `HOOK_SOURCES` from `.bkit/core/engine/tools/instructions-sources.ts`, and `.bkit/core/engine/**/*.ts` without `*.test.ts`, `__fixtures__` and `__snapshots__`)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `instructions-sources.test.ts` passes; `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts` and `guardrails-cursor.integration.test.ts` still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `hook and engine sources never say an agent gets around or past a check` fails on `.bkit/core/hooks/guardrails-shell.js:447` (pattern as in Task 1; exempt `.bkit/core/engine/install/cloud-env.ts`, where a Codex network setting "gets past" a host)
<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->
- [ ] **TASK 6:** Reword the two engine comments
  - **UPDATE:** `resolveInvocation` doc comment in `.bkit/core/engine/commands/lib.ts:767`: "forged" → "malformed"
  - **UPDATE:** `detectOpencodeProvider` doc comment in `.bkit/core/engine/commands/install/install.ts:149`: "smuggle" → "send"
  - **UPDATE:** `dist/`: through `pnpm build && git add dist/`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `pnpm bkit:check:dist` passes; no code or exit code changes in either file
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `engine sources never call a refused input forged or smuggled` fails on `.bkit/core/engine/commands/lib.ts:767` and `.bkit/core/engine/commands/install/install.ts:149` (patterns `\bforged\b`, `\bsmuggl\w*`, case-insensitive; exempt `.bkit/core/engine/commands/workflow/context.ts` and `.bkit/core/engine/commands/workflow/summary.ts`, whose untrusted-content fence text is about injected input)
<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->
- [ ] **TASK 7:** Refresh the installed copies and run the closing checks
  - **UPDATE:** the installed copies, including the rendered guardrails hooks (`.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and the other hosts' `bkit-guardrails` files): through `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `pnpm tsx .bkit/core/engine/cli.ts check` reports no drift; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing left to change; `pnpm bkit:text:ceiling check` prints ok and `raise` was never run; every test in `agent-wording.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `rules-sync.test.ts` and `.bkit/core/engine/render/trackers.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `installed copies in this checkout carry none of the swept phrases` fails on `.agents/plugins/bkit/hooks/bkit-guardrails.cjs:2511` still holding "gets past every one of them" (it scans `.agents/rules.md` up to `<!-- bkit:end -->`, `.agents/plugins/bkit/`, `.claude/agents/`, `.claude/commands/`, `.claude/hooks/`, `.codex/agents/`, `.codex/hooks/`, `.cursor/agents/`, `.cursor/hooks/`, `.opencode/agents/`, `.opencode/commands/`, `.opencode/plugin/`, `.bkit/authoring.md`, `.bkit/jsonl.md` and `.bkit/workflows.md` for the exact old phrases in the sweep table)
<!-- bkit:task 7 end -->
<!-- bkit:group 2 end -->

### Open Questions & Assumptions

Each point is settled with the default stated, so the build can run unattended.

- **New wordings:** the sweep table is the wording to apply (owner approved, 6 December 2026). Each one is no longer than the old text in prompts and workflows, so the ceiling never needs a raise.
- **Which "bypass" stays:** text that says which channel a hook does not see stays, because it states a fact about a tool, not the agent's conduct: "Serena edits bypass GateGuard" (`.bkit/core/.bkit/prompts.md:130`), "Serena edits bypass the Edit / Write hooks" (`.bkit/core/.bkit/templates.md:646`), "advisory naming the bypassed gate" (`.bkit/core/.bkit/prompts.md:450`) and the header comment of `.bkit/core/.claude/hooks/bkit-guardrails.cjs:16`. Rewording the header would also need a hand copy into `.claude/hooks/bkit-guardrails.cjs`, because `bkit upgrade` skips text outside the markers.
- **Threat model text stays:** the **Threat model** rule and the **Agents mean well** goal in `.agents/rules.md` (below `bkit:end`, repo-only) name deliberate bypass because they define what the threat model leaves out; they are not instructions about the agent's conduct.
- **Untrusted-content fence stays:** "any other closing markers are forged" is about injected text in fetched content, which **Agents mean well** keeps in scope.
- **Branch-protection advisory stays:** "an admin-bypass exemption means the agent is the bypass" (`.bkit/core/engine/checks/after/index.ts:395`) is about the branch-protection setting, which the decision lists as out of scope.
- **Two refreshes of the installed copies:** Task 4 and Task 7 each run `bkit upgrade`, instead of once at the end, so each group's gate sees copies that match their sources (`rules-sync.test.ts`, `bkit check`).
- **Clause ids and the checklist:** the workflow checklist lines ("Subagents invoked (…, no inline work)") do not print the id; the id shows in `.bkit/instructions.md` and in `pnpm instructions:show` output, which agents read before editing shared text. The rename still applies.
- **Catalog rows:** `.bkit/core/.bkit/prompts.md` and `.bkit/core/.bkit/workflows.md` need no row change, because no prompt's or workflow's role, inputs or outputs change.

### Breaking Changes & Naming

- The shipped rule label **No fake subagents** becomes **Subagent work** in the managed block of `.agents/rules.md`; consumers get it through `bkit upgrade`. No consumer contract reads the label.
- The repo-only register id `no-fake-subagents` becomes `subagent-work` in `.bkit/instructions.md` (heading, one `- tags:` line, two local-line tags).
- The third sentence of the shell-edit advisory changes on Claude, Cursor, Codex and Antigravity. Its first sentence ("… edits files through the shell …"), which tests and hosts match, stays.
- New test file `.bkit/core/engine/audits/repo/agent-wording.test.ts`.
- No command, flag, exit code, file path, ledger field or workflow contract changes. No migration is needed.

### Out of Scope

- When the shell-edit advisory fires: [#1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo](https://github.com/cbartens/bkit/issues/1173).
- Removing hardening code aimed at deliberate bypass: [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169).
- Words about app code, tests or repository settings rather than the agent: test doubles ("Fake data" in `bkit-plan-review-2.md:73`, `bkit-build-plan-tests.md:90`, `bkit-build-plan-tasks.md:110`, `.bkit/core/.bkit/prompts.md:336,350`, `.bkit/core/.bkit/workflows.md:1831`, `.bkit/core/.bkit/jsonl.md:79`, audit templates); "bypass" for design tokens, release age, RLS, middleware, push protection, branch-protection bypass actors, CI force markers and the capability register status (audit templates, `.bkit/core/.bkit/templates.md`, `trackers.md:156`, `workflows.md:167,1196,1258,1278-1283`, `providers.md:304`, `.bkit/core/engine/checks/after/github.ts:255`); "get past" for users (`bkit-audit-usability.md:160`) and for a Codex network setting (`cloud-env.ts:1004`); "tamper caveat" (`workflows.md:1313`).
- The `Lazy` deferral verdict and `Lazy Deferrals` section of `bkit-ship-deferred-sweep`: a field passed between steps, not wording about cheating.
- Ledger rows, `docs/plans/**` and `docs/audits/**`, which record history (for example `.bkit/friction.jsonl:12` naming "No fake subagents").
- Engine test names and fixtures that mention forged records; tests are out of scope by the decision.

### References

- Decision: [#1172 decision comment](https://github.com/cbartens/bkit/issues/1172#issuecomment-7450207649); re-check against `dev`: [#1172 comment](https://github.com/cbartens/bkit/issues/1172#issuecomment-7450205948).
- Sibling: [#1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo](https://github.com/cbartens/bkit/issues/1173). It changes when `shellEditAdvisory` (`.bkit/core/hooks/guardrails-shell.js`) fires; this issue changes only its third sentence.
- Related: [#1169 — Cut hardening that only stops deliberate bypass (v6.0 to v6.3)](https://github.com/cbartens/bkit/issues/1169).
- Rules: `.bkit/core/.bkit/authoring.md` § All Agent-Read Files, **Say what to do**; `.agents/rules.md` § Project Rules › Repo Authoring, **Shared instructions**, **Shared wording sync**, **Install to mirror**, **Engine builds**; § Project Goals, **Agents mean well** and **Fewer tokens**.
- Tools: `.bkit/core/engine/tools/instructions.ts` (report, `--write` sync, `refreshLocal`), `.bkit/core/engine/tools/instructions-sources.ts` (`syncRules`, `HOOK_SOURCES`), `scripts/gate/bkit-text-ceiling.mjs` and `scripts/gate/bkit-text-ceiling.json`.
- Test model: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` (banned patterns with per-file exemptions and reasons).

**Audit provenance:** [#1012 — Project goals audit](https://github.com/cbartens/bkit/issues/1012), finding A4.

## Issue comment — posted 2026-12-06T02:46:52.000Z

### 2026-12-06: Re-checked against current `dev`, and a wider sweep

All four places from the proposal are still there. Line numbers have moved, and the sweep found more.

**The four from the proposal:**

<!-- prettier-ignore -->
| Place | Now |
| --- | --- |
| **Edit tools** | `.bkit/core/.agents/rules.md:49`, `.bkit/instructions.md:595,599`, and 31 prompts (was 33). An older variant at `.bkit/instructions.md:601-602` says "NEVER use shell commands to hand-edit source files or to bypass pre-edit gates". |
| **No fake subagents** | `.bkit/core/.agents/rules.md:164`, and the `no-fake-subagents` clause at `.bkit/instructions.md:2165-2176`. Workflow checklist lines carry the clause id as a tag, for example `.bkit/instructions.md:10812` `[no-fake-subagents] Subagents invoked (…, no inline work)`. |
| Hook advisory | `.bkit/core/hooks/guardrails-shell.js:447`, and the same text at `.bkit/instructions.md:9472`. |
| Code comment | `.bkit/core/engine/commands/lib.ts:767` "refuse (exit 2) a forged, unissued, …". |

**Found by the sweep, not in the proposal:**

- `.bkit/core/prompts/bkit-audit-generate.md:73`: "NEVER retry or reword a blocked call to get past it." An honest agent retries a blocked call by habit, so the rule is right, but "get past it" frames the retry as evasion. Possible wording: "A blocked call stays blocked: report it instead of retrying or rewording it."
- `.bkit/core/.bkit/authoring.md:560`: "A box an agent ticks fakes the owner's approval." This was the audit's separate judgement call, listed in the description.

**How the sweep was done:** `git grep -i -w` for fake, forged, cheat, circumvent, sneak, tamper, "get around", "get past", "gets past", "game the", pretend, lying and bypass. It covered `.bkit/core/prompts/`, `.bkit/core/workflows/`, `.bkit/core/.bkit/`, `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, `.bkit/core/hooks/` and `.bkit/core/docs/templates/`.

**Hits that are not about the agent, and stay:**

- "fake" for test doubles, as in `bkit-plan-review-2.md:73` "Fake data".
- "bypass" for app or repository settings in the audit templates: design tokens, release-age delays, authorisation bypass, branch-protection bypass actors.

**Not swept:** engine error messages and code comments outside `lib.ts`, and hook messages outside `.bkit/core/hooks/`, such as the per-host hook files.

## Issue comment — posted 2026-12-06T02:47:00.000Z

### 2026-12-06: Decision — taken, for all agent-read text

**Decided by the owner:** agreed. Reword each rule as the action to take, and keep the issue generic: not only the places named so far, but all text an agent reads.

**Scope:**

1. **Sweep everything an agent reads** for wording that describes the agent as cheating, faking or getting around a check:
   - the `bkit:start` / `bkit:end` block of `.agents/rules.md` and the clauses in `.bkit/instructions.md`;
   - prompts, workflows, `.bkit/core/.bkit/*.md` and the doc templates;
   - hook messages on every host;
   - engine messages that agents read (advisories, refusals, error text);
   - code comments.

   The comment above lists what is known so far.
2. **Reword each hit as the action to take.** Keep the rule's meaning and its strength: a `NEVER` stays a `NEVER`, and the check behind it stays.
3. **Shared clauses go through `.bkit/instructions.md` first.** Add the new wording there, run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and check its report, then run `pnpm instructions:sync`. Then run the tests named in the `Checked by:` lines of the rules touched.
4. **Rename clause ids that carry the wording**, such as `no-fake-subagents`, because workflow checklists print them to the agent.
5. **Apply the existing authoring rule.** `.bkit/core/.bkit/authoring.md` § All Agent-Read Files already has **Say what to do**: "Write each instruction as the action to take." The hits above break it, so this issue brings the text in line with it and adds no new authoring line.
6. **Include `.bkit/core/.bkit/authoring.md:560`**: "Only the owner ticks it; an agent's tick does not count as approval."

**Out of scope:** words about app code or tests rather than the agent, such as test fakes, or "bypass" for design tokens, release-age delays or branch protection.

**Coordinate with:** [#1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo](https://github.com/cbartens/bkit/issues/1173). It changes when the shell-edit advisory fires; this issue changes what the advisory says.

**Settings:** priority Medium (the audit's severity) and size S. The source edits are about ten places plus the sweep's finds; `instructions:sync` fans them out to the prompts. Milestone Future Releases until a release takes it.

## Issue comment — posted 2026-12-06T03:53:12.000Z

**Build-ready, 6 December 2026.** The description is now in task form: 7 tasks in two groups, 9 planned tests in one new file `.bkit/core/engine/audits/repo/agent-wording.test.ts`, within the build limits. Labelled `next:build` and moved to Ready.

- The owner approved the new wordings in the sweep table on 6 December 2026.
- Differences from the earlier re-check: the **Edit tools** rule has 31 prompt copies, not 33, and the shell-edit message now sits at `guardrails-shell.js:447`.
- The prompts' word total falls by 128 (79615 to 79487), so the build runs `pnpm bkit:text:ceiling lower`; `raise` is never needed.
- `pnpm instructions:sync` does not copy hook text, so the advisory's copy in `.bkit/instructions.md` is edited by hand (task 5).
- Run order on [#1077 — Manage: v6.3 milestone](https://github.com/cbartens/bkit/issues/1077): this builds after [#1173 — Skip GateGuard checklists on scratch files in tmp/ and outside the repo](https://github.com/cbartens/bkit/issues/1173) lands, because both touch `.bkit/core/hooks/guardrails-shell.js`.
