# Brief: group 2 — Challenge round 1 findings (tests)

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

- Group 1: Show only the standard owner-answer form — done
  - TASK 1: Print the ready command for the owner in the standard form, and only on the owner's machine — done
  - TASK 2: Correct the other places that show the command — done
  - TASK 3: Print one owner command on every host, and make the engine's own hints put `--by=owner` first — done
  - TASK 4: Refresh the built and installed copies — done
- Group 2: Challenge round 1 findings — this group
  - TASK 5: A plan gains a second sensitive file after the owner accepted it; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, so the owner concludes nothing waits while the build is held for his approval — open
  - TASK 6: The checkout sits in a folder such as `pay$work`; the owner pastes the ready command, the shell expands `$work` inside the double quotes, and the command ends with "No such file or directory" (a folder name holding `$(…)` runs that text) — open

### Skills to read

None.

## The work

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A plan gains a second sensitive file after the owner accepted it; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, so the owner concludes nothing waits while the build is held for his approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:473` · **Round:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: move the reviewed check of `plans summary` into one function that `plans summary` and `pendingPlanReviews` both call; `pendingPlanReviews` reads the plan to compare from the decision file's `Plan:` line, in the checkout that holds the file
  - **DONE WHEN:** `bkit plans unreviewed` lists a plan, with the ready command for its newest counted `PLAN_REVIEW` file, whenever that file has no owner `Accept` and the shared check reports the plan as not reviewed; a plan whose owner `Accept` covers its sensitive files stays off the list; a waiting plan whose plan file is missing or unreadable stays on the list; a confirmed box counts in both verbs alike; an `Accept` in one checkout takes a plan in another checkout off the list only when it covers that checkout's plan (`reviewedKeys` holds one entry per month and FID today); every existing test name and assertion in `plans.test.ts` stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved` fails on `count` 0 after an owner `Accept` of `build-decision-1-1.md` and a counted, unanswered `build-decision-2-1.md` that lists one more sensitive file; the same test checks that the covered plan is off the list before, and that the printed command records the answer after
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable` fails on `count` 0 after an earlier owner `Accept`, with a newer counted, unanswered pause
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed counts a confirmed box in the plan as plans summary does` fails on `count` 0 while the box is unticked and `plans summary` says `reviewed: false`; with the box ticked both treat the plan as reviewed
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `an owner Accept in one checkout does not hide the wider plan that waits in another` fails on `count` 0 for the worktree's wider plan

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The checkout sits in a folder such as `pay$work`; the owner pastes the ready command, the shell expands `$work` inside the double quotes, and the command ends with "No such file or directory" (a folder name holding `$(…)` runs that text)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:430` · **Round:** 1
  - **UPDATE:** `.bkit/core/engine/commands/workflow/repo.ts`: add one exported helper that escapes a path for use inside double quotes, and make `resolveBkitBinary` return `path.resolve` of a match on `PATH`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.ts`: `formatReviewCommand` passes the bkit path through the helper; its existing quoting of `--file` stays
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `whoMayAnswerParts` passes the bkit path and the `--file` path through the helper in the `Owner command:` and `Manager command:` lines
  - **DONE WHEN:** every path inside double quotes in these three lines has each `\`, `"`, `$` and backtick escaped; the printed line reaches the pinned bkit from a checkout whose path holds those characters; a normal path and a path with a space print byte for byte as before; `plans unreviewed`, run from a linked worktree, prints the bkit path of the main checkout; the guard, fed one escaped line, gives the same verdict as for a normal line, and no guard changes (a different verdict → BLOCKED); every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed escapes shell characters in the bkit path` fails on exit 127 when `/bin/sh -c` runs the printed line in a repo folder named `a$(echo PWN)"q"`; the same test runs the verb from a linked worktree too and expects the main checkout's path
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a pause escapes shell characters in the bkit path and the file path of both commands` fails on the raw paths in a repo folder named `a$(echo PWN)"q"`; the same test checks that a path with a space prints unchanged
    - `.bkit/core/engine/commands/workflow/repo.test.ts` `returns an absolute path for a relative PATH entry` fails on the relative path `bin/bkit`

<!-- bkit:task 6 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans unreviewed` prints the owner-answer command with the quoted absolute bkit path and `--by=owner` first | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `plans summary` points an unreviewed plan's "Record your review" line to `bkit plans unreviewed`, with no owner-answer command | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| The `--answer needs --by=owner` and `--by=owner needs --answer` messages say `--by=owner` goes first | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| In a managed run, a pause prints one `Owner command:` with the quoted absolute bkit path for `codex`, `claude`, an unknown host and no `host` file | unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed counts a confirmed box in the plan as plans summary does | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| an owner Accept in one checkout does not hide the wider plan that waits in another | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed escapes shell characters in the bkit path | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 6 |
| a pause escapes shell characters in the bkit path and the file path of both commands | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 6 |
| returns an absolute path for a relative PATH entry | Unit | `.bkit/core/engine/commands/workflow/repo.test.ts` | 6 |
