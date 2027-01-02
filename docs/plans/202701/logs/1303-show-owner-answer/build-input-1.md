## Session Prompt — this run's, newer than everything below

/bkit-build #1303 publish=false

## Issue description — oldest

**Revision of 2027-01-01:** the automatic wording check is gone. This issue now changes only the places that show another form today.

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

**Already in the standard form:** the workflows, and the `Owner command:` that bkit prints under a pause for Claude, Cursor, OpenCode and Antigravity (`whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`).

**Still different:**

<!-- prettier-ignore -->
| Where | What it shows today |
| --- | --- |
| `bkit plans unreviewed` and the posted plan summary, through `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts` | a ready command that starts with plain `bkit` |
| The `manage` prompts, **Owner answers** | plain `bkit`; `npx bkit` on Codex |
| The `Owner command:` that bkit prints on Codex | `npx bkit decisions apply --by=owner …` |
| `.bkit/core/.bkit/jsonl.md`, `.bkit/core/.bkit/providers.md` and a comment in `.bkit/core/engine/ledgers/telemetry.ts` | text that names the command with plain `bkit` in front |
| The hints in `.bkit/core/engine/commands/workflow/decisions.ts` that ask for `--by=owner` | they do not say that it goes first |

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

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The bkit path contains a space | The double quotes keep it one word; the printed command still runs |
| `resolveBkitBinary` finds no repo-pinned bkit and falls back to `bkit` on `PATH` | It still returns an absolute path (`<PATH dir>/bkit`), so the form holds |
| The decision file sits in a worktree | `plans unreviewed` keeps today's absolute `--file` for worktrees; only the program word changes |
| Lines with `--by=worker` or `--by=manager` | Out of scope |
| Codex asks for approval before it runs the quoted absolute path, or refuses it | Codex keeps `npx bkit decisions apply --by=owner …`, as today. The result and the Codex version are recorded in a comment here |
| Archived `docs/plans/**` logs and `*.jsonl` ledger rows | Untouched: history, not instructions |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| `plans unreviewed` prints the owner-answer command with the quoted absolute bkit path and `--by=owner` first | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` |
| `plans summary` points an unreviewed plan's "Record your review" line to `bkit plans unreviewed`, with no owner-answer command | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` |
| The posted plan summary comment points to `bkit plans unreviewed` and holds no owner-answer command and no decision file path | integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` |
| The `--answer needs --by=owner` and `--by=owner needs --answer` messages say `--by=owner` goes first | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |
| In a managed run, a pause prints one `Owner command:` with the quoted absolute bkit path for `codex`, `claude`, an unknown host and no `host` file | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Show only the standard owner-answer form
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Print the ready command for the owner in the standard form, and only on the owner's machine
  - **UPDATE:** `formatReviewCommand` in `.bkit/core/engine/commands/workflow/plans.ts`: build `"<path>" decisions apply --by=owner --file=… --answer=Q1=A`, with `<path>` from `resolveBkitBinary` and the existing quoting of the file path
  - **UPDATE:** `pendingPlanReviews` in `.bkit/core/engine/commands/workflow/plans.ts`: pass the repo root through so the path can be resolved
  - **UPDATE:** `extractPlanSummary` in `.bkit/core/engine/commands/workflow/plans.ts`: for an unreviewed plan, write "**Record your review:** run `bkit plans unreviewed` for the ready command" in place of the command (Q1), and remove any helper that nothing uses after that
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: the existing assertions on `bkit decisions apply --by=owner`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the existing assertion on the command in the plan summary comment
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: the same path Step 1 `repo info` prints as `{BKIT}`
  - **DONE WHEN:** `bkit plans unreviewed --json` on a repo with a pending plan review prints a `command` that starts with `"` + the absolute bkit path + `" decisions apply --by=owner `, and the `comment` from `bkit plans summary` for that plan names `bkit plans unreviewed` and holds no `decisions apply`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed prints the owner-answer command with the quoted absolute bkit path and --by=owner first` fails on the bare `bkit` program word
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary points the review line to plans unreviewed` fails on today's owner-answer command in the comment
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `the posted plan summary comment holds no owner-answer command and no decision file path` fails on today's command in the comment
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Correct the other places that show the command
  - **UPDATE:** `.claude/commands/manage.md`: **Owner answers** uses the standard form, and says that `{BKIT}` is the path in the `Owner command:` that bkit prints. If [#1073 — Prepare and install /bkit-manage across all five hosts](https://github.com/cbartens/bkit/issues/1073) has landed, change `.bkit/core/workflows/bkit-manage.md` instead, and none of the five files
  - **UPDATE:** `.cursor/commands/manage.md`: the same change
  - **UPDATE:** `.opencode/commands/manage.md`: the same change
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same change
  - **UPDATE:** `.agents/skills/manage/SKILL.md`, the Codex prompt: the same change, in place of `npx bkit decisions apply --by=owner` (Q2), only when the live check in Task 3 passes
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `` `bkit decisions apply --by=owner` `` → `` `decisions apply --by=owner` ``
  - **UPDATE:** `.bkit/core/.bkit/providers.md`: the same change in § Smooth managed runs
  - **UPDATE:** `.bkit/core/engine/ledgers/telemetry.ts`: the same change in the comment
  - **DONE WHEN:** a text search for `bkit decisions apply --by=owner` in these files finds nothing. When the live check fails, the Codex form stays in `.agents/skills/manage/SKILL.md`
  - **DEPENDS ON:** 3
  - **TEST FIRST:** n/a — wording in docs, prompts and one code comment
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Print one owner command on every host, and make the engine's own hints put `--by=owner` first
  - **READ:** a live Codex run of `"<absolute path to bkit>" decisions apply --by=owner …` on a scratch repo, before any code changes: does it run without a prompt? Record the result and the Codex version in a comment here. **If** it does not → leave out the next three items, and keep `npx bkit` on Codex
  - **UPDATE:** `whoMayAnswerParts` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove `codexForm` and the branch by host, print one `Owner command:` in the standard form, and remove what nothing uses after that
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the tests that use `CODEX_FORM`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the line that says the `Who may answer` block prints a form per host
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the two `--answer needs --by=owner` messages and the `--by=owner needs --answer=…` message say that `--by=owner` goes first, right after `decisions apply`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the existing assertions on these messages
  - **DONE WHEN:** each message names `--by=owner` as the first flag, and a pause in a managed run prints the same owner command for every host
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `the --answer needs --by=owner hint says --by=owner goes first` fails on today's message, which gives no position
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts shows one owner command in the standard form on every host` fails on `npx bkit` for Codex
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Refresh the built and installed copies
  - **UPDATE:** `dist/cli.js`: run `pnpm build && git add dist/`
  - **UPDATE:** `.bkit/version`: run `pnpm tsx .bkit/core/engine/cli.ts upgrade`, which also writes the installed copies
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `bkit check` reports no drift, and `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports nothing to change
  - **TEST FIRST:** n/a — generated files; Tasks 1 and 3 hold the tests
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

1. **Q1 — the posted plan summary comment. Decided by the owner on 26 December 2026: B.** The posted comment drops the runnable line and says "run `bkit plans unreviewed` for the ready command", which prints it locally. That way one place prints the command, and no local home-folder path lands in tracker text, which may be public.
2. **Q2 — one form on Codex too? Decided by the owner on 1 January 2027: A.** Codex shows the standard form like the other hosts. [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) made bkit print `npx bkit` there to match a Codex prompt rule, and [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) removed that rule. The build first checks in Codex that the quoted path runs without a prompt. If it does not, Codex keeps `npx bkit`.
3. **The protected-file list below: approved by the owner on 1 January 2027.**
4. **Open point — other `bkit` verbs.** This issue covers only `decisions apply --by=owner`. Engine output and docs show other verbs with a bare `bkit`. Whether every verb should use one form is a separate, wider decision, and not part of this issue.
5. **Overlap:** #1073 also changes the `manage` prompts. Whichever lands second merges `dev` and keeps both changes.

### Breaking Changes & Naming

None. The same command runs in every form as before; only what bkit shows changes.

**Sensitive-file changes (approved by the owner on 1 January 2027):**

- `.bkit/core/engine/commands/workflow/decisions.ts`: the wording of three messages, and the Codex command that it prints.
- `.bkit/core/engine/commands/workflow/plans.ts`: the command that it prints, and the line in the posted comment.
- The five `manage` prompts that Task 2 names, `.agents/skills/manage/SKILL.md` included, or `.bkit/core/workflows/bkit-manage.md` if #1073 has landed.
- Copies made from these files: `dist/`, the installed copies and `.bkit/version`.

### Out of Scope

- A test that scans the repo for other forms of the command.
- The guard and its tests. They accept every form of the command, and they stay as they are.
- Archived `docs/plans/**` logs, `*.jsonl` ledger rows and `CHANGELOG.md`: history.

### How it was found

Found by reading code, after research on #1234 counted how agents call bkit ([comment 7896987000](https://github.com/cbartens/bkit/issues/1234#issuecomment-7896987000)). The list of what is left was checked against `dev` on 29 December 2026.

### References

- [#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234)
- [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358)
- [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300)
- [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441)
- `.bkit/core/.bkit/workflows.md` § Common Workflow Anatomy, `Commands` row
- `.agents/rules.md` § Project Rules `Edit source`, `Install to mirror`, `Engine builds`

## Issue comment — posted 2026-12-23T02:35:16.000Z

This issue now sits under [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347). [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) now covers only the manual prompt, revisions and feedback from real runs. This issue’s scope and dependencies are unchanged.

## Issue comment — posted 2026-12-23T23:51:51.000Z

### 24 December 2026 · Scope after the #1341 consolidation

Use the owner-answer form actually accepted by each host after #1234, including the [Codex exception](https://github.com/cbartens/bkit/issues/1234#issuecomment-7898408425). This task covers displayed commands and examples. #1302 concerns generated permission rules and needs a fresh baseline.

[Combined scope and overlap review on #1347](https://github.com/cbartens/bkit/issues/1347#issuecomment-8013564539)

## Issue comment — posted 2026-12-24T00:23:21.000Z

Moved out of [#1347 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/1347) on 24 December 2026, with the owner's approval. It fixes commands printed for the owner in every run, managed or not.

New parent: [#1101 — Area: Agent permissions and tool safety](https://github.com/cbartens/bkit/issues/1101). The milestone stays v7 and the scope is unchanged.

## Issue comment — posted 2026-12-24T00:32:36.000Z

Milestone moved from v7 to v6.5 on 24 December 2026, at the owner's request. The scope is unchanged.

## Issue comment — posted 2026-12-26T06:07:45.000Z

### 26 December 2026 · Kept, with a new reason

The owner keeps this issue: "standardisation is a good idea either way".

[#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) removes the guard's refusal of other spellings, which was the first reason for this issue. The reason now is that agents and the owner see one way to write the command, and that it runs wherever it is pasted. Today `bkit plans unreviewed` prints a command that starts with plain `bkit`, which runs only where the terminal can find `bkit`.

**Changed in the issue text:**

- **Blocked by:** #1358 is added, because it deletes the guard code that Task 2 was going to reuse.
- **Narrative:** the new reason, and that this issue now defines the standard form.
- **Success criterion 1:** the printed command must run in a terminal that has no `bkit` on its `PATH`. It no longer mentions the guard or the Allow prompt.
- **Task 2:** the test holds its own matcher.
- **Assumption 3:** the build follows the form in this issue, not the guard.
- **Out of Scope and References:** #1358 is named.

**Added:** open point 4, whether Codex can use the same form as the other hosts once #1358 has removed its prompt rule. Recommended: yes, after checking on Codex that it runs. This replaces the Codex exception in the [24 December comment](https://github.com/cbartens/bkit/issues/1303#issuecomment-8013582042) if it works.

### Dropped

- **Task 1, the step that reads the standard form from `.bkit/core/hooks/guardrails-tiers.js`:** the form is no longer there after #1358.

Task numbers, the milestone (v6.5) and Q1 are unchanged. Q1 is still open for the owner.

## Issue comment — posted 2026-12-26T06:10:24.000Z

### 26 December 2026 · Q1 decided: B

The owner agreed with the recommendation. The plan summary comment that bkit posts on an issue no longer holds a ready-to-paste command. It says to run `bkit plans unreviewed`, which prints the command on the owner's own machine, so no home-folder path lands on a public issue.

**Changed in the issue text:**

- **Q1:** marked as decided.
- **Narrative:** the rule that a posted comment carries no runnable owner-answer command.
- **Success criterion 1:** the posted comment points to `bkit plans unreviewed` and holds no command and no local path.
- **Task 1 and its two `plans summary` tests:** they now check for the pointer. Before, they expected the command in the comment.

Task numbers are unchanged and nothing is dropped. Open points 2 (other `bkit` verbs) and 4 (Codex) are unchanged.

## Issue comment — posted 2026-12-29T08:28:18.000Z

## Cut down to what is left, with one question for you · 29 December 2026

[#1234 — Let the owner answer from any chat through the host's Allow prompt](https://github.com/cbartens/bkit/issues/1234) and [#1358 — Record owner answers from the manager chat with no Allow prompt](https://github.com/cbartens/bkit/issues/1358) have landed, so nothing blocks this issue. No guard refuses any form of the command now. What is left is the tidy-up that you kept on 26 December: show the command in one form everywhere.

### Waiting for you

1. **Should Codex use the same form as the other four hosts?** On Codex, bkit prints `npx bkit decisions apply --by=owner …`. [#1300 — A manager's answer can only be recorded as headless or owner](https://github.com/cbartens/bkit/issues/1300) added that to match a Codex rule, and #1358 removed the rule. The code does not settle this, because both forms are still there on purpose.
   - **A (recommended):** one form on all five hosts. The build first checks in Codex that the full path runs without a prompt. If it does not, Codex keeps `npx bkit`.
   - **B:** keep `npx bkit` on Codex. The tasks are written for this, so the build can start without your answer.
2. **One yes for the list of protected files.** It is in the description under **Sensitive-file changes**.

**To answer:** `1 A, 2 yes`.

### What changed

- **The list of places to fix** is new, checked against today's `dev`. Most of the old list is done.
- **The `manage` prompts are now part of Task 2.** They start the command with plain `bkit`, which runs only where the terminal can find it. They were tracker comments when this issue was written, and they are files now.
- **Task 1** keeps your decision Q1 B: the posted plan summary points to `bkit plans unreviewed` and holds no command.
- **The four tasks keep their numbers.**

**Suggested new title,** because no guard holds the form any more: `Show the owner-answer command in one standard form`.

### Dropped

- **Both blockers,** #1234 and #1358. They have landed.
- **The old table of files and line numbers,** and the text about the guard's refusals and Allow lists. All of that is gone from the code.
- **The fix in `.bkit/core/.bkit/workflows.md`.** The line no longer exists.
- **The two comments on [#260 — Create and refine the bkit-manage prompt](https://github.com/cbartens/bkit/issues/260) that the manager was to post again.** The prompt lives in files now.
- **The pointer to [#1302 — Shrink owner-answer ask rows by modelling host command splitting](https://github.com/cbartens/bkit/issues/1302).** It is closed.

## Issue comment — posted 2027-01-01T07:47:39.000Z

**Plan changed: no automatic wording check.** The owner decided this on 1 January 2027 in the [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441). The issue text above is updated.

- **Task 1 stays as it was:** the ready command for the owner.
- **Task 2 is smaller:** it corrects the seven files that show another form today, and adds no test.
- **Tasks 3 and 4 keep their content and numbers.**

### Dropped

- The test that scans the whole repo for other forms of the command, with its exceptions. No guard refuses another form any more, so a stray one does little harm, and the test would have to be kept up to date with every doc change. What this gives up: a new line in another form can slip in unnoticed.

**Still open for the owner:** Q2 (the same form on Codex too) and the protected-file list. The build of Task 2 can start without Q2.

Christian, please review the new text.

## Issue comment — posted 2027-01-01T11:30:27.000Z

## Q2 and the protected files are decided, 1 January 2027

The owner answered "3 A, 4 yes" in the chat of [#1441 — Scope audit](https://github.com/cbartens/bkit/issues/1441). Nothing in this issue waits for the owner any more. The issue text above is updated.

- **Q2, A:** Codex shows the owner-answer command in the same form as the other hosts. The build first checks in a live Codex that this form runs without a prompt. If it does not, Codex keeps `npx bkit`.
- **Protected files:** the list under **Sensitive-file changes** is approved.

### Changed

- **Success criteria:** the Codex exception is gone, and a pause prints one owner command that is the same on every host.
- **Edge cases and test list:** one new row each, for Codex.
- **Task 2:** also changes the Codex prompt `.agents/skills/manage/SKILL.md`, and now waits for Task 3.
- **Task 3:** starts with the live check in Codex, then removes the separate Codex form from `decisions.ts`, its tests and one line in `.bkit/core/.bkit/workflows.md`.

The four tasks keep their numbers.

### Dropped

- **Q2's option B,** keeping `npx bkit` on Codex. It stays only as the fallback when the live check fails.

The decision is stored as `1303-codex-shows-the-standard-owner-answer-form` in commit `dede635c3` on local `dev`, not pushed yet. Nothing is built yet.

Christian, please review the new text of Tasks 2 and 3.
