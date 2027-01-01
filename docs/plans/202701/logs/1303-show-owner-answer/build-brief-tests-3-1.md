# Brief: group 3 — Challenge round 2 findings (tests)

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
- Group 2: Challenge round 1 findings — done
  - TASK 5: A plan gains a second sensitive file after the owner accepted it; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, so the owner concludes nothing waits while the build is held for his approval — done
  - TASK 6: The checkout sits in a folder such as `pay$work`; the owner pastes the ready command, the shell expands `$work` inside the double quotes, and the command ends with "No such file or directory" (a folder name holding `$(…)` runs that text) — done
- Group 3: Challenge round 2 findings — this group
  - TASK 7: The owner ticks `Breaking Changes confirmed` and accepts a landed plan in the main checkout; `bkit plans unreviewed` then lists the same plan again from the worktree of another feature, with a command that bkit refuses, and every `bkit tips` keeps saying that a plan waits — open

### Skills to read

None.

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** The owner ticks `Breaking Changes confirmed` and accepts a landed plan in the main checkout; `bkit plans unreviewed` then lists the same plan again from the worktree of another feature, with a command that bkit refuses, and every `bkit tips` keeps saying that a plan waits
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:690` · **Round:** 2
  - **DONE WHEN:** an owner `Accept` takes a waiting copy in another checkout off the list when both checkouts hold the same pause (the same decision file name and the same question text), whatever the two plan files list; a pause with another question, such as the wider plan in `an owner Accept in one checkout does not hide the wider plan that waits in another`, stays on the list, and every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question` fails on `count` 1 when the main checkout holds the ticked two-file plan with an owner `Accept` of a `build-decision-1-1.md` that lists one file, and a worktree holds the same file unanswered beside the unticked plan; second case in the same test: a worktree that holds the same file name with another question text stays on the list

<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plans unreviewed` prints the owner-answer command with the quoted absolute bkit path and `--by=owner` first | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| `plans summary` points an unreviewed plan's "Record your review" line to `bkit plans unreviewed`, with no owner-answer command | unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 1 |
| plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed counts a confirmed box in the plan as plans summary does | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| an owner Accept in one checkout does not hide the wider plan that waits in another | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 5 |
| plans unreviewed escapes shell characters in the bkit path | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 6 |
| plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question | Unit | `.bkit/core/engine/commands/workflow/plans.test.ts` | 7 |
