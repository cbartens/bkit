# Brief: group 1 — Record owner answers without a prompt

Plan: Record Owner Answers from the Manager Chat with No Allow Prompt Implementation Plan

## Why and what

### Context

Remove bkit's own Allow prompt, host permission ask rows and guard refusals for `bkit decisions apply --by=owner` across all hosts so an owner answer given in the manager chat, a worker chat or a terminal is recorded straight away. Keep `.agents/rules.md` § Manager Rules `Owner's answers` unchanged, and show the owner's words beside each recorded answer so any mistake is immediately visible.

**Related Issues:**

- `#1358 — Record owner answers from the manager chat with no Allow prompt (open) — https://github.com/cbartens/bkit/issues/1358`
- `#1234 — Let the owner answer from any chat through the host's Allow prompt (closed) — https://github.com/cbartens/bkit/issues/1234`
- `#1303 — Show owner-answer commands only in the guard's standard form (open; stays open, built after #1358) — https://github.com/cbartens/bkit/issues/1303`
- `#1300 — A manager's answer can only be recorded as headless or owner (open; stays as it is) — https://github.com/cbartens/bkit/issues/1300`
- `#1073 — Prepare and install /bkit-manage across all five hosts (open; not yet landed, so Task 3 edits the five manage prompts directly) — https://github.com/cbartens/bkit/issues/1073`
- `#1359 — Tell operator messages apart from agent messages on every host (open; out of scope here) — https://github.com/cbartens/bkit/issues/1359`
- `#1290 — Guard hooks: refused reads, host plan files, Codex subagent retries (prerequisite on shared guard files) — https://github.com/cbartens/bkit/issues/1290`
- `#1360 — Let the manager approve edits that carry out an owner decision (open; aligned, not combined; builds after #1358 and #1335) — https://github.com/cbartens/bkit/issues/1360`

---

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

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking who sent a message before an owner answer is recorded | Exempt — separate mechanism depending on what each host records | [#1359 — Tell operator messages apart from agent messages on every host](https://github.com/cbartens/bkit/issues/1359) |
| Which questions only the owner may answer (`.bkit/workflows.md` § Managed-run ask-point authority) | Exempt — authority classification is unchanged | `.bkit/workflows.md` § Managed-run ask-point authority |
| Prompts and refusals for any other command | Exempt — only the owner-answer prompt and refusals are removed | Existing guardrails tiers (`production`, `refuse-once`, hard deny) |

## Where it fits

- Group 1: Record owner answers without a prompt — this group
  - TASK 1: Remove the owner-answer prompt and refusals from the guard — open
  - TASK 2: Stop writing the owner-answer rows into the hosts' permission files — open
  - TASK 3: Show the owner's words beside what was recorded — open
  - TASK 4: Correct the docs and ledgers, then refresh the copies — open
  - TASK 5: Check it live on a scratch install — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Remove the owner-answer prompt and refusals from the guard
  - **UPDATE:** `SHELL_TIER_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: remove the `decisions-apply-owner` row and all helpers/branches that only serve it (`flagValueIs`, `ownerAnswerHead`, `OWNER_ASK_HOSTS`, `codexReadsCommand`, `ownerAnswerGlobs`, `opencodeOwnerPolicies`, `callCheckout`, `hostConfigText`, `opencodeConfigAsks`, `opencodeOverride`, `codexRulesAsk`, `ownerPromptGap`, `ownerBkitPath`, `OWNER_STANDARD_FORM`, `isStandardOwnerAnswer`, `SHELL_PLAIN_WORD`, `shellWord`, `ownerRetry`, the `decisions-owner` case in `tierRuleHits`, and the `ownerApply` blocks in `classifyShell`); keep `PROMPTING_HOSTS` for the production tier
  - **UPDATE:** `composeAdvice` in `.bkit/core/hooks/guardrails-advice.js`: remove the `v.id === "decisions-apply-owner"` prompt text branch
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: remove `SESSION_LOG_CHUNK`, `SESSION_LOG_LIMIT`, `rowReviewer`, `latestReviewer` and the `approvalsReviewer` read from `ctx`
  - **UPDATE:** `bkitGuardrails` in `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: remove `force_ask` and the `tier.tier === "ask"` branch since no other tier returns `ask` on Antigravity
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`: add the two matrix unit tests and remove tests that assert the removed owner-answer ask/refusal behaviour
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: add the matrix integration test checking every host hook runs the owner answer without a prompt while production verdicts stay unchanged, and remove tests asserting the removed owner-answer ask/refusal behaviour
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: remove or update tests that asserted the removed `decisions-apply-owner` ask and standard-form refusal behaviour
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts`: remove or update the test that asserted `force_ask` on owner answers
  - **READ:** `docs/testing.md`: § Key test files and tier conventions before updating the hook test suites
  - **DONE WHEN:** the guard tests in the matrix pass, the tests of the removed behaviour are gone, and all other guard verdicts (including production) are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `the owner answer gets no ask and no refusal on any host, mode or spelling` fails on today's `ask` and `deny` verdicts for `decisions apply --by=owner`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a guarded command chained with an owner answer keeps its own verdict` fails on today's owner-answer refusal overriding the chained command's own verdict
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `every host hook runs the owner answer without a prompt` fails on today's `ask` and `deny` verdicts on the rendered host hooks

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Stop writing the owner-answer rows into the hosts' permission files
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.ts`: remove `ownerAnswerGlobs` and `opencodeOwnerPolicies` from `loadHookRuntime`, remove the ask-tier row builders for Claude Code (`claudeAskRowEntries`, `askTierRows`, `askFlagSpellings`, `askGlobs`), OpenCode (`opencodeAskRowEntries`, `buildOpencodePolicies`), Codex (`codexSpecsForAskRow`, `prompt` decision support if unused) and Grok Build (`GROK_CONFIG_RELPATH`, `buildGrokAskRows`, `writeGrokAskArtifact`, `grokAskByHand`, `removeGrokAskRows` and its TOML merge/strip helpers), and remove the owner-answer ask checks from `verifyShellPermissionParity` and `CANONICAL_REPRESENTATIVES`
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.ts`: stop calling `buildOpencodePolicies` in `renderOpencodeJson`, remove `isBkitPolicy` and the bkit owner-policy append in `reconcileOpencodeJson` so consumer `policies` stay untouched
  - **UPDATE:** `runCursorModule` in `.bkit/core/engine/install/modules/cursor.ts`: remove the `writeGrokAskArtifact` import and call so `.grok/config.toml` is no longer written
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.ts`: remove `missingGrokAsks` (`grok-owner-ask-missing`), the `grokAskByHand`/`writeGrokAskArtifact` imports, and the `BKIT_OWNER_CODEX_RULE` and `BKIT_OWNER_ASK_ROW` exemptions in `readLocalAsks`
  - **UPDATE:** `.bkit/core/engine/install/manifest.ts`: remove the `.grok/config.toml` comment that only described `writeGrokAskArtifact` / `removeGrokAskRows`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.ts`: remove the `writeGrokAskArtifact` / `grokAskByHand` imports and upgrade block
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.ts`: remove the `removeGrokAskRows` / `GROK_CONFIG_RELPATH` / `buildGrokAskRows` imports and the `toml-rows` handling for `.grok/config.toml`
  - **UPDATE:** `.claude/settings.json`: remove only bkit's four `permissions.ask` owner-answer rows and keep every other row
  - **UPDATE:** `.opencode/opencode.json`: remove only bkit's four `permission.bash` owner-answer `"ask"` rows and two `policies` owner-answer rows and keep every other row
  - **UPDATE:** `.codex/rules/bkit.rules`: remove only bkit's two `decision = "prompt"` owner-answer `prefix_rule` blocks and keep every `forbidden` rule
  - **UPDATE:** `.grok/config.toml`: remove bkit's eight owner-answer ask rows (leaving no consumer rows; remove the file if empty)
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: add the matrix unit test and remove tests asserting generated owner-answer ask rows and Grok TOML merging
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: add the matrix integration test and update assertions that expected owner-answer `ask` globs or `policies`
  - **UPDATE:** `.bkit/core/engine/checks/after/host-permissions.test.ts`: add the matrix unit test and remove tests asserting `grok-owner-ask-missing` or bkit's `--by=owner` exemptions
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: update or remove the owner-answer permission parity and Grok ask-row tests
  - **UPDATE:** `.bkit/core/engine/commands/install/uninstall.integration.test.ts`: remove the `.grok/config.toml` uninstall test block
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: remove or update the test expecting missing OpenCode owner-answer policies to be flagged and restored
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the install and check tests in the matrix pass, all affected existing install/upgrade/uninstall/check tests pass, and no permission file in this repository holds an owner-answer row
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` fails on today's generated owner-answer ask rows for Claude, OpenCode, Codex and Grok
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `writes no owner-answer policy and keeps consumer policies` fails on today's owner-answer `experimental.tool.auto` policy rows being written to `opencode.json`
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `a missing Grok owner-answer row raises no advisory` fails on today's `grok-owner-ask-missing` advisory

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Show the owner's words beside what was recorded
  - **READ:** `answers` in `.bkit/core/engine/commands/workflow/decisions.ts`: verify the folded output fields (`q`, `title`, `answer`, `by`, `fixTask`) so the echoed line comes from what `bkit decisions answers` saved rather than memory
  - **UPDATE:** `.claude/commands/manage.md`: in § Host tools **Owner answers** (and **Prompts** if it only cites owner-answer prompts), drop the Allow prompt, spelling and refusal text, and require echoing one chat line showing the owner's words beside the recorded option and any fix task (e.g. `Q156 B.1 → Fix now, task 10`), read from `bkit decisions answers`
  - **UPDATE:** `.cursor/commands/manage.md`: apply the same **Owner answers** update
  - **UPDATE:** `.opencode/commands/manage.md`: apply the same **Owner answers** update
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: apply the same **Owner answers** update and drop the Codex `approvals_reviewer="user"` requirement from **Start** and **Owner answers**
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: apply the same **Owner answers** update
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: after `decisions apply --by=owner` in Decision Pause step 6 (keeping word count within the text ceiling), require showing the owner's words beside the recorded option and any fix task read from `bkit decisions answers`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: after `decisions apply --by=owner` in Confirm Assumed Items step 3 (keeping word count within the text ceiling), require showing the owner's words beside each recorded `Confirm` or `Reject` outcome read from `bkit decisions answers`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh if the `bkit-build.md` edit changes the rendered none-tracker snapshot
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`: refresh if the `bkit-ship.md` edit changes the rendered none-tracker snapshot
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the matrix unit test checking that `bkit-build.md` and `bkit-ship.md` require showing the owner's words beside each recorded answer
  - **DONE WHEN:** each manage prompt and workflow that records an owner answer shows the owner's words beside what was saved, the workflow-shape test and render snapshot tests pass, and `pnpm bkit:text:ceiling check` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build and ship show the owner's words beside each recorded answer` fails while neither `bkit-build.md` nor `bkit-ship.md` includes the recorded-answer echo line

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Correct the docs and ledgers, then refresh the copies
  - **READ:** `docs/architecture.md`: confirm file placement and build/install boundaries before refreshing generated copies
  - **READ:** `docs/technology.md`: confirm `dist/` build and mirror conventions
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Guardrails, § Hooks, § Permissions / auto-approve and § Smooth managed runs, remove the owner-answer prompt, the owner-answer verification record and the Codex `approvals_reviewer = "user"` requirement, and keep/add the note that Claude Code `Auto` mode's safety classifier may still refuse the command so `Bypass permissions` is recommended
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Permissions (`.claude/settings.json`), remove the four owner-answer `ask` rows description
  - **UPDATE:** `docs/security.md`: in § Trust boundaries, remove the owner-answer standard-form ask, host ask/policy/Grok rows, Codex reviewer check and owner-answer chain hard-deny prose while keeping all other guard tiers intact
  - **UPDATE:** `docs/testing.md`: in § Key test files, remove the stale `.grok/config.toml` uninstall description from the `uninstall.integration.test.ts` row and update any other stale owner-answer prompt notes
  - **UPDATE:** `docs/decisions.jsonl`: append `SUPERSEDED` updates for `1234-owner-answer-prompts-in-managed-runs-where-a-person-is-asked`, `1234-cursor-asks-for-the-owner-answer-in-managed-runs` and `1234-grok-saved-always-allow-risk-accepted` through `bkit ledgers append`
  - **UPDATE:** `docs/deferrals.jsonl`: close open rows that are only about the removed owner-answer prompt rows (such as `1234-opencode-guard-does-not-see-session-folder-config`, `1234-codex-prompt-rule-reload-during-chat-not-checked` and `1234-grok-invalid-toml-config-accepted-by-merge`) through `bkit ledgers append`
  - **UPDATE:** `docs/failures.jsonl`: close open rows that are only about the removed owner-answer prompt rows (such as `1234-owner-ask-rows-slow-shell-permission-parity-timeouts`, `gate-changed-related-run-saw-pre-task-10-owner-ask-globs` and `shell-permission-parity-assumes-every-codex-prompt-rule-is-the-owner-answer`) through `bkit ledgers append`
  - **UPDATE:** `dist/cli.js`: regenerate `dist/**` with `pnpm build` (no hand edit)
  - **UPDATE:** `.bkit/version`: regenerate installed hooks, mirrors and `.bkit/version` with `pnpm tsx .bkit/core/engine/cli.ts upgrade` (no hand edit)
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit check` reports no drift, `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass, and no doc says that bkit prompts for an owner answer
  - **TEST FIRST:** n/a — docs, ledgers and generated files

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Check it live on a scratch install
  - **READ:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs and live-check conventions before packing the tarball (`npm pack --ignore-scripts`), installing it into a fresh scratch folder outside this repository, and running `bkit decisions apply --by=owner` against a non-existent decision file so nothing is recorded
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Smooth managed runs, record the live result for Claude Code in `Bypass permissions`, Codex with reviewer `user` (noting any host that still asks or refuses by itself), and list each host that was not run; then refresh `.bkit/providers.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit decisions apply --by=owner` runs with no prompt on Claude Code in `Bypass permissions`, Codex with reviewer `user` has a recorded result in `.bkit/core/.bkit/providers.md` § Smooth managed runs, every host not run is listed as not run, and `bkit check` reports no drift
  - **TEST FIRST:** n/a — live host checks

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 3; Architecture entries left out: 0 — read them in docs/plans/202612/1358-record-owner-answers-plan.md § Reuse Inventory and § Architecture & Component Changes.
