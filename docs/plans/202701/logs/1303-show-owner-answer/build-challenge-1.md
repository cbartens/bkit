Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A second build of a feature waits in its worktree for the owner's plan review; the posted comment says "run `bkit plans unreviewed` for the ready command", and that command prints `count: 0`, because the main checkout holds the owner's `Accept` of the first build's older question
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:718` · **Goal:** in · **Confidence:** proven · **Evidence:** the second loop of `pendingPlanReviews` (`plans.ts:715-719`) drops a waiting pause when the `Accept` of any other checkout covers the plan's sensitive files, also when that checkout holds only older pauses. Scratch repo with the built CLI: build 1 landed with `build-decision-1-1.md`, and the owner ran the printed line in the main checkout, which leaves the `Accept` row uncommitted. A worktree was then cut from `dev`, and build 2 counted `build-decision-2-1.md` with the same list. In the worktree `plans summary` prints `reviewed: false` with the pointer line, and `decisions check` still holds one open question. `plans unreviewed` prints `{"count":0,"plans":[]}` from the main checkout and from the worktree, and `bkit tips` says nothing. The list was empty in this state before this change too, but the comment then held the command itself, so the pointer is now a dead end. The approved question in `build-decision-1-3.md` hides only the same decision file name with the same text, and this pause has another name. 2 of the 48 plan reviews recorded in this repo belong to a second build
  - **DONE WHEN:** a counted, unanswered pause stays on the list with its ready command when every other checkout that holds an owner `Accept` for the plan has only older plan-review pauses; a landed copy whose pause the accepting checkout also holds still leaves the list as it does now; every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed lists a newer pause that waits in a worktree when the other checkout accepted only an older one` fails on `count` 0 when the main checkout holds an owner `Accept` of `build-decision-1-1.md`, and a worktree with the same plan holds that file unanswered and a counted, unanswered `build-decision-2-1.md` with the same list

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner accepts the newer plan review of a landed feature; `bkit plans unreviewed` then lists the feature's older review from another feature's worktree, every `bkit tips` says that a plan waits, and the printed command is refused or records the `Accept` in the wrong feature's worktree
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:715` · **Goal:** in · **Confidence:** proven · **Evidence:** Task 7 drops a stale copy only when the accepted pause has the same file name and question text. When the accepted pause is a newer one, only the sensitive-file comparison is left (`plans.ts:717-718`), and it fails when the list was reworded, or when the accepted question does not show the whole list and the owner ticked the box. Two scratch runs with the built CLI: build 1 landed with `build-decision-1-1.md` not yet accepted, a worktree for another feature was cut, build 2 added `build-decision-2-1.md`, and the owner accepted that one in the main checkout, where `plans summary` prints `reviewed: true`. Both runs list `build-decision-1-1.md` of the other worktree with `count` 1; the code on `dev` prints 0. With a reworded list, the printed line answers `DECIDED` and changes `status.jsonl` in the other feature's worktree. With the ticked box, it exits 6 with `PLAN_REVIEW omits one or more unticked Sensitive-file changes`, and the entry stays until that worktree merges `dev`. None of the 48 plan reviews recorded in this repo shows this state yet · **Prior:** C2-1
  - **DONE WHEN:** a waiting copy leaves the list when another checkout holds a newer plan-review pause of the same plan and counts its own plan as reviewed, whatever the two sensitive-file lists say; the wider plan in `an owner Accept in one checkout does not hide the wider plan that waits in another` and a pause newer than every accepted one stay on the list; every existing test name and assertion stays
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out an older pause when another checkout holds a newer one that the owner accepted` fails on `count` 1 when the main checkout holds a plan with a reworded list, an unanswered `build-decision-1-1.md` and an owner `Accept` of `build-decision-2-1.md`, and a worktree holds the older plan with only `build-decision-1-1.md` unanswered

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The main checkout has no `node_modules`, and a worktree has its own; `bkit plans unreviewed`, run from the worktree's own bkit, prints a path in the main checkout where no bkit exists, and the owner's line ends with "No such file or directory"
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plans.ts:579` · **Goal:** in · **Confidence:** proven · **Evidence:** `resolveBkitBinary` returns the pinned path of the main checkout even when nothing exists there and no `bkit` is on `PATH` (`repo.ts:74-87`), and `pendingPlanReviews` prints that path as a runnable line. Scratch repo with bkit installed in the worktree only: `./node_modules/.bin/bkit plans unreviewed` prints `"{main checkout}/node_modules/.bin/bkit" decisions apply …`, and the line exits 127. The `Owner command:` line resolves the path the same way (`decisions.ts:670`). LOW because `.bkit/core/.bkit/cli.md:34` starts every workflow from the bkit of the main checkout, so only a run by hand gets here, nothing is written, and an install in the main checkout repairs it
  - **DONE WHEN:** when neither the main checkout nor `PATH` has a bkit, `plans unreviewed` and the `Owner command:` print the bkit of the checkout they run in when that one exists; in every other case they print the same path as now
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed prints a bkit that exists when only the worktree has one` fails on a path in the main checkout when the pinned bkit sits in the worktree only and `PATH` is an empty folder plus `git`

<!-- bkit:task 3 end -->
