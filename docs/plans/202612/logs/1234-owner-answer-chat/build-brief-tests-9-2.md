# Brief: group 9 — Codex exception to the standard form (npx bkit) (tests)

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
- Group 5: Group 4 verification gaps — done
  - TASK 15: The Task 9 planned test crashes before it checks anything, and two docs still describe the owner-answer verdict as it was before Task 9 — done
  - TASK 16: Cursor's Allow prompt for an owner answer still reads "confirm this production command", because the headline is a fixed string in `decideShell`'s `case "ask"` of `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` — done
- Group 6: Planned tests the build took over — done
  - TASK 14: Take over `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` from TASK 2 — done
- Group 7: Challenge round 2 findings — done
  - TASK 17: On OpenCode outside a bkit-manage run, and on Cursor CLI through its Claude-compat layer, an agent runs `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (the relative `node_modules/.bin` path with no leading `./`) and the `decision-answer` row is written with `by: owner` and no Allow prompt, because the anchored ask rows only cover `./*/bkit`, `/*/bkit` and `"/*/bkit"` paths while the guard, which counts that form as an owner answer, stays silent on OpenCode outside a managed run and does not run on Cursor — done
  - TASK 18: An agent quotes the flag value, `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A` (or `--by='owner'`, `"--by=owner"`, `--by="$WHO"`), and on OpenCode outside a bkit-manage run and on Cursor CLI the owner answer is recorded with no Allow prompt, because the generated rows and globs only spell `--by=owner` and `--by owner` while the guard reads the value after quote removal (and counts a variable value as `owner`) and stays silent there — done
  - TASK 19: On OpenCode in a direct chat or a workflow, an agent that misreads an answer, or follows an injected one, records an owner answer with no prompt by writing the owner-answer command with a relative `node_modules/.bin/bkit` path, `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` before it, a `timeout` or `VAR=…` prefix, a single-quoted or quoted relative path, or `node "…/cli.js"`: the anchored ask globs match none of these and the OpenCode guard says nothing outside a bkit-manage run, although it parses each as the owner-answer row — done
- Group 8: One standard form for owner answers (option E) — done
  - TASK 20: An agent that writes the owner-answer command in any of the many forms the guard counts (bare `bkit`, `"$B"`, `pnpm -s bkit`, `npx`, `node …/cli.js`, a relative path, `--by owner`, a quoted or variable value, `--by=owner` after another flag) gets a verdict that depends on the host and mode, so no small Allow list covers them all; the guard should accept one standard form and refuse the rest with the command to retry — done
  - TASK 21: The generated owner-answer Allow-list rows (2016 Claude rows, 2016 OpenCode globs) name forms the guard now refuses, so `verifyShellPermissionParity` takes seconds per call and three `shell-permissions.test.ts` cases time out — done
  - TASK 22: `.bkit/instructions.md` lists none of the generated owner-answer rows and `providers.md` describes the many forms, while the integration surfaces still expect the old rows — done
- Group 9: Codex exception to the standard form (npx bkit) — this group
  - TASK 23: On Codex, the owner-answer standard form is `npx bkit decisions apply --by=owner …`: Codex's command shell (`/bin/zsh -lc`) has no `node_modules/.bin` on `PATH`, so neither plain `bkit` nor a form Codex's prefix rules can match without a machine path runs there (live check (c)), and `npx` finds the project's own bkit — open
  - TASK 26: Codex's owner-answer prompt rule matches `npx bkit decisions apply --by=owner …`, the Codex standard form of Task 23, in place of plain `bkit` — open
- Group 10: Planned tests the build took over — next
  - TASK 24: Take over `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` from TASK 10 — open
  - TASK 25: Take over `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` from TASK 22 — open

## The work

<!-- bkit:task 23 start -->

- [ ] **TASK 23:** On Codex, the owner-answer standard form is `npx bkit decisions apply --by=owner …`: Codex's command shell (`/bin/zsh -lc`) has no `node_modules/.bin` on `PATH`, so neither plain `bkit` nor a form Codex's prefix rules can match without a machine path runs there (live check (c)), and `npx` finds the project's own bkit
  - **DEPENDS ON:** 20, 21, 22
  - **DONE WHEN:** Owner direction (2026-12-21, "Q13 A", [#1094 comment 7901188553](https://github.com/cbartens/bkit/issues/1094#issuecomment-7901188553); approved in `Sensitive-file changes`): on Codex only, `classifyShell` in `.bkit/core/hooks/guardrails-tiers.js` treats `npx bkit decisions apply --by=owner <other flags>`, with an optional `cd <dir> && ` prefix, as the standard form and gives it today's Codex verdict (no refusal outside a bkit-manage run, the managed-run refusal kept); on Codex it refuses the quoted absolute-path form, plain `bkit` and every other owner-answer spelling with a `fix` holding `npx bkit decisions apply --by=owner` followed by the original command's other flags in their order; every other host keeps the Task 20 standard form and still refuses plain `bkit` and `npx bkit` with the full-path retry command; the host hook copies carry the change and `bkit upgrade` re-renders the installed copies; `providers.md` (`.bkit/core/.bkit/providers.md` and the rendered `.bkit/providers.md`) § Guardrails names the Codex form and the reason (Codex's command shell has no `node_modules/.bin` on `PATH`, and Codex's prompt rule matches fixed words) in place of the Codex gap text
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `on Codex the npx bkit owner answer is the standard form and every other spelling is refused with the npx retry command` fails on `npx bkit decisions apply --by=owner --file=d.md` (with and without `cd <dir> && `) being refused on Codex, or on plain `bkit decisions apply --by=owner --file=d.md` or the quoted absolute-path form not being refused on Codex with a `fix` of `npx bkit decisions apply --by=owner --file=d.md`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `managed sensitive-file owner answers ask on Claude and keep the Codex managed-run refusal` fails if a relayed build `Fix now` or debug `Approve` sensitive-file answer recorded with `--by=owner` skips Claude's `ask` or the standard Codex `npx bkit` command gets a spelling rejection instead of the managed-run refusal. See the [approved revision](https://github.com/cbartens/bkit/issues/1234#issuecomment-7902927967).
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `on Claude, Cursor, OpenCode and Antigravity the plain and npx bkit owner answers are still refused with the full-path retry command` fails on any of those hosts not refusing plain `bkit decisions apply --by=owner --file=d.md` or `npx bkit decisions apply --by=owner --file=d.md`, or refusing either with a `fix` other than the quoted resolved path form
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path` fails on Codex refusing `npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, or giving a retry command other than the `npx` form on Codex: Task 23 changes this Task 20 test's Codex expectation, so the build takes it over
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on its live Codex calls using the quoted absolute-path form, now refused on Codex, where Codex's standard form is the `npx bkit` form: the build takes this Task 20 test over

<!-- bkit:task 23 end -->

<!-- bkit:task 26 start -->

- [ ] **TASK 26:** Codex's owner-answer prompt rule matches `npx bkit decisions apply --by=owner …`, the Codex standard form of Task 23, in place of plain `bkit`
  - **DEPENDS ON:** 20, 21, 22
  - **DONE WHEN:** Owner direction (2026-12-21, "Q13 A", [#1094 comment 7901188553](https://github.com/cbartens/bkit/issues/1094#issuecomment-7901188553); approved in `Sensitive-file changes`): `codexSpecsForAskRow` in `.bkit/core/engine/install/shell-permissions.ts` writes the owner-answer prompt rules with the patterns `["npx", "bkit", "decisions", "apply", "--by=owner"]` and `["npx", "bkit", "decisions", "apply", "--by", "owner"]`, with `npx bkit …` match examples, in place of the plain `bkit` patterns; `.codex/rules/bkit.rules` is re-rendered; `BKIT_OWNER_CODEX_RULE` in `.bkit/core/engine/checks/after/host-permissions.ts` matches the `npx` rules, so they raise no host-local-ask advisory; `verifyShellPermissionParity()` returns no findings; no other rule in `.codex/rules/bkit.rules` changes; before this task is ticked, `codex execpolicy check` run against the rendered `.codex/rules/bkit.rules` on `npx bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (both flag spellings) reports `prompt`, and the output is recorded in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md` under live check (c); if it does not report `prompt`, the build stops and reports the output to the manager
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples` fails on the prompt rule patterns being `["bkit", "decisions", "apply", …]` where the `npx` patterns are expected
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` fails on the Codex prompt patterns being the plain `bkit` ones where the `npx` patterns are expected: Task 26 changes this Task 21 test's Codex expectation, so the build takes it over
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory` fails on the `npx` prompt rules raising a `host-local-ask-codex-rules-bkit-rules` advisory: Task 26 changes this Task 7 test's rules text, so the build takes it over

<!-- bkit:task 26 end -->

### Earlier tasks this group depends on

- TASK 20 (group 8, done): An agent that writes the owner-answer command in any of the many forms the guard counts (bare `bkit`, `"$B"`, `pnpm -s bkit`, `npx`, `node …/cli.js`, a relative path, `--by owner`, a quoted or variable value, `--by=owner` after another flag) gets a verdict that depends on the host and mode, so no small Allow list covers them all; the guard should accept one standard form and refuse the rest with the command to retry
- TASK 21 (group 8, done): The generated owner-answer Allow-list rows (2016 Claude rows, 2016 OpenCode globs) name forms the guard now refuses, so `verifyShellPermissionParity` takes seconds per call and three `shell-permissions.test.ts` cases time out
- TASK 22 (group 8, done): `.bkit/instructions.md` lists none of the generated owner-answer rows and `providers.md` describes the many forms, while the integration surfaces still expect the old rows

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Guard returns `ask` for `decisions apply --by=owner` on Claude and Cursor in chat, workflow and managed modes | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard keeps its current verdict on Codex, OpenCode and Antigravity until a host is verified (allowed outside a managed run, refused in one), asserted in the same test that proves `ask` on Claude and Cursor | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| Guard gives `"$B" decisions apply --by=owner` the same verdict as the literal `bkit` form, in chat, workflow and managed modes; a variable program word without `decisions apply --by=owner` is not caught | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 1 |
| The variable form gets the same verdict on all five hosts (Claude Code, Codex, Cursor, OpenCode, Antigravity) | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 1 |
| The guard's managed-run verdict for `decisions apply --by=owner` on each of the five hosts matches the verification record in `.bkit/core/.bkit/providers.md` § Guardrails: `ask` on Claude and Cursor, no refusal on Codex or OpenCode only where the record shows the host prompted or refused under the managed-run settings, a refusal on every other host | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 3 |
| Claude settings carry the `--by=owner` ask rows for the bare, path and `cli.js` forms, in both flag spellings | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Codex rules carry a `prompt` prefix rule and OpenCode an `"ask"` bash row for `--by=owner` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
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

### Planned tests that already exist

- TASK 26 `.bkit/core/engine/install/shell-permissions.test.ts` `codex rules › buildCodexRules writes one forbidden prefix_rule per rendered deny row and a prompt rule per --by=owner spelling, each with match and not_match examples` — exists at `.bkit/core/engine/install/shell-permissions.test.ts:502`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 23 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `every owner-answer command not in the standard form is refused on every host and mode with a retry command that names the real bkit path` — taken over from TASK 20; rewrite that test case so it fails until this task's code exists
- TASK 23 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` — taken over from TASK 20; rewrite that test case so it fails until this task's code exists
- TASK 26 `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` — taken over from TASK 21; rewrite that test case so it fails until this task's code exists
- TASK 26 `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner prompt rules in .codex/rules/bkit.rules raise no host-local-ask advisory` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists

## Deviations

Merge 17c25a9b9 verified, 14 ledgers including just the expected resolver friction row. Resume /bkit-build #1234 publish=false Group 9 now per original brief. Keep your pinned merge through the current group. The next main commit will only record automatic publication lock rows. Verify the Codex policy shows the required prompt before ticking task 26, stop on refusal, never apply any real owner answer for tests. Use host process access for unchanged suites where required. Return on any real pause or held close.
