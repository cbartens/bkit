# Brief: group 8 — One standard form for owner answers (option E) (tests)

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
- Group 8: One standard form for owner answers (option E) — this group
  - TASK 20: An agent that writes the owner-answer command in any of the many forms the guard counts (bare `bkit`, `"$B"`, `pnpm -s bkit`, `npx`, `node …/cli.js`, a relative path, `--by owner`, a quoted or variable value, `--by=owner` after another flag) gets a verdict that depends on the host and mode, so no small Allow list covers them all; the guard should accept one standard form and refuse the rest with the command to retry — open
  - TASK 21: The generated owner-answer Allow-list rows (2016 Claude rows, 2016 OpenCode globs) name forms the guard now refuses, so `verifyShellPermissionParity` takes seconds per call and three `shell-permissions.test.ts` cases time out — open
  - TASK 22: `.bkit/instructions.md` lists none of the generated owner-answer rows and `providers.md` describes the many forms, while the integration surfaces still expect the old rows — open

## The work

<!-- bkit:task 20 start -->

- [ ] **TASK 20:** An agent that writes the owner-answer command in any of the many forms the guard counts (bare `bkit`, `"$B"`, `pnpm -s bkit`, `npx`, `node …/cli.js`, a relative path, `--by owner`, a quoted or variable value, `--by=owner` after another flag) gets a verdict that depends on the host and mode, so no small Allow list covers them all; the guard should accept one standard form and refuse the rest with the command to retry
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

- [ ] **TASK 21:** The generated owner-answer Allow-list rows (2016 Claude rows, 2016 OpenCode globs) name forms the guard now refuses, so `verifyShellPermissionParity` takes seconds per call and three `shell-permissions.test.ts` cases time out
  - **DEPENDS ON:** 20
  - **DONE WHEN:** Owner direction (2026-12-21, option E; approved in `Sensitive-file changes`): `shell-permissions.ts` generates owner-answer Claude ask rows and OpenCode ask globs for the standard form only: a double-quoted absolute path ending in `/bkit`, so it matches both a pinned `…/node_modules/.bin/bkit` and a PATH bkit, then `decisions apply --by=owner` and the other flags, with and without a `cd * && ` prefix; no row starts with a bare `*`; the build log reports the exact patterns and the count per host; `.claude/settings.json`, `.opencode/opencode.json` and their `.bkit/shared/` sources are re-rendered; `codexSpecsForAskRow` and `.codex/rules/bkit.rules` are unchanged; `BKIT_OWNER_ASK_ROW` in `host-permissions.ts` matches every generated row; `verifyShellPermissionParity()` returns no findings and its fixed form list holds the standard form; the three cases `generated host patterns match classifyShell on every host and fail on table drift`, `the parity check reports a row that is neither rendered nor on the host's hook-only list` and `the parity check reports a table row that a host's built output carries no entry for` pass with `--testTimeout=5000`; `the widened owner-answer ask rows still give no ask for a command that only quotes the phrase` still passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift` fails on the Claude rows still holding `Bash(bkit decisions apply --by=owner)` and the other bare rows: the build takes this Task 10 test over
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

- [ ] **TASK 22:** `.bkit/instructions.md` lists none of the generated owner-answer rows and `providers.md` describes the many forms, while the integration surfaces still expect the old rows
  - **DEPENDS ON:** 21
  - **DONE WHEN:** `.bkit/instructions.md` groups every shipped row and its `opencode-permission` entry matches `.bkit/shared/.opencode/opencode.json`, so `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 and `.bkit/core/engine/tools/instructions-sources.test.ts` passes; `providers.md` (`.bkit/core/.bkit/providers.md` and the rendered `.bkit/providers.md`) § Guardrails describes the standard form, that the guard refuses every other owner-answer spelling with the retry command, which rows each host carries, and that Codex prompt rules name only the bare form, so on Codex outside a bkit-manage run the standard form gets no rule prompt; the plan's two live checks under `Manual Verification` have their results recorded in `docs/plans/202612/logs/1234-owner-answer-chat/build-live-checks.md`
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` fails on `bkit decisions apply --by=owner` getting `ask` from the rendered OpenCode config, where the standard form asks and the sudo deny holds: the build takes this Task 6 test over
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` fails on the bare, absolute-path and `cli.js` forms being expected as `ask` on Claude, OpenCode and Cursor, where only the standard form asks: the build takes this Task 2 test over
    - `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` fails on the expected rows being `Bash(bkit decisions apply --by=owner)` and `Bash(bkit decisions apply * --by owner *)`, where the missing row is a standard-form row: the build takes this Task 10 test over

<!-- bkit:task 22 end -->

### Earlier tasks this group depends on

- TASK 17 (group 7, done): On OpenCode outside a bkit-manage run, and on Cursor CLI through its Claude-compat layer, an agent runs `node_modules/.bin/bkit decisions apply --by=owner --file=d.md --answer=Q1=A` (the relative `node_modules/.bin` path with no leading `./`) and the `decision-answer` row is written with `by: owner` and no Allow prompt, because the anchored ask rows only cover `./*/bkit`, `/*/bkit` and `"/*/bkit"` paths while the guard, which counts that form as an owner answer, stays silent on OpenCode outside a managed run and does not run on Cursor
- TASK 18 (group 7, done): An agent quotes the flag value, `bkit decisions apply --by="owner" --file=d.md --answer=Q1=A` (or `--by='owner'`, `"--by=owner"`, `--by="$WHO"`), and on OpenCode outside a bkit-manage run and on Cursor CLI the owner answer is recorded with no Allow prompt, because the generated rows and globs only spell `--by=owner` and `--by owner` while the guard reads the value after quote removal (and counts a variable value as `owner`) and stays silent there
- TASK 19 (group 7, done): On OpenCode in a direct chat or a workflow, an agent that misreads an answer, or follows an injected one, records an owner answer with no prompt by writing the owner-answer command with a relative `node_modules/.bin/bkit` path, `npx @cbartens/bkit`, `pnpm -s bkit`, `cd …;` before it, a `timeout` or `VAR=…` prefix, a single-quoted or quoted relative path, or `node "…/cli.js"`: the anchored ask globs match none of these and the OpenCode guard says nothing outside a bkit-manage run, although it parses each as the owner-answer row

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
| The rendered OpenCode config still denies `sudo bkit decisions apply --by=owner` (OpenCode takes the last matching glob) | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 6 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs from TASK 2 | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 8 |
| Take over decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity | Unit | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` | 9 |
| Take over the variable form of decisions apply --by=owner gets the same verdict on all five hosts | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| Take over the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md | Integration | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` | 9 |
| the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over writes the decisions apply --by=owner ask row for every CLI form | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
| Take over generated host patterns match classifyShell on every host and fail on table drift | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 10 |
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
| shell-permissions › generated host patterns match classifyShell on every host and fail on table drift | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 21 |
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

### Planned tests that already exist

- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `shell-permissions › generated host patterns match classifyShell on every host and fail on table drift` — exists at `.bkit/core/engine/install/shell-permissions.test.ts:272`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `decisions apply --by=owner asks on Claude and Cursor in chat, workflow and managed modes and keeps the managed-run refusal on Codex, OpenCode and Antigravity` — taken over from TASK 15; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `"$B" decisions apply --by=owner gets the same verdict as bkit decisions apply --by=owner` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` `an owner answer chained with a refused-once, secret-read or fetch command is refused with a fix to run the owner answer on its own` — taken over from TASK 12; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the variable form of decisions apply --by=owner gets the same verdict on all five hosts` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the managed-run verdict for decisions apply --by=owner on each host matches the verification record in providers.md` — taken over from TASK 9; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` `the owner-answer ask reason names an owner answer, not a production command` — taken over from TASK 16; rewrite that test case so it fails until this task's code exists
- TASK 20 `.bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts` `decisions apply --by=owner asks in a managed run on Claude` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `writes a prompt prefix rule for Codex and an ask glob for OpenCode for decisions apply --by=owner` — taken over from TASK 14; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `the generated permissions carry only the --by=owner ask rows and OpenCode bash holds deny globs plus the --by=owner ask globs` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `writes the decisions apply --by=owner ask row for every CLI form` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the bkit program forms and leave a command that only quotes the owner-answer phrase alone` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the relative node_modules/.bin path forms the guard counts as bkit` — taken over from TASK 17; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `verifyShellPermissionParity reports an owner-answer form the guard asks for that no ask row matches` — taken over from TASK 17; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for a quoted or variable --by value` — taken over from TASK 18; rewrite that test case so it fails until this task's code exists
- TASK 21 `.bkit/core/engine/install/shell-permissions.test.ts` `the owner-answer ask rows ask for the pnpm, npx, quoted cli.js, quoted relative path and cd-semicolon forms` — taken over from TASK 19; rewrite that test case so it fails until this task's code exists
- TASK 22 `.bkit/core/engine/install/shell-permissions.test.ts` `the rendered OpenCode config denies sudo bkit decisions apply --by=owner` — taken over from TASK 6; rewrite that test case so it fails until this task's code exists
- TASK 22 `.bkit/core/engine/install/modules/index.integration.test.ts` `decisions apply --by=owner is ask on Claude, OpenCode and Codex and matches the guard verdict` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 22 `.bkit/core/engine/checks/before/files.integration.test.ts` `detectTier2JsonDrift flags a missing --by=owner ask row in .claude/settings.json` — taken over from TASK 10; rewrite that test case so it fails until this task's code exists
