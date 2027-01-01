# Brief: group 1 — Let ordinary pushes run in Claude's settings

Plan: Let ordinary pushes run in Claude's settings Implementation Plan

## Why and what

### Context

Two kinds of pattern in Claude's settings that should stop only force pushes also refuse ordinary ones. This plan narrows them, for Claude's rows only ([#1399](https://github.com/cbartens/bkit/issues/1399), the one part built now).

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
- bkit's guard hook and the rows for OpenCode, Cursor and Codex are unchanged.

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
- The same kind of pattern for OpenCode and Cursor. Nobody has reported this refusal there.
- bkit's guards on Codex and Antigravity: [#1397 — Get bkit's guards running in Codex and Antigravity cloud sessions](https://github.com/cbartens/bkit/issues/1397)
- Starting, waking and stopping cloud workers: [#1293 — Feature: Let /bkit-manage run cloud workers alongside local ones](https://github.com/cbartens/bkit/issues/1293)

## Where it fits

- Group 1: Let ordinary pushes run in Claude's settings — this group
  - TASK 1: Narrow the `+` and `-f` force-push patterns in Claude's settings — open

### Skills to read

- `.agents/skills/typescript-advanced-types/SKILL.md`
- `.agents/skills/node/SKILL.md`
  - `.agents/skills/node/rules/typescript.md`
  - `.agents/skills/node/rules/graceful-shutdown.md`
  - `.agents/skills/node/rules/error-handling.md`
  - `.agents/skills/node/rules/flaky-tests.md`
  - `.agents/skills/node/rules/stuck-processes-and-tests.md`
  - `.agents/skills/node/rules/profiling.md`
  - `.agents/skills/node/rules/performance.md`
  - `.agents/skills/node/rules/streams.md`
  - `.agents/skills/node/rules/caching.md`
  - `.agents/skills/node/rules/async-patterns.md`
  - `.agents/skills/node/rules/modules.md`
  - `.agents/skills/node/rules/testing.md`
  - `.agents/skills/node/rules/node-modules-exploration.md`
  - `.agents/skills/node/rules/logging.md`
  - `.agents/skills/node/rules/environment.md`
- `.agents/skills/vitest/SKILL.md`
  - `.agents/skills/vitest/references/core-config.md`
  - `.agents/skills/vitest/references/core-cli.md`
  - `.agents/skills/vitest/references/core-test-api.md`
  - `.agents/skills/vitest/references/core-describe.md`
  - `.agents/skills/vitest/references/core-expect.md`
  - `.agents/skills/vitest/references/core-hooks.md`
  - `.agents/skills/vitest/references/features-mocking.md`
  - `.agents/skills/vitest/references/features-snapshots.md`
  - `.agents/skills/vitest/references/features-coverage.md`
  - `.agents/skills/vitest/references/features-context.md`
  - `.agents/skills/vitest/references/features-concurrency.md`
  - `.agents/skills/vitest/references/features-filtering.md`
  - `.agents/skills/vitest/references/features-test-tags.md`
  - `.agents/skills/vitest/references/features-reporters.md`
  - `.agents/skills/vitest/references/features-benchmarking.md`
  - `.agents/skills/vitest/references/advanced-vi.md`
  - `.agents/skills/vitest/references/advanced-environments.md`
  - `.agents/skills/vitest/references/advanced-type-testing.md`
  - `.agents/skills/vitest/references/advanced-projects.md`
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Narrow the `+` and `-f` force-push patterns in Claude's settings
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

### Reuse Inventory rows

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Narrower force-push rows for Claude | `.bkit/core/engine/install/shell-permissions.ts` | `rg -n -F` for the four old rows; `grep -n claudePatternsForDenyRule`; `docs/capabilities.md` (names the module, has no row for permission rows); Claude Code's own `Bash(...)` wildcard rules; decision `1006-settings-rows-generated-from-hook-tables` | `claudePatternsForDenyRule` builds Claude's rows, but only in the wide forms | EXTEND | Change the `-f` and `+` lines it builds |
| Remove the old rows from existing projects | `.bkit/core/engine/install/write.ts` | `grep -n RETIRED_SETTINGS_ENTRIES` in `write.ts` and `write.test.ts`; `docs/migrations.md` rows for retired settings entries | `RETIRED_SETTINGS_ENTRIES` with `pruneRetiredSettingsEntries` removes exact rows and keeps others, but does not list these four | EXTEND | Add the four rows to the list |

## Deviations

Run rules from the manager:

- The owner approved only the changes listed under `Sensitive-file changes` in the plan. Any other protected edit, any other permission row that would change, or an existing must-block test that would have to change is a stop: log it as `BLOCKED` and report it.
- The rows for OpenCode, Cursor and Codex and bkit's guard hook stay as they are.
- Keep it small: no helper tables, no new options.
- Start every shell command with `cd /Users/christian/Documents/GitHub/bkit/.worktrees/1399-force-push-patterns`, because all agents share one shell folder. Use absolute paths for file tools.
- Change files with the edit tools, not with scripts. Generated files come from `pnpm build` and `bkit upgrade`.
- One purpose per shell call, and no command that waits for input. List processes by name only (`ps -Ao pid,comm`). Never use `rm` with a variable.
- Never end your turn while a background command of yours runs.
- Run only the named test files, never a folder, the full suite or a `bkit:gate:*` script.
- Never push, commit, stash, reset, clean or touch the main checkout. Never use `--no-verify` or edit `.github/workflows/**`.
- Never print environment values or secrets. Never name a bkit consumer in a file.
