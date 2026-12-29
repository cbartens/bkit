# Owner answers prompt on Codex, Antigravity, Grok Build and OpenCode Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

In a bkit-manage run the guard refuses `bkit decisions apply --by=owner` on every host except Claude Code, so the owner has to answer from a terminal. Live trials on 2026-12-24 showed that Codex, Antigravity, Grok Build and OpenCode can each stop and ask. This plan makes each of them ask, and lifts the refusal only where the prompt is certain. The first part of #1234 landed in `b5a6d778a` from `docs/plans/202612/1234-owner-answer-chat-plan.md`.

**Related Issues:**

- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop (open; takes the Cursor IDE task) — https://github.com/cbartens/bkit/issues/1289
- #1287 — OpenCode subagents override rules and opencode api self-approves (open; not a prerequisite) — https://github.com/cbartens/bkit/issues/1287
- #1282 — Ship aligned smooth-run host settings across all five hosts (open; states the Codex reviewer per role) — https://github.com/cbartens/bkit/issues/1282

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

The owner answers an owner-only question in the manager chat. The host shows its own approval prompt, the owner allows it, and the answer is recorded as the owner's. An answer the manager may give itself never prompts.

### Success Criteria

- The prompt appears only for `--by=owner`; `--by=manager` and `--by=headless` get no ask and no refusal on any host.
- In a managed run, the standard owner answer reaches the owner's prompt on Codex with reviewer `user`, on Antigravity, on OpenCode with or without `--auto`, and on Grok Build with or without Claude files.
- In a managed run, the owner answer never runs without a prompt or a refusal where bkit's hook, ask row or policy applies. Exception: an Antigravity `/swarm` worker, which runs no bkit hook.
- Each refusal names the setting to change and the terminal command. Production verdicts do not change on any host.
- The verification record in `.bkit/core/.bkit/providers.md` § Guardrails has one tested result per host and setting, and the parity test matches the guard against it.

### Process Sketch

- **WHEN** the manager chat runs the standard owner answer **→ THEN** the host shows its approval prompt
- **WHEN** the owner allows it **→ THEN** the `decision-answer` row is written with `by: owner`
- **IF** Codex's reviewer is `auto_review` or cannot be read **→ THEN** the guard refuses in a managed run and names the setting
- **IF** the OpenCode config lacks bkit's policy rows **→ THEN** the guard refuses in a managed run and names the policy

### Concrete Example

**Setup:** The owner runs a managed run from an OpenCode chat started with `--auto`. A build waits on an owner-only question.

**Steps:**

1. Owner types "A" → The manager runs `"<BKIT>" decisions apply --by=owner --file=… --answer=Q1=A`
2. OpenCode shows its permission prompt, although `--auto` is on → Owner allows it once

**Outcome:** The answer is recorded with `by: owner`, and the owner never opened a terminal.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Codex reviewer cannot be read (no session log, unknown shape, no turn recorded yet) | Refused in a managed run |
| Codex reviewer changes during a session | The latest turn's value decides |
| Codex with `approval_policy = "never"` | Codex refuses the call itself |
| Antigravity `/swarm` worker | bkit cannot ask or refuse there; the docs send the command to the manager chat |
| Consumer already has a `.grok/config.toml` | Only bkit's ask rows are added; every other key and comment stays; uninstall removes only bkit's rows |
| A `.grok/config.toml` that cannot be merged safely | The file stays unchanged, and install and `bkit check` name the rows to add |
| OpenCode config without bkit's policy rows, or unreadable | Refused in a managed run |
| Consumer already has OpenCode `policies` | Only bkit's rows are added, after the consumer's; uninstall removes only bkit's rows |
| `opencode run`, which has nobody to ask | OpenCode rejects the call itself |
| A command that only quotes the owner-answer text | No prompt on any host |
| Outside a managed run on Codex | Unchanged |
| Outside a managed run on OpenCode | Without `--auto`: unchanged. With `--auto`: prompts instead of running silently |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Managed run on Codex: not refused with reviewer `user`; refused with `auto_review` or an unreadable reviewer | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| The Codex hook reads the latest turn's reviewer from the session log | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| Antigravity gets `ask` for the owner answer in chat, workflow and managed modes, and its production verdicts stay `deny` | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| `--by=manager` and `--by=headless` get no ask and no refusal on any host, in any mode | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 2 |
| The Antigravity hook prints `force_ask` for the owner answer on every call, and holds nothing for a retry | Integration | `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` | 2 |
| Install writes the Grok ask rows, keeps consumer content, is idempotent, and uninstall removes only bkit's rows | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 3 |
| `bkit check` reports a missing Grok ask row | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |
| Managed run on OpenCode: not refused with bkit's policy rows; refused without them | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 4 |
| Install writes the OpenCode policy rows, keeps consumer policies, is idempotent, and uninstall removes only bkit's rows | Integration | `.bkit/core/engine/install/modules/opencode.integration.test.ts` | 4 |
| Every host's managed-run verdict matches the verification record, per setting | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 5 |

### 👤 ✅ Human Confirmation

The owner approved the plan in chat on 2026-12-24 ([record](https://github.com/cbartens/bkit/issues/1234#issuecomment-8017273698)).

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

Antigravity and Grok Build users, and OpenCode users on `--auto`, see a new approval prompt for each owner answer. Consumers on the Cursor module get a `.grok/config.toml`.

**Sensitive-file changes:** approved by the owner on 2026-12-24.

- `.bkit/core/hooks/guardrails-tiers.js`: the owner answer's verdict on Codex, Antigravity and OpenCode; production verdicts stay the same
- `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: reads the approvals reviewer, and refuses when it cannot
- `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: prints `force_ask`
- `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/cursor.ts`: write the `.grok/config.toml` ask rows
- `.bkit/core/engine/install/modules/opencode.ts`: writes the OpenCode policy rows
- `.bkit/core/engine/install/manifest.ts`, `.bkit/core/engine/commands/install/upgrade.ts`, `.bkit/core/engine/commands/install/uninstall.ts`, `.bkit/core/engine/checks/after/host-permissions.ts`: cover upgrade, uninstall and `bkit check` for those rows
- `dist/**`, the installed hook and permission mirrors, `.bkit/version`: regenerated by `pnpm build` and `upgrade`, no hand edit

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Settled — OpenCode with `--auto` outside a managed run:** the owner accepted on 2026-12-24 that the policy, which is part of the project's config, also prompts outside managed runs. Every OpenCode owner answer needs the owner, and `opencode run --auto` rejects it.
- **Assumption:** OpenCode keeps the policy name `experimental.tool.auto` → if a later version drops it, `--auto` runs the owner answer silently again, while the `ask` rows still prompt without `--auto`. The verification record names the tested version.
- **Settled — Codex session log:** in live runs on 0.179.0 the `PreToolUse` hook got a readable `transcript_path` on the first command of a session, and its last `turn_context` row held the right reviewer for `user` and `auto_review`.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach:** Tasks 1 to 3 and 5. It leaves OpenCode on the terminal fallback. Not taken: the policy is proven and small (`Decision order` step 5).
- **Detect `--auto` in the OpenCode plugin:** rejected. Auto-approve happens in the client, and no signal for a plugin was found.
- **Wait for #1287 and #1289:** rejected. The policy is checked separately from an agent's own rules, and Cursor's owner answer is already re-tested in #1289.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Cursor IDE's managed-run refusal | `Exempt`: Cursor runs no bkit hook yet | #1289 |
| OpenCode subagent rules and self-approval | `Exempt`: the policy does not depend on them | #1287 |
| The Codex `approvals-reviewer` advisory of `bkit check` | `Exempt`: a host-setting change with its own approval | #1282 |
| Trials in a real managed run | `Exempt`: the owner runs them separately (2026-12-24) | none |

## Suggested Scope Expansion

None

## Security & Privacy

None — no new routes, DB writes, secrets, or user input. The Codex hook reads only the `approvals_reviewer` value of the session log and prints nothing else from it.

## Pre-Flight / Dependencies

### Core

- [x] **Package Management:** no package is added; `.grok/config.toml` is merged without a TOML library.
- [x] **Dependency Versions:** Codex 0.179.0, OpenCode 2.6.5, Grok Build 2.0.25, Antigravity CLI 1.6.3.
- [x] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [x] **User Context:** the owner's answers are recorded on #1234.
- [x] **Project Context:** read `hook-driver-below-bkit-end-is-consumer-owned-so-install-never-updates-it`, `changed-generated-shell-permission-rows-linger-as-consumer-rows`, `live-host-deny-checks-need-hook-free-config-and-stdin-prompt`, `codex-compresses-old-chat-files-to-jsonl-zst`.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed.
- [x] **Prerequisite Plans:** None.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Security & Privacy checked:** `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row.
- [ ] **Gate 1 — Verified:** every item above is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| security | `docs/security.md` | yes — agent guards | § Trust boundaries | partial | Update where it names the hosts that prompt |
| testing | `docs/testing.md` | yes — new tests in existing files | The `audits/hooks/` rows | covered | Update the rows whose coverage grows |
| architecture | `docs/architecture.md` | yes — one new installed file | Installed host files | partial | Add `.grok/config.toml` where it lists them |
| technology | `docs/technology.md` | no — no stack change | none | none | None |

## Data Schema Integration

None

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Owner-answer verdict per host | `.bkit/core/hooks/guardrails-tiers.js` | `MANAGED_OWNER_ASK_HOSTS`, `PROMPTING_HOSTS`, `classifyShell` | The managed-run branch | EXTEND | One place decides per host and setting |
| Owner-answer globs | `.bkit/core/engine/install/shell-permissions.ts` | `askGlobs`, `askTierRows` | `askGlobs` | EXTEND | Grok and OpenCode rows come from the same tier-table row |
| Grok ask rows | `.bkit/core/engine/install/modules/cursor.ts` | `cli.json`, `toml` | `writeCursorCliPermissionsArtifact` owns its whole file, so it cannot be reused for a shared one | EXTEND | A merge that keeps consumer content |
| OpenCode policy rows | `.bkit/core/engine/install/modules/opencode.ts` | `renderOpencodeJson`, `reconcileOpencodeJson`, `stripOpencodeJsonScope` | The render and reconcile path | EXTEND | One more key in the same file |

## Architecture & Component Changes

**Ledger rows:** None yet; Task 5 writes the superseding decision row.

### Hooks

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** the file exists
- The managed-run branch asks one function whether this host and setting is certain to prompt: Claude Code always, Antigravity always, Codex when `ctx` carries reviewer `user`, OpenCode when the project config holds bkit's policy rows. `PROMPTING_HOSTS` does not change.

#### [MODIFY] `.bkit/core/.codex/hooks/bkit-guardrails.cjs`

- **Existence Check:** the file exists
- Inside the managed block: read the last `turn_context` row of `transcript_path` and pass its `approvals_reviewer`. Read it only for an owner answer in a managed run, from the end of the file, because session logs grow large.

#### [MODIFY] `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`

- **Existence Check:** the file exists
- Inside the managed block: the `ask` tier returns `{ decision: "force_ask", reason }` and never enters the hold-once path.

### Install

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`, `modules/cursor.ts`, `modules/opencode.ts`, `manifest.ts`, `commands/install/upgrade.ts`, `commands/install/uninstall.ts`, `checks/after/host-permissions.ts`

- **Existence Check:** the files exist
- Render, merge, upgrade, check and remove the Grok ask rows and the OpenCode policy rows.

## Supersession Inventory

None

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | Owner answers row, verification record per setting, § Permissions / auto-approve, § Smooth managed runs |
| `docs/decisions.jsonl` | Supersede the managed-run part of `1234-owner-answer-asks-on-prompting-hosts` |
| `docs/knowledge.jsonl` | The OpenCode policy that survives `--auto` |
| `docs/testing.md` | Coverage of the changed test files |
| `docs/security.md`, `docs/architecture.md` | Only where they name the prompting hosts or the installed host files |

## Rollback Strategy

Code-only — `git revert` sufficient. A consumer who upgraded keeps the added rows until the next upgrade or uninstall; they only add prompts.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Owner answers prompt on every host that can prompt

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Codex: lift the managed-run refusal when the owner is the reviewer
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: Codex passes to its shipped `prompt` rule only with reviewer `user`; the refusal names the reviewer setting and the terminal command
  - **UPDATE:** `.bkit/core/.codex/hooks/bkit-guardrails.cjs`: reads the reviewer inside the managed block
  - **DONE WHEN:** both Task 1 rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on Codex leaves the owner answer to the host prompt when the reviewer is user` fails on the current refusal
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the Codex hook reads the latest turn's approvals reviewer from the session log` fails while the hook never reads it

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Antigravity: ask through the bkit hook
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: Antigravity gets `ask` for the owner answer in every mode, and stays out of `PROMPTING_HOSTS`
  - **UPDATE:** `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`: prints `force_ask` for the `ask` tier
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the three Task 2 rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `Antigravity asks for the owner answer in every mode and still denies production commands` fails on the current verdicts
    - `.bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts` `the owner answer prints force_ask on every call` fails while the hook never prints it

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Grok Build: ship the ask rows in `.grok/config.toml`
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/modules/cursor.ts`: render the rows from `askGlobs` and merge them into `[permission] ask`
  - **UPDATE:** `manifest.ts`, `upgrade.ts`, `uninstall.ts`, `host-permissions.ts`: cover upgrade, uninstall and `bkit check`
  - **READ:** `~/.grok/docs/user-guide/22-permissions-and-safety.md` § Bash Rules and § Where Permission Rules Live
  - **DONE WHEN:** both Task 3 rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes the owner-answer ask rows into .grok/config.toml and keeps consumer content` fails while no row is written
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `bkit check reports a missing Grok owner-answer ask row` fails while nothing checks it

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** OpenCode: make the prompt certain with a policy, then lift the refusal
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.ts`: one `experimental.tool.auto` policy per owner-answer glob, after any consumer policy; cover upgrade, uninstall and `bkit check`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: OpenCode passes in a managed run only when the project config holds those rows; the refusal names the policy and the terminal command
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** both Task 4 rows of the matrix pass
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `a managed run on OpenCode leaves the owner answer to the host prompt only when the bkit policy is present` fails on the current refusal
    - `.bkit/core/engine/install/modules/opencode.integration.test.ts` `writes the owner-answer policy and keeps consumer policies` fails while no policy is written

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Check on scratch installs, correct the docs, refresh the mirrors
  - **UPDATE:** the `Documentation Updates` rows
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: reads the verification record per setting
  - **UPDATE:** run `pnpm build`, then `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3, 4
  - **DONE WHEN:** the matrix passes, and each changed host behaves as recorded in a scratch install outside the repo. Name a decision file that does not exist, decline every prompt, and run a harmless command under the same setting to show the host does not prompt for everything. Include one Antigravity app check and one interactive OpenCode check under `--auto`
  - **TEST FIRST:** n/a — docs, ledger, live checks and generated files

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** every planned test was seen to fail before its code was written.
- [ ] **Gate 2 — Verified:** every box above is checked.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Affected tests:** every file in the Derived Test Matrix, plus the tests that import a changed file.
- [ ] **Full Local Gate Suite:** the pre-push hook runs it before the next push of `dev`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof.

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** In the next real managed run, answer one owner-only question from the manager chat and allow the prompt.
