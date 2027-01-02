# Let ordinary pushes run in Claude's settings Implementation Plan

## Context

Two kinds of pattern in Claude's settings that should stop only force pushes also refuse ordinary ones. This plan narrows them, for Claude's rows only ([#1399](https://github.com/cbartens/bkit/issues/1399), the one part built now). It also adds two rows to Cursor's list and three to Claude's, for force pushes that the narrower patterns would let through.

## Narrative

Before a push, Git's pre-push hook runs bkit's checks. This issue removes what stops a code push from a cloud session.

**Built now:** narrower patterns for blocked force pushes in Claude's settings. Claude Code checks the whole command text as one piece when the command sends its output to a file or to `tail`, or contains `rm`:

<!-- prettier-ignore -->
| Command, with today's patterns | Result |
| --- | --- |
| `git push origin feat/x 2>&1 \| tail -5; date -u +%FT%TZ` | Refused, because of ` +` later in the command |
| `git push origin feat/x; rm -f nothing.txt` | Refused, because of ` -f` later in the command |

An agent cannot get past the refusal by trying again.

## Success Criteria

- Claude's settings refuse neither of the two commands above.
- Claude's settings still refuse every force push that the tests list today, `git push origin +dev` and `git -c a=b push origin +dev` included. No existing must-block test is changed or removed.
- `bkit upgrade` removes the four old rows from a project's `.claude/settings.json` and keeps the person's own rows.
- Cursor's list, which Grok Build (the Cursor CLI) also reads, refuses a force push with a Git option before `push`: `git -C ../x push upstream +dev` and `git -C ../x push origin dev -f --tags`.
- Claude's settings refuse `git push origin dev -f 2>&1 | tail -5`, `git push origin dev -f > push.log` and `git push -u -f origin dev`.
- bkit's guard hook and the rows for OpenCode and Codex are unchanged. Cursor's list gains two rows and loses none.

## Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| `git push origin feat/x +dev`, `git push upstream +dev`, `git push origin dev -f --tags` | Claude's settings no longer refuse them. bkit's guard hook still does. The owner accepted this with Q27 A |
| A project holds the four old rows from an earlier bkit version | `bkit upgrade` removes them and adds the new rows. A second upgrade changes nothing |
| A person added a force-push row of their own that differs from the four | It stays |
| `git -C ../x push upstream +dev`, `git -C ../x push origin dev -f --tags` on Grok Build, where bkit's guard hook does not run | Cursor's list refuses them through `git -* push* +*` and `git -* push* -f*`. Claude's settings do not |
| An ordinary command with a Git option before its subcommand, which contains `push` and later ` +` or ` -f`: `git -C ../x push origin feat/x; rm -f a.txt`, `git -C ../x commit -m "fix push + pull"` | Cursor's list refuses it too. The owner accepted this cost with Q149 B. Cursor's list already does the same to these pushes without `-C` |
| `git push origin dev -f 2>&1 \| tail -5`, `git push origin dev -f > push.log`, `git push -u -f origin dev` | Claude's settings refuse them through `git push * -f 2>*`, `git push * -f >*` and `git push -u -f *` |
| `git push --tags -f origin dev`, `git push upstream -f dev`, `git push origin -fu dev`, and the forms of this row and the row above with a Git option before `push` | Still open in Claude's settings. bkit's guard hook refuses them. The owner was told this with Q150 B |

## Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Claude's deny rows let an ordinary push run when ` +` or ` -f` stands later in the same command | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 1 |
| Claude's deny rows hold the seven new force-push patterns and none of the four old ones | integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 1 |
| An upgrade removes the four old force-push rows from `.claude/settings.json` and keeps the person's own rows | unit | `.bkit/core/engine/install/write.test.ts` | 1 |
| a force push after a git option is refused by the deny rows Grok Build loads | Unit | `.bkit/core/engine/install/shell-permissions.test.ts` | 2 |
| Claude's deny rows refuse a short-flag force push whose output goes to tail or a file | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |
| Claude's deny rows refuse a short-flag force push with another flag before -f | Integration | `.bkit/core/engine/install/modules/index.integration.test.ts` | 3 |

## Out of Scope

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

## Breaking Changes & Naming Review

- **Names:** None.
- **Behaviour change:** Claude's settings alone no longer refuse `git push origin feat/x +dev`, `git push upstream +dev` or `git push origin dev -f --tags`. bkit's guard hook still refuses them.
- **Still open in Claude's settings:** `git push --tags -f origin dev`, `git push upstream -f dev`, `git push origin -fu dev`, and these forms and the three that Q150 B closes when a Git option stands before `push`. When Claude Code matches the command as one piece, `git push origin dev -f &> x.log` and `git push origin dev -f && git log 2>&1 | tail -3` are open too, and the owner was not told of these two with Q150 B. bkit's guard hook still refuses all of them.
- **Behaviour change:** Cursor's list also refuses two kinds of ordinary command, such as `git -C ../x push origin feat/x; rm -f a.txt` and `git -C ../x commit -m "fix push + pull"`.
- **Unchanged:** the rows for OpenCode and Codex, and bkit's guard hook.
- **Limit of the approval:** "Q27 A", confirmed by "Q109 A", and "Q149 B, Q150 B" cover the rows below and nothing else. Any other row that would change, or an existing must-block test that would have to change, stops the build with a question to the manager.

**Sensitive-file changes:**

- `.bkit/core/engine/install/shell-permissions.ts`, `claudePatternsForDenyRule`, Claude's rows only: `git push * +*` becomes `git push* origin +*`; `git -* push* +*` becomes `git -* push* origin +*`; `git push * -f*` becomes `git push * -f` and `git push* origin -f *`; `git -* push* -f*` becomes `git -* push -f*`, `git -* push* -f` and `git -* push* origin -f *`.
- `.bkit/core/engine/install/write.ts`, `RETIRED_SETTINGS_ENTRIES`: four rows added for `.claude/settings.json`, `permissions.deny`: `Bash(git push * +*)`, `Bash(git -* push* +*)`, `Bash(git push * -f*)` and `Bash(git -* push* -f*)`.
- `.claude/settings.json`, as `bkit upgrade` writes it: those four rows leave `permissions.deny`, and the seven `Bash(...)` rows of the first line enter it.
- `.bkit/core/engine/install/shell-permissions.ts`, `cursorEntriesForDenyRule`, Cursor's rows only, approved by the owner on 2 January 2027 with "Q149 B": `Shell(git -* push* +*)` and `Shell(git -* push* -f*)` are added.
- `.cursor/cli.json`, as `bkit upgrade` writes it, approved with "Q149 B": those two `Shell(...)` rows enter `permissions.deny`, nothing else.
- `.bkit/core/engine/install/shell-permissions.ts`, `claudePatternsForDenyRule`, Claude's rows only, approved by the owner on 2 January 2027 with "Q150 B": `git push * -f 2>*`, `git push * -f >*` and `git push -u -f *` are added.
- `.claude/settings.json`, as `bkit upgrade` writes it, approved with "Q150 B": the three `Bash(...)` rows of the line above enter `permissions.deny`, nothing else.
- `.bkit/version`, as `bkit upgrade` writes it: only the `canonicalHashes` entries of the files this change re-renders, also approved with "Q149 B" and "Q150 B" [check this first]
- `dist/install/shell-permissions.js` (generated copy): rebuilt by `pnpm build` from the three `shell-permissions.ts` lines, nothing else. "Q149 B" and "Q150 B" approve it for their rows.
- `dist/install/write.js` (generated copy): rebuilt by `pnpm build` from the second line, nothing else.

No other protected copy holds these rows. `.bkit/shared/.claude/settings.json` has none. `.opencode/opencode.json` holds OpenCode's own keys, which stay. `tests/fixtures/shipped-text/da97be38/.claude/settings.json` is a stored copy of older shipped text and stays. `.bkit/instructions.md` lists the rows and is a catalog, not a protected file.

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

## Open Questions & Assumptions

- **Decided (owner, 2026-12-30):** "Q27 A": the narrower patterns, exactly as in the [proposal](https://github.com/cbartens/bkit/issues/1399#issuecomment-8204299156), for Claude's rows only. Decision row `1399-narrow-claude-force-push-patterns`.
- **Decided (owner, 2027-01-01):** "Q109 A": only the narrower patterns are built now ([comment](https://github.com/cbartens/bkit/issues/1399#issuecomment-8275823100)).
- **Decided (owner, 2027-01-02):** "Q149 B" (Fix now): Cursor's list gets `git -* push* +*` and `git -* push* -f*`, with a test ([comment](https://github.com/cbartens/bkit/issues/1399#issuecomment-8303434064)).
- **Decided (owner, 2027-01-02):** "Q150 B" (Fix now): Claude's list gets `git push * -f 2>*`, `git push * -f >*` and `git push -u -f *`, with two tests ([comment](https://github.com/cbartens/bkit/issues/1399#issuecomment-8303434064)).
- **Checked on 1 January 2027:** of 42 push commands from the source and the tests, only the two ordinary pushes and the three forms in the first edge case get another answer with the new patterns.
- **Assumption [check this first]:** the two refused commands are matched as one piece of text. The existing helper `claudeShellVerdict` splits a command at `;` and `|`, so a new test built on it would pass against the old rows.
- **Limit:** a command that ends in ` -f` after a push, such as `git push origin feat/x; ls -f`, is still refused by `git push * -f` when checked as one piece. The rows of "Q150 B" also refuse one where ` -f >` or ` -f 2>` follows, such as `git push origin feat/x; ls -f > a.txt`. The approved rows keep this, and neither ordinary push in `Narrative` has that form.

## Alternative Approaches & Recommendations

- **Smallest approach (taken, owner choice "Q27 A" and "Q109 A"):** narrow the `+` and `-f` patterns in Claude's rows and list the four old rows as retired. It leaves narrower rows for OpenCode and Cursor out, and gives up the second layer for the three forms in the first edge case and the forms `Breaking Changes` lists as still open. "Q149 B" and "Q150 B" add five rows that close the other gaps the review found. `Decision order` step 7, and decision `1006-settings-rows-generated-from-hook-tables`.
- **Rejected, remove the `+` rows:** every `+` force push would then get past the settings, and only the hook would stop it. `Decision order` step 2.
- **Rejected, keep the rows and tell agents to run each push alone:** it depends on every agent remembering it. `Decision order` step 4, goal `Checks over instructions`.
- **Suggestion, as written in the input (How it was found):** Seen on real runs: the first causes in six test pushes from Codex Cloud on 29 December 2026 for [#1365 — Set up a bkit cloud environment for Claude, Codex, Cursor and Antigravity](https://github.com/cbartens/bkit/issues/1365), and the refused ordinary pushes in managed runs on a Mac. The patterns were tested with the real Claude Code 2.1.358 and a harmless program in place of `git`.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| architecture | `docs/architecture.md` | yes | `docs/architecture.md` § Distribution, § File placement | covered | None |
| technology | `docs/technology.md` | yes | `docs/technology.md` § Conventions | covered | None |
| security | `docs/security.md` | yes | `docs/security.md` § Trust boundaries, § Shell-Edit Inspection | partial | The force-push deny rows are described in `.bkit/core/.bkit/providers.md` and decision `1006-settings-rows-generated-from-hook-tables`. Update `providers.md` |
| testing | `docs/testing.md` | yes | `docs/testing.md` § Tiers this project has, § Running locally, § Repository test patterns | covered | None |

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Narrower force-push rows for Claude | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n -F` for the four old rows; `grep -n claudePatternsForDenyRule`; `docs/capabilities.md` (names the module, has no row for permission rows); Claude Code's own `Bash(...)` wildcard rules; decision `1006-settings-rows-generated-from-hook-tables` | `claudePatternsForDenyRule` builds Claude's rows, but only in the wide forms | EXTEND | Change the `-f` and `+` lines it builds |
| Remove the old rows from existing projects | `.bkit/core/engine/install/write.ts` | `grep -n RETIRED_SETTINGS_ENTRIES` in `write.ts` and `write.test.ts`; `docs/migrations.md` rows for retired settings entries | `RETIRED_SETTINGS_ENTRIES` with `pruneRetiredSettingsEntries` removes exact rows and keeps others, but does not list these four | EXTEND | Add the four rows to the list |

## Agent Execution Runbook

<!-- bkit:group 1 start -->

### TASK GROUP 1: Let ordinary pushes run in Claude's settings

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Narrow the `+` and `-f` force-push patterns in Claude's settings
  - **READ:** `docs/architecture.md`: § File placement, `dist/` mirrors the engine sources
  - **READ:** `docs/technology.md`: § Conventions, edit sources and regenerate the installed copies
  - **READ:** `docs/security.md`: § Trust boundaries and § Shell-Edit Inspection, live permission files are written by `bkit upgrade` only
  - **READ:** `docs/testing.md`: § Tiers this project has and § Running locally
  - **UPDATE:** `claudePatternsForDenyRule` in `.bkit/core/engine/install/shell-permissions.ts`: Claude's rows only: `git push * +*` becomes `git push* origin +*`; `git -* push* +*` becomes `git -* push* origin +*`; `git push * -f*` becomes `git push * -f` and `git push* origin -f *`; `git -* push* -f*` becomes `git -* push -f*`, `git -* push* -f` and `git -* push* origin -f *`
  - **UPDATE:** `RETIRED_SETTINGS_ENTRIES` in `.bkit/core/engine/install/write.ts`: add the four old rows for `.claude/settings.json`, `permissions.deny`
  - **UPDATE:** `.bkit/core/engine/install/modules/index.integration.test.ts`: two new tests inside `describe("permissions-parity")`; the ordinary-push test matches each rendered row with `claudeRuleMatches` against the whole command text of both refused commands, not against split parts
  - **UPDATE:** `.bkit/core/engine/install/write.test.ts`: the new upgrade test runs `writeTier2JsonContained` on an old-shape file on disk against the rendered template, with one differing force-push row of a person, then runs it again; the count in the test "retired settings list holds the 12 earlier entries plus every v6.2.0 shipped ask and over-broad root row and the v6.3.0 text-ceiling deny" grows by four
  - **UPDATE:** `docs/migrations.md`: name the four old rows and `.claude/settings.json` on a retired-entries row; the `git push *` pair shipped `v5.2.3`-`v6.4.0`, the `git -*` pair `v5.3.0`-`v6.4.0`
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: § the row `Shell / destructive`: Claude's settings cover `+refspec` only directly after `origin`, and `-f` only directly after `push`, directly after `origin` or at the end. The hook covers every other position. The OpenCode cell no longer says its rows equal Claude's for `+refspec` and `-f`
  - **UPDATE:** `.bkit/instructions.md`: § Permissions, `deny-force-push`: the four old rows give way to the seven new ones and `count` goes from 45 to 48
  - **UPDATE:** `.claude/settings.json`: run `pnpm build`, then `bkit upgrade`, which writes it and the other generated copies; never edit it by hand
  - **DONE WHEN:** the three new tests pass, every existing must-block test passes unchanged, `bkit check` reports no drift, `git diff` on `.claude/settings.json` shows only the four removed and seven added rows, and the packed package check in `Verification Plan` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows let an ordinary push run when a plus or -f stands later in the command` fails on an ordinary push being refused by the old rows
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows hold the narrower force-push patterns and none of the four old ones` fails on the old rows still being generated
    - `.bkit/core/engine/install/write.test.ts` `an upgrade removes the four old force-push rows and keeps the person's rows` fails on the old rows staying in the file because they are not listed as retired

<!-- bkit:task 1 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Challenge round 1 findings

<!-- bkit:task 2 start -->

- [x] **TASK 2:** On Grok Build (the Cursor CLI), a force push with a Git option before `push`, such as `git -C ../x push upstream +dev`, is no longer refused by any bkit rule or hook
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

- [x] **TASK 3:** Claude's settings let through a `-f` force push when its output goes to `tail` or a file (`git push origin dev -f 2>&1 | tail -5`) or when another flag stands before `-f` (`git push -u -f origin dev`), which is wider than the three forms the owner accepted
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
<!-- bkit:group 2 end -->

## Verification Plan

- [ ] **Named files:** `pnpm bkit:test:file` on `index.integration.test.ts`, `write.test.ts`, `.bkit/core/engine/install/shell-permissions.test.ts` and `.bkit/core/engine/tools/instructions-sources.test.ts`.
- [ ] **Full local gate:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Packed package check** (`.agents/rules.md` `Packed package check`): after `pnpm build`, run `npm pack --ignore-scripts`, install the tarball in an empty folder outside the repo and run `bkit install`. Put a `.claude/settings.json` there that holds the four old rows plus one row of a person, `Bash(git push upstream +*)`. Run `bkit upgrade`: the four old rows are gone, the seven new rows and the three of Task 3 are there, the person's row stays, and `.cursor/cli.json` holds the two rows of Task 2. A second `bkit upgrade` changes nothing, and `bkit check` passes.
