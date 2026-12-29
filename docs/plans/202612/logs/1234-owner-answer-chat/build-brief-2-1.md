# Brief: group 2 — Keep the deny rows winning, and keep bkit's own rows out of `bkit check`

Plan: Let the owner answer from any chat through the host's Allow prompt Implementation Plan

## Why and what

### Context

Issue #1234 (child of #260, milestone v6.4). The owner must be able to answer an owner-only question from any chat (manager, worker, terminal). Today Claude's safety check refuses `bkit decisions apply --by=owner` from the manager, and bkit's guard hard-refuses every `--by=owner` call in a managed run. The change: every `--by=owner` call goes through the host's own Allow prompt, and the owner's tap is the consent. The revised issue also folds in a guard fix: `"$B" decisions apply --by=owner` (bkit called through a shell variable) must get the same verdict as the literal `bkit` form (failures row `guard-decisions-apply-owner-variable-bypass`). The symlink half of that fix was dropped by the owner on 2026-12-18.

**Related Issues:**

- #1234 — Let the owner answer from any chat through the host's Allow prompt (open) — https://github.com/cbartens/bkit/issues/1234
- #260 — Feature: Coordinate milestone workstreams with /bkit-manage (open) — https://github.com/cbartens/bkit/issues/260
- #1073 — `/bkit-manage` with PR landing (open; lands after this issue) — https://github.com/cbartens/bkit/issues/1073
- #1283 — Feature: Close five-host parity gaps and gate them pre-release (open) — https://github.com/cbartens/bkit/issues/1283
- #1094 — Manage: v6.4 milestone (open; carried the owner's 2026-12-18 answers) — https://github.com/cbartens/bkit/issues/1094
- #1143 — Guard: refuse instead of ask (open; its Q3, answered A on 2026-12-19, puts the exemption of this issue's own ask rows from `bkit check` into this change) — https://github.com/cbartens/bkit/issues/1143

---

### Narrative

The owner types an answer in the manager chat, a worker chat or a terminal, and the agent runs `bkit decisions apply --by=owner`. The host shows one Allow prompt, the owner taps Allow (on the desktop or on the phone through Remote Control), and the `decision-answer` row is written with `by: owner`. The guard no longer refuses the call in a managed run on Claude Code and Cursor, and it treats `"$B" decisions apply --by=owner` the same as the literal `bkit` form. Codex and OpenCode keep the managed-run refusal until a verification run under the permission settings managed runs use shows that host prompts or refuses; each host that fails keeps the refusal (owner's direction, 2026-12-19).

### Success Criteria

- On Claude desktop in `auto` mode, the manager runs `bkit decisions apply --by=owner` after the owner typed the answer in the manager chat. The owner sees an Allow prompt, taps Allow, and the `decision-answer` row is written with `by: owner`. The same works from the phone through Remote Control.
- During a managed run, the guard no longer hard-refuses `--by=owner` on a host that prompts; it returns `ask` (Claude Code, Cursor). On Codex and OpenCode it leaves the prompt to the host's own permission row only where a verification run under the managed-run permission settings showed the host prompts or refuses; a host that fails or is not run keeps the refusal. The result per host is recorded in `.bkit/core/.bkit/providers.md` § Guardrails.
- The guard treats `"$B" decisions apply --by=owner` (bkit called through a shell variable) the same as `bkit decisions apply --by=owner`, on all five hosts.
- `bkit install` and `bkit upgrade` write the `--by=owner` ask row into each prompting host's permission file (Claude `permissions.ask`, Codex `prefix_rule` with `decision = "prompt"`, OpenCode `permission.bash` `"ask"`), and `bkit check` reports drift when it is missing.
- `.bkit/providers.md` § Guardrails and § Permissions / auto-approve state the row and the proof per host.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Changing who may answer owner-only questions or which questions are owner-only | `Exempt`: this issue changes how the answer is recorded, not who answers | #1153 |
| The manager prompt's wording | `Exempt`: updated in #260's prompt comment once this lands | #260 prompt comment |
| Writing the managed-run marker | `Exempt`: this issue should land before it | #1073 |
| A guard against a symlink to the bkit CLI | `Exempt`: a planted link is a deliberate bypass (owner, 2026-12-18) | none |

### Sensitive-file changes

**Sensitive-file changes:** APPROVED by the owner on 2026-12-18 (via the #1094 manager, "all as recommended", [comment 7840505572](https://github.com/cbartens/bkit/issues/1234#issuecomment-7840505572); the plan revision that dropped the symlink case was requested by the owner the same day). The reworded `guardrails-tiers.js` entry below (Codex and OpenCode keep the refusal until Task 3's verification passes, and a passing host goes onto a new list separate from `PROMPTING_HOSTS`) was APPROVED by the owner on 2026-12-19 (via the #1094 manager, "confirm both as recommended"). The list as approved:

## Where it fits

- Group 1: Owner answers go through the host's Allow prompt — done
  - TASK 1: The guard asks instead of refusing `--by=owner`, and reads the variable form — done
  - TASK 2: Install writes the `--by=owner` ask row into each prompting host's permission file — done
  - TASK 3: Verify Codex and OpenCode prompt under the managed-run settings, and lift the refusal only on a host that passes — done
  - TASK 4: Docs and decision row — done
  - TASK 5: Rebuild, regenerate the mirrors and dogfood — done
- Group 2: Keep the deny rows winning, and keep bkit's own rows out of `bkit check` — this group
  - TASK 6: The OpenCode `--by=owner` ask globs no longer override a deny glob — open
  - TASK 7: `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules — open

## The work

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The OpenCode `--by=owner` ask globs no longer override a deny glob
  - **READ:** `.bkit/core/engine/install/shell-permissions.ts`: `buildOpencodeShellPermissions` (the map is in last-match-wins order) and `evaluateOpencodeShellVerdict`
  - **UPDATE:** `buildOpencodeShellPermissions` in `.bkit/core/engine/install/shell-permissions.ts`: place the eight `--by=owner` `"ask"` globs so every deny glob that also matches the command (`sudo *` and the other deny rows) still wins; the deny globs and the ask globs themselves are unchanged
  - **UPDATE:** `.opencode/opencode.json`: regenerated by `pnpm build` and `pnpm tsx .bkit/core/engine/cli.ts upgrade`, once, at the end (never a hand edit)
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the test below passes; `verifyShellPermissionParity()` returns no findings; the regenerated `.opencode/opencode.json` holds the same globs and verdicts as before, in an order where `sudo bkit decisions apply --by=owner` resolves to `deny` and `bkit decisions apply --by=owner` to `ask`; `bkit check` is clean
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` fails on the `--by=owner` ask glob, placed after the `sudo *` deny glob, winning under OpenCode's last-match order

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules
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

### Earlier tasks this group depends on

- TASK 2 (group 1, done): Install writes the `--by=owner` ask row into each prompting host's permission file — `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/shell-permissions.test.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/checks/before/files.integration.test.ts`, `.bkit/core/engine/commands/install/upgrade.integration.test.ts`, `.bkit/core/engine/audits/templates/settings-ask-rules.test.ts`, `.bkit/core/engine/install/modules/opencode.integration.test.ts`

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| `--by=owner` ask/prompt rows in host permission files | `.bkit/core/engine/install/shell-permissions.ts` | `grep -n "ask\|decisions" .bkit/core/engine/install/shell-permissions.ts`; read `buildClaudeShellPermissions`, `renderClaudeSettingsJson`, `buildOpencodeShellPermissions`, `buildCodexRules`; `grep -rn renderClaudeSettingsJson .bkit/core/engine` | Deny-row generators from `SHELL_DENY_TABLE`; `verifyShellPermissionParity`; Codex, OpenCode and Claude writers (`modules/claude.ts`, `opencode.ts`, `codex.ts`) already call these builders | EXTEND | Add the ask rows to the existing builders, driven by the `decisions-apply-owner` table row, so writers and `bkit check` drift pick them up unchanged |
| Keep bkit's own `--by=owner` rows out of the `host-local-ask` advisory | `.bkit/core/engine/checks/after/host-permissions.ts` | read `readLocalAsks`, `codexPromptCalls`, `jsonAsks`; #1143 plan Q3 | `readLocalAsks` already collects the rows per file | EXTEND | Filter bkit's generated rows in the one function that collects them (#1143 Q3 A) |
| Provider docs for the row and proof | `.bkit/core/.bkit/providers.md` | `grep -n "by=owner\|Guardrails\|Permissions / auto-approve" .bkit/core/.bkit/providers.md` | § Guardrails, § Permissions / auto-approve, `Shell / destructive` row | EXTEND | Rewrite the "no ask rows" and "production is the only ask" text |

### Architecture entries

#### [MODIFY] `.bkit/core/engine/install/shell-permissions.ts`

- **Existence Check:** the file exists (1257 lines).
- Builders emit the `--by=owner` ask rows from the `decisions-apply-owner` row's `programs`, `cliScripts`, `flag` and `value`: Claude four patterns per flag spelling (`Bash(*decisions apply --by=owner)`, `... *)`, `Bash(*decisions apply * --by=owner)`, `... *)`, and the same with `--by owner`); OpenCode `"ask"` globs; Codex `decision = "prompt"` flag-first prefix rules. The file header, `renderClaudeSettingsJson` doc and `verifyShellPermissionParity` stop saying no ask rule is generated; the verifier gains an `ask` effect for this row and lists Cursor and Antigravity as hook-only for it.
- **Reuse Check:** `Reuse Inventory` row 3 (EXTEND).

#### [MODIFY] `.bkit/core/.bkit/providers.md`, `docs/security.md`, `.bkit/instructions.md`

- **Existence Check:** all three exist.
- Per `Documentation Updates` below.
