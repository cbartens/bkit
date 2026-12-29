# Brief: group 5 — Group 4 verification gaps (tests)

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
- During a managed run, the guard no longer hard-refuses `--by=owner` on a host that prompts; it returns `ask` on Claude Code. On Cursor the guard keeps the managed-run refusal until a Cursor verification run passes (owner, 2026-12-20); the #1282 field tests showed Cursor runs no bkit hooks today (#1289) and ran every owner-answer form with no prompt, so the refusal needs #1289 to take effect. On Codex and OpenCode it leaves the prompt to the host's own permission row only where a verification run under the managed-run permission settings showed the host prompts or refuses; a host that fails or is not run keeps the refusal. The result per host is recorded in `.bkit/core/.bkit/providers.md` § Guardrails.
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
- Group 2: Keep the deny rows winning, and keep bkit's own rows out of `bkit check` — done
  - TASK 6: The OpenCode `--by=owner` ask globs no longer override a deny glob — done
  - TASK 7: `bkit check` does not report bkit's own `--by=owner` rows as the repo's ask rules — done
- Group 3: Planned tests the build took over — done
  - TASK 8: Take over `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` from TASK 2 — done
- Group 4: Challenge round 1 findings — done
  - TASK 9: In a bkit-manage run on Cursor, an agent that misreads or is fed an answer records `decision-answer` with `by: owner` without the owner if Cursor's run settings let the hook's `ask` through, because the managed-run refusal was lifted for Cursor without the verification run the owner required for the same risk on Codex and OpenCode — gaps carried by TASK 15 — done
  - TASK 10: A worker commits, echoes or posts a comment that only quotes the owner-answer command, and Claude stops it for an owner Allow tap (refused outright in a headless session), because the generated ask globs start with a bare `*` and match text inside quotes while the guard ignores it — done
  - TASK 11: Every owner answer on Claude Code and Cursor shows an Allow prompt that calls it "a production command" and points to `.agents/rules.md` § Git, CI & Merges, because `composeAdvice` has a single `ask` text and the guard now returns `ask` for the owner-answer row — gaps carried by TASK 16 — done
  - TASK 12: An owner answer chained in one command with a `.env` read, an off-allowlist fetch or a refused-once git or `gh` change gets only the owner-answer Allow prompt on Claude Code and Cursor, so the owner approves the hidden part without its secret-read or fetch warning. In a bkit-manage run, where that command was a hard deny, it is now an ask — done
  - TASK 13: Any Bash command that only quotes the owner-answer phrase (a commit message, an `echo` argument, a `gh` comment body, a ledger summary, a `grep` pattern) raises the owner-answer Allow prompt on Claude Code and OpenCode while the guard stays silent. The owner learns to tap Allow on prompts that record nothing, managed-run workers stall on them, and headless `claude -p` workers have those commands denied — done
- Group 5: Group 4 verification gaps — this group
  - TASK 15: The Task 9 planned test crashes before it checks anything, and two docs still describe the owner-answer verdict as it was before Task 9 — open
  - TASK 16: Cursor's Allow prompt for an owner answer still reads "confirm this production command", because the headline is a fixed string in `decideShell`'s `case "ask"` of `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` — open
- Group 6: Planned tests the build took over — next
  - TASK 14: Take over `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` from TASK 2 — open

## The work

<!-- bkit:task 15 start -->

- [ ] **TASK 15:** The Task 9 planned test crashes before it checks anything, and two docs still describe the owner-answer verdict as it was before Task 9
  - **DEPENDS ON:** 13
  - **DONE WHEN:** Decision pause `build-decision-1-3.md` Q1 and Q3 `Fix now` (by: manager). In `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`, the test below loads `classifyShell` before its first use, and its expectations stay as Task 9 set them (Cursor refused in a bkit-manage run, asked in chat and workflow). The Guardrails row of `.bkit/core/.bkit/prompts.md` states the current owner-answer behaviour: the generated Claude Code ask rows and OpenCode ask globs start with a bkit program form; Claude Code asks in every mode; Cursor's hook asks in chat and workflow and refuses in a bkit-manage run, and Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; Codex, OpenCode and Antigravity refuse in a bkit-manage run. It names no row count unless a sentence without the number cannot say the same. The `guardrails-decisions-owner` entry's source in `.bkit/instructions.md` names Cursor among the hosts that refuse in a bkit-manage run, changed per `.agents/rules.md` § Shared wording sync (the no-write `instructions.ts` report first, the sync only when it shows the expected change). Neither doc names a bkit issue number. `bkit upgrade` re-renders the copies. The test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on `ReferenceError: Cannot access 'classifyShell' before initialization`, because its Cursor lines call `classifyShell` before `const { classifyShell } = loadParts(...)` (taken over from Task 9; the name and the expectations stay)

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [ ] **TASK 16:** Cursor's Allow prompt for an owner answer still reads "confirm this production command", because the headline is a fixed string in `decideShell`'s `case "ask"` of `.bkit/core/.cursor/hooks/bkit-guardrails.cjs`
  - **DEPENDS ON:** 13
  - **DONE WHEN:** Decision pause `build-decision-1-3.md` Q2 `Fix now` (by: manager), under the owner's approval of 2026-12-20 in `Sensitive-file changes`. In `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideShell` `case "ask"`, a verdict with `v.id === "decisions-apply-owner"` gets a headline that names an owner answer, not a production command; every other `ask` keeps the current headline, and nothing else in that file changes. `bkit upgrade` re-renders the installed copy. The test below passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` fails on the Cursor hook's `user_message` for an owner answer reading "bkit Cursor guardrails: confirm this production command" (carried from Task 11; the test is unchanged)

<!-- bkit:task 16 end -->

### Earlier tasks this group depends on

- TASK 13 (group 4, done): Any Bash command that only quotes the owner-answer phrase (a commit message, an `echo` argument, a `gh` comment body, a ledger summary, a `grep` pattern) raises the owner-answer Allow prompt on Claude Code and OpenCode while the guard stays silent. The owner learns to tap Allow on prompts that record nothing, managed-run workers stall on them, and headless `claude -p` workers have those commands denied

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Guard returns `ask` for `decisions apply --by=owner` on Claude and Cursor in chat, workflow and managed modes | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard keeps its current verdict on Codex, OpenCode and Antigravity until a host is verified (allowed outside a managed run, refused in one), asserted in the same test that proves `ask` on Claude and Cursor | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard gives `"$B" decisions apply --by=owner` the same verdict as the literal `bkit` form, in chat, workflow and managed modes; a variable program word without `decisions apply --by=owner` is not caught | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| The variable form gets the same verdict on all five hosts (Claude Code, Codex, Cursor, OpenCode, Antigravity) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| The guard's managed-run verdict for `decisions apply --by=owner` on each of the five hosts matches the verification record in `.bkit/core/.bkit/providers.md` § Guardrails: `ask` on Claude and Cursor, no refusal on Codex or OpenCode only where the record shows the host prompted or refused under the managed-run settings, a refusal on every other host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Take over decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 9 |
| Take over the variable form of decisions apply --by=owner gets the same verdict on all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Take over the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| an owner answer chained with a production command in a direct chat is refused, not asked as production alone | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 15 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 16 |

### Planned tests taken over from earlier tasks

- TASK 15 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
- TASK 16 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` — taken over from TASK 11; rewrite that test case so it fails until this task's code exists
