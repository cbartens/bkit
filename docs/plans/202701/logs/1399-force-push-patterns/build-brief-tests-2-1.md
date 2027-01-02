# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Let ordinary pushes run in Claude's settings Implementation Plan

## Why and what

### Context

Two kinds of pattern in Claude's settings that should stop only force pushes also refuse ordinary ones. This plan narrows them, for Claude's rows only ([#1399](https://github.com/cbartens/bkit/issues/1399), the one part built now). It also adds two rows to Cursor's list and three to Claude's, for force pushes that the narrower patterns would let through.

### Narrative

Before a push, Git's pre-push hook runs bkit's checks. This issue removes what stops a code push from a cloud session.

**Built now:** narrower patterns for blocked force pushes in Claude's settings. Claude Code checks the whole command text as one piece when the command sends its output to a file or to `tail`, or contains `rm`:

<!-- prettier-ignore -->
| Command, with today's patterns | Result |
| --- | --- |
| `git push origin feat/x 2>&1 \| tail -5; date -u +%FT%TZ` | Refused, because of ` +` later in the command |
| `git push origin feat/x; rm -f nothing.txt` | Refused, because of ` -f` later in the command |

An agent cannot get past the refusal by trying again.

### Success Criteria

- Claude's settings refuse neither of the two commands above.
- Claude's settings still refuse every force push that the tests list today, `git push origin +dev` and `git -c a=b push origin +dev` included. No existing must-block test is changed or removed.
- `bkit upgrade` removes the four old rows from a project's `.claude/settings.json` and keeps the person's own rows.
- Cursor's list, which Grok Build (the Cursor CLI) also reads, refuses a force push with a Git option before `push`: `git -C ../x push upstream +dev` and `git -C ../x push origin dev -f --tags`.
- Claude's settings refuse `git push origin dev -f 2>&1 | tail -5`, `git push origin dev -f > push.log` and `git push -u -f origin dev`.
- bkit's guard hook and the rows for OpenCode and Codex are unchanged. Cursor's list gains two rows and loses none.

### Out of Scope

These parts stay in this issue and wait. They are not part of the build above, and the issue stays open after it.

<!-- prettier-ignore -->
| Part | Waits for |
| --- | --- |
| Push one code commit from Codex, and clear dead processes there if that push still needs it | [#1392 — Codex cloud build workers](https://github.com/cbartens/bkit/issues/1392) |
| Push one code commit from Cursor | [#1390 — Cursor cloud build workers](https://github.com/cbartens/bkit/issues/1390) |
| Push one code commit from Antigravity | A decision to run cloud workers there |
| Record for each host in `.bkit/core/.bkit/cloud.md` whether a code push works and how long it takes | The pushes above |

- **Left from the first part:** the rare Ctrl-C test failure on Codex (2 of 80 repeats), open as `awake-cancel-shell-misses-worker-orphaned-before-first-ps` in `docs/failures.jsonl`.
- Narrower patterns for OpenCode and Cursor. Nobody has reported this refusal there.
- bkit's guards on Codex and Antigravity: [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397)
- Starting, waking and stopping cloud workers: [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

## Where it fits

- Group 1: Let ordinary pushes run in Claude's settings — done
  - TASK 1: Narrow the `+` and `-f` force-push patterns in Claude's settings — done
- Group 2: Challenge round 1 findings — this group
  - TASK 2: On Grok Build (the Cursor CLI), a force push with a Git option before `push`, such as `git -C ../x push upstream +dev`, is no longer refused by any bkit rule or hook — open
  - TASK 3: Claude's settings let through a `-f` force push when its output goes to `tail` or a file (`git push origin dev -f 2>&1 | tail -5`) or when another flag stands before `-f` (`git push -u -f origin dev`), which is wider than the three forms the owner accepted — open

### Skills to read

None.

## The work

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On Grok Build (the Cursor CLI), a force push with a Git option before `push`, such as `git -C ../x push upstream +dev`, is no longer refused by any bkit rule or hook
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:299` · **Round:** 1
  - **READ:** `evaluateCursorShellVerdict` in `.bkit/core/engine/install/shell-permissions.ts`: how Cursor matches a `Shell(...)` row
  - **UPDATE:** `.bkit/core/engine/install/shell-permissions.test.ts`: one new test that checks each command against Claude's and Cursor's rows together, the two lists Grok Build loads. The existing tests stay unchanged, the one that expects Cursor's list to allow `git -C ../x push --force` included
  - **UPDATE:** `cursorEntriesForDenyRule` in `.bkit/core/engine/install/shell-permissions.ts`: add `Shell(git -* push* +*)` and `Shell(git -* push* -f*)`, built from the rule's `sub`, `refspecPrefix` and `shortFlags`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § the row `Shell / destructive`, Cursor cell: after a Git option, Cursor's list refuses `+refspec` and `-f`, the other force spellings stay with the hook, and the two rows also refuse an ordinary command with a Git option that contains `push` and later ` +` or ` -f`
  - **UPDATE:** `docs/decisions.jsonl`: one row for "Q149 B", with `bkit ledgers append`
  - **UPDATE:** `.cursor/cli.json`: run `pnpm build`, then `bkit upgrade`, which writes it and the other generated copies; never edit it by hand
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the new test passes, every existing test in `shell-permissions.test.ts` passes unchanged, `git diff` on `.cursor/cli.json` shows only the two added rows, the rows for OpenCode and Codex are unchanged, `providers.md` and the decision row are written, and `bkit check` reports no drift
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `a force push after a git option is refused by the deny rows Grok Build loads` fails on `git -C ../x push upstream +dev` and `git -C ../x push origin dev -f --tags` being allowed by both Claude's and Cursor's rows

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Claude's settings let through a `-f` force push when its output goes to `tail` or a file (`git push origin dev -f 2>&1 | tail -5`) or when another flag stands before `-f` (`git push -u -f origin dev`), which is wider than the three forms the owner accepted
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:286` · **Round:** 1
  - **READ:** `claudeRuleMatches` in `.bkit/core/engine/install/modules/index.integration.test.ts`: matches one row against the whole command text
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: two new tests inside `describe("permissions-parity")`, which match each rendered row against the whole, unsplit command text. The first covers `git push origin dev -f 2>&1 | tail -5` and `git push origin dev -f > push.log`, the second `git push -u -f origin dev`
  - **UPDATE:** `claudePatternsForDenyRule` in `.bkit/core/engine/install/shell-permissions.ts`: Claude's rows only: add `git push * -f 2>*`, `git push * -f >*` and `git push -u -f *`. A row for `-f` in every position would again refuse `git push origin feat/x; rm -f nothing.txt`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § the row `Shell / destructive`, Claude cell: the settings also cover `-f` directly before ` 2>` or ` >`, and directly after `push -u`. The hook covers every other position
  - **UPDATE:** `.bkit/instructions.md`: § Permissions, `deny-force-push`: add the three new rows, and `count` goes from 48 to 51
  - **UPDATE:** `docs/decisions.jsonl`: one row for "Q150 B" that names the forms still open, with `bkit ledgers append`
  - **UPDATE:** `.claude/settings.json`: run `pnpm build`, then `bkit upgrade`, which writes it and the other generated copies; never edit it by hand
  - **DEPENDS ON:** 2
  - **DONE WHEN:** the two new tests pass, every existing must-block test and Task 1's ordinary-push test pass unchanged, this task's `git diff` on `.claude/settings.json` shows only the three added rows, `providers.md`, `.bkit/instructions.md` and the decision row are written, `bkit check` reports no drift, and the packed package check in `Verification Plan` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows refuse a short-flag force push whose output goes to tail or a file` fails on no row matching the whole text `git push origin dev -f 2>&1 | tail -5`
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows refuse a short-flag force push with another flag before -f` fails on no row matching `git push -u -f origin dev`

<!-- bkit:task 3 end -->

### Earlier tasks this group depends on

- TASK 1 (group 1, done): Narrow the `+` and `-f` force-push patterns in Claude's settings — `.bkit/core/engine/install/shell-permissions.ts`, `.bkit/core/engine/install/write.ts`, `.bkit/core/engine/install/modules/index.integration.test.ts`, `.bkit/core/engine/install/write.test.ts`, `docs/migrations.md`, `.bkit/core/.bkit/providers.md`, `.bkit/instructions.md`, `.claude/settings.json`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Claude's deny rows let an ordinary push run when ` +` or ` -f` stands later in the same command | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 1 |
| Claude's deny rows hold the seven new force-push patterns and none of the four old ones | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 1 |
| a force push after a git option is refused by the deny rows Grok Build loads | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Claude's deny rows refuse a short-flag force push whose output goes to tail or a file | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |
| Claude's deny rows refuse a short-flag force push with another flag before -f | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |

## Deviations

From the manager of managed run #1147, 2 January 2027:

Build Tasks 2 and 3 as the plan now describes them. His approval covers only the files and rows in the new lines of `Sensitive-file changes`. Any other protected edit is a question to me.

Two checks with Task 3, no new rows:

1. With `claudeShellVerdict`, confirm that `git push origin dev -f | tail -5` and `git push origin dev -f && echo ok` are refused, because the command is split there. **If** either is allowed → stop and tell me.
2. `bkit upgrade` must change nothing outside the approved rows.

From the manager's first message:

**Allowed files:** those in the plan's tasks, their tests, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. Generated files may change exactly as the generators write them. Anything else: stop and report the file, the exact change and the reason. Never write the name or the checkout path of a project that uses bkit into a tracked file or a comment: write `a consumer`.

**This machine:** it runs as `root` and has no `direnv`. The repo's own test commands handle both through `scripts/ci/bkit-test-powers.mjs`, so put no prefix in front of them. Auto mode may refuse `pnpm bkit:generate`: then report it, and I run it on the owner's computer.

**Secrets and processes**, for you and every agent you start:

- Never run `env`, `printenv`, `set` or `export -p` in a way that prints values. Check a key only as `set` or `unset`.
- Inspect processes by name only (`ps -o pid,comm`), and stop only a process that your own script started.
- Delete only by a full literal path, never through a variable.

Report any refusal word for word, and never try the refused thing another way.

Before verify, read every doc sentence you added or changed once more against the code, whole. Another build lost four rounds to single wrong sentences.
