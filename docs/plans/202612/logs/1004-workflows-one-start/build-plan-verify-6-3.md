Verdict: PASS
Failures: 0
Fixable: false
Tasks: 19, 20, 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 6`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-6-1.md`: `CONCERNS`, two gaps (tasks 20 and 22), closed before attempt 2.
- `build-plan-verify-6-2.md`: `CONCERNS`, one gap (task 23), closed by commit `d1f885559`.

## Notes

Tasks 19 to 23 are satisfied. The gap of attempt 2 is closed, and no trial found a break in what attempt 2 found working.

Checks run:

- `question-option-format.test.ts` and `workflow-shape.test.ts` in full: 542 passed. `question-option-format.test.ts` is unchanged since `a5c0516d2`.
- `workflows.test.ts` in part, by test name: 111 passed, 393 skipped, all 11 tests on a lone bare number among the passed.
- `pnpm typecheck` and `oxlint` on `workflows.ts` and its test: exit 0. `pnpm bkit:text:ceiling check`: ok, workflows 55352, and `bkit-text-ceiling.json` is unchanged since `a5c0516d2`.
- Trials of the built `dist/cli.js` in throwaway repos, some repeated with the builds of `a5c0516d2` and `ff8df1418`. They used a recording `gh` stand-in and local `origin` folders. Linear and Jira were not reachable: a start was followed to its exit 80, and once on Linear to `go` with hand-written issue files.
- Not run: the full `workflows.test.ts`, `pnpm bkit:check:dist`, the group gate and the packed package check.

The gap of attempt 2:

- `/bkit-ship 101` asks for the issue, takes no lock and writes nothing. Tried with a branch `101` (here, only on `origin`, checked out), a branch `feat/101` (the same three ways), a log folder `101`, the checkout of another issue, and no branch at all.
- The answer `#101` then starts issue 101 on `feat/101-export-csv-report` in each of them. The build of `ff8df1418` still shows both faults of the gap in the same trials.
- The answer `#102` starts issue 102. From the checkout of `feat/101` it first asks for the branch, and a branch here or only on `origin` is then accepted.
- `stop` stops. `yes` and `branch=101` ask again. After an unreadable `#999` (exit 80), `#101`, `#102` and `stop` all work.
- `"101"`, `101.`, `(101)`, `101!`, backticks, bold and `$bkit-ship 101` ask for the issue too. A headless run stops with the question as its message.

What had to stay:

- `debug`: 24 prompts with a bare number give the same result on all three builds.
- Answered branch questions: 180 ship dialogues give the same result before and after the fix.
- No tracker: same as before the fix. `101` gets the branch question, or ships an existing branch `101` or `feat/101`.
- `101 and 102`, `101 into dev` and `feat/x 101` get the branch question. `origin/101` ships the branch `101` when it exists, else it gets the branch question.
- Tasks 19 to 22: about 40 prompts gave the ordered results.
- No test line was removed since attempt 2. `fids.ts`, `workflows.ts` and `worktrees.ts` have 10184 lines together, 10186 before the group; they have 102 words more. The sentence **Bare number** is unchanged.

Seen and not counted as gaps:

- With a branch named `101`, `/bkit-ship #101 101` ships the branch `101` without a question, as before the fix. Q146 A counts an existing branch as a known word. At `a5c0516d2` it shipped `feat/101-export-csv-report`.
- With a branch named `101`, `/bkit-ship 101 101` asks for the issue, and the answer `#101` starts issue 101 on the branch `101`. At `a5c0516d2` the answer shipped `feat/101-export-csv-report`. It needs the number typed twice and a branch of that exact name.
- With a log folder `101`, `/bkit-ship #101` exits 3, as at `a5c0516d2`.

Audit report: no gap and no unproven test. `Taken over` lists four tests (`stops ship when the prompt names dev or main without branch=`, `ignores a merge target with a slash`, `ships a branch word next to a merge target`, `ignores a merge target with a slash in its name`); their changes follow the `TEST FIRST` of task 19.

## Identified Gaps Log

None
