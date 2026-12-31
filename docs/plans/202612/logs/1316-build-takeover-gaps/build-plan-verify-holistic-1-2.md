Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

4 groups verified; the plan has 4 groups.

## Integration Gaps

0 integration gaps.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS` for group 1 (tasks 1 to 5), before the challenge added groups 2 to 4.
- The latest group reports are all `PASS`: `build-plan-verify-1-1.md`, `build-plan-verify-2-10.md`, `build-plan-verify-3-1.md` and `build-plan-verify-4-1.md`.

## Notes

**Result:** all 14 tasks meet their `DONE WHEN` on `e67d1850a`. All 34 planned tests exist, and the matrix has 34 rows, each with its task. One refusal of the plan check now shows up in a stored file; see "For the manager" below.

**The `dev` merge (91d3c6c7d), compared line by line:**

- Sources, rendered copies and `dist/`: every line that groups 1 to 3 added is still there, except the ones named next. Every line that `dev` added in the same files is there too, except its own `prompts` word limit. The generated `docs/capabilities.md` and `DETAILS.md` were left out of this comparison, and so was `.bkit/version`.
- `workflows.md`: the branch's edits to the rows of Steps 4, 8 and 9 are gone, because `dev` removed that whole table. No text there mentions `--input` any more. This is no gap: no `DONE WHEN` names those rows, and the steps stand in `bkit-build.md`. The edits in § Group gate, § Test-first and the verdict table are kept.
- `prompts` word limit: 89840, which is `dev`'s 89731 plus the 109 words of the owner's "Q37 A". The `reason` changed with it. `pnpm bkit:text:ceiling check` passes: rules 6095, prompts 89840, workflows 59103.
- `.bkit/friction.jsonl`: nine rows stay out. The merge message says that `dev` moved them to the harvest store; that store was not checked.
- Rendered copies: `node dist/cli.js check` on a scratch copy of `HEAD` reports 0 writes. After one copy was changed there on purpose, it exits 1 and names the file.
- `dist/`: the three changed files (`loops.js`, `open-decision.js`, `tests.js`) hold the same code as their sources, compared in memory without types and comments. Of 139 files, that method reports a difference only in `lib.js` and `tracker.js`. This branch does not touch these two or their sources.

**How the groups work together:**

- Tasks 5, 6 and 7: a failed stage without its own report is listed as, for example, `slop > slop [stage]: exit 1`. No planned test matches that, so `loops next` starts a fix round. Checked with the real report writer and report reader for `slop`, `tables`, `graph` and `prose`; the last step was read in `loops.ts`. All stages of both gate scripts go through `stageRecorder`.
- Tasks 2 and 11, and `dev`'s #1376: `dev` now lets the manager answer `Fix now` on more protected-file items. `whoMayAnswer` still checks `OTHER_HARD_BLOCKER` first, so a `test-wrong` item stays with the owner.
- Task 1 and `dev`: `status.ts`, `decisions.ts`, `tasks.ts` and `steps.ts` all read the one rule in `takeoverState`. Their test files pass after the merge.
- Tasks 3, 8, 9, 10, 12, 13 and 14: tried with `node dist/cli.js tests plan-check` on this plan. A lost condition exits 1, an open code block before the criteria exits 1 with the line number, a condition wrapped over two lines exits 0, and a missing input file exits 2.

**Test files run, each exit 0:** `open-decision` (137), `tests` (336), `loops` (35), `gate-rerun.integration` (5), `workflow-shape` (450), `tasks` (73), `steps` (359), `decisions` (366), `status` (138), `trackers` (110), `instructions` (154), `agent-text-ceiling` (69), `dogfood-templates` (90), `cli-doc` (7) and `bkit-gate-changed.test.mjs` (32).

**Not run:** the holistic gate, the full suite, a build, and an install from the packed package.

**Task 4 rows, last state:** the decision row is `ACTIVE`, and the four other rows are `CLOSED`. For task 5, `cross-group-test-dependency` is `CLOSED` and `later-group-takeover-invisible-to-gate-rerun` is `OPEN`, as planned.

**Decisions:** read with `bkit decisions answers`. The owner approved the protected edits: `build-decision-1-1.md` Q1 (the plan), `build-decision-1-2.md` Q1 and Q2 (the gate scripts) and `build-decision-1-3.md` Q1 (task 11). `build-decision-1-10.md` Q1 and Q2 accept two known limits of the plan check, and `build-decision-1-11.md` Q1 is "Q72 A". No answer shows `assumed: true`. As in attempt 1, the plan file on the `Read` line of Step 9's restore call is not spelled out in the approved list; the caller of that attempt reported that the manager accepted it.

**Test-first audits:** the latest one of each group reports 0 gaps and 0 unproven. No verify report logged a loosened test. Accepted as already landed: one test of task 8 and both tests of task 14, because the safety rule of group 2 already satisfied them.

**For the manager, no gap:**

- The plan check refuses a good plan when the input quotes an owner decision with its bold marks inside a closed code block, or as inline code at the start of a line. It says "could not read the input". The rule of task 8 asks for this, because it leaves out code blocks only for headings, and `build-plan-verify-2-8.md` judged the code block form as no gap.
- New since then: a stored file has it. This build's own `build-input-1.md`, written again on 31 December with the newer comments, is refused at line 1027. With that line changed, line 1230 is refused, which is a limit the owner accepted. The other 185 stored build inputs are readable. The deferral row `1316-build-takeover-gaps-plan-check-reader-known-limits` does not list the quoted decision; adding it is proposed.
- Two deferral rows are still `OPEN` although this build did their work: `...open-decision-ts-1480-b1cf412f` (task 11) and `...bkit-build-plan-verify-md-97-f3c59b87` (task 12). Closing them is proposed.

## Identified Gaps Log

None

