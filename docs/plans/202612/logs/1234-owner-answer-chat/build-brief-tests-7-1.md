# Brief: group 7 — Challenge round 2 findings (tests)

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
- Group 7: Challenge round 2 findings — this group
  - TASK 17: On OpenCode outside a bkit-manage run, and on Cursor CLI through its Claude-compat layer, an agent runs `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (the relative `node_modules/.bin` path with no leading `./`) and the `decision-answer` row is written with `by: owner` and no Allow prompt, because the anchored ask rows only cover `./*/bkit`, `/*/bkit` and `"/*/bkit"` paths while the guard, which counts that form as an owner answer, stays silent on OpenCode outside a managed run and does not run on Cursor — open
  - TASK 18: An agent quotes the flag value, `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A` (or `--by='owner'`, `"--by=owner"`, `--by="$WHO"`), and on OpenCode outside a bkit-manage run and on Cursor CLI the owner answer is recorded with no Allow prompt, because the generated rows and globs only spell `--by=owner` and `--by owner` while the guard reads the value after quote removal (and counts a variable value as `owner`) and stays silent there — open
  - TASK 19: On OpenCode in a direct chat or a workflow, an agent that misreads an answer, or follows an injected one, records an owner answer with no prompt by writing the owner-answer command with a relative `node_modules/.bin/bkit` path, `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` before it, a `timeout` or `VAR=…` prefix, a single-quoted or quoted relative path, or `node "…/cli.js"`: the anchored ask globs match none of these and the OpenCode guard says nothing outside a bkit-manage run, although it parses each as the owner-answer row — open

## The work

<!-- bkit:task 17 start -->

- [ ] **TASK 17:** On OpenCode outside a bkit-manage run, and on Cursor CLI through its Claude-compat layer, an agent runs `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (the relative `node_modules/.bin` path with no leading `./`) and the `decision-answer` row is written with `by: owner` and no Allow prompt, because the anchored ask rows only cover `./*/bkit`, `/*/bkit` and `"/*/bkit"` paths while the guard, which counts that form as an owner answer, stays silent on OpenCode outside a managed run and does not run on Cursor
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:259` · **Round:** 2
  - **DONE WHEN:** Under the owner's prefix set in `tmp/1234-anchor-scope.md` (topic `anchor-owner-answer-ask-rows`, "a node_modules/.bin path"): `askProgramForms` also emits the relative `node_modules/.bin` path forms (`node_modules/*/bkit`, `../*/bkit` and a quoted `"./*/bkit"`), none starting with a bare `*`, in every glob shape and after `cd * &&`; those forms get `ask` from the generated Claude rows and OpenCode globs; the Task 6 order holds; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still treats every generated row as bkit's own; `verifyShellPermissionParity` also runs a fixed list of the guard's owner-answer forms (those `providers.md` says the rows cover) through the Claude rows and OpenCode globs and reports, naming the command, each one that `classifyShell` asks for and no row or glob asks for; `providers.md` § Guardrails (Owner answers row and the `"$B"` paragraph) lists the path forms the rows cover and names the forms left to the hook (a shell variable, an environment assignment or wrapper before the program, `~`, `npx -y`, `bash -c`, a `$(…)` substitution), saying that on OpenCode outside a bkit-manage run and on Cursor these run with no prompt
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit` fails on `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, `../node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` and `"./node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches` fails on `verifyShellPermissionParity({ dropRendered: { claude: ["decisions-apply-owner"], opencode: ["decisions-apply-owner"] } })` returning no finding that names `node_modules/.bin/bkit decisions apply --by=owner`, because the verifier never runs the guard's owner-answer forms through the rows

<!-- bkit:task 17 end -->

<!-- bkit:task 18 start -->

- [ ] **TASK 18:** An agent quotes the flag value, `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A` (or `--by='owner'`, `"--by=owner"`, `--by="$WHO"`), and on OpenCode outside a bkit-manage run and on Cursor CLI the owner answer is recorded with no Allow prompt, because the generated rows and globs only spell `--by=owner` and `--by owner` while the guard reads the value after quote removal (and counts a variable value as `owner`) and stays silent there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/shell-permissions.ts:245` · **Round:** 2
  - **DONE WHEN:** Under the plan's Edge Cases row for `--by`: `askFlagSpellings` also yields the quoted spellings `--by="owner"`, `--by='owner'` and `"--by=owner"`, and the variable-value spellings `--by=$*` and `--by="$*"`, each in all four glob shapes for every program form; `codexSpecsForAskRow` is unchanged; `providers.md` § Guardrails (Owner answers row) names the quoted and variable spellings the Claude rows and OpenCode globs cover; the Task 6 order holds and `verifyShellPermissionParity()` returns no findings; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still matches every generated row
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value` fails on `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A`, `bkit decisions apply --by='owner' --file=d.md --answer=Q1=A` and `bkit decisions apply --by="$WHO" --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [ ] **TASK 19:** On OpenCode in a direct chat or a workflow, an agent that misreads an answer, or follows an injected one, records an owner answer with no prompt by writing the owner-answer command with a relative `node_modules/.bin/bkit` path, `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` before it, a `timeout` or `VAR=…` prefix, a single-quoted or quoted relative path, or `node "…/cli.js"`: the anchored ask globs match none of these and the OpenCode guard says nothing outside a bkit-manage run, although it parses each as the owner-answer row
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:259` · **Round:** 2
  - **DONE WHEN:** Owner direction (2026-12-20, `build-decision-1-4.md` Q1 `Fix now`, route (a) limited to the forms an honest agent writes; approved in `Sensitive-file changes`): `askProgramForms` also emits `pnpm -s bkit`, `npx @cbartens/bkit`, `node "…/cli.js"` (a quoted `cli.js` path), a quoted relative bkit path and a `cd …;` prefix, none starting with a bare `*`; each form gets the ask rows in both flag spellings (`--by=owner`, `--by owner`) and after `cd * &&`; those forms get `ask` from the generated Claude rows and OpenCode globs; the quote-only commands that Task 10's tests keep silent (`echo`, `git commit -m`, `gh issue comment`, `printf` carrying the phrase) still get no `ask`; the Task 6 order holds; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` still treats every generated row as bkit's own; the fixed form list that Task 17's `verifyShellPermissionParity` check runs also holds each form above, so the check covers every form the rows claim; the wrapper forms (a `timeout` or `VAR=…` prefix) stay on Task 17's `providers.md` list of forms that run with no prompt on OpenCode outside a bkit-manage run and on Cursor; `providers.md` § Guardrails (Owner answers row) names the added forms
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms` fails on `pnpm -s bkit decisions apply --by=owner --file=d.md --answer=Q1=A`, `npx @cbartens/bkit decisions apply --by owner --file=d.md --answer=Q1=A`, `node "./dist/cli.js" decisions apply --by=owner --file=d.md --answer=Q1=A`, `"node_modules/.bin/bkit" decisions apply --by=owner --file=d.md --answer=Q1=A` and `cd /repo; bkit decisions apply --by=owner --file=d.md --answer=Q1=A` getting `allow` from `evaluateClaudeBash` and `evaluateOpencodeBash`
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the widened owner-answer ask rows still give no ask for a command that only quotes the phrase` fails on `echo`, `git commit --allow-empty -m` and `gh issue comment --body` commands whose quoted text holds the owner-answer phrase after `pnpm -s bkit` or `npx @cbartens/bkit` getting `ask` from `evaluateClaudeBash` or `evaluateOpencodeBash`

<!-- bkit:task 19 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Claude settings carry the `--by=owner` ask rows for the bare, path and `cli.js` forms, in both flag spellings | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Codex rules carry a `prompt` prefix rule and OpenCode an `"ask"` bash row for `--by=owner` | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| The rendered OpenCode config still denies `sudo bkit decisions apply --by=owner` (OpenCode takes the last matching glob) | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 6 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 8 |
| the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over writes the decisions apply --by=owner ask row for every CLI form | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over generated host patterns match classifyShell on every host and fail on table drift | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| verifyShellPermissionParity reports an ask row that matches a command the guard leaves silent | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 13 |
| Take over writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 14 |
| the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 17 |
| verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 17 |
| the owner-answer ask rows ask for a quoted or variable --by value | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 18 |
| the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 19 |
| the widened owner-answer ask rows still give no ask for a command that only quotes the phrase | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 19 |
