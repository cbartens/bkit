# Record Owner Answers from the Manager Chat with No Allow Prompt Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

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

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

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
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The owner answer gets no prompt and no refusal on every host, in every mode and spelling | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| A guarded command chained with an owner answer keeps its own verdict | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Every host's hook runs the owner answer without a prompt, and production verdicts are unchanged | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| No generated permission file holds an owner-answer row | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| `opencode.json` gets no owner-answer policy and keeps the consumer's policies | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 2 |
| `bkit check` reports no missing owner-answer row | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 2 |
| Build and ship show the owner's words beside each recorded answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| no generated permission file holds an owner-answer row | unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 6 |
| ship Confirm Assumed Items runs decisions answers against WORKTREE_PATH/FILE for each updated file | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| build Decision Pause guards the Owner quote and decisions answers echo on an owner answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
| manage prompts do not reference an undefined BKIT placeholder in Owner answers | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

No command or flag changes. The owner no longer sees an Allow prompt from bkit for an owner answer.

**Sensitive-file changes (approved by owner on 2026-12-27: `"Q181 A"`, [comment 8107301392](https://github.com/cbartens/bkit/issues/1358#issuecomment-8107301392), `docs/decisions.jsonl` key `1358-owner-answer-allow-prompt-removal-files-approved`):**

- `.bkit/core/hooks/guardrails-tiers.js` and `.bkit/core/hooks/guardrails-advice.js`: remove the owner answer's verdict and prompt text; every other verdict stays (Task 1)
- `.bkit/core/.codex/hooks/bkit-guardrails.cjs` and `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: remove the owner-answer branches (Task 1)
- `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/cursor.ts` and `.bkit/core/engine/checks/after/host-permissions.ts`: stop writing and checking the rows (Task 2)
- `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts` and `.bkit/core/engine/commands/install/uninstall.ts`: remove the code that only served those rows (Task 2)
- This repository's `.claude/settings.json`, `.opencode/opencode.json`, `.codex/rules/bkit.rules` and `.grok/config.toml`: remove only bkit's owner-answer rows (Task 2)
- `dist/**`, the installed hook copies and `.bkit/version`: regenerated, no hand edit (Task 4)

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows.

- **Assumption `[check this first]`:** this lands before `v6.4` is released (the latest tag is `v6.3.0`), so consumers never received the owner-answer prompt rows and no upgrade migration is required. → If `v6.4` ships first, `bkit upgrade` must also remove the rows from consumers' files, and the owner confirms that migration.
- **Sensitive-file approval (settled):** the owner answered `"Q181 A"` on 2026-12-27 ([comment 8107301392](https://github.com/cbartens/bkit/issues/1358#issuecomment-8107301392), decision `1358-owner-answer-allow-prompt-removal-files-approved`) approving the exact list above.
- **Related issues (settled):**
  - [#1303 — Show owner-answer commands only in the guard's standard form](https://github.com/cbartens/bkit/issues/1303) stays open (owner decided 2026-12-26, superseding the earlier recommendation to close it) and is built after `#1358`.
  - [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) stays as it is; every owner command it prints keeps working once every spelling is allowed.
  - Aligned with [#1360 — Let the manager approve edits that carry out an owner decision](https://github.com/cbartens/bkit/issues/1360) (owner, 2026-12-27: align, do not combine). `#1358` builds first and sets the single format for the line showing the owner's recorded words; `#1360` cites the owner decision it carries out in that same format.
- **Note on `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `[check this first]`:** `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` has a `v.id === "decisions-apply-owner"` ternary inside `case "ask":`, which is unreachable once `guardrails-tiers.js` removes `decisions-apply-owner`. Because `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` is not in the owner-approved Q181 A file list, Task 1 does not edit it; production `ask` messages stay intact.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (from issue, not taken):** Tasks 1, 2 and 4: remove the prompt and refusals and correct the docs. It leaves out the line that shows the owner's words, so a wrongly recorded answer would be harder to spot. Not taken, because that line is what replaces the prompt (Decision order step 1: owner decision on 26 December 2026 explicitly required showing the owner's words beside what was recorded).
- **How it was found (from issue):** Seen on a real run: on 26 December 2026 the owner answered two questions in the manager chat and was then asked to allow the command that recorded the answer.
- **Alignment with `#1360`:** Keep `#1358` and `#1360` separate (owner, 2026-12-27). Task 3 establishes the one owner-words echo format (`{owner words} → {recorded option}[, task {N}]`) that `#1360` will reuse when citing an owner decision.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Checking who sent a message before an owner answer is recorded | Exempt — separate mechanism depending on what each host records | [#1359 — Tell operator messages apart from agent messages on every host](https://github.com/cbartens/bkit/issues/1359) |
| Which questions only the owner may answer (`.bkit/workflows.md` § Managed-run ask-point authority) | Exempt — authority classification is unchanged | `.bkit/workflows.md` § Managed-run ask-point authority |
| Prompts and refusals for any other command | Exempt — only the owner-answer prompt and refusals are removed | Existing guardrails tiers (`production`, `refuse-once`, hard deny) |

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Containers, § Package boundaries, § Install Lifecycle, § File placement | covered | None — all changes stay inside existing hook, install, check, workflow and doc boundaries; read in Task 4. |
| Technology | `docs/technology.md` | yes | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None — no new dependency or tool; `dist/` rebuild and mirror refresh follow § Build & Output in Task 4. |
| Security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Shell-Edit Inspection (GateGuard hooks) | covered | `docs/security.md` § Trust boundaries still documents the owner-answer standard-form ask and host rows; update in Task 4. |
| Testing | `docs/testing.md` | yes | `docs/testing.md` § Stack, § Where tests live, § Key test files | covered | `docs/testing.md` § Key test files still documents `.grok/config.toml` uninstall rows; update in Task 4. |
| Capabilities | `docs/capabilities.md` | yes | `docs/capabilities.md` § Register | covered | None — no new capability or bypass; existing owner modules are extended. |
| Host providers | `.bkit/core/.bkit/providers.md` | yes | `.bkit/core/.bkit/providers.md` § Guardrails, § Hooks, § Permissions / auto-approve, § Smooth managed runs | covered | Still describes the owner-answer prompt, verification record and Codex reviewer requirement; update in Tasks 4 and 5. |
| Workflows | `.bkit/core/.bkit/workflows.md` | yes | `.bkit/core/.bkit/workflows.md` § Permissions (`.claude/settings.json`) | covered | Still lists the four `.claude/settings.json` owner-answer `ask` rows; update in Task 4. |
| Data schema / Design / Observability / Deployments | `docs/data-schema.md`, `docs/design.md`, `docs/observability.md`, `docs/deployments.md` | no — no database, UI, telemetry schema or CI/release workflow change | none | none | None. |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Shell guardrails tier classification and advice | `.bkit/core/hooks/guardrails-tiers.js` | `git grep -l "decisions-apply-owner\|OWNER_ASK_HOSTS\|ownerPromptGap"` across `.bkit/core/`; `docs/capabilities.md` § Register | `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — already own shell tier classification and per-host delivery | EXTEND | Remove `decisions-apply-owner` and its owner-only helpers/branches in place; keep `PROMPTING_HOSTS` and every other tier intact. |
| Host shell-permission generation, install/upgrade/uninstall and post-install checks | `.bkit/core/engine/install/shell-permissions.ts` | `git grep -n "grok\|ownerAnswer\|opencodeOwner\|buildOpencodePolicies\|writeGrokAsk\|removeGrokAsk"` across `.bkit/core/engine/` | `.bkit/core/engine/install/shell-permissions.ts`, `install/modules/opencode.ts`, `install/modules/cursor.ts`, `checks/after/host-permissions.ts`, `install/manifest.ts`, `commands/install/upgrade.ts`, `commands/install/uninstall.ts` | EXTEND | Remove owner-answer ask/policy/Grok generation, reconciliation, uninstall stripping and `grok-owner-ask-missing` advisory in place. |
| Recorded owner-answer echo in manager prompts and phase workflows | `.bkit/core/workflows/bkit-build.md` | `git grep -n "Owner answers\|decisions apply --by=owner\|decisions answers"` across manage prompts, workflows and `commands/workflow/decisions.ts` | Five `manage` prompts (`.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`), `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md`, existing `bkit decisions answers` in `.bkit/core/engine/commands/workflow/decisions.ts` | EXTEND | Update the existing prompts and workflows to read recorded answers from `bkit decisions answers` and print the owner's words beside what was saved. |

## Architecture & Component Changes

**Ledger rows:** `1358-owner-answer-allow-prompt-removal-files-approved` (existing owner approval row in `docs/decisions.jsonl`); Task 4 supersedes the three `#1234` decision rows and closes obsolete deferral/failure rows through `bkit ledgers append`.

### Shell Guardrails (Task 1)

- `[MODIFY]` `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` — remove `decisions-apply-owner`, its helper functions, prompt wording, Codex `approvals_reviewer` log read and Antigravity `force_ask` branch while preserving `PROMPTING_HOSTS` and every other tier.

### Host Permission Generation, Install Lifecycle & Checks (Task 2)

- `[MODIFY]` `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/opencode.ts`, `.bkit/core/engine/install/modules/cursor.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`, `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, plus this repository's `.claude/settings.json`, `.opencode/opencode.json`, `.codex/rules/bkit.rules` and `.grok/config.toml` — stop generating, merging, uninstall-stripping and checking owner-answer ask/policy/Grok rows while preserving consumer rules and all deny rows.

### Manager Prompts & Phase Workflows (Task 3)

- `[MODIFY]` `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-ship.md` — drop the prompt/spelling/reviewer text in **Owner answers** and add the chat line showing the owner's words beside the recorded option and any fix task (read from `bkit decisions answers`, not memory).

### Documentation, Ledgers & Regenerated Outputs (Tasks 4–5)

- `[MODIFY]` `.bkit/core/.bkit/providers.md`, `.bkit/core/.bkit/workflows.md`, `docs/security.md`, `docs/testing.md`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, plus regenerated `dist/**`, installed hooks/mirrors and `.bkit/version`.

## Rollback Strategy

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Record owner answers without a prompt

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Remove the owner-answer prompt and refusals from the guard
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

- [x] **TASK 2:** Stop writing the owner-answer rows into the hosts' permission files — gaps carried by TASK 6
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

- [x] **TASK 3:** Show the owner's words beside what was recorded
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

- [x] **TASK 4:** Correct the docs and ledgers, then refresh the copies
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

- [x] **TASK 5:** Check it live on a scratch install
  - **READ:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs and live-check conventions before packing the tarball (`npm pack --ignore-scripts`), installing it into a fresh scratch folder outside this repository, and running `bkit decisions apply --by=owner` against a non-existent decision file so nothing is recorded
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: in § Smooth managed runs, record the live result for Claude Code in `Bypass permissions`, Codex with reviewer `user` (noting any host that still asks or refuses by itself), and list each host that was not run; then refresh `.bkit/providers.md` with `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `bkit decisions apply --by=owner` runs with no prompt on Claude Code in `Bypass permissions`, Codex with reviewer `user` has a recorded result in `.bkit/core/.bkit/providers.md` § Smooth managed runs, every host not run is listed as not run, and `bkit check` reports no drift
  - **TEST FIRST:** n/a — live host checks

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Narrow shell-permissions owner-answer test assertion (takeover)

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Narrow the Codex assertion in `no generated permission file holds an owner-answer row` so it checks for owner-answer rows instead of the unrelated `bkit manage end` justification
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: in `no generated permission file holds an owner-answer row`, narrow the Codex rules assertion from `/decisions|owner/` to `/decisions\s+apply|--by/` (matching the Claude, OpenCode and Grok assertions in the same test) so it does not falsely match the unrelated `bkit manage end` hard-deny justification (`"The owner ends it."`)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `no generated permission file holds an owner-answer row` in `.bkit/core/engine/install/shell-permissions.test.ts` passes while still rejecting any generated owner-answer `decisions apply` / `--by` row across Claude, OpenCode, Codex and Grok
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `no generated permission file holds an owner-answer row` fails on `/decisions|owner/` matching the unrelated `bkit manage end` hard-deny justification instead of checking `/decisions\s+apply|--by/`

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Challenge round 1 findings

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Ship Confirm Assumed Items runs `decisions answers` on bare `{FILE}` without `{WORKTREE_PATH}/` and outside per-entry scoping, crashing with exit 2 on non-persistent-cwd hosts
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:426` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-ship.md:426` (plus its rendered host mirrors and `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`) passes `--file="{WORKTREE_PATH}/{FILE}"` to `decisions answers` for each decision file updated by a `Confirm` or `Reject` reply (matching the `{WORKTREE_PATH}` qualification on lines 390, 417, 420 and 430, handling multi-file `ASSUMED_ITEMS` without running on unapplied `Else` replies, and matching `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/providers.md` for non-persistent-cwd hosts like Antigravity)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship Confirm Assumed Items runs decisions answers against WORKTREE_PATH/FILE for each updated file` fails on `.bkit/core/workflows/bkit-ship.md:426` passing bare `{FILE}` without `{WORKTREE_PATH}/` and without scoping the read to each confirmed or rejected decision file

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [x] **TASK 8:** Build Decision Pause step 6 dropped `the owner` from `**If** answered`, risking fabricated `Owner:` lines on non-owner pauses or skipping the `Owner:` quote and `decisions answers` echo on `Fix now`-only owner pauses
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:346` · **Round:** 1
  - **DONE WHEN:** `.bkit/core/workflows/bkit-build.md:346` (plus its rendered host mirrors and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`) restores `**If** the owner answered →` so worker-assumed (`PAUSE_ASK = false`, Step 3 → Step 5 → Step 6) and reopened manager-answered pauses never append a fabricated `Owner ({YYYY-MM-DD}):` block (trusted by subagents per `.bkit/core/.bkit/workflows.md` and `docs/security.md`), while owner-answered pauses whose `Fix now` answers were all recorded in Step 5 still append `Owner ({YYYY-MM-DD}):`, run `decisions answers`, and show the owner's words beside each recorded option and fix task
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build Decision Pause guards the Owner quote and decisions answers echo on an owner answer` fails on `.bkit/core/workflows/bkit-build.md:346` using subject-less `**If** answered` instead of `**If** the owner answered`

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [x] **TASK 9:** Four non-Codex manage prompts leave `"{BKIT}"` undefined in `Owner answers` after removing its definition, causing literal placeholder execution or guesswork on `decisions apply` and `decisions answers`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.claude/commands/manage.md:78` · **Round:** 1
  - **DONE WHEN:** `.claude/commands/manage.md:78`, `.cursor/commands/manage.md:74`, `.opencode/commands/manage.md:78`, and `.agents/plugins/bkit/skills/manage/SKILL.md:78` invoke `bkit decisions apply --by=owner` and `bkit decisions answers --file={FILE}` directly (consistent with every other `bkit` command in those prompts, `docs/architecture.md` and `docs/capabilities.md`) or explicitly define `{BKIT}` alongside them so no undefined `{BKIT}` placeholder remains
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `manage prompts do not reference an undefined BKIT placeholder in Owner answers` fails on `.claude/commands/manage.md:78`, `.cursor/commands/manage.md:74`, `.opencode/commands/manage.md:78`, and `.agents/plugins/bkit/skills/manage/SKILL.md:78` referencing `"{BKIT}"` without defining `{BKIT}` anywhere in those files

<!-- bkit:task 9 end -->
<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 2 findings

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Ship Confirm Assumed Items ends the turn in `Else` before echoing updated files on partial replies, dropping the owner-words verification line for already-recorded answers
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-ship.md:424` · **Round:** 2
  - **DONE WHEN:** In `.bkit/core/workflows/bkit-ship.md` Confirm Assumed Items step 3 (plus all five rendered host mirrors, `.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt`, and `.bkit/instructions.md` if affected), any `Confirm` or `Reject` entry applied during a partial multi-entry reply (for example `1A, 2 yes`, where `"yes"` triggers `- **Else**`) is read back via `decisions answers --file="{WORKTREE_PATH}/{FILE}"` and echoed beside the owner's words before `- **Else**` records the wait and ends the turn (so already-written `docs/decisions.jsonl` confirmations and `status.jsonl` rejections are never skipped on the partial turn and omitted from the resumed turn), while still never running `decisions answers` on unapplied `Else` entries and keeping `.bkit/core/workflows/bkit-ship.md` within `pnpm bkit:text:ceiling check` (cross-checked against `.bkit/workflows.md`, `.bkit/cli.md`, `docs/testing.md`, and `docs/plans/202612/1358-record-owner-answers-plan.md` § Success Criteria)
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `ship Confirm Assumed Items echoes updated files before ending turn on partial Else replies` fails on `.bkit/core/workflows/bkit-ship.md:424-426` placing `decisions answers` after `- **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.` with no instruction to echo updated entries before ending the turn

<!-- bkit:task 10 end -->
<!-- bkit:group 4 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every affected doc and ledger row is updated.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Unit & Integration Suites:** all 7 `Derived Test Matrix` tests and affected existing tests pass (`guardrails-tiers.test.ts`, `guardrails-tiers.integration.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-antigravity.integration.test.ts`, `shell-permissions.test.ts`, `opencode.integration.test.ts`, `host-permissions.test.ts`, `index.integration.test.ts`, `uninstall.integration.test.ts`, `upgrade.integration.test.ts`, `workflow-shape.test.ts`).
- [ ] **Authoring & Build Checks:** `pnpm build`, `pnpm tsx .bkit/core/engine/cli.ts upgrade`, `pnpm bkit:lint:prose`, `pnpm bkit:text:ceiling check` and `pnpm bkit:graph:refresh` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In a live manager chat, reply to a real owner-only question and confirm `bkit decisions apply --by=owner` runs with no bkit Allow prompt and echoes your words beside the recorded option.
