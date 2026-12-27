## Session Prompt — this run's, newer than everything below

/bkit-build #1358 publish=false

## Issue description — oldest

### Narrative

The owner answers a question in the manager chat, a worker chat or a terminal, and the agent records it straight away, on every host. bkit no longer shows an Allow prompt for it and no longer refuses it. The agent then shows the owner's words beside what was recorded, so a wrong entry is easy to spot.

**Today:** after the owner types an answer, the agent runs `bkit decisions apply --by=owner`, and bkit makes the host ask the owner to allow that command. [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) added this so that the owner could answer from any chat instead of only a worker chat or a terminal. The tap replaced a refusal.

**Why remove it:**

- The owner has already decided when the prompt appears, so it asks for the same approval twice. Project goal `Runs finish unattended` counts every stop that is not a decision as a defect.
- The prompt is hard to check. The owner types `Q156 B.1`, and the prompt shows `--answer=Q1=B --fix-task=Q1=10`.
- While it is open, it can hold the manager chat, worker reports included (`manage` prompts, § Host tools, **Prompts**).

**What replaces it:** the existing rule `Owner's answers` (`.agents/rules.md` § Manager Rules), which stays as written, and a line in the chat that shows the owner's words beside the recorded answer.

**Decided by the owner on 26 December 2026:** "Remove the prompt and bkit's own refusals, so you answer in the manager chat with no tap", "Keep the rule that a worker's message is never your answer" and "Show your words beside what was recorded, so you can spot a mistake."

### Success Criteria

- `bkit decisions apply --by=owner` gets no prompt and no refusal from bkit on Claude Code, Codex, OpenCode, Cursor, Grok Build and Antigravity, in a direct chat, a workflow and a managed run.
- After each recorded owner answer, the chat shows the owner's words beside the recorded option and any fix task, for example `Q156 B.1 → Fix now, task 10`.
- The rule that a worker's message, a recommendation, silence or a tracker comment is never the owner's answer is unchanged.
- Every other guard verdict is unchanged, production commands included.
- A fresh install writes no owner-answer prompt row on any host, and `bkit check` does not report one as missing.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The owner answer is chained with another guarded command | The other command keeps its own verdict; the owner answer adds none |
| Claude Code in `Auto` mode | Claude's own safety check may refuse the command. The docs say so and recommend `Bypass permissions`, as they already do for managed runs |
| Codex with approvals reviewer `user` | Not yet known whether Codex asks by itself. Task 5 checks it and records the result |
| The recorded answer does not match the owner's words | The owner sees it in the line and says so; the agent records the corrected answer, because the last answer counts |
| The host config holds the consumer's own prompt rows | They stay |
| `--by=manager` or a worker's automatic answer | Unchanged |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| The owner answer gets no prompt and no refusal on every host, in every mode and spelling | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| A guarded command chained with an owner answer keeps its own verdict | unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` |
| Every host's hook runs the owner answer without a prompt, and production verdicts are unchanged | integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` |
| No generated permission file holds an owner-answer row | unit | `.bkit/core/engine/install/shell-permissions.test.ts` |
| `opencode.json` gets no owner-answer policy and keeps the consumer's policies | integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` |
| `bkit check` reports no missing owner-answer row | unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` |
| Build and ship show the owner's words beside each recorded answer | unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Record owner answers without a prompt
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Remove the owner-answer prompt and refusals from the guard
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: remove the `decisions-apply-owner` row and the code that only serves it (`OWNER_ASK_HOSTS`, `ownerPromptGap`, `ownerAnswerHead`, `ownerAnswerGlobs`, `opencodeOwnerPolicies`, `isStandardOwnerAnswer`, `ownerBkitPath`, `ownerRetry`). Keep `PROMPTING_HOSTS`, which the production tier uses
  - **UPDATE:** `.bkit/core/hooks/guardrails-advice.js`: remove the owner-answer prompt text
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: remove the approvals-reviewer read
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: remove `force_ask` if nothing else uses it
  - **DONE WHEN:** the guard tests in the matrix pass, and the tests of the removed behaviour are gone
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `the owner answer gets no ask and no refusal on any host, mode or spelling` fails on today's `ask` and `deny`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a guarded command chained with an owner answer keeps its own verdict` fails on today's owner-answer refusal
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hook runs the owner answer without a prompt` fails on today's `ask`
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Stop writing the owner-answer rows into the hosts' permission files
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.ts`: remove the ask rows for Claude Code, OpenCode, Codex and Grok Build, and their part of the parity check
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.ts`: remove the owner-answer `policies` rows
  - **UPDATE:** `.bkit/core/engine/install/modules/cursor.ts`: stop writing `.grok/config.toml`
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.ts`: remove `grok-owner-ask-missing` and the exemptions for bkit's own owner-answer rows
  - **READ:** `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/commands/install/uninstall.ts`: remove what only served these rows
  - **UPDATE:** this repository's own permission files: remove bkit's owner-answer rows and keep every other row
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the install and check tests in the matrix pass, and no permission file in this repository holds an owner-answer row
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` fails on today's rows
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `writes no owner-answer policy and keeps consumer policies` fails on today's policy
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `a missing Grok owner-answer row raises no advisory` fails on today's advisory
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Show the owner's words beside what was recorded
  - **UPDATE:** the five `manage` prompts (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`), or their source if [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has landed: in **Owner answers**, drop the prompt, spelling and reviewer text, and add the line that shows the owner's words beside the recorded answer
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-ship.md`: add the same line where they run `decisions apply --by=owner`
  - **READ:** `bkit decisions answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: it prints the recorded answers, so the line comes from what was saved and not from memory
  - **DONE WHEN:** each prompt and workflow that records an owner answer shows the line, and the text-ceiling check passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build and ship show the owner's words beside each recorded answer` fails while neither workflow has the line
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Correct the docs and ledgers, then refresh the copies
  - **UPDATE:** `.bkit/core/.bkit/providers.md` (§ Guardrails, § Permissions / auto-approve, § Smooth managed runs), `.bkit/core/.bkit/workflows.md`, `docs/security.md` and `docs/testing.md`: remove the owner-answer prompt, the verification record and the Codex reviewer requirement, and add the Claude `Auto` mode note
  - **UPDATE:** `docs/decisions.jsonl`: supersede `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `1234-cursor-asks-for-the-owner-answer-in-managed-runs` and `1234-grok-saved-always-allow-risk-accepted` through `bkit ledgers append`
  - **UPDATE:** `docs/deferrals.jsonl` and `docs/failures.jsonl`: close the open rows that are only about the removed prompt rows
  - **UPDATE:** `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit check` reports no drift, and no doc says that bkit prompts for an owner answer
  - **TEST FIRST:** n/a — docs, ledgers and generated files
<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->
- [ ] **TASK 5:** Check it live on a scratch install
  - **READ:** a scratch install from the packed package, outside this repository. Name a decision file that does not exist, so nothing is recorded
  - **UPDATE:** `.bkit/core/.bkit/providers.md` § Smooth managed runs: record any host that still asks or refuses by itself
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the command runs with no prompt on Claude Code in `Bypass permissions`, Codex with reviewer `user` has a recorded result, and each host that was not run is listed as not run
  - **TEST FIRST:** n/a — live host checks
<!-- bkit:task 5 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- **Sensitive-file approval: PENDING.** The owner agreed the scope on 26 December 2026. The file list under Breaking Changes & Naming still needs the owner's approval before a build changes those files.
- **Assumption: this lands before v6.4 is released.** The prompt is in no release yet (the latest tag is `v6.3.0`), so consumers never get the rows and nothing has to be migrated. If v6.4 ships first, upgrade must also remove the rows from consumers' files, and the owner confirms that migration.
- **[#1303 — Show owner-answer commands only in the guard's standard form](https://github.com/cbartens/bkit/issues/1303) loses its reason.** It exists because the guard refuses every spelling but one. Recommended: close it as not planned when this lands. The owner decides.
- **[#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) stays as it is.** Any owner command it prints keeps working, because every spelling is then allowed.

### Breaking Changes & Naming

No command or flag changes. The owner no longer sees an Allow prompt from bkit for an owner answer.

**Sensitive-file changes (PENDING the owner's approval):**

- `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/guardrails-advice.js`: remove the owner answer's verdict and prompt text; every other verdict stays (Task 1)
- `.bkit/core/.codex/hooks/bkit-guardrails.cjs` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: remove the owner-answer branches (Task 1)
- `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/cursor.ts` and `.bkit/core/engine/checks/after/host-permissions.ts`: stop writing and checking the rows (Task 2)
- `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/commands/install/uninstall.ts`: remove the code that only served those rows (Task 2)
- This repository's `.claude/settings.json`, `.opencode/opencode.json`, `.codex/rules/bkit.rules` and `.grok/config.toml`: remove only bkit's owner-answer rows (Task 2)
- `dist/**`, the installed hook copies and `.bkit/version`: regenerated, no hand edit (Task 4)

### Out of Scope

- Checking who sent a message before an owner answer is recorded. It has its own issue, linked in the comments.
- Which questions only the owner may answer (`.bkit/workflows.md` § Managed-run ask-point authority).
- Prompts and refusals for any other command.

### Smallest fix

Tasks 1, 2 and 4: remove the prompt and refusals and correct the docs. It leaves out the line that shows the owner's words, so a wrongly recorded answer would be harder to spot. Not taken, because that line is what replaces the prompt.

### How it was found

Seen on a real run: on 26 December 2026 the owner answered two questions in the manager chat and was then asked to allow the command that recorded the answer.

### References

- #1234 — Let the owner answer from any chat through the host's Allow prompt: https://github.com/cbartens/bkit/issues/1234
- #1303 — Show owner-answer commands only in the guard's standard form: https://github.com/cbartens/bkit/issues/1303
- #1300 — A manager's answer can only be recorded as headless or owner: https://github.com/cbartens/bkit/issues/1300
- #1073 — Prepare and install /bkit-manage across all five hosts: https://github.com/cbartens/bkit/issues/1073
- `.agents/rules.md` § Manager Rules `Owner's answers`, § Project Goals `Runs finish unattended`
- `.bkit/core/.bkit/providers.md` § Guardrails, **Owner answers** row

## Issue comment — posted 2026-12-26T06:01:26.000Z

**Related issues**

- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) added the prompt that this issue removes. Answering from any chat stays.
- [#1359 — Tell operator messages apart from agent messages on every host](https://github.com/cbartens/bkit/issues/1359) holds the possible later check on who sent a message, with what each host records today. This issue does not wait for it.

## Issue comment — posted 2026-12-26T06:07:46.000Z

**#1303 stays open.** The owner decided on 26 December 2026 to keep [#1303 — Show owner-answer commands only in the guard's standard form](https://github.com/cbartens/bkit/issues/1303), because one standard way to write the command is useful either way. This replaces the recommendation under Open Questions & Assumptions to close it when this issue lands.

#1303 is built after this issue. Nothing changes in the tasks here.

## Issue comment — posted 2026-12-27T00:17:45.000Z

Answered: A Approve the list exactly as written, by owner, 2026-12-27 00:20 UTC

**Q181 — [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358): approve the protected-file list. Needs your decision.**

**Background.** You agreed this issue's scope on 26 December 2026. The issue's `Sensitive-file changes` list is still marked PENDING, and a build can't touch those files until you approve that exact list. The list, from the issue:

- `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/guardrails-advice.js`: remove the owner answer's verdict and prompt text; every other verdict stays (Task 1).
- `.bkit/core/.codex/hooks/bkit-guardrails.cjs` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: remove the owner-answer branches (Task 1).
- `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/cursor.ts` and `.bkit/core/engine/checks/after/host-permissions.ts`: stop writing and checking the rows (Task 2).
- `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/commands/install/uninstall.ts`: remove the code that only served those rows (Task 2).
- This repository's `.claude/settings.json`, `.opencode/opencode.json`, `.codex/rules/bkit.rules` and `.grok/config.toml`: remove only bkit's owner-answer rows (Task 2).
- `dist/**`, the installed hook copies and `.bkit/version`: regenerated, no hand edit (Task 4).

**What approving gives up.** These edits remove a guard step: the host's Allow prompt before `bkit decisions apply --by=owner` runs. Today that prompt is the only machine check between a manager recording an answer and you seeing it. The issue replaces it with a line that shows your recorded words, which makes a wrong record visible but doesn't block it. Checking who sent a message is out of scope here, in its own issue. That's why this approval is yours alone.

- **A) Approve the list exactly as written.**
- B) Approve Task 2 only (stop writing the host permission rows) and keep the guard's Allow prompt (Task 1).
- C) Don't approve yet.

**I recommend A.** It's the scope you agreed, and the prompt it removes is what held this run for about an hour. Under `.agents/rules.md`, an owner answer is recorded only from your own words in chat, and that rule stays.

**Timing.** Whatever you choose, the build waits for [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) to land, because #1290 changes the same guard files (`guardrails-tiers.js` and the Codex and plugin `bkit-guardrails.cjs`).

```text
Q181 A
```

Recorded as decision row `1358-owner-answer-allow-prompt-removal-files-approved` (dev `861e3dfa2`, unpushed). The build's plan copies this list into `Sensitive-file changes` with the owner's words quoted.

## Issue comment — posted 2026-12-27T00:21:46.000Z

**Aligned with [#1360 — Let the manager approve edits that carry out an owner decision](https://github.com/cbartens/bkit/issues/1360)** (owner, 2026-12-27: align, don't combine).

- **Order:** this issue builds first, once [#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries](https://github.com/cbartens/bkit/issues/1290) lands. #1360's plan is written after [#1335 — Plan review ignores its ask setting in managed runs and at ship](https://github.com/cbartens/bkit/issues/1335) lands, on top of `dev`.
- **Shared files:** `.agents/rules.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/workflows/bkit-build.md` and `docs/testing.md`. Whichever lands second merges `dev` and keeps both changes.
- **One record of the owner's words:** the line this issue adds to show the owner's recorded words sets the format. #1360's manager approval cites the owner decision it carries out in the same field and wording, so the owner reads one format, not two.
