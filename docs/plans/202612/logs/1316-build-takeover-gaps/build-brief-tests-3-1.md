# Brief: group 3 — Challenge round 1 findings (tests)

Plan: Close the build workflow's takeover, verify and plan-convert gaps Implementation Plan

## Why and what

### Context

Five gaps in how `/bkit-build` hands work between its steps let a run lose work it still owes, skip a check or stop on a red it cannot clear. Issue: [#1316](https://github.com/cbartens/bkit/issues/1316).

### Narrative

Five gaps in how `/bkit-build` hands work between its steps. Each one lets a run lose track of work it still owes, skip a check it should run, or stop on a red it cannot clear.

A takeover is a later task that rewrites a test an earlier task already wrote. A borrowed Step 7 is the tests step of a takeover group, run while another group is still being worked on.

1. **A takeover interrupted inside another group's tests can lose its way back.** After the borrowed test writer records its completion, `status resume` returns Step 7 of the takeover group, not the step the run came from. Ordinary and borrowed Step 7 write the same rows, so the log cannot say who called, or which group to return to. **The owner keeps this fallback** (see Open Questions & Assumptions), so this issue records the decision and changes no code for it.
2. **A takeover group that a `Fix now` task adds is never pending.** `pendingTakeoverGroups` in `.bkit/core/engine/commands/workflow/open-decision.ts` counts only tasks that a `build-takeover` status row names. Only `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` writes that row, when `steps finish` refuses a change to an earlier test. When the owner answers `Fix now` and the new plan task takes over an earlier test, no such row is written, so `tasks takeover --pending` does not list the group and its tests are not written first.
3. **Verify has no route for a planned test that is itself wrong.** Step 9 sends work back to the tests step only when `VERIFY_LOOSENED` is not `none`. Every other fixable gap goes to the fixer, and no code step may rewrite a planned test. So a planned test that looks in the wrong place has nowhere to go. In the build of #1208, a planned test read the wrong table row and could not pass however correct the code was.
4. **Plan convert can drop a condition the owner accepted.** `tests plan-check` reads the plan alone, so it cannot compare a converted plan with the conditions in the issue. A converted plan that loses one passes.
5. **A group gate has no route for a red that only a later group clears (`HIGH`).** The gate of one group can fail on a test that a later group's task rewrites or makes pass. No code step may edit a planned test, and a gate re-run looks for pending takeovers in the current group only. So the build spends its fix rounds on a red that no step of this group can clear. The plan reviewer is told to catch such a plan, but can miss it.

### Success Criteria

- A takeover group that a `Fix now` task adds, with no `build-takeover` row, is reported pending until its tests are recorded.
- A planned test that is itself wrong goes back to the tests step once. The second time, the owner decides.
- `tests plan-check` refuses a converted plan that lost a line of Success Criteria or a recorded `Decided (owner …)` line.
- The kept fallback for an interrupted takeover is recorded in `docs/decisions.jsonl`.
- When every failing test of a group gate is named by a later group's open task, the build goes on to that group without a fix round. Those tests must pass in the later group's gate, or in the holistic gate when that group is the last one.

### Out of Scope

- The graph finding from the same audit row (`failures-33`) is not part of this issue.
- Holistic verify rounds. They do not use the `Loosened` line, so a wrong planned test found there still goes to the owner or the fixer as today.

## Where it fits

- Group 1: Build workflow hand-off gaps — done
  - TASK 1: Report takeover groups that a `Fix now` task adds as pending — done
  - TASK 2: Send a planned test that is itself wrong back to the tests step — done
  - TASK 3: Let `tests plan-check` compare a converted plan with the accepted conditions — done
  - TASK 4: Record the kept fallback and close the ledger rows — done
  - TASK 5: Go on to the later group when only its tests keep a group gate red — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: A group gate that is red on a later group's test and also on a stage that writes no report (`prose`, `slop`, `instructions`, `mirror`, `graph`, `tables`) prints `continue`, so the build leaves the group with its own red unfixed — done
  - TASK 7: A regression in `other suite > gate assertion` goes on without a fix round, because a later task plans the bare name `gate assertion` in the same file — done
  - TASK 8: A converted plan that kept every condition is refused twice over formatting alone, and the build ends in the Failure Path — done
  - TASK 9: A converter that keeps a condition's words but adds an exception to them passes the check, so the build drops part of what the owner accepted — done
  - TASK 13: A condition that differs from the plan only in emphasis marks on part of a word is refused — done
- Group 3: Challenge round 1 findings — this group
  - TASK 10: One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes — open
  - TASK 12: A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none — open
  - TASK 14: A code block in a list item, with one line or its closing marks not indented like its opening marks, hides every later heading of the same part, so a plan that lost a criterion passes — open
- Group 4: Challenge round 1 findings — next
  - TASK 11: The manager can answer `Fix now` on a planned test found wrong a second time when the item mentions a protected file, although the owner must decide — open

### Skills to read

None.

## The work

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** One unclosed code fence in the session prompt or an older comment hides every later heading, so a plan that lost its success criteria passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1261` · **Round:** 1
  - **DONE WHEN:** a fence left open in one part of the input does not hide the `Success Criteria` section of a later part, or the check says it could not read the input instead of passing. One fix serves this task and Task 12, and all three tests stay.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check still finds a lost criterion after an unclosed fence in an earlier part` fails on exit 0

<!-- bkit:task 10 end -->

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1263` · **Round:** 1
  - **DONE WHEN:** a code fence left open in one part of the build input does not change which Success Criteria `tests plan-check --input` reads from a later part, and a `Success Criteria` heading inside a closed fence is still ignored
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: in § Test-first, the sentence "The same route covers Step 9's test-loosened restore" names `test-wrong` too (landing review, point 4)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: the `test-wrong` bullet no longer reads as a rule for `null` gaps only (landing review, point 5)
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: the `Updated tests` and `Else` bullets apply only to `test-loosened` (landing review, point 5). In both prompts, change only wording, and only when `pnpm bkit:text:ceiling check` still passes with `prompts` at or below 89966 and every existing assertion of `workflow-shape.test.ts` holds. Otherwise leave both prompts and log `LEFT — prompt wording`, because the deferral row for it already exists.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the criteria after a session prompt that leaves a code fence open` fails on a plan that lost a criterion of the description being accepted
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the existing plan's criteria after a comment that leaves a code fence open` fails on a plan that lost a criterion of the existing plan being accepted

<!-- bkit:task 12 end -->

<!-- bkit:task 14 start -->

- [ ] **TASK 14:** A code block in a list item, with one line or its closing marks not indented like its opening marks, hides every later heading of the same part, so a plan that lost a criterion passes
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1392`
  - **DONE WHEN:** one rule, the safety rule of Task 8, serves this task and Tasks 10 and 12. Each part of the input is read on its own, so a code block left open in one part never reaches the next. Inside one part, a `Success Criteria` heading is ignored only in a closed code block, and only when no code block of that part is left open. When the reader misses such a heading, `tests plan-check` exits 1 and says that it could not read the input, with the number of the first line that the reader missed. A heading inside a properly closed block is still ignored, and every existing test keeps its name and assertions.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block holds a line that leaves its list item` fails on exit 0
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check says it could not read an input whose code block closes outside its list item` fails on exit 0

<!-- bkit:task 14 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| A converted plan that lost a Success Criteria line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A converted plan that lost a `Decided (owner …)` line is refused | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| A condition with other spaces or markers, or quoted under `### Dropped`, is accepted | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| plan-check accepts a condition wrapped over two plan lines | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a criteria table with other separator padding | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a condition the plan formatter rewrote | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check ignores a multi-line HTML comment in the criteria | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts rare Markdown forms that change nothing | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check refuses a change inside rare Markdown forms | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check says it could not read an input whose criteria heading the parser misses | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check refuses a change in a wide table row, a link title or a decision below a table | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check accepts a link text with emphasis and an escaped bracket | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check says it could not read an input whose open code block is closed by a later one | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| plan-check reports a missed heading between comment marks that are no comment | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check accepts a criteria heading quoted in an indented or a four-mark code block | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check accepts a bold Success criteria line that is no heading | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check refuses a condition with words added before or after it | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 9 |
| plan-check accepts a condition with emphasis marks on part of a word | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 13 |
| plan-check says it could not read an input whose code block holds a line that leaves its list item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 14 |
| plan-check says it could not read an input whose code block closes outside its list item | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 14 |
| plan-check still finds a lost criterion after an unclosed fence in an earlier part | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 10 |
| plan-check reads the criteria after a session prompt that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |
| plan-check reads the existing plan's criteria after a comment that leaves a code fence open | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 12 |

## Deviations

Run constraints from the manager of run #1147, copied word for word:

- The new rules do not apply to this build itself.
- Overlap: #1376 (Let the manager decide what Decision order settles and can be undone) changes `open-decision.ts`, `decisions.ts`, `bkit-build.md` and `workflow-shape.test.ts` on its own branch, and #1374 changes one sentence in `bkit-build.md` that begins with what the input file holds. Leave their wording alone and change only the lines your tasks need. Whichever lands second merges `dev` and keeps both.
- Task 5 must not let any other red through: a gate that also fails on a test no later group names, or that names no failing test, starts a fix round as today.
- The word limits: trim words only in the sentences you change. If the new text still passes a limit, stop and post the exact old and new counts for `rules`, `prompts` and `workflows`. The owner approves them.
- Allowed files: those in the issue's tasks, the installed copies and `dist/` that the repo's own commands rebuild, the ledgers in `docs/*.jsonl` and `.bkit/friction.jsonl` where a rule requires a row, and this run's own files under `docs/plans/`. An existing test that an approved edit breaks may follow it, if every assertion stays: name it in your next comment and go on. Anything else: stop and report the file, the exact change and the reason.
- This machine runs as root, which breaks 16 permission tests. Put this prefix in front of test and gate commands, never in front of `git`: `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Four more integration tests fail here because of the machine (https://github.com/cbartens/bkit/issues/1399): two in `machine-lock.integration.test.ts` and two direnv tests in `husky-pre-push.integration.test.ts`.
- Four lines in `.husky/pre-push`: Do not change that file and do not remove the lines.
- `docs/capabilities.md`: it cannot be refreshed here, because `graphify` is missing.
- Never take Claude Code's `rm` stand-in off `PATH`, for no test and in no helper agent.

For subagents: "stop and post" and "stop and report" mean: write it in your log as `BLOCKED` with the exact counts or change. Do not commit, push or comment.

Added by the manager for this fix round, copied word for word:

- **TASK 11 waits.** Build every other task, also TASK 12, and leave TASK 11 open.
- **TASKS 8 and 9** change the same comparison: build them together. **TASKS 10 and 12** are the same fault: one fix, and keep all three tests.
- **The template script:** every stage that a consumer adds must be able to report a failure as well. A change in another protected file is a new question.
- **`.bkit/core/.bkit/workflows.md`:** Put your changes only into § Verdict vocabulary, § Group gate and § Test-first.
- The word limits stay: prompts 89966, workflows 59159.

Owner decision for TASK 6: read `docs/plans/202612/logs/1316-build-takeover-gaps/build-decision-1-2.md`. It approves the edits of `scripts/gate/bkit-gate-changed.mjs`, `.bkit/templates/scripts/ci/bkit-gate-changed.mjs` and `scripts/gate/bkit-gate-changed.test.mjs`, and nothing else protected.

Added by the manager for this round (owner decision "Q67 A", 2026-12-30), copied word for word. It replaces every earlier limit on `EMPHASIS` and `markdownBlocks`:

The package `marked` 18.4.4 reads the Markdown; `package.json` and `pnpm-lock.yaml` already hold it: change neither file. A line that starts with `Decided (owner` counts on its own. Every existing test keeps its name and its assertions. `steps.ts` has a `plainText` of its own: leave it alone. The bare lines that a plan turns into bullets are a known limit of Task 8, named in the plan.

Added by the manager after verify attempt 7, copied word for word (built):

1. **Safety rule (gaps 1 and 4, and Tasks 10, 12, 14).** Count in the raw input, without its comments, the lines that look like a `Success Criteria` heading (any marks or spaces around the two words, nothing else on the line), minus those inside a code block that has its own closing marks. Count the lines that start with `Decided (owner`, any marks before it. If either number differs from what the reader returned, `plan-check` exits 1 with "could not read the input" and the number of the first such line.
2. **Table rows (gaps 2 and 3).** Take each row from the raw line of the table token, not from its cells: drop the outer bars, read the line with `Lexer.lexInline`, then collapse spaces. The `row` helper goes away. A `Decided (owner` line directly below a table is then recognised by itself.
3. **Links (gaps 5 and 6).** Build the text of a link from its parts: `[text](address "title")`, and only the text when it equals the address and there is no title.

Added by the manager after verify attempt 8, copied word for word. It wins over the text above:

1. **Gap 1, an open code block that a later one closes.**
   - A block that holds the opening line of another block does not count as closed.
   - A `Success Criteria` line quoted in a closed block counts as seen only when no code block in the same part is left open. An open block reports itself, also when it holds no line.
   - Indented code counts as closed. That also accepts one good input that is refused today.
2. **Gap 2, comment marks that are no comment.** Leave out only the comments that the parser itself recognises (its `html` tokens), not everything between `<!--` and `-->` in the raw text. A heading in a real comment is still ignored, so `plan-check ignores a multi-line HTML comment in the criteria` and the control for comments keep their assertions.

The difference to your `tests.ts` (types are clean; polish names and layout as you like, and run Prettier): the file `tmp/manager-round8.diff`.

`acceptedConditions` and `unreadLine` need the comment above them brought in line with this.

Compare old and new reader over all stored files again.

**The line limit was mine, so I change it:** at most 105 lines of code from `COMMENT` to the end of `unreadLine`, without comments and empty lines. My version has 99 by that measure, yours 88.

Do NOT touch the list `Sensitive-file changes`.

Inspect processes by name only (`ps -o pid,comm`), never with `args`, `command`, `ps aux` or `pgrep -fl`.

Added by the manager after verify attempt 9, copied word for word. It wins over the text above:

- **Q1 and Q2 = A, Accept (owner, "Q70 A").** Both refusals stay as known limits. So does the criteria section that is indented as a whole by four spaces. Repair none of the three.
- **Q3 = B, Fix now, Task 8 (owner, "Q70 A").** A line counts as a missed heading only when it holds a `#`. On 1,185 real issue texts your version refuses five that hold a bold line such as `- **Success criteria:**`, and their builds would stop at the plan step.

The change is one condition in `unreadLine`, tried here on your f24ef3864:

```ts
if (!shown.some((s) => (s[i]!.includes("#") && CRITERIA_LINE.test(s[i]!)) || DECIDED_LINE.test(s[i]!))) return false;
```

With it all five are accepted, the 32 cases of my trial come out right, and 498 stored files read the same as before. Bring the comment above the function in line with it.

No recorded test changes. Do NOT touch the list `Sensitive-file changes`. The line limit stays at 105.

**One check, no further round.** The verify of this group judges the new condition and that nothing else changed. If it finds another rare form in the reader, it goes into the deferral row `1316-build-takeover-gaps-plan-check-reader-known-limits` as LOW and the build moves on. Exception: a form that lets a lost condition pass and is new since f24ef3864.

Added by the manager after verify attempt 10, copied word for word:

**Go on. Repair nothing in the reader.** "Q70 A" approved the rule itself: a line counts as a missed heading only when it has a `#`. Both forms follow from it (an underlined `Success Criteria` heading, and a bold or plain `Success Criteria` line with a list below it). My stop exception now covers only forms that are new after c4098c730.

Added by the manager for group 3 (TASKS 10, 12 and 14), copied word for word:

**Then group 3 (Tasks 10, 12, 14) as planned.** Each part of the input is read on its own, and the check for an open block applies per part, so that an open block in the session prompt does not refuse a quoted heading in a later part. If its tests already pass after group 2, take the route for tests that are green without new code, and say so.

There is only this ONE rule for all of them. The wording updates of Task 12 stay as they are.

The two inputs of TASK 14, each followed by a blank line and `## Success Criteria` with two items, one of which the plan lacks:

````text
1. Run the command:
   ```bash
npm test
   ```
````

````text
- Run the command:
  ```
  npm test
```
````
