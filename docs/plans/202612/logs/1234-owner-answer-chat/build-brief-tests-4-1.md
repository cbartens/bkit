# Brief: group 4 — Challenge round 1 findings (tests)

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
- Group 4: Challenge round 1 findings — this group
  - TASK 9: In a bkit-manage run on Cursor, an agent that misreads or is fed an answer records `decision-answer` with `by: owner` without the owner if Cursor's run settings let the hook's `ask` through, because the managed-run refusal was lifted for Cursor without the verification run the owner required for the same risk on Codex and OpenCode — open
  - TASK 10: A worker commits, echoes or posts a comment that only quotes the owner-answer command, and Claude stops it for an owner Allow tap (refused outright in a headless session), because the generated ask globs start with a bare `*` and match text inside quotes while the guard ignores it — open
  - TASK 11: Every owner answer on Claude Code and Cursor shows an Allow prompt that calls it "a production command" and points to `.agents/rules.md` § Git, CI & Merges, because `composeAdvice` has a single `ask` text and the guard now returns `ask` for the owner-answer row — open
  - TASK 12: An owner answer chained in one command with a `.env` read, an off-allowlist fetch or a refused-once git or `gh` change gets only the owner-answer Allow prompt on Claude Code and Cursor, so the owner approves the hidden part without its secret-read or fetch warning. In a bkit-manage run, where that command was a hard deny, it is now an ask — open
  - TASK 13: Any Bash command that only quotes the owner-answer phrase (a commit message, an `echo` argument, a `gh` comment body, a ledger summary, a `grep` pattern) raises the owner-answer Allow prompt on Claude Code and OpenCode while the guard stays silent. The owner learns to tap Allow on prompts that record nothing, managed-run workers stall on them, and headless `claude -p` workers have those commands denied — open

## The work

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** In a bkit-manage run on Cursor, an agent that misreads or is fed an answer records `decision-answer` with `by: owner` without the owner if Cursor's run settings let the hook's `ask` through, because the managed-run refusal was lifted for Cursor without the verification run the owner required for the same risk on Codex and OpenCode
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1354` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q1 `Fix now`): Cursor keeps the managed-run refusal until a Cursor verification run passes. `classifyShell` refuses `decisions apply --by=owner` on host `cursor` in managed mode with the managed-run refusal fix; its chat and workflow verdicts and Claude's are unchanged. A Cursor that later passes the verification run joins the same list Codex and OpenCode join, so `PROMPTING_HOSTS` keeps its meaning for every other tier. In `.bkit/core/.bkit/providers.md` § Guardrails, the Cursor row of the owner-answer verification record replaces `not run` with the #1282 field-test results and their links ([IDE](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879876183), [CLI](https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096)): Cursor IDE 3.35.11 ran every owner-answer form, the `"$B"` form included, with no prompt; Cursor CLI in a Cursor-only repo ignores `.cursor/cli.json` `ask` rows (deny rows load) and ran it with no prompt; Cursor CLI prompted in every mode only through its Claude-compat layer when `.claude/settings*.json` was present; Cursor runs no bkit hook today because `hooks.json` uses the unknown `sessionStop` event. The row's verdict reads `refuse (needs [#1289](https://github.com/cbartens/bkit/issues/1289))`. No doc says Cursor asks or prompts for an owner answer in a chat or a workflow. A `docs/decisions.jsonl` row records the owner's direction. The three tests below pass with Cursor's managed-run expectation changed to the refusal
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` fails on `classifyShell` returning `{ tier: "ask" }` for host `cursor` in managed mode once the test expects the refusal there (taken over from Task 1; the name stays, the Cursor managed-mode expectation changes)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` fails on the installed Cursor hook answering `ask` in a managed run once `expectedOwnerApply` expects `deny` for Cursor there (taken over from Task 1)
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` fails on the record's Cursor verdict reading `ask` once the test expects `refuse` for a host whose result is `not run` (taken over from Task 3)

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** A worker commits, echoes or posts a comment that only quotes the owner-answer command, and Claude stops it for an owner Allow tap (refused outright in a headless session), because the generated ask globs start with a bare `*` and match text inside quotes while the guard ignores it
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:252` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20: the scope addition "anchor its rows in this build", answered "yes all five", and `build-decision-1-2.md` Q2 `Fix now`): the generated Claude `permissions.ask` rows and OpenCode `"ask"` globs are built from the `decisions-apply-owner` row's `programs` and `cliScripts` and start with a bkit program form, never a bare `*`. The forms that still get `ask` from both: bare `bkit`, a relative path (`./node_modules/.bin/bkit`), an absolute path, a quoted absolute path (the `"/…/bkit"` form the workflows substitute for `"{BKIT}"`), `node …/dist/cli.js` and `node …/cli.ts` through `tsx`, `pnpm bkit` / `pnpm exec bkit` / `npx bkit`, and each of these after `cd … &&`, in both flag spellings. A command that only quotes the phrase in another program's arguments gets no ask: an `echo` appending a note to `tmp/probe.md`, `git commit --allow-empty -m` with a message naming it, `gh issue comment --body` and `printf`. The `"$B"` variable form is left to the guard hook's `ask` (Claude Code and Cursor), and `.bkit/core/.bkit/providers.md` § Guardrails says so, including that OpenCode outside a managed run then shows no prompt for it. The Task 6 order (every ask glob before the first deny glob) holds. `readLocalAsks` in `.bkit/core/engine/checks/after/host-permissions.ts` treats the anchored rows as bkit's own. `providers.md` § Guardrails (Owner answers row and the `"$B"` paragraph) describes the anchored rows, and its Cursor line ends "(needs [#1289](https://github.com/cbartens/bkit/issues/1289))". The probe strings live only in test data, never on a command line
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone` fails on the `echo`, `git commit --allow-empty -m`, `gh issue comment --body` and `printf` commands that only quote the phrase getting `ask` from `evaluateClaudeBash` and `evaluateOpencodeBash`, while the bare, `./node_modules/.bin/bkit`, quoted absolute path and `node …/dist/cli.js` forms must still get `ask`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` fails on its own-row shape check expecting a leading `*` once the check expects rows that start with a bkit program form (taken over from Task 8)
    - `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` fails on the generated rows differing from `OWNER_ASK_ROWS` once that list holds the anchored rows (taken over from Task 2)
    - `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` fails on the anchored rows being reported as `host-local-ask` once the test's rows are the anchored ones (taken over from Task 7)
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` fails on its settings holding the leading-`*` rows once it builds them from the anchored rows (taken over from Task 2)

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** Every owner answer on Claude Code and Cursor shows an Allow prompt that calls it "a production command" and points to `.agents/rules.md` § Git, CI & Merges, because `composeAdvice` has a single `ask` text and the guard now returns `ask` for the owner-answer row
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/hooks/guardrails-advice.js:50` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q3 `Fix now`): the owner approved the `Sensitive-file changes` entry for `.bkit/core/hooks/guardrails-advice.js`. `composeAdvice` gives the `decisions-apply-owner` ask its own text, saying the command records an answer as the owner and only the owner approves it, on Claude Code (`permissionDecisionReason`) and Cursor (`user_message` and `agent_message`). The production ask text is unchanged. `.bkit/instructions.md` carries an entry for the new text, and the `guardrails-ask` fires line names the production tier only. The test below passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` fails on the Claude hook's `permissionDecisionReason` and the Cursor hook's `user_message` for `bkit decisions apply --by=owner` reading "this is a production command"

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** An owner answer chained in one command with a `.env` read, an off-allowlist fetch or a refused-once git or `gh` change gets only the owner-answer Allow prompt on Claude Code and Cursor, so the owner approves the hidden part without its secret-read or fetch warning. In a bkit-manage run, where that command was a hard deny, it is now an ask
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/hooks/guardrails-tiers.js:1430` · **Round:** 1
  - **DONE WHEN:** `classifyShell` gives a hard deny, with a fix telling the agent to run the owner answer as a call of its own, for every command that holds an owner answer plus a production, refused-once, secret-read, fetch or analysis-limit hit, on all five hosts and in chat, workflow and managed modes. A lone owner answer keeps its current verdict on each host. The fix is a hard deny, not a refused-once hold, because an identical retry of a held call would run the owner answer with no hook prompt on Cursor
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` fails on `classifyShell` returning `{ tier: "ask", id: "decisions-apply-owner" }` on Claude and Cursor for an owner answer joined by `&&` to a `.env` read, an off-allowlist `curl` and `gh pr close`
    - `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a production command in a direct chat is refused, not asked as production alone` fails on `classifyShell` returning the production ask, whose `what` does not name the owner answer, on Claude in chat mode

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [ ] **TASK 13:** Any Bash command that only quotes the owner-answer phrase (a commit message, an `echo` argument, a `gh` comment body, a ledger summary, a `grep` pattern) raises the owner-answer Allow prompt on Claude Code and OpenCode while the guard stays silent. The owner learns to tap Allow on prompts that record nothing, managed-run workers stall on them, and headless `claude -p` workers have those commands denied
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:252` · **Round:** 1
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-2.md` Q4 `Fix now`, the same anchoring as Task 10): `verifyShellPermissionParity` also runs a fixed set of commands that only quote the owner-answer phrase in another program's arguments (`echo`, `git commit -m`, `gh issue comment --body`, `printf`) through the Claude rows and OpenCode globs, and reports a finding when a row or glob asks for one while `classifyShell` stays silent. With Task 10's anchored rows it reports none. A `docs/decisions.jsonl` row records the anchoring direction (one row for Tasks 10 and 13)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent` fails on the verifier returning no finding when given a leading-`*` owner-answer ask row, because it checks only samples built from each glob

<!-- bkit:task 13 end -->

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
| Take over bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory | Unit | `.bkit/core/engine/checks/after/host-permissions.test.ts` | 10 |
| Take over detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json | Integration | `.bkit/core/engine/checks/before/files.integration.test.ts` | 10 |
| the owner-answer ask reason names an owner answer, not a production command | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 11 |
| an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| an owner answer chained with a production command in a direct chat is refused, not asked as production alone | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 12 |
| verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 13 |

### Planned tests taken over from earlier tasks

- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 9 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` — taken over from TASK 8; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/checks/after/host-permissions.test.ts` `bkit's own --by=owner ask rows in .cursor/cli.json raise no host-local-ask advisory` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
- TASK 10 `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
