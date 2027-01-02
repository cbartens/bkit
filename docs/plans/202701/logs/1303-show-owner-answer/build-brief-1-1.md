# Brief: group 1 — Show only the standard owner-answer form

Plan: Show the owner-answer command in one standard form Implementation Plan

## Why and what

### Context

[#1303](https://github.com/cbartens/bkit/issues/1303): `bkit plans unreviewed`, the `manage` prompts, the Codex `Owner command:`, some docs and some engine hints still show another form of `decisions apply --by=owner`. This plan changes only those places. The live Codex check that Task 3 asks for is done and passed ([result](https://github.com/cbartens/bkit/issues/1303#issuecomment-8284950941)).

### Narrative

`bkit decisions apply --by=owner` records an answer that the owner gave. Agents and the owner should see one way to write it, and that way should run wherever it is pasted. A command that starts with plain `bkit` runs only where the terminal can find `bkit`.

**The standard form** is:

```bash
[cd <dir> && ]"<absolute path to bkit>" decisions apply --by=owner <other flags>
```

- The program word is the absolute path that workflows hold as `{BKIT}` and that `resolveBkitBinary` (`.bkit/core/engine/commands/workflow/repo.ts`) returns, normally `<repo>/node_modules/.bin/bkit`. It is always in double quotes.
- `--by=owner` is the first flag, spelled exactly that way.
- An optional `cd <dir> && ` may come first.

No guard holds this form, and no guard refuses another one, so this issue defines it.

**The rule this issue applies:**

- A line that an agent or the owner can run uses the standard form: `"{BKIT}"` in workflows, the absolute path in engine output.
- Text that only mentions the command names the verb, as `decisions apply --by=owner`, with no program word.
- A comment posted on an issue carries no runnable owner-answer command. It points to `bkit plans unreviewed`, which prints the command on the owner's machine (Q1).

### Success Criteria

- `bkit plans unreviewed` prints each ready command as `"<absolute bkit path>" decisions apply --by=owner --file=… --answer=Q1=A`, and the line runs as printed in a terminal that has no `bkit` on its `PATH`. The posted plan summary comment points to `bkit plans unreviewed` and holds no owner-answer command and no local path.
- The places in the table above show the standard form, on Codex too. **If** the live check in Task 3 shows that Codex does not run the quoted path without a prompt, Codex keeps `npx bkit` and this issue says so.
- In a managed run, a pause prints one `Owner command:` with the same form on every host.
- Engine messages that tell an agent to add `--by=owner` say it goes first.
- The installed copies match their sources: `bkit check` reports no drift.

The "table above" that the second line names is the issue's list of places that still differ:

<!-- prettier-ignore -->
| Where | What it shows today |
| --- | --- |
| `bkit plans unreviewed` and the posted plan summary, through `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts` | a ready command that starts with plain `bkit` |
| The `manage` prompts, **Owner answers** | plain `bkit`; `npx bkit` on Codex |
| The `Owner command:` that bkit prints on Codex | `npx bkit decisions apply --by=owner …` |
| `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md` and a comment in `.bkit/core/engine/ledgers/telemetry.ts` | text that names the command with plain `bkit` in front |
| The hints in `.bkit/core/engine/commands/workflow/decisions.ts` that ask for `--by=owner` | they do not say that it goes first |

**Already in the standard form:** the workflows, and the `Owner command:` that bkit prints under a pause for Claude, Cursor, OpenCode and Antigravity (`whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`).

### Out of Scope

- A test that scans the repo for other forms of the command.
- The guard and its tests. They accept every form of the command, and they stay as they are.
- Archived `docs/plans/**` logs, `*.jsonl` ledger rows and `CHANGELOG.md`: history.

### Dropped

- The test that scans the whole repo for other forms of the command, with its exceptions (owner, 1 January 2027, in the [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)). What this gives up: a new line in another form can slip in unnoticed.

## Where it fits

- Group 1: Show only the standard owner-answer form — this group
  - TASK 1: Print the ready command for the owner in the standard form, and only on the owner's machine — open
  - TASK 2: Correct the other places that show the command — open
  - TASK 3: Print one owner command on every host, and make the engine's own hints put `--by=owner` first — open
  - TASK 4: Refresh the built and installed copies — open

### Skills to read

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
- `.agents/skills/test-driven-development/SKILL.md`
- `.agents/skills/verification-before-completion/SKILL.md`

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Print the ready command for the owner in the standard form, and only on the owner's machine
  - **UPDATE:** `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: build `"<path>" decisions apply --by=owner --file=… --answer=Q1=A`, with `<path>` from `resolveBkitBinary` and the existing quoting of the file path
  - **UPDATE:** `pendingPlanReviews` in `.bkit/core/engine/commands/workflow/plans.ts`: resolve the path once as `resolveBkitBinary(mainCheckoutRoot(primary) ?? primary)` and pass it to `formatReviewCommand`
  - **UPDATE:** `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`: for an unreviewed plan with a decision file, write "**Record your review:** run `bkit plans unreviewed` for the ready command" in place of the command (Q1); remove `markdownCodeSpan`, which nothing else uses, and correct the function's doc comment
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: rewrite `bkit plans unreviewed prints count and per-plan owner-runnable review commands` and `extractPlanSummary safely quotes shell metacharacters and markdown backticks in decisionFile` as the two tests below; correct the assertions on the command in `extractPlanSummary renders narrative, criteria, breaking changes, assumptions, up to two check-this-first markers, and review command`, `pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs` and `pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths` (its first word becomes the resolved path)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: rewrite `bkit plans summary on a converted plan with missing sections emits not in this plan and review command` as the test below, keeping its other assertions
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the same path Step 1 `repo info` prints as `{BKIT}`
  - **READ:** `mainCheckoutRoot` in `.bkit/core/engine/commands/lib.ts`: the root that `whoMayAnswerParts` resolves the path from
  - **READ:** `docs/security.md`: § Public repo content
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** `bkit plans unreviewed --json` on a repo with a pending plan review prints a `command` that starts with `"` + the absolute bkit path + `" decisions apply --by=owner `; that line, run by `/bin/sh -c` with no `bkit` on `PATH` on a repo whose path holds a space, reaches the pinned bkit; and the `comment` from `bkit plans summary` for that plan names `bkit plans unreviewed` and holds no `decisions apply` and no decision file path
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first` fails on the bare `bkit` program word
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary points the review line to plans unreviewed` fails on today's owner-answer command in the comment, with no "for the ready command"
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `the posted plan summary comment holds no owner-answer command and no decision file path` fails on today's command in the comment, with no "for the ready command"

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Correct the other places that show the command
  - **UPDATE:** `.claude/commands/manage.md`: **Owner answers** runs `[cd <dir> && ]"{BKIT}" decisions apply --by=owner {other flags}`, and says `{BKIT}` = the path in the `Owner command:` that bkit prints; the rest of the line stays. If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has landed, change `.bkit/core/workflows/bkit-manage.md` instead, and none of the five files
  - **UPDATE:** `.claude/commands/manage.md`: remove the one bullet that starts "Write your host" and writes the run's `host` file, because Task 3 removes its only reader; nothing takes its place, no other line changes, and existing `host` files of any run stay on disk
  - **UPDATE:** `.cursor/commands/manage.md`: the same two changes
  - **UPDATE:** `.opencode/commands/manage.md`: the same two changes
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same two changes
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the Codex prompt takes the same two changes, the first in place of `npx bkit decisions apply --by=owner` (Q2)
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `` `bkit decisions apply --by=owner` `` → `` `decisions apply --by=owner` ``
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the same change at each mention in § Smooth managed runs
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: the same change in the comment
  - **READ:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: `manage prompts do not reference an undefined BKIT placeholder in Owner answers` accepts `{BKIT}` only when the file defines it as `` `{BKIT}` = ``. No test asserts the "Write your host" bullet, so no test changes with it
  - **DEPENDS ON:** 3
  - **DONE WHEN:** a text search for `bkit decisions apply --by=owner` in these files finds nothing, no `manage` prompt mentions the run's `host` file (a search for "Write your host" and for `` `host` `` in the five files finds nothing), and `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes unchanged
  - **TEST FIRST:** n/a — wording in docs, prompts and one code comment

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Print one owner command on every host, and make the engine's own hints put `--by=owner` first
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove `codexForm` and the branch by host, print one `Owner command:` in the standard form, and remove what nothing uses after that (`OWNER_FORM_HOSTS` and the read of the `host` file); correct the doc comment
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the two `--answer needs --by=owner` messages and the `--by=owner needs --answer=…` message say that `--by=owner` goes first, right after `decisions apply`; the first two keep the words `--answer needs --by=owner`, and the plain one does not contain `no --by`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the tests that use `CODEX_FORM`. Replace `counts shows only the owner command form for the host the run's host file names` with the every-host test below; in `counts shows the manager command and both owner command forms with the absolute decision file path`, assert one owner command, rename it to match, and keep its manager, path and handover assertions; remove `CODEX_FORM`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the existing assertions on these messages
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove the whole bullet that starts "At run start the manager writes its host", which describes the run's `host` file and says the `Who may answer` block prints a form per host
  - **READ:** `docs/testing.md`: § Test first
  - **DONE WHEN:** each message names `--by=owner` as the first flag, `.bkit/core/.bkit/workflows.md` no longer describes the run's `host` file, and a pause in a managed run prints the same single `Owner command:` for `codex`, `claude`, an unknown host and no `host` file, with no command line in `handoverShow`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `the --answer needs --by=owner hint says --by=owner goes first` fails on today's messages, which give no position and never say "goes first"
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows one owner command in the standard form on every host` fails on the "npx bkit" form for Codex

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Refresh the built and installed copies
  - **UPDATE:** `dist/commands/workflow/decisions.js`: run `pnpm build && git add dist/`
  - **UPDATE:** `dist/commands/workflow/plans.js`: written by the same build
  - **UPDATE:** `dist/ledgers/telemetry.js`: written by the same build
  - **UPDATE:** `.bkit/version`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which also writes the installed copies
  - **UPDATE:** `.bkit/jsonl.md`: written by the upgrade
  - **UPDATE:** `.bkit/providers.md`: written by the upgrade
  - **UPDATE:** `.bkit/workflows.md`: written by the upgrade
  - **READ:** `docs/technology.md`: § Build & Output
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit check` reports no drift, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing to change
  - **TEST FIRST:** n/a — generated files; Tasks 1 and 3 hold the tests

<!-- bkit:task 4 end -->

Reuse Inventory rows left out: 4; Architecture entries left out: 0 — read them in docs/plans/202701/1303-show-owner-answer-plan.md § Reuse Inventory and § Architecture & Component Changes.
