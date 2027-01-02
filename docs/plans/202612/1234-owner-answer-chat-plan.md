# Let the owner answer from any chat through the host's Allow prompt Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Issue #1234 (child of #260, milestone v6.4). The owner must be able to answer an owner-only question from any chat (manager, worker, terminal). Today Claude's safety check refuses `bkit decisions apply --by=owner` from the manager, and bkit's guard hard-refuses every `--by=owner` call in a managed run. The change: every `--by=owner` call goes through the host's own Allow prompt, and the owner's tap is the consent. The revised issue also folds in a guard fix: `"$B" decisions apply --by=owner` (bkit called through a shell variable) must get the same verdict as the literal `bkit` form (failures row `guard-decisions-apply-owner-variable-bypass`). The symlink half of that fix was dropped by the owner on 2026-12-18.

**Related Issues:**

- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (open; lands after this issue) — https://github.com/cbartens/bkit/issues/1073
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1094 — Manage: v6.4 milestone (open; carried the owner's 2026-12-18 answers) — https://github.com/cbartens/bkit/issues/1094
- #1143 — Guard: refuse instead of ask (open; its Q3, answered A on 2026-12-19, puts the exemption of this issue's own ask rows from `bkit check` into this change) — https://github.com/cbartens/bkit/issues/1143

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

The owner types an answer in the manager chat, a worker chat or a terminal, and the agent runs `bkit decisions apply --by=owner`. The host shows one Allow prompt, the owner taps Allow (on the desktop or on the phone through Remote Control), and the `decision-answer` row is written with `by: owner`. The guard no longer refuses the call in a managed run on Claude Code and Cursor, and it treats `"$B" decisions apply --by=owner` the same as the literal `bkit` form. Codex and OpenCode keep the managed-run refusal until a verification run under the permission settings managed runs use shows that host prompts or refuses; each host that fails keeps the refusal (owner's direction, 2026-12-19).

### Success Criteria

- On Claude desktop in `auto` mode, the manager runs `bkit decisions apply --by=owner` after the owner typed the answer in the manager chat. The owner sees an Allow prompt, taps Allow, and the `decision-answer` row is written with `by: owner`. The same works from the phone through Remote Control.
- During a managed run, the guard no longer hard-refuses `--by=owner` on a host that prompts; it returns `ask` on Claude Code. On Cursor the guard keeps the managed-run refusal until a Cursor verification run passes (owner, 2026-12-20); the #1282 field tests showed Cursor runs no bkit hooks today (#1289) and ran every owner-answer form with no prompt, so the refusal needs #1289 to take effect. On Codex and OpenCode it leaves the prompt to the host's own permission row only where a verification run under the managed-run permission settings showed the host prompts or refuses; a host that fails or is not run keeps the refusal. The result per host is recorded in `.bkit/core/.bkit/providers.md` § Guardrails.
- The guard treats `"$B" decisions apply --by=owner` (bkit called through a shell variable) the same as `bkit decisions apply --by=owner`, on all five hosts.
- `bkit install` and `bkit upgrade` write the `--by=owner` ask row into each prompting host's permission file (Claude `permissions.ask`, Codex `prefix_rule` with `decision = "prompt"`, OpenCode `permission.bash` `"ask"`), and `bkit check` reports drift when it is missing.
- `.bkit/providers.md` § Guardrails and § Permissions / auto-approve state the row and the proof per host.

### Process Sketch

- **WHEN** the manager (or a worker) runs `bkit decisions apply --by=owner ...` on Claude Code **→ THEN** Claude's `permissions.ask` row shows an Allow prompt before the command runs, in every permission mode, and the guard returns `ask` as well.
- **WHEN** the owner taps Allow **→ THEN** the command runs and the `decision-answer` row is written with `by: owner`.
- **WHEN** the same call runs in a managed run on Claude Code **→ THEN** the guard returns `ask` (no hard refusal). On Cursor the guard keeps the managed-run refusal until a Cursor verification run passes; it takes effect once #1289 makes Cursor run bkit hooks.
- **WHEN** the call is written `"$B" decisions apply --by=owner` **→ THEN** the guard gives the same verdict as the literal `bkit` form.
- **IF** the host cannot show a prompt (Antigravity) **→ THEN** the guard keeps its current verdict: allowed outside a managed run, refused in a managed run.
- **IF** the host is Codex or OpenCode **→ THEN** the guard keeps its current verdict (managed-run refusal) until the verification run (Task 3) shows the host prompts or refuses `--by=owner` under the managed-run permission settings; a host that passes stops being refused, a host that fails keeps the refusal.
- **IF** a headless worker (`claude -p`) runs `--by=owner` **→ THEN** no prompt can show, so the host denies it; workflows use `--by=headless` there.

### Concrete Example

**Setup:** The owner is in the manager chat on Claude desktop in `auto` mode, a worker has paused on an owner-only question, and the owner typed "Accept".

**Steps:**

1. Manager runs `"{BKIT}" decisions apply --by=owner --file=... --answer=Q1=A` → Claude shows an Allow prompt for the command.
2. Owner taps Allow → the command runs and appends a `decision-answer` row with `by: owner`.
3. A worker runs the same call written `"$B" decisions apply --by=owner ...` → the guard and the ask row treat it the same way.

**Outcome:** One Allow tap per `--by=owner` call; no terminal needed; no "[Undermining Oversight]" refusal.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Workflows call `"{BKIT}" decisions apply --by=owner` with a full path to the CLI, or through `cli.js` | The ask row matches every form the guard's `decisions-owner` kind already parses (`programs`, `cliScripts`) |
| `--by owner` (space form) or `--by=$WHO` | Matched as `flagValueIs` already does |
| `"$B" decisions apply --by=owner`, where `$B` holds the bkit path, or `"$(which bkit)"` | The guard cannot read the program word, so it counts it as bkit, the same way `flagValueIs` counts an unreadable `--by` value as `owner`. Same verdict as the literal `bkit` form |
| A headless worker (`claude -p`) runs `--by=owner` | No prompt can show, so the host denies it; workflows use `--by=headless` there, so no route breaks |
| A worker runs `--by=owner` after the owner typed in that worker's chat | Prompts once; the owner taps Allow |
| A manager relays a sensitive-file answer for build (`Fix now`) or debug (`Approve`) in a managed run | Claude asks the owner to approve the standard command. A run-start grant cannot approve the change. Codex keeps its managed-run refusal. |
| A message from another session tries to approve the prompt | Refused by the host |
| A host with no prompt (Antigravity) | The owner allowed `--by=owner` there outside a managed run (2026-12-18); the guard keeps today's verdict, including the managed-run refusal |
| Codex or OpenCode in a managed run, host prompt not verified, or the verification fails or cannot be run | The guard keeps today's managed-run refusal on that host; the owner answers from a terminal (owner's direction, 2026-12-19) |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Guard returns `ask` for `decisions apply --by=owner` on Claude and Cursor in chat, workflow and managed modes | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard keeps its current verdict on Codex, OpenCode and Antigravity until a host is verified (allowed outside a managed run, refused in one), asserted in the same test that proves `ask` on Claude and Cursor | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard gives `"$B" decisions apply --by=owner` the same verdict as the literal `bkit` form, in chat, workflow and managed modes; a variable program word without `decisions apply --by=owner` is not caught | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| The variable form gets the same verdict on all five hosts (Claude Code, Codex, Cursor, OpenCode, Antigravity) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| In a real managed run (active marker) the guard asks for `bkit decisions apply --by=owner` on Claude instead of refusing | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 1 |
| The guard's managed-run verdict for `decisions apply --by=owner` on each of the five hosts matches the verification record in `.bkit/core/.bkit/providers.md` § Guardrails: `ask` on Claude and Cursor, no refusal on Codex or OpenCode only where the record shows the host prompted or refused under the managed-run settings, a refusal on every other host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Claude settings carry the `--by=owner` ask rows for the bare, path and `cli.js` forms, in both flag spellings | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Codex rules carry a `prompt` prefix rule and OpenCode an `"ask"` bash row for `--by=owner` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Ask rows match the guard's verdict for the same commands on Claude, OpenCode and Codex (parity), and Cursor and Antigravity are listed as hook-only | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 2 |
| A `.claude/settings.json` missing the `--by=owner` ask row is reported by `bkit check` as `tier2-json-drift` | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 2 |
| The rendered OpenCode config still denies `sudo bkit decisions apply --by=owner` (OpenCode takes the last matching glob) | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 6 |
| bkit's own `--by=owner` prompt rules in `.codex/rules/bkit.rules` raise no `host-local-ask` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 7 |
| Another prompt rule in the same Codex rules file is still reported, without bkit's own rows in the count | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 7 |
| bkit's own `--by=owner` ask rows in `.cursor/cli.json` raise no `host-local-ask` advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 7 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 8 |
| Take over decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 9 |
| Take over the variable form of decisions apply --by=owner gets the same verdict on all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Take over the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over writes the decisions apply --by=owner ask row for every CLI form | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over generated host patterns match classifyShell on every host and fail on table drift | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 10 |
| Take over detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 10 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| an owner answer chained with a production command in a direct chat is refused, not asked as production alone | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 13 |
| Take over writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 15 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 16 |
| the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 17 |
| verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 17 |
| the owner-answer ask rows ask for a quoted or variable --by value | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 18 |
| the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 19 |
| the widened owner-answer ask rows still give no ask for a command that only quotes the phrase | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 19 |
| decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 20 |
| "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 20 |
| an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 20 |
| every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 20 |
| the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 20 |
| the variable form of decisions apply --by=owner gets the same verdict on all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 20 |
| decisions apply --by=owner asks in a managed run on Claude | Integration | `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` | 20 |
| generated host patterns match classifyShell on every host and fail on table drift | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| writes the decisions apply --by=owner ask row for every CLI form | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the owner-answer ask rows ask for a quoted or variable --by value | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the owner-answer ask rows name only the standard form on Claude and on OpenCode | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
| the rendered OpenCode config denies sudo bkit decisions apply --by=owner | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 22 |
| decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 22 |
| detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 22 |
| on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 23 |
| managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 23 |
| on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 23 |
| every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 23 |
| the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 23 |
| codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 26 |
| writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 26 |
| bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 26 |
| Take over bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory from TASK 10 | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 24 |
| Take over the rendered OpenCode config denies sudo bkit decisions apply --by=owner from TASK 22 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 25 |
| Take over decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity from TASK 20 | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 27 |
| Take over "$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner from TASK 20 | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 28 |
| Take over the variable form of decisions apply --by=owner gets the same verdict on all five hosts from TASK 20 | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 29 |
| Take over decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict from TASK 22 | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 30 |
| Take over an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own from TASK 20 | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 31 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

None for consumers. Every `--by=owner` call now shows one Allow prompt on prompting hosts. This departs from the decision row `1006-settings-rows-generated-from-hook-tables` (install writes no ask rows), the `--by=owner` item of D12 and the "own terminal" route of D34 in `docs/plans/202611/260-milestone-orchestrator-autonomous-design.md`, and from the managed-run hard deny recorded in `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`. The owner's direction in #1234 is the new answer for this one command. On Codex and OpenCode the managed-run hard deny stays until a verification run shows the host prompts or refuses (owner's direction, 2026-12-19). No name is added or renamed.

**Sensitive-file changes:** APPROVED by the owner on 2026-12-18 (via the #1094 manager, "all as recommended", [comment 7840505572](https://github.com/cbartens/bkit/issues/1234#issuecomment-7840505572); the plan revision that dropped the symlink case was requested by the owner the same day). The reworded `guardrails-tiers.js` entry below (Codex and OpenCode keep the refusal until Task 3's verification passes, and a passing host goes onto a new list separate from `PROMPTING_HOSTS`) was APPROVED by the owner on 2026-12-19 (via the #1094 manager, "confirm both as recommended"). The list as approved:

- `.bkit/core/hooks/guardrails-tiers.js` (an agent guard), Task 1: the `decisions-apply-owner` row's tier in `SHELL_TIER_TABLE`; the managed-run `--by=owner` refusal, which becomes `ask` on hosts that prompt (Claude, Cursor) and stays a refusal on Codex and OpenCode unless Task 3's verification shows the host prompts or refuses, in which case that host is added to a list read only by this branch (the allow outside a managed run on hosts that cannot prompt is unchanged); `PROMPTING_HOSTS`; and the `decisions-owner` case of `tierRuleHits`, which also counts as bkit a program word it cannot read (a shell variable: `"$B"`, `"${BKIT}"`, `"$(which bkit)"`) before `decisions apply` and `--by=owner`.
- The host permission files that Task 2 writes, each getting only the `--by=owner` ask / prompt row: `.claude/settings.json` (`permissions.ask`), `.codex/rules/bkit.rules` (`prefix_rule` with `decision = "prompt"`) and `.opencode/opencode.json` (`permission.bash` `"ask"`). `.cursor/cli.json` gets no row unless Cursor CLI supports a project-level ask rule (see Q2). The generator changes behind them are in `.bkit/core/engine/install/shell-permissions.ts`. Task 6 moves the OpenCode `"ask"` globs so a deny glob that also matches (`sudo *`) still wins; it changes only their order in the same two files.
- `.bkit/core/engine/checks/after/host-permissions.ts` (a check: `bkit check` advisories), Task 7: `readLocalAsks` leaves out bkit's own `--by=owner` rows, the Codex `prompt` rows in `.codex/rules/bkit.rules` and the conditional Cursor `permissions.ask` rows in `.cursor/cli.json`, so `bkit check` stops reporting them as the repo's own ask rules; every other ask row is reported as today. APPROVED by the owner on 2026-12-19 (via the #1094 manager): to "Go with my recommendations on #688, #1234 and #1143?", where the #1143 Q3 recommendation was option A, "#1234 exempts its own rows" in `readLocalAsks` with its test in this change, the owner replied "Yes". Task 10 changes only which row shapes it treats as bkit's own, to follow the anchored rows.
- Challenge round 1 changes, APPROVED by the owner on 2026-12-20 by their own answers to `docs/plans/202612/logs/1234-owner-answer-chat/build-decision-1-2.md` (Q1-Q4 `Fix now`):
  - `.bkit/core/hooks/guardrails-tiers.js`, Task 9: Cursor keeps the managed-run refusal of `decisions apply --by=owner` until a Cursor verification run passes; Task 12: a command that joins an owner answer to another guarded command is refused.
  - `.bkit/core/hooks/guardrails-advice.js` (an agent guard), Task 11: an owner-answer ask text keyed on the `decisions-apply-owner` row; the production ask text is unchanged.
  - The host permission files and `.bkit/core/engine/install/shell-permissions.ts`, Tasks 10 and 13: the Claude ask rows and OpenCode ask globs anchored on the bkit program forms.
- `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` (an agent guard), Task 11: in `decideShell`'s `case "ask"`, an owner-answer headline when `v.id === "decisions-apply-owner"`, and nothing else in that file. APPROVED by the owner on 2026-12-20 (via the #1094 manager): "keep my earlier decision on $B, and approve the Cursor headline".
- Challenge round 2 changes: the host permission files and `.bkit/core/engine/install/shell-permissions.ts`, Tasks 17, 18 and 19: new Claude ask rows and OpenCode ask globs for the relative `node_modules/.bin` path forms (Task 17), the quoted and variable `--by` values (Task 18), and the honest-agent forms of `build-decision-1-4.md` Q1 route (a) (Task 19). APPROVED by the owner on 2026-12-20 (via the #1094 manager): to "My recommendation: B with (a), limited to the forms an honest agent writes" the owner replied "ok", and to "Sensitive files. Tasks 17 and 18 add rows to the host permission files and shell-permissions.ts" the owner replied "ok"; the approval put to the owner named the route-(a) fix as a third change of the same kind.
- Option E, one standard form for owner answers (replaces the owner-answer row shrink of 2026-12-21): Tasks 20, 21 and 22. The guard: `.bkit/core/hooks/guardrails-tiers.js`, `.bkit/core/hooks/guardrails-advice.js` (the refusal text), and the host copies `.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs` and their rendered copies (`.claude/hooks/bkit-guardrails.cjs`, `.codex/hooks/bkit-guardrails.cjs`, `.cursor/hooks/bkit-guardrails.cjs`, `.opencode/plugin/bkit-guardrails.js`, `.agents/plugins/bkit/hooks/bkit-guardrails.cjs`): refuse every owner-answer spelling that is not the standard form, with the retry command. The Allow lists: `.bkit/core/engine/install/shell-permissions.ts`, `.claude/settings.json`, `.opencode/opencode.json` and their `.bkit/shared/` sources: owner-answer rows for the standard form only. APPROVED by the owner on 2026-12-21 (via the #1094 manager): "for now in option E we limit to one way of calling bkit (suggest best most common ways) and maybe with every reject we send back instructions on what to use so the 2nd retry has a higher likelihood of working" and, to "Switch #1234 to option E, and approve the guard refusing every `--by=owner` command that isn't in the standard form, with Allow lists cut to that form?", "ok do it" (owner, 2026-12-21, via manager). Codex exception (Tasks 23 and 26): on Codex only, the guard files above treat `npx bkit decisions apply --by=owner` (optionally after `cd <dir> && `) as the standard form and refuse every other owner-answer spelling there, the full-path and plain `bkit` forms included, with the `npx` retry command (Task 23); the Codex prompt rule changes from the plain `bkit` pattern to the `npx bkit` pattern, in both flag spellings, through `codexSpecsForAskRow` in `.bkit/core/engine/install/shell-permissions.ts` and its rendered `.codex/rules/bkit.rules`, and `BKIT_OWNER_CODEX_RULE` in `.bkit/core/engine/checks/after/host-permissions.ts` recognises the `npx` rule as bkit's own (Task 26); nothing else in those files changes. APPROVED by the owner on 2026-12-21 (via the #1094 manager): "or why don't we add the codex version to the allowlist? one exception to accommodate a major host is probably ok no?" and, to the manager's "yes, with a live check (Decision order step 5: fewer moving parts than living with the gap, and it uses Codex's own feature, per Build on the host)", "agreed and approved earlier I think already" (owner, 2026-12-21, via manager). The `npx` form, the rules-file change and the `host-permissions.ts` change: APPROVED by the owner on 2026-12-21 as "Q13 A" ([#1094 comment 7901188553](https://github.com/cbartens/bkit/issues/1094#issuecomment-7901188553)), after live check (c) showed plain `bkit` does not resolve in Codex's command shell.
- Q43, Tasks 23 and 26, approved directly by the owner on 2026-12-21. Update `CANONICAL_REPRESENTATIVES` and the stale comment in `.bkit/core/engine/install/shell-permissions.ts`, regenerate `dist/install/shell-permissions.js`, and update stale Codex fixtures in `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts` and `host-permissions.test.ts`. Keep both flag spellings, the plain-command negative control, managed-run refusal, chaining protections and every other host's behavior. Preserve all permission rules and run all affected tests.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Settled — hosts that cannot prompt:** the owner allowed `--by=owner` there, outside a managed run, on 2026-12-18 ([comment 7840505572](https://github.com/cbartens/bkit/issues/1234#issuecomment-7840505572)).
- **Settled — sensitive-file approval:** approved 2026-12-18 (see Breaking Changes & Naming).
- **Assumption:** the owner accepts one Allow tap per `--by=owner` call, including in worker chats → if wrong, the ask row is dropped for workers and the terminal-only route returns.
- **Settled — owner's direction, plan review 2026-12-19:** the managed-run refusal of `decisions apply --by=owner` stays on Codex and OpenCode unless a verification step, run under the permission settings managed runs actually use (`.bkit/core/.bkit/providers.md` § Smooth managed runs), shows the host prompts or refuses; each host that fails or cannot be run keeps the refusal. Task 3 runs the verification and records the result per host.
- **Assumption [check this first]:** the verification passes on Codex and OpenCode (their own permission file prompts: Codex `prefix_rule` `prompt`, OpenCode `"ask"`; but `opencode --auto` and Codex `approval_policy` / `Full access` settings may turn a prompt into a silent run) → if it fails on a host, that host keeps the managed-run refusal and a managed run is terminal-only there.
- **Q1 — Codex forms the prefix rule cannot match:** a Codex `prefix_rule` matches from the first word, so a full-path or `"$B"` call of `--by=owner` shows no prompt on Codex, and the Codex hook cannot ask. → owner decides.
  - A) Accept the gap and record it in `.bkit/providers.md` — an honest agent writes `bkit decisions apply --by=owner` or `"{BKIT}" ...`; the guard stays the check only where it can ask.
  - B) Keep the managed-run hard refusal on Codex for the forms the rule cannot match — safer, but terminal-only for those forms.
  - Recommended: A) Accept the gap — `Agents mean well` (Project Goals), and B brings back the terminal-only friction the owner ruled out.
  - Default if unanswered: the plan assumes A.
- **Q2 — Cursor `.cursor/cli.json` ask rows:** whether Cursor CLI supports a project-level ask/prompt rule is not confirmed; the plan assumes it does not, so Cursor stays hook-prompted through `bkit-guardrails.cjs` (the guard's `ask`), and Antigravity stays hook-only. Task 2 checks Cursor's own docs first and records the result in `.bkit/providers.md`. → if Cursor does support it, the build stops and asks the owner, because writing that row widens the approved permission-file list.
  - Default if unanswered: the plan assumes Cursor has no project-level ask rule.
- **Live proof on Claude desktop:** the 14 and 18 December 2026 issue comments prove the ask-row prompt in `auto`, `Accept edits` and `Bypass permissions` on Claude desktop, in the manager chat and in a worker chat after a relayed answer. Not yet run: a worker chat with the prompt reaching the phone through Remote Control. Task 4 records what is proven and what is not.
- **Not visible to hooks:** the owner's tap is not passed to any hook, so bkit cannot log it. The `decision-answer` row stays the record.
- **Settled — existing tests that asserted no ask rows (owner, 2026-12-19, via the #1094 manager, "Yes"):** three existing tests asserted that bkit ships no ask row. Each is rewritten to allow exactly the eight `--by=owner` ask rows and stays as strict as before for everything else: `.bkit/core/engine/commands/install/upgrade.integration.test.ts` (the `generatedBashEntries(asksAfter)` assertion near line 3691), `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts` (`.claude/settings.json has no curl/wget ask row`) and `.bkit/core/engine/install/modules/opencode.integration.test.ts` (`reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask`).
- **Settled — #1143 Q3, option A (owner, 2026-12-19, via the #1094 manager, "Yes"):** this change exempts its own rows from the `host-local-ask` advisory in `readLocalAsks`, with its test (Task 7).

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest fix (plan takes it):** one ask row per prompting host plus the guard returning `ask`. It leaves out a bkit-side record of the owner's tap, because hooks cannot see it, and it gives up zero-prompt owner answers. Decision order: Quality code out and Checks over instructions — the host's own prompt is a real gate, not a sentence.
- **Keep the terminal-only route (rejected):** the owner ruled out terminal-only friction (2026-12-14); it conflicts with Runs finish unattended.
- **Symlink / real-path match in the guard (dropped by the owner, 2026-12-18):** a planted link is a deliberate bypass, which `Agents mean well` does not guard against.
- **Cursor `.cursor/cli.json` ask row:** pending Q2; the plan takes the hook-prompted route, which needs no new permission file row (Build on the host).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing who may answer owner-only questions or which questions are owner-only | `Exempt`: this issue changes how the answer is recorded, not who answers | #1153 |
| The manager prompt's wording | `Exempt`: updated in #260's prompt comment once this lands | #260 prompt comment |
| Writing the managed-run marker | `Exempt`: this issue should land before it | #1073 |
| A guard against a symlink to the bkit CLI | `Exempt`: a planted link is a deliberate bypass (owner, 2026-12-18) | none |

## Suggested Scope Expansion

None.

## Security & Privacy

- [ ] **New API Route** — none.
- [ ] **New DB Table/Column** — none.
- [ ] **Role-Gated Mutation** — `--by=owner` is gated by the host's Allow prompt; the guard's `ask` backs the host row.
- [ ] **User Input** — the shell text the guard reads is untrusted; the new "cannot read the program word" rule counts it as bkit only when `decisions apply` and `--by=owner` follow.
- [ ] **PII** — none.
- [ ] **Redirect URL** — none.
- [ ] **Webhook** — none.
- [ ] **New Secret/Env Var** — none.

Only the sensitive-file entries above apply (agent guard and host permission files, owner-approved).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** no package added.
- [ ] **Dependency Versions:** no dependency change.
- [ ] **Existing-Solution Search (reuse over duplicate):** recorded in `Reuse Inventory`.
- [ ] **User Context:** all files read are in the checkout; Cursor/Antigravity capability is a build-start check (Q2).
- [ ] **Project Context:** `docs/decisions.jsonl` rows `1006-settings-rows-generated-from-hook-tables`, `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run`, `1143-prompting-hosts-and-opencode-webfetch-refused-once` read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` assessed in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None. This issue lands before #1073.

### Conditional

- [ ] **Architecture & UI:** `docs/architecture.md` § Install Lifecycle checked; no UI.
- [ ] **Deployments & Setup:** none.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes — install writes host permission files | `docs/architecture.md` § Install Lifecycle (Three Phases) | covered | None. Task 5 runs `bkit upgrade` and `bkit check` so phase 2 and 3 pick up the new rows. |
| technology | `docs/technology.md` | yes — conventions on canonical sources and tests | `docs/technology.md` § Conventions | covered | None. Edit sources, regenerate mirrors, `*.test.ts` / `*.integration.test.ts` naming. |
| security | `docs/security.md` | yes — agent guard and host permission files | `docs/security.md` § Trust boundaries | covered | The § Trust boundaries row says production is "the only ask"; Task 4 updates it to include `--by=owner`. |
| testing | `docs/testing.md` | yes — tier choice and test-first | `docs/testing.md` § Test first, § Unit, § Integration | covered | None. Planned tests use the names the runner reports; no mock of the boundary under test. |
| data-schema | `docs/data-schema.md` | no — no database | none | none | None. |
| design | `docs/design.md` | no — no UI | none | none | None. |
| observability | `docs/observability.md` | no — the owner's tap is invisible to hooks, no new log | none | none | None. |
| deployments | `docs/deployments.md` | no — no CI or release change | none | none | None. |
| capabilities | `docs/capabilities.md` | yes — checked for an existing owner of the ask-row generator | `docs/capabilities.md` § Register (rows for `shell-permissions`) | covered | None. |

## Data Schema Integration

None — no database or schema change.

### Data Schema Usage

None.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Guard asks on `--by=owner` instead of the managed-run refusal (Claude, Cursor); Codex and OpenCode lifted only once verified | `.bkit/core/hooks/guardrails-tiers.js` | `grep -n "PROMPTING_HOSTS\|decisions-owner\|decisions-apply-owner" .bkit/core/hooks/guardrails-tiers.js`; read `classifyShell` and the production-tier `ask` branch; read `.bkit/core/.bkit/providers.md` § Smooth managed runs | `classifyShell` production `ask` (covers Claude/Cursor chat ask), `decisions-owner` row and managed-run `hardVerdict` | EXTEND | Reuse the production-tier ask pattern; change the row's tier and the managed-run branch; the verified-host list sits beside `PROMPTING_HOSTS` in the same file |
| Guard recognises a program word it cannot read as bkit | `.bkit/core/hooks/guardrails-tiers.js` | read `tierRuleHits`, `flagValueIs`, `.bkit/core/hooks/shell-lex.js` `dyn` set | `flagValueIs` already counts an unreadable `--by` value as `owner` | EXTEND | Same "cannot read it, so assume the worst" approach in the `decisions-owner` case |
| `--by=owner` ask/prompt rows in host permission files | `.bkit/core/engine/install/shell-permissions.ts` | `grep -n "ask\|decisions" .bkit/core/engine/install/shell-permissions.ts`; read `buildClaudeShellPermissions`, `renderClaudeSettingsJson`, `buildOpencodeShellPermissions`, `buildCodexRules`; `grep -rn renderClaudeSettingsJson .bkit/core/engine` | Deny-row generators from `SHELL_DENY_TABLE`; `verifyShellPermissionParity`; Codex, OpenCode and Claude writers (`modules/claude.ts`, `opencode.ts`, `codex.ts`) already call these builders | EXTEND | Add the ask rows to the existing builders, driven by the `decisions-apply-owner` table row, so writers and `bkit check` drift pick them up unchanged |
| Cursor ask row | `.bkit/core/engine/install/cloud-env.ts` | read `writeCursorCliPermissionsArtifact`; fetched Cursor's permission docs once (returned unrelated content, so unconfirmed) | `buildCursorShellDeny` (deny only) | EXTEND | No change unless Q2 finds Cursor supports project ask rules; Cursor stays hook-prompted |
| Drift report for a missing ask row | `.bkit/core/engine/checks/before/files.ts` | read `detectTier2JsonDrift` | It compares the consumer file with `renderClaudeSettingsJson` output, so a rendered ask row is compared automatically | EXTEND | No code change; a test lands the behaviour |
| Keep bkit's own `--by=owner` rows out of the `host-local-ask` advisory | `.bkit/core/engine/checks/after/host-permissions.ts` | read `readLocalAsks`, `codexPromptCalls`, `jsonAsks`; #1143 plan Q3 | `readLocalAsks` already collects the rows per file | EXTEND | Filter bkit's generated rows in the one function that collects them (#1143 Q3 A) |
| Provider docs for the row and proof | `.bkit/core/.bkit/providers.md` | `grep -n "by=owner\|Guardrails\|Permissions / auto-approve" .bkit/core/.bkit/providers.md` | § Guardrails, § Permissions / auto-approve, `Shell / destructive` row | EXTEND | Rewrite the "no ask rows" and "production is the only ask" text |

## Architecture & Component Changes

**Ledger rows:** None until Task 4 appends the decision row (key chosen at append time).

### Hooks

#### [MODIFY] `.bkit/core/hooks/guardrails-tiers.js`

- **Existence Check:** the file exists (1459 lines).
- The `decisions-apply-owner` row's tier changes so `classifyShell` can answer `ask`; the managed-run refusal at the `ownerApply` branch gives way to the ask on Claude and Cursor (`PROMPTING_HOSTS`); Codex, OpenCode and Antigravity keep today's verdict (the refusal). `PROMPTING_HOSTS` stays the list of hosts whose hook can show a prompt, so no other tier's behaviour changes.
- Task 3 adds a small list read only by that branch, naming the Codex or OpenCode host whose verification run showed the host prompts or refuses `--by=owner` under the managed-run settings; a host on it is no longer refused in a managed run and the host's own permission row decides (a Codex hook cannot ask). The list is added only if a host passes; a host that fails keeps the refusal.
- The `decisions-owner` case of `tierRuleHits` also counts a word the lexer marks `dyn` as the bkit program word when `decisions apply` follows and `flagValueIs` finds `--by` = `owner`.
- **Reuse Check:** `Reuse Inventory` rows 1 and 2 (EXTEND).

### Install

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`

- **Existence Check:** the file exists (1257 lines).
- Builders emit the `--by=owner` ask rows from the `decisions-apply-owner` row's `programs`, `cliScripts`, `flag` and `value`: Claude four patterns per flag spelling (`Bash(*decisions apply --by=owner)`, `... *)`, `Bash(*decisions apply * --by=owner)`, `... *)`, and the same with `--by owner`); OpenCode `"ask"` globs; Codex `decision = "prompt"` flag-first prefix rules. The file header, `renderClaudeSettingsJson` doc and `verifyShellPermissionParity` stop saying no ask rule is generated; the verifier gains an `ask` effect for this row and lists Cursor and Antigravity as hook-only for it.
- Task 10 replaces the leading-`*` shapes with rows anchored on the bkit program forms (owner, 2026-12-20), and Task 13 makes `verifyShellPermissionParity` also check commands that only quote the owner-answer command.
- **Reuse Check:** `Reuse Inventory` row 3 (EXTEND).

### Docs

#### [MODIFY] `.bkit/core/.bkit/providers.md`, `docs/security.md`, `.bkit/instructions.md`

- **Existence Check:** all three exist.
- Per `Documentation Updates` below.

## Supersession Inventory

None — no file is deleted. The managed-run `--by=owner` hard refusal and the "no ask rows" statement are replaced in place inside files this plan already modifies.

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/providers.md` | § Guardrails and § Permissions / auto-approve: the row per host, the guard's `ask`, per-host proof, which check catches `"$B" decisions apply --by=owner`; Cursor and Antigravity capability from the build-start check; § Guardrails also carries the managed-run owner-ask verification record per host (settings used, result, the guard's managed-run verdict), written in Task 3 |
| `docs/security.md` | § Trust boundaries: the production tier is no longer "the only ask"; `--by=owner` asks too |
| `.bkit/instructions.md` | `guardrails-decisions-owner` entry: the `fires` line (the refusal now applies where the host cannot prompt) |
| `docs/decisions.jsonl` | A row for this change naming `1006-settings-rows-generated-from-hook-tables` as replaced for this command, appended through `bkit ledgers append` |
| `docs/testing.md` | None unless a new test file appears; the four target test files are already listed |

## Rollback Strategy

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **DB** | None | No database. |
| **Code** | `git revert` the build commits, then `bkit upgrade` to regenerate the permission files without the ask rows | Consumers regenerate on their next `bkit upgrade`. |
| **Risk window** | None | No staged rollout. |

Code-only — `git revert` sufficient.

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Owner answers go through the host's Allow prompt

<!-- bkit:task 1 start -->

- [x] **TASK 1:** The guard asks instead of refusing `--by=owner`, and reads the variable form
  - **READ:** `docs/decisions.jsonl`: rows `1143-decisions-apply-by-owner-hard-deny-only-in-managed-run` and `1143-prompting-hosts-and-opencode-webfetch-refused-once`
  - **READ:** `.bkit/core/hooks/shell-lex.js`: the `dyn` set on a parsed command (which words the guard cannot read)
  - **UPDATE:** `SHELL_TIER_TABLE` in `.bkit/core/hooks/guardrails-tiers.js`: the `decisions-apply-owner` row's tier, so `classifyShell` can return `ask`
  - **UPDATE:** `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js`: the `ownerApply` managed-run branch gives Claude and Cursor `{ tier: "ask" }` in chat, workflow and managed modes; Codex, OpenCode and Antigravity keep the current verdict (allowed outside a managed run, hard refusal in one) until Task 3 verifies a host
  - **UPDATE:** `PROMPTING_HOSTS` in `.bkit/core/hooks/guardrails-tiers.js`: stays the list of hosts whose hook can show a prompt, with the owner-ask branch reading it; Codex and OpenCode are not added to it (that would change the production tier too)
  - **UPDATE:** `tierRuleHits` in `.bkit/core/hooks/guardrails-tiers.js`: in the `decisions-owner` case, also count a word the lexer marks `dyn` (`"$B"`, `"${BKIT}"`, `"$(which bkit)"`) as the bkit program word when `decisions apply` follows and `flagValueIs` finds `--by` = `owner`; a variable program word without `decisions apply --by=owner` stays uncaught
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts`: the test `context › decisions apply --by=owner is a hard deny in a managed run only` asserts the refusal this task removes; it is rewritten to the new managed-run verdict
  - **DEPENDS ON:** none
  - **DONE WHEN:** the two unit tests, the five-host parity test and the rewritten managed-run integration test pass; `"$B" decisions apply --by=owner` gets the same verdict as `bkit decisions apply --by=owner` in chat, workflow and managed modes on all five hosts; `git diff` of `guardrails-tiers.js` touches only the approved items
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on the managed-run verdict on Claude being a hard deny where it should be "ask"
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` fails on the variable form getting no verdict at all
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` fails on the installed hooks giving the variable form no verdict
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `decisions apply --by=owner asks in a managed run on Claude` fails on the managed run still returning a hard deny with the fix "NEVER apply a decision as the owner"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Install writes the `--by=owner` ask row into each prompting host's permission file
  - **READ:** `.bkit/core/engine/install/cloud-env.ts`: `writeCursorCliPermissionsArtifact` (Cursor `.cursor/cli.json` today holds allow and deny only); confirm in Cursor's own docs, at build start, whether the CLI supports a project-level ask rule, and stop and ask the owner if it does (Q2)
  - **READ:** `.bkit/core/engine/checks/before/files.ts`: `detectTier2JsonDrift` (compares `.claude/settings.json` with `renderClaudeSettingsJson` output)
  - **UPDATE:** `buildClaudeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: return an `ask` list with the eight `Bash(...)` rows (four shapes per flag spelling, `--by=owner` and `--by owner`), generated from the `decisions-apply-owner` row
  - **UPDATE:** `renderClaudeSettingsJson` in `.bkit/core/engine/install/shell-permissions.ts`: write `permissions.ask` from that list; non-bkit `ask` entries already in the template stay
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: add the `"ask"` globs for the same forms after the deny globs
  - **UPDATE:** `buildCodexRules` in `.bkit/core/engine/install/shell-permissions.ts`: add flag-first `decision = "prompt"` prefix rules (`bkit decisions apply --by=owner`, `--by owner`) with `match` / `not_match` examples
  - **UPDATE:** `evaluateCodexShellVerdict` in `.bkit/core/engine/install/shell-permissions.ts`: read a `prompt` rule as `ask`, so the verdict type covers it
  - **UPDATE:** `verifyShellPermissionParity` in `.bkit/core/engine/install/shell-permissions.ts`: an `ask` effect for the `decisions-apply-owner` row against `classifyShell`, with Cursor and Antigravity listed as hook-only for it; the "forbidden only" and "no ask rule is generated" statements go, including the file header
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: the tests `generated host patterns match classifyShell on every host and fail on table drift` and `the generated permissions carry no ask row and OpenCode bash keys hold only deny globs` assert no ask rows and are rewritten
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: the `permissions-parity` describe gains the `--by=owner` rows
  - **UPDATE:** `.bkit/core/engine/checks/before/files.integration.test.ts`: a drift test for the missing ask row, next to `detectTier2JsonDrift flags missing generated Bash deny and ask rules in .claude/settings.json`
  - **UPDATE:** `.bkit/core/engine/commands/install/upgrade.integration.test.ts`: the `generatedBashEntries(asksAfter)` assertion in `#1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver` allows exactly the eight `--by=owner` ask rows and nothing else (owner, 2026-12-19)
  - **UPDATE:** `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`: `.claude/settings.json has no curl/wget ask row` allows exactly the eight `--by=owner` ask rows and still refuses a curl or wget ask row (owner, 2026-12-19)
  - **UPDATE:** `.bkit/core/engine/install/modules/opencode.integration.test.ts`: `reconcileOpencodeJson — the shipped config holds no sudo, curl, wget or webfetch ask` allows exactly the eight `--by=owner` ask globs and still refuses a sudo, curl, wget or webfetch ask (owner, 2026-12-19)
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the install tests in the matrix pass; `verifyShellPermissionParity()` returns no findings; `bkit check` reports `tier2-json-drift` for a `.claude/settings.json` without the ask rows; `.cursor/cli.json` generation is unchanged unless Q2 changed the plan
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` fails on `permissions.ask` being empty
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` fails on no "prompt" rule and no `"ask"` glob being written
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated host patterns match classifyShell on every host and fail on table drift` fails on the generated Claude `ask` list being empty where this task expects the eight rows
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails on no `--by=owner` ask row being rendered
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` fails on the installed Claude settings and OpenCode config holding no ask row
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` fails on no drift finding being returned

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Verify Codex and OpenCode prompt under the managed-run settings, and lift the refusal only on a host that passes
  - **READ:** `.bkit/core/.bkit/providers.md`: § Smooth managed runs (the Codex row: `Custom (config.toml)` with `approval_policy`, and `Full access`; the OpenCode row: `opencode --auto`), the settings the verification runs under
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: the Codex `prompt` rule and the OpenCode `"ask"` glob Task 2 generates; `codex execpolicy check` (installed; `codex execpolicy check --help` for its flags) reads the generated Codex rule file
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails gets a managed-run owner-ask verification record, one row per host (Claude Code, Codex, Cursor, OpenCode, Antigravity) with the settings used, the result (`prompted`, `refused`, `ran silently` or `not run`) and the guard's managed-run verdict (`ask`, `host rule` or `refuse`). Claude Code and Cursor are `ask`, Antigravity is `refuse`
  - **UPDATE:** `.bkit/core/hooks/guardrails-tiers.js`: only if a host passes, a small list beside `PROMPTING_HOSTS` that holds that host and is read only by the `ownerApply` managed-run branch, so the host is no longer refused there and its own permission row decides; no host passes → no list is added and no refusal changes
  - **UPDATE:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`: the managed-run verdict test reads the verification record and compares it with the guard's real verdict on each of the five hosts
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** the verification ran for Codex and OpenCode under every managed-run setting `providers.md` § Smooth managed runs names for that host, in a scratch consumer outside the repo installed with Task 2's generated rows, against a throwaway decision file and no real decision: a host passes only if no `decision-answer` row is written without a prompt or refusal under any of those settings; a host that ran silently under any setting, or could not be run, is recorded as failed and keeps the refusal; the record exists in `providers.md` for all five hosts; the parity test passes; `git diff` of `guardrails-tiers.js` adds a host only where the record says `prompted` or `refused`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on providers.md holding no verification record for any host

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Docs and decision row
  - **READ:** `docs/security.md`: § Trust boundaries (the "production (the only ask ...)" wording)
  - **READ:** `.bkit/authoring.md`: § Which Sections Apply and § Before You Save, before editing the agent-read files below
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails and § Permissions / auto-approve get the row per host (Claude `permissions.ask`, Codex `prefix_rule` `prompt`, OpenCode `"ask"`, Cursor hook-prompted, Antigravity hook-only), the guard's `ask`, the Codex and OpenCode managed-run result from Task 3 (a host that failed or was not run keeps the refusal, so a managed run there is answered from a terminal), and the proof per host: the 14 and 18 December 2026 live runs on Claude desktop (`auto`, `Accept edits`, `Bypass permissions`; manager chat and worker chat), with the Remote Control phone route and a worker chat over it recorded as not yet run; the Cursor and Antigravity capability check from Task 2
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § Guardrails says per host which check catches `"$B" decisions apply --by=owner`: a Claude `*decisions apply ...` ask row or an OpenCode wildcard row can match it; a Codex `prefix_rule` matches from the first word and cannot, so on Codex the form is not prompted (Q1)
  - **UPDATE:** `docs/security.md`: § Trust boundaries names `--by=owner` as a second ask beside production
  - **UPDATE:** `.bkit/instructions.md`: the `guardrails-decisions-owner` entry's `fires` line, then run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and apply `pnpm instructions:sync` only when the report shows this change
  - **UPDATE:** `docs/decisions.jsonl`: a row for this change, naming `1006-settings-rows-generated-from-hook-tables` as replaced for this command, appended through `bkit ledgers append` (never a shell write)
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the docs describe the shipped behaviour (no remaining "no ask rows" or "only ask" text for this command in `providers.md` and `security.md`); the decision row exists in `docs/decisions.jsonl`; `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected change
  - **TEST FIRST:** n/a — docs and ledger, no behaviour change

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Rebuild, regenerate the mirrors and dogfood
  - **READ:** `.agents/rules.md`: § Repo Authoring (`Engine builds`, `Install to mirror`, `Verify before complete`)
  - **UPDATE:** `.claude/settings.json`: regenerated by `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once, at the end (a generated file, never a hand edit)
  - **UPDATE:** `.codex/rules/bkit.rules`: regenerated by the same upgrade
  - **UPDATE:** `.opencode/opencode.json`: regenerated by the same upgrade
  - **READ:** `package.json`: the `build` script that rewrites `dist/` after the `.bkit/core/engine/**/*.ts` edits (the caller stages it)
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm build` is clean; after the upgrade `.claude/settings.json` holds the eight `--by=owner` ask rows, `.codex/rules/bkit.rules` the `prompt` rules and `.opencode/opencode.json` the `"ask"` globs; `bkit check` is clean; a fresh scratch consumer installed from `node dist/cli.js` has the same rows on disk; the four planned test files pass in one run
  - **TEST FIRST:** n/a — build output and generated mirrors; the behaviour is covered by Tasks 1, 2 and 3

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Keep the deny rows winning, and keep bkit's own rows out of `bkit check`

<!-- bkit:task 6 start -->

- [x] **TASK 6:** The OpenCode `--by=owner` ask globs no longer override a deny glob
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: `buildOpencodeShellPermissions` (the map is in last-match-wins order) and `evaluateOpencodeShellVerdict`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: place the eight `--by=owner` `"ask"` globs so every deny glob that also matches the command (`sudo *` and the other deny rows) still wins; the deny globs and the ask globs themselves are unchanged
  - **UPDATE:** `.opencode/opencode.json`: regenerated by `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once, at the end (never a hand edit)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the test below passes; `verifyShellPermissionParity()` returns no findings; the regenerated `.opencode/opencode.json` holds the same globs and verdicts as before, in an order where `sudo bkit decisions apply --by=owner` resolves to `deny` and `bkit decisions apply --by=owner` to `ask`; `bkit check` is clean
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` fails on the `--by=owner` ask glob, placed after the `sudo *` deny glob, winning under OpenCode's last-match order

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules
  - **READ:** `.bkit/core/engine/checks/after/host-permissions.ts`: `readLocalAsks`, `codexPromptCalls`, `jsonAsks`
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: the Codex `prompt` rules and Claude ask rows Task 2 generates, which define bkit's own rows
  - **UPDATE:** `readLocalAsks` in `.bkit/core/engine/checks/after/host-permissions.ts`: leave out bkit's own `--by=owner` rows, matched against the rows bkit generates (the Codex `prompt` rules in `.codex/rules/bkit.rules` and the `permissions.ask` rows in `.cursor/cli.json`); a file left with no other ask row raises no advisory, and every other ask row is reported as today
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the `Destructive commands` row of § Guardrails, where it says `bkit check` reports a consumer's ask rows as an advisory, also says bkit's own `--by=owner` rows are not reported
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the three tests below pass; `bkit check` on this repo and on a fresh scratch consumer installed from `node dist/cli.js` raises no `host-local-ask-codex-rules-bkit-rules` advisory; the existing `host-permissions.test.ts` tests pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory` fails on `host-local-ask-codex-rules-bkit-rules` being reported for bkit's own rows
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `another prompt rule beside bkit's own --by=owner rows is still reported, and only it is counted` fails on the finding counting bkit's own two rows as well
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` fails on `host-local-ask-cursor-cli-json` being reported for bkit's own rows

<!-- bkit:task 7 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Planned tests the build took over

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Take over `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` from TASK 2
  - **DEPENDS ON:** 7
  - **DONE WHEN:** `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails until TASK 7's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 2 at blob def079b3c9ed5440c410b0d563630b1571dc2293

<!-- bkit:task 8 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** In a bkit-manage run on Cursor, an agent that misreads or is fed an answer records `decision-answer` with `by: owner` without the owner if Cursor's run settings let the hook's `ask` through, because the managed-run refusal was lifted for Cursor without the verification run the owner required for the same risk on Codex and OpenCode — gaps carried by TASK 15
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1354` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q1 `Fix now`): Cursor keeps the managed-run refusal until a Cursor verification run passes. `classifyShell` refuses `decisions apply --by=owner` on host `cursor` in managed mode with the managed-run refusal fix; its chat and workflow verdicts and Claude's are unchanged. A Cursor that later passes the verification run joins the same list Codex and OpenCode join, so `PROMPTING_HOSTS` keeps its meaning for every other tier. In `.bkit/core/.bkit/providers.md` § Guardrails, the Cursor row of the owner-answer verification record replaces `not run` with the field-test results, written as the plain current state (the field tests are [#1282 IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183) and [#1282 CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096); these links stay in the plan and decision rows): Cursor IDE 3.35.11 ran every owner-answer form, the `"$B"` form included, with no prompt; Cursor CLI in a Cursor-only repo ignores `.cursor/cli.json` `ask` rows (deny rows load) and ran it with no prompt; Cursor CLI prompted in every mode only through its Claude-compat layer when `.claude/settings*.json` was present; Cursor runs no bkit hook today because `hooks.json` uses the unknown `sessionStop` event. The row's verdict reads `refuse`, and its result says Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`. `providers.md` ships to consumers, so it names no bkit issue number and no tracker link (manager, 2026-12-20). No doc says Cursor asks or prompts for an owner answer in a chat or a workflow. A `docs/decisions.jsonl` row records the owner's direction. The three tests below pass with Cursor's managed-run expectation changed to the refusal
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on `classifyShell` returning `{ tier: "ask" }` for host `cursor` in managed mode once the test expects the refusal there (taken over from Task 1; the name stays, the Cursor managed-mode expectation changes)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` fails on the installed Cursor hook answering `ask` in a managed run once `expectedOwnerApply` expects `deny` for Cursor there (taken over from Task 1)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on the record's Cursor verdict reading `ask` once the test expects `refuse` for a host whose result is `not run` (taken over from Task 3)

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A worker commits, echoes or posts a comment that only quotes the owner-answer command, and Claude stops it for an owner Allow tap (refused outright in a headless session), because the generated ask globs start with a bare `*` and match text inside quotes while the guard ignores it
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:252` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20: the scope addition "anchor its rows in this build", answered "yes all five", and `build-decision-1-2.md` Q2 `Fix now`): the generated Claude `permissions.ask` rows and OpenCode `"ask"` globs are built from the `decisions-apply-owner` row's `programs` and `cliScripts` and start with a bkit program form, never a bare `*`. The forms that still get `ask` from both: bare `bkit`, a relative path (`./node_modules/.bin/bkit`), an absolute path, a quoted absolute path (the `"/…/bkit"` form the workflows substitute for `"{BKIT}"`), `node …/dist/cli.js` and `node …/cli.ts` through `tsx`, `pnpm bkit` / `pnpm exec bkit` / `npx bkit`, and each of these after `cd … &&`, in both flag spellings. A command that only quotes the phrase in another program's arguments gets no ask: an `echo` appending a note to `tmp/probe.md`, `git commit --allow-empty -m` with a message naming it, `gh issue comment --body` and `printf`. The `"$B"` variable form is left to the guard hook's `ask` (Claude Code and Cursor), and `.bkit/core/.bkit/providers.md` § Guardrails says so, including that OpenCode outside a managed run then shows no prompt for it. The Task 6 order (every ask glob before the first deny glob) holds. `readLocalAsks` in `.bkit/core/engine/checks/after/host-permissions.ts` treats the anchored rows as bkit's own. `providers.md` § Guardrails (Owner answers row and the `"$B"` paragraph) describes the anchored rows, and its Cursor line says, as plain current state with no bkit issue number, that Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`. The probe strings live only in test data, never on a command line
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone` fails on the `echo`, `git commit --allow-empty -m`, `gh issue comment --body` and `printf` commands that only quote the phrase getting `ask` from `evaluateClaudeBash` and `evaluateOpencodeBash`, while the bare, `./node_modules/.bin/bkit`, quoted absolute path and `node …/dist/cli.js` forms must still get `ask`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails on its own-row shape check expecting a leading `*` once the check expects rows that start with a bkit program form (taken over from Task 8)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` fails on the generated rows differing from `OWNER_ASK_ROWS` once that list holds the anchored rows (taken over from Task 2)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated host patterns match classifyShell on every host and fail on table drift` fails on the generated Claude ask rows equalling the leading-`*` `OWNER_ASK_ROWS` once the test expects every row to start with a bkit program form and the bare-`bkit` rows to be present (taken over from Task 2)
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` fails on the anchored rows being reported as `host-local-ask` once the test's rows are the anchored ones (taken over from Task 7)
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` fails on its settings holding the leading-`*` rows once it builds them from the anchored rows (taken over from Task 2)

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** Every owner answer on Claude Code and Cursor shows an Allow prompt that calls it "a production command" and points to `.agents/rules.md` § Git, CI & Merges, because `composeAdvice` has a single `ask` text and the guard now returns `ask` for the owner-answer row — gaps carried by TASK 16
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-advice.js:50` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q3 `Fix now`): the owner approved the `Sensitive-file changes` entry for `.bkit/core/hooks/guardrails-advice.js`. `composeAdvice` gives the `decisions-apply-owner` ask its own text, saying the command records an answer as the owner and only the owner approves it, on Claude Code (`permissionDecisionReason`) and Cursor (`user_message` and `agent_message`). The production ask text is unchanged. `.bkit/instructions.md` carries an entry for the new text, and the `guardrails-ask` fires line names the production tier only. The test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` fails on the Claude hook's `permissionDecisionReason` and the Cursor hook's `user_message` for `bkit decisions apply --by=owner` reading "this is a production command"

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** An owner answer chained in one command with a `.env` read, an off-allowlist fetch or a refused-once git or `gh` change gets only the owner-answer Allow prompt on Claude Code and Cursor, so the owner approves the hidden part without its secret-read or fetch warning. In a bkit-manage run, where that command was a hard deny, it is now an ask
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1430` · **Round:** 1
  - **DONE WHEN:** `classifyShell` gives a hard deny, with a fix telling the agent to run the owner answer as a call of its own, for every command that holds an owner answer plus a production, refused-once, secret-read, fetch or analysis-limit hit, on all five hosts and in chat, workflow and managed modes. A lone owner answer keeps its current verdict on each host. The fix is a hard deny, not a refused-once hold, because an identical retry of a held call would run the owner answer with no hook prompt on Cursor. The test `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a production command in a direct chat is refused, not asked as production alone` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` fails on `classifyShell` returning `{ tier: "ask", id: "decisions-apply-owner" }` on Claude and Cursor for an owner answer joined by `&&` to a `.env` read, an off-allowlist `curl` and `gh pr close`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a production command in a direct chat is refused, not asked as production alone` fails on `classifyShell` returning the production ask, whose `what` does not name the owner answer, on Claude in chat mode

<!-- bkit:task 12 end -->
<!-- bkit:task 13 start -->

- [x] **TASK 13:** Any Bash command that only quotes the owner-answer phrase (a commit message, an `echo` argument, a `gh` comment body, a ledger summary, a `grep` pattern) raises the owner-answer Allow prompt on Claude Code and OpenCode while the guard stays silent. The owner learns to tap Allow on prompts that record nothing, managed-run workers stall on them, and headless `claude -p` workers have those commands denied
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:252` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q4 `Fix now`, the same anchoring as Task 10): `verifyShellPermissionParity` also runs a fixed set of commands that only quote the owner-answer phrase in another program's arguments (`echo`, `git commit -m`, `gh issue comment --body`, `printf`) through the Claude rows and OpenCode globs, and reports a finding when a row or glob asks for one while `classifyShell` stays silent. With Task 10's anchored rows it reports none. A `docs/decisions.jsonl` row records the anchoring direction (one row for Tasks 10 and 13). The test `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent` fails on the verifier returning no finding when given a leading-`*` owner-answer ask row, because it checks only samples built from each glob

<!-- bkit:task 13 end -->
<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Group 4 verification gaps

<!-- bkit:task 15 start -->

- [x] **TASK 15:** The Task 9 planned test crashes before it checks anything, and two docs still describe the owner-answer verdict as it was before Task 9
  - **DEPENDS ON:** 13
  - **DONE WHEN:** Decision pause `build-decision-1-3.md` Q1 and Q3 `Fix now` (by: manager). In `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, the test below loads `classifyShell` before its first use, and its expectations stay as Task 9 set them (Cursor refused in a bkit-manage run, asked in chat and workflow). The Guardrails row of `.bkit/core/.bkit/prompts.md` states the current owner-answer behaviour: the generated Claude Code ask rows and OpenCode ask globs start with a bkit program form; Claude Code asks in every mode; Cursor's hook asks in chat and workflow and refuses in a bkit-manage run, and Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; Codex, OpenCode and Antigravity refuse in a bkit-manage run. It names no row count unless a sentence without the number cannot say the same. The `guardrails-decisions-owner` entry's source in `.bkit/instructions.md` names Cursor among the hosts that refuse in a bkit-manage run, changed per `.agents/rules.md` § Shared wording sync (the no-write `instructions.ts` report first, the sync only when it shows the expected change). Neither doc names a bkit issue number. `bkit upgrade` re-renders the copies. The test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on `ReferenceError: Cannot access 'classifyShell' before initialization`, because its Cursor lines call `classifyShell` before `const { classifyShell } = loadParts(...)` (taken over from Task 9; the name and the expectations stay)

<!-- bkit:task 15 end -->
<!-- bkit:task 16 start -->

- [x] **TASK 16:** Cursor's Allow prompt for an owner answer still reads "confirm this production command", because the headline is a fixed string in `decideShell`'s `case "ask"` of `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`
  - **DEPENDS ON:** 13
  - **DONE WHEN:** Decision pause `build-decision-1-3.md` Q2 `Fix now` (by: manager), under the owner's approval of 2026-12-20 in `Sensitive-file changes`. In `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideShell` `case "ask"`, a verdict with `v.id === "decisions-apply-owner"` gets a headline that names an owner answer, not a production command; every other `ask` keeps the current headline, and nothing else in that file changes. `bkit upgrade` re-renders the installed copy. The test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` fails on the Cursor hook's `user_message` for an owner answer reading "bkit Cursor guardrails: confirm this production command" (carried from Task 11; the test is unchanged)

<!-- bkit:task 16 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Planned tests the build took over

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Take over `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` from TASK 2
  - **DEPENDS ON:** 13
  - **DONE WHEN:** `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` fails until TASK 13's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 2 at blob def079b3c9ed5440c410b0d563630b1571dc2293

<!-- bkit:task 14 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 17 start -->

- [x] **TASK 17:** On OpenCode outside a bkit-manage run, and on Cursor CLI through its Claude-compat layer, an agent runs `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (the relative `node_modules/.bin` path with no leading `./`) and the `decision-answer` row is written with `by: owner` and no Allow prompt, because the anchored ask rows only cover `./*/bkit`, `/*/bkit` and `"/*/bkit"` paths while the guard, which counts that form as an owner answer, stays silent on OpenCode outside a managed run and does not run on Cursor
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:259` · **Round:** 2
  - **DONE WHEN:** Under the owner's prefix set in `tmp/1234-anchor-scope.md` (topic `anchor-owner-answer-ask-rows`, "a node_modules/.bin path"): `askProgramForms` also emits the relative `node_modules/.bin` path forms (`node_modules/*/bkit`, `../*/bkit` and a quoted `"./*/bkit"`), none starting with a bare `*`, in every glob shape and after `cd * &&`; those forms get `ask` from the generated Claude rows and OpenCode globs; the Task 6 order holds; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still treats every generated row as bkit's own; `verifyShellPermissionParity` also runs a fixed list of the guard's owner-answer forms (those `providers.md` says the rows cover) through the Claude rows and OpenCode globs and reports, naming the command, each one that `classifyShell` asks for and no row or glob asks for; `providers.md` § Guardrails (Owner answers row and the `"$B"` paragraph) lists the path forms the rows cover and names the forms left to the hook (a shell variable, an environment assignment or wrapper before the program, `~`, `npx -y`, `bash -c`, a `$(…)` substitution), saying that on OpenCode outside a bkit-manage run and on Cursor these run with no prompt
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit` fails on `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, `../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` and `"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches` fails on `verifyShellPermissionParity({ dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] } })` returning no finding that names `node_modules/.bin/bkit decisions apply --by=owner`, because the verifier never runs the guard's owner-answer forms through the rows

<!-- bkit:task 17 end -->
<!-- bkit:task 18 start -->

- [x] **TASK 18:** An agent quotes the flag value, `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A` (or `--by='owner'`, `"--by=owner"`, `--by="$WHO"`), and on OpenCode outside a bkit-manage run and on Cursor CLI the owner answer is recorded with no Allow prompt, because the generated rows and globs only spell `--by=owner` and `--by owner` while the guard reads the value after quote removal (and counts a variable value as `owner`) and stays silent there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:245` · **Round:** 2
  - **DONE WHEN:** Under the plan's Edge Cases row for `--by`: `askFlagSpellings` also yields the quoted spellings `--by="owner"`, `--by='owner'` and `"--by=owner"`, and the variable-value spellings `--by=$*` and `--by="$*"`, each in all four glob shapes for every program form; `codexSpecsForAskRow` is unchanged; `providers.md` § Guardrails (Owner answers row) names the quoted and variable spellings the Claude rows and OpenCode globs cover; the Task 6 order holds and `verifyShellPermissionParity()` returns no findings; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still matches every generated row
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value` fails on `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A`, `bkit decisions apply --by='owner' --file=d.md --answer=Q1=A` and `bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`

<!-- bkit:task 18 end -->
<!-- bkit:task 19 start -->

- [x] **TASK 19:** On OpenCode in a direct chat or a workflow, an agent that misreads an answer, or follows an injected one, records an owner answer with no prompt by writing the owner-answer command with a relative `node_modules/.bin/bkit` path, `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` before it, a `timeout` or `VAR=…` prefix, a single-quoted or quoted relative path, or `node "…/cli.js"`: the anchored ask globs match none of these and the OpenCode guard says nothing outside a bkit-manage run, although it parses each as the owner-answer row
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:259` · **Round:** 2
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-4.md` Q1 `Fix now`, route (a) limited to the forms an honest agent writes; approved in `Sensitive-file changes`): `askProgramForms` also emits `pnpm -s bkit`, `npx @cbartens/bkit`, `node "…/cli.js"` (a quoted `cli.js` path), a quoted relative bkit path and a `cd …;` prefix, none starting with a bare `*`; each form gets the ask rows in both flag spellings (`--by=owner`, `--by owner`) and after `cd * &&`; those forms get `ask` from the generated Claude rows and OpenCode globs; the quote-only commands that Task 10's tests keep silent (`echo`, `git commit -m`, `gh issue comment`, `printf` carrying the phrase) still get no `ask`; the Task 6 order holds; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still treats every generated row as bkit's own; the fixed form list that Task 17's `verifyShellPermissionParity` check runs also holds each form above, so the check covers every form the rows claim; the wrapper forms (a `timeout` or `VAR=…` prefix) stay on Task 17's `providers.md` list of forms that run with no prompt on OpenCode outside a bkit-manage run and on Cursor; `providers.md` § Guardrails (Owner answers row) names the added forms
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms` fails on `pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, `npx @cbartens/bkit decisions apply --by owner --file=d.md --answer=Q1=A`, `node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A`, `"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A` and `cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the widened owner-answer ask rows still give no ask for a command that only quotes the phrase` fails on `echo`, `git commit --allow-empty -m` and `gh issue comment --body` commands whose quoted text holds the owner-answer phrase after `pnpm -s bkit` or `npx @cbartens/bkit` getting `ask` from `evaluateClaudeBash` or `evaluateOpencodeBash`

<!-- bkit:task 19 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: One standard form for owner answers (option E)

<!-- bkit:task 20 start -->

- [x] **TASK 20:** An agent that writes the owner-answer command in any of the many forms the guard counts (bare `bkit`, `"$B"`, `pnpm -s bkit`, `npx`, `node …/cli.js`, a relative path, `--by owner`, a quoted or variable value, `--by=owner` after another flag) gets a verdict that depends on the host and mode, so no small Allow list covers them all; the guard should accept one standard form and refuse the rest with the command to retry
  - **DEPENDS ON:** 17, 18, 19
  - **DONE WHEN:** Owner direction (2026-12-21, via the #1094 manager, option E, "ok do it"; approved in `Sensitive-file changes`) and manager decision (2026-12-21, by: manager, `Decision order` step 3: the standard form's path is exactly what `resolveBkitBinary` returns, because workflows print that path as `{BKIT}`): the standard form is `"<BKIT>" decisions apply --by=owner <other flags>`, where `<BKIT>` is the path `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts:69`) returns for the main checkout (the directory above `git rev-parse --git-common-dir`, so a worktree resolves to the main checkout): `<root>/node_modules/.bin/bkit` when it exists, else the first executable `bkit` on PATH; the path is in double quotes, `--by=owner` is the first flag, and an optional `cd <dir> && ` prefix is allowed; `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` keeps its `decisions-owner` match for every spelling, gives the standard form today's verdict on each host and mode (`ask` on Claude and Cursor in every mode; outside a bkit-manage run no refusal on Codex, OpenCode and Antigravity; the managed-run refusal kept on Codex, OpenCode and Antigravity), and refuses every other owner-answer spelling on every host and in every mode (chat, workflow, managed), the pre-Step-1 `"$(dirname …)/node_modules/.bin/bkit"` form included; each such refusal's `fix` holds the exact retry command: the resolved `<BKIT>` path in double quotes, `decisions apply --by=owner`, then the original command's other flags in their order; an owner answer chained with another command keeps its chained-command refusal; the guard's path lookup is shared with `resolveBkitBinary` or, where the hook cannot import engine code, a test keeps the two in step; the host hook copies (`.bkit/core/.claude/hooks/bkit-guardrails.cjs`, `.bkit/core/.codex/hooks/bkit-guardrails.cjs`, `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`, `.bkit/core/.opencode/plugin/bkit-guardrails.js`, `.bkit/core/.agents/plugins/bkit/hooks/bkit-guardrails.cjs`) carry the change and `bkit upgrade` re-renders the installed copies; Codex rules (`.codex/rules/bkit.rules`) are unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on the bare `bkit decisions apply --by=owner` and `--by owner` forms getting `ask` on Claude and no refusal on Codex outside a managed run, where the standard form keeps those verdicts and the other forms are refused: Task 20 changes this Task 15 test's expectation, so the build takes it over
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` fails on `"$B"`, `"${BKIT}"` and `"$(which bkit)"` getting `ask` on Claude instead of a refusal whose `fix` names the resolved bkit path: the build takes this Task 1 test over
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` fails on the lone bare `bkit` owner answer getting `ask` on Claude and no refusal on Codex outside a managed run: the build takes this Task 12 test over
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path` fails on `bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, `pnpm -s bkit decisions apply --by=owner --file=d.md`, `"$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" decisions apply --by=owner --file=d.md` and `"<BKIT>" decisions apply --file=d.md --by=owner` not being refused, or being refused with a `fix` that is not `"<BKIT>" decisions apply --by=owner --file=d.md …` for a fixture repo's resolved path
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `the guard's bkit path lookup matches resolveBkitBinary for a pinned bkit, a PATH bkit and a worktree` fails on the guard resolving no path, or a path other than `resolveBkitBinary`'s, for a fixture main checkout with `node_modules/.bin/bkit`, one with only a `bkit` on PATH, and a linked worktree of the first
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` fails on the variable form getting `ask` on Claude and no refusal outside a managed run instead of the same refusal on all five hosts: the build takes this Task 9 test over
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on its live calls using the bare and `--by owner` forms, which are now refused, where the standard form must give the record's verdict: the build takes this Task 9 test over
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` fails on the bare `bkit` owner answer getting `ask` on Claude and Cursor, where the standard form must carry that reason: the build takes this Task 16 test over
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `decisions apply --by=owner asks in a managed run on Claude` fails on `bkit decisions apply --by=owner` and `"$B" …` getting `{tier:"ask"}` in a real managed run, where only the standard form asks and the others are refused with the retry command: the build takes this Task 1 test over

<!-- bkit:task 20 end -->
<!-- bkit:task 21 start -->

- [x] **TASK 21:** The generated owner-answer Allow-list rows (2016 Claude rows, 2016 OpenCode globs) name forms the guard now refuses, so `verifyShellPermissionParity` takes seconds per call and three `shell-permissions.test.ts` cases time out
  - **DEPENDS ON:** 20
  - **DONE WHEN:** Owner direction (2026-12-21, option E; approved in `Sensitive-file changes`): `shell-permissions.ts` generates owner-answer Claude ask rows and OpenCode ask globs for the standard form only: a double-quoted absolute path ending in `/bkit`, so it matches both a pinned `…/node_modules/.bin/bkit` and a PATH bkit, then `decisions apply --by=owner` and the other flags, with and without a `cd * && ` prefix; no row starts with a bare `*`; the build log reports the exact patterns and the count per host; `.claude/settings.json`, `.opencode/opencode.json` and their `.bkit/shared/` sources are re-rendered; `codexSpecsForAskRow` and `.codex/rules/bkit.rules` are unchanged; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` matches every generated row; `verifyShellPermissionParity()` returns no findings and its fixed form list holds the standard form; the three cases `generated host patterns match classifyShell on every host and fail on table drift`, `the parity check reports a row that is neither rendered nor on the host's hook-only list` and `the parity check reports a table row that a host's built output carries no entry for` pass with `--testTimeout=5000`; `the widened owner-answer ask rows still give no ask for a command that only quotes the phrase` still passes. The six tests below in `.bkit/core/engine/install/shell-permissions.test.ts` pass with the approved standard-form expectations: `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone`; `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit`; `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches`; `the owner-answer ask rows ask for a quoted or variable --by value`; `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms`; and `the owner-answer ask rows name only the standard form on Claude and on OpenCode`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `generated host patterns match classifyShell on every host and fail on table drift` fails on the Claude rows still holding `Bash(bkit decisions apply --by=owner)` and the other bare rows: the build takes this Task 10 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` fails on the OpenCode globs asking for the bare, relative-path and `cli.js` forms, where only the standard form asks and the Codex part is unchanged: the build takes this Task 14 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails on the generated rows holding the bare rows and OpenCode asking for `bkit decisions apply --by=owner`: the build takes this Task 10 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` fails on the bare, `--by owner`, relative-path and `cli.js` forms getting `ask`, where only the standard form with and without `cd * && ` asks: the build takes this Task 10 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone` fails on `bkit`, `./node_modules/.bin/bkit`, `pnpm bkit` and `npx bkit` owner answers getting `ask` from the rows: the build takes this Task 10 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit` fails on the relative path forms getting `ask` from the rows: the build takes this Task 17 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches` fails on the reported form being `node_modules/.bin/bkit decisions apply --by=owner`, which the guard now refuses, where it must be the standard form: the build takes this Task 17 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value` fails on `--by="owner"`, `--by owner` and bare `--by=owner` with a bare `bkit` getting `ask` from the rows: the build takes this Task 18 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms` fails on those forms getting `ask` from the rows: the build takes this Task 19 test over
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows name only the standard form on Claude and on OpenCode` fails on the generated Claude rows and OpenCode globs numbering 2016 each and including forms other than the double-quoted absolute `/bkit` path with `--by=owner` first

<!-- bkit:task 21 end -->
<!-- bkit:task 22 start -->

- [x] **TASK 22:** `.bkit/instructions.md` lists none of the generated owner-answer rows and `providers.md` describes the many forms, while the integration surfaces still expect the old rows
  - **DEPENDS ON:** 21
  - **DONE WHEN:** `.bkit/instructions.md` groups every shipped row and its `opencode-permission` entry matches `.bkit/shared/.opencode/opencode.json`, so `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `providers.md` (`.bkit/core/.bkit/providers.md` and the rendered `.bkit/providers.md`) § Guardrails describes the standard form, that the guard refuses every other owner-answer spelling with the retry command, which rows each host carries, and that Codex prompt rules name only the bare form, so on Codex outside a bkit-manage run the standard form gets no rule prompt; the plan's two live checks under `Manual Verification` have their results recorded in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` fails on `bkit decisions apply --by=owner` getting `ask` from the rendered OpenCode config, where the standard form asks and the sudo deny holds: the build takes this Task 6 test over
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` fails on the bare, absolute-path and `cli.js` forms being expected as `ask` on Claude, OpenCode and Cursor, where only the standard form asks: the build takes this Task 2 test over
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` fails on the expected rows being `Bash(bkit decisions apply --by=owner)` and `Bash(bkit decisions apply * --by owner *)`, where the missing row is a standard-form row: the build takes this Task 10 test over

<!-- bkit:task 22 end -->

<!-- bkit:group 8 end -->

<!-- bkit:group 9 start -->

### TASK GROUP 9: Codex exception to the standard form (npx bkit)

<!-- bkit:task 23 start -->

- [x] **TASK 23:** On Codex, the owner-answer standard form is `npx bkit decisions apply --by=owner …`: Codex's command shell (`/bin/zsh -lc`) has no `node_modules/.bin` on `PATH`, so neither plain `bkit` nor a form Codex's prefix rules can match without a machine path runs there (live check (c)), and `npx` finds the project's own bkit
  - **DEPENDS ON:** 20, 21, 22
  - **DONE WHEN:** Owner direction (2026-12-21, "Q13 A", [#1094 comment 7901188553](https://github.com/cbartens/bkit/issues/1094#issuecomment-7901188553); approved in `Sensitive-file changes`): on Codex only, `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` treats `npx bkit decisions apply --by=owner <other flags>`, with an optional `cd <dir> && ` prefix, as the standard form and gives it today's Codex verdict (no refusal outside a bkit-manage run, the managed-run refusal kept); on Codex it refuses the quoted absolute-path form, plain `bkit` and every other owner-answer spelling with a `fix` holding `npx bkit decisions apply --by=owner` followed by the original command's other flags in their order; every other host keeps the Task 20 standard form and still refuses plain `bkit` and `npx bkit` with the full-path retry command; the host hook copies carry the change and `bkit upgrade` re-renders the installed copies; `providers.md` (`.bkit/core/.bkit/providers.md` and the rendered `.bkit/providers.md`) § Guardrails names the Codex form and the reason (Codex's command shell has no `node_modules/.bin` on `PATH`, and Codex's prompt rule matches fixed words) in place of the Codex gap text
    - All five associated matrix tests pass: `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command`, `managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal`, `on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command`, and `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path`; and `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md`.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command` fails on `npx bkit decisions apply --by=owner --file=d.md` (with and without `cd <dir> && `) being refused on Codex, or on plain `bkit decisions apply --by=owner --file=d.md` or the quoted absolute-path form not being refused on Codex with a `fix` of `npx bkit decisions apply --by=owner --file=d.md`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal` fails if a relayed build `Fix now` or debug `Approve` sensitive-file answer recorded with `--by=owner` skips Claude's `ask` or the standard Codex `npx bkit` command gets a spelling rejection instead of the managed-run refusal. See the [approved revision](https://github.com/cbartens/bkit/issues/1234#issuecomment-7902927967).
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command` fails on any of those hosts not refusing plain `bkit decisions apply --by=owner --file=d.md` or `npx bkit decisions apply --by=owner --file=d.md`, or refusing either with a `fix` other than the quoted resolved path form
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path` fails on Codex refusing `npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, or giving a retry command other than the `npx` form on Codex: Task 23 changes this Task 20 test's Codex expectation, so the build takes it over
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on its live Codex calls using the quoted absolute-path form, now refused on Codex, where Codex's standard form is the `npx bkit` form: the build takes this Task 20 test over

<!-- bkit:task 23 end -->

<!-- bkit:task 26 start -->

- [x] **TASK 26:** Codex's owner-answer prompt rule matches `npx bkit decisions apply --by=owner …`, the Codex standard form of Task 23, in place of plain `bkit`
  - **DEPENDS ON:** 20, 21, 22
  - **DONE WHEN:** Owner direction (2026-12-21, "Q13 A", [#1094 comment 7901188553](https://github.com/cbartens/bkit/issues/1094#issuecomment-7901188553); approved in `Sensitive-file changes`): `codexSpecsForAskRow` in `.bkit/core/engine/install/shell-permissions.ts` writes the owner-answer prompt rules with the patterns `["npx", "bkit", "decisions", "apply", "--by=owner"]` and `["npx", "bkit", "decisions", "apply", "--by", "owner"]`, with `npx bkit …` match examples, in place of the plain `bkit` patterns; `.codex/rules/bkit.rules` is re-rendered; `BKIT_OWNER_CODEX_RULE` in `.bkit/core/engine/checks/after/host-permissions.ts` matches the `npx` rules, so they raise no host-local-ask advisory; `verifyShellPermissionParity()` returns no findings; no other rule in `.codex/rules/bkit.rules` changes; before this task is ticked, `codex execpolicy check` run against the rendered `.codex/rules/bkit.rules` on `npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (both flag spellings) reports `prompt`, and the output is recorded in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md` under live check (c); if it does not report `prompt`, the build stops and reports the output to the manager
    - All three associated matrix tests pass: `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples` and `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner`; and `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory`.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples` fails on the prompt rule patterns being `["bkit", "decisions", "apply", …]` where the `npx` patterns are expected
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` fails on the Codex prompt patterns being the plain `bkit` ones where the `npx` patterns are expected: Task 26 changes this Task 21 test's Codex expectation, so the build takes it over
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory` fails on the `npx` prompt rules raising a `host-local-ask-codex-rules-bkit-rules` advisory: Task 26 changes this Task 7 test's rules text, so the build takes it over

<!-- bkit:task 26 end -->

<!-- bkit:group 9 end -->

<!-- bkit:group 10 start -->

### TASK GROUP 10: Planned tests the build took over

<!-- bkit:task 24 start -->

- [x] **TASK 24:** Take over `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` from TASK 10
  - **DEPENDS ON:** 22
  - **DONE WHEN:** `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` fails until TASK 22's code exists: build-plan-tasks in group 8 changed the recorded planned test from TASK 10 at blob 5c73d9c001a78bc0e33c0a9444374561556ffcbb

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [x] **TASK 25:** Take over `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` from TASK 22
  - **DEPENDS ON:** 22
  - **DONE WHEN:** `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` builds its rendered map with `buildOpencodeShellPermissions(readSharedOpencodeBash())` instead of reading the raw `.bkit/shared/.opencode/opencode.json` (which holds only `"*": "allow"` by design, as the same file's `shared settings templates contain no hand-written destructive or ask shell globs` requires), keeps every assertion's intent (sudo forms deny, the standard form asks, the bare form is left to the guard, parity has no findings), and passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` fails on its rendered pass reading the raw source map, which carries no generated ask or deny globs, so no `sudo` form is denied there: the build takes this TASK 22 test over

<!-- bkit:task 25 end -->

<!-- bkit:group 10 end -->

<!-- bkit:group 11 start -->

### TASK GROUP 11: Planned tests the build took over

<!-- bkit:task 27 start -->

- [x] **TASK 27:** Take over `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` from TASK 20
  - **DEPENDS ON:** 26
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails until TASK 26's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 20 at blob 25d13067e87c8c58fc95fb93a0e94ee34cf7138a

<!-- bkit:task 27 end -->

<!-- bkit:task 28 start -->

- [x] **TASK 28:** Take over `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` from TASK 20
  - **DEPENDS ON:** 26
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` fails until TASK 26's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 20 at blob 25d13067e87c8c58fc95fb93a0e94ee34cf7138a

<!-- bkit:task 28 end -->

<!-- bkit:task 29 start -->

- [x] **TASK 29:** Take over `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` from TASK 20
  - **DEPENDS ON:** 26
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` fails until TASK 26's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 20 at blob cf18eebbc82dd2d9f9605e2fb023d68871abc2a2

<!-- bkit:task 29 end -->

<!-- bkit:task 30 start -->

- [x] **TASK 30:** Take over `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` from TASK 22
  - **DEPENDS ON:** 26
  - **DONE WHEN:** `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` fails until TASK 26's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 22 at blob 64e5a6fc3e5783766a0ca6b6082d2a27022b8de5

<!-- bkit:task 30 end -->

<!-- bkit:task 31 start -->

- [x] **TASK 31:** Take over `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` from TASK 20
  - **DEPENDS ON:** 26
  - **DONE WHEN:** `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` fails until TASK 26's code exists: build-plan-tasks in group 9 changed the recorded planned test from TASK 20 at blob 25d13067e87c8c58fc95fb93a0e94ee34cf7138a

<!-- bkit:task 31 end -->

<!-- bkit:group 11 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row (none are planned).
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened; the hard-deny rows and the other tiers are unchanged.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** none needed; the owner's tap is not visible to hooks.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** the deepest declared `bkit:gate:*` script and `bkit check` pass.
- [ ] **Test Synchronization:** `guardrails-tiers.test.ts`, `guardrails-parity.integration.test.ts`, `guardrails-tiers.integration.test.ts`, `shell-permissions.test.ts`, `index.integration.test.ts`, `files.integration.test.ts`, `host-permissions.test.ts`, `upgrade.integration.test.ts`, `settings-ask-rules.test.ts` and `opencode.integration.test.ts` pass.
- [ ] **Run all tests:** the unit and integration suites pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Delete the hand-added rows:** after this lands, delete the eight `--by=owner` rows under `permissions.ask` in this machine's `.claude/settings.local.json` (added by hand on 2026-12-14 for the live test); the shipped `.claude/settings.json` rows replace them. The guard refuses agent edits to permission files, so the build gives the owner the exact lines to delete.
- [ ] **Remote Control proof:** in a worker chat on Claude desktop, with Remote Control on, run a worker's real `bkit decisions apply --by=owner` call and confirm the Allow prompt reaches the phone.
- [ ] **Live check (a), Claude auto mode:** in a Claude Code session in auto permission mode, run the standard-form owner answer and record whether the guard's own `ask` answer shows a prompt. Result in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md`. If it shows a prompt, the Claude ask rows stay until the owner decides.
- [ ] **Live check (b), OpenCode order:** in OpenCode, run the standard-form owner answer and a non-standard spelling, and record whether bkit's plugin runs before OpenCode's own permission list for these commands. Result in the same file.
- [ ] **Live check (c), Codex form:** in a Codex session, in a throwaway repo where bkit exists only in `node_modules/.bin`, check with a harmless probe (never a real owner answer) whether plain `bkit` resolves in Codex's command shell. Result in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md`: it does not, so Codex uses the `npx bkit` form ("Q13 A"). Task 26 records `codex execpolicy check` on the `npx` form in the same file; a live Codex prompt for it, with and without a `cd <dir> && ` prefix, needs a trusted project and stays for the owner to check by hand.
