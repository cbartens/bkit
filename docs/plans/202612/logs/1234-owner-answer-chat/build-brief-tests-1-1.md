# Brief: group 1 — Owner answers go through the host's Allow prompt (tests)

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

- Group 1: Owner answers go through the host's Allow prompt — this group
  - TASK 1: The guard asks instead of refusing `--by=owner`, and reads the variable form — open
  - TASK 2: Install writes the `--by=owner` ask row into each prompting host's permission file — open
  - TASK 3: Verify Codex and OpenCode prompt under the managed-run settings, and lift the refusal only on a host that passes — open
  - TASK 4: Docs and decision row — no tests to write (code step still open)
  - TASK 5: Rebuild, regenerate the mirrors and dogfood — no tests to write (code step still open)

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The guard asks instead of refusing `--by=owner`, and reads the variable form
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

- [ ] **TASK 2:** Install writes the `--by=owner` ask row into each prompting host's permission file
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

- [ ] **TASK 3:** Verify Codex and OpenCode prompt under the managed-run settings, and lift the refusal only on a host that passes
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

### Derived Test Matrix rows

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

### Planned tests that already exist

- TASK 2 `.bkit/core/engine/install/shell-permissions.test.ts` `generated host patterns match classifyShell on every host and fail on table drift` — exists at `.bkit/core/engine/install/shell-permissions.test.ts:186`; update that test in place: add expectations, never remove or loosen one
