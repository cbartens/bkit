Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An owner `Accept` given before a sensitive-file list was shown approves that list, because the resume rewrites the same `PLAN_REVIEW` file and the old answer row counts for the new question
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:397` · **Goal:** in · **Confidence:** proven · **Evidence:** scratch run of `dist/cli.js`: plan list `None.`, generic question, owner `Accept`; then the plan gains an unticked `.github/workflows/ci.yml` line. `status resume` prints `questions: 0` and `counted: true`, so `.bkit/core/workflows/bkit-build.md:65-70` rewrites the question with the list. With no new answer, `decisions check` prints `problem: null` and `show: []`, `decisions answers` prints `DECIDED` with `approvedSensitive` = the ci.yml change, `plans summary` prints `reviewed: true` and `decisions route` goes to Step 5. Widening the plan and the question again is approved by the same single row, also after `decisions counts` is re-run, because `foldDecision` skips only answers older than the first `decision-counts` row. A plan edited mid-run reaches this, and so does a build in flight when bkit is upgraded: 10 plans in this repository hold a generic owner `Accept` beside an unticked list
  - **DONE WHEN:** an owner `Accept` approves only the sensitive-file list its question held when the answer was recorded: after the **Open decision** resume in `.bkit/core/workflows/bkit-build.md` rewrites the question with a new or wider list, `approvedPlanReviewSensitiveChanges` returns `null`, `plans summary` prints `reviewed: false` and `decisions check` prints the question in `show` until the owner answers it; a resume with an unchanged question keeps its approval (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question` fails on `decisions answers` returning a non-null `approvedSensitive` after the plan and the question gain a list and `decisions counts` and `decisions check` re-run with no new answer
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes` fails on `reviewed: true` for the same rewritten question

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Plan reviews the owner already accepted turn back into unanswered ones, because every read of a recorded answer now re-checks the question against today's plan file
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:351` · **Goal:** in · **Confidence:** proven · **Evidence:** `foldDecision` drops all answers when `checkProblem` refuses the file, and `checkProblem` now reads the live plan (`open-decision.ts:680-724`). `plans unreviewed` on this repository lists 1 plan with the build before this diff and 11 with it; the 10 added plans all hold an unassumed owner `Accept` row, and `decisions check` exits 6 for each. In a consumer checkout the count goes from 1 to 6. `bkit tips` and the final message of a workflow (`workflows.ts:3664`) then say `Plans waiting for your review: 11`, and the `decisions apply --by=owner` command `plans unreviewed` prints exits 6. In a scratch run, `decisions pending` (`.bkit/core/workflows/bkit-ship.md:414`) lists an assumed `Accept` with the old build and prints `count: 0` with this one, so ship neither reports nor defers it. `openDecision` reopens such a pause at Step 4 even when a finished `build-decision` step names it. Deleting the plan file drops a plain owner `Accept` the same way. The recorded owner decision `909-plan-review-q1-q3-defaults-confirmed` keeps the first owner review valid across in-place plan edits
  - **DONE WHEN:** as `909-plan-review-q1-q3-defaults-confirmed` decides, reading a recorded `PLAN_REVIEW` answer (`decisionItems`, `hasOwnerPlanReview`, `openDecision`, `plans unreviewed`, `decisions pending`, the build and ship summaries) depends neither on the plan's present text nor on the plan file existing, while `decisions check`, `decisions apply` and `decisions route` still refuse a question that omits the unticked list, `approvedPlanReviewSensitiveChanges` stays `null` for it, and `plans summary` still prints `reviewed: false` for uncovered changes (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked` fails on the plan being listed as waiting for review
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list` fails on `count: 0`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A short note written straight after a one-line sensitive-file list makes `decisions check` refuse a correct question, and the message does not name the line at fault, so one failed retry ends the build
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:716` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-build.md:259` says to `note Accept approves them` and gives neither the words nor the place. The 29 plans in this repository with a list were put through `checkProblem` with the whole list shown: `Choosing Accept approves them.` on the next line passes for all; `Note: Accept approves them.` and `Accepting approves these edits.` on the next line fail for 5, the one-line lists, with `lists Sensitive-file changes not present in the plan`; a bracketed note on the last list line fails for all 29, mostly with `omits one or more unticked Sensitive-file changes from the plan`. The refusals are observed; that an agent words it so is assumed. Exit 6 allows one retry, then **Failure Path**
  - **DONE WHEN:** when the question and the plan's list differ, the `checkProblem` message quotes the first question line that is not in the plan, or the first plan line the question lacks, and says to put a note in its own paragraph after a blank line; `.bkit/core/workflows/bkit-build.md:259` gives the note's exact words, within the word ceilings (`dist/` and mirrors rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list` fails on the message holding no part of `Note: Accept approves them.`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A sensitive-file list inside an HTML comment, which the owner never sees in the rendered question, still counts as shown and approved
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1572` · **Goal:** in · **Confidence:** proven · **Evidence:** a question holding the comment opener, the label line with the whole list, a blank line and the comment closer passes `checkProblem`, and `approvedPlanReviewSensitiveChanges` returns the list. `LOW` because no workflow step writes the list into a comment. Already deferred in `docs/deferrals.jsonl` (key ending `open-decision-ts-1309-a3e91166`, `OPEN`) · **Prior:** C2-10
  - **DONE WHEN:** `planReviewSensitiveChanges` ignores a label inside an HTML comment unless the plan's own list holds that comment, so a hidden list fails `checkProblem` and gives no `approvedSensitive` (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `approvedPlanReviewSensitiveChanges refuses a list that only an HTML comment holds` fails on a non-null result

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A plan that writes its `Sensitive-file changes` lines outside a `Breaking Changes` section reads as having none, so the plan review does not show them
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:903` · **Goal:** in · **Confidence:** proven · **Evidence:** 337 real plans from this repository and two consumer checkouts were read; one holds three non-`None` labelled lines under an owner-decisions heading and has no `Breaking Changes` section, and `extractSensitiveChanges` returns an empty string for it. A numbered heading such as `## 5. Breaking Changes & Naming Review` reads as empty too. `LOW` because nothing is approved: the edit is blocked later and the owner is asked then. The deferral for landing finding N2 covers other layouts, not these
  - **DONE WHEN:** a non-`None` `Sensitive-file changes` label outside code fences and comments reaches `sensitiveChanges` when the plan has no `Breaking Changes` section, and a numbered `Breaking Changes` heading is recognised (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `extractSensitiveChanges reads a label in a plan with no Breaking Changes section and under a numbered heading` fails on an empty string for both

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A `Plan:` header that names a folder crashes the pause commands, and one that holds an absolute path passes `decisions check` but loses the owner's answer on resume
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1686` · **Goal:** in · **Confidence:** proven · **Evidence:** scratch runs. With `Plan: docs/plans/202612/`, `decisions counts`, `decisions answers`, `decisions pending` and `status resume` exit 1 with `Unhandled error: EISDIR`; the build before this diff exits 0. With an absolute path to the right plan, `decisions check` prints `problem: null` and `decisions answers` prints `DECIDED` with the approved list, while `plans summary` prints `reviewed: false` and `status resume` prints `questions: 0`, because `resolveContainedPlanPath` refuses an absolute path when the decision file's own path is relative. `LOW` because the workflow writes a relative file path, and none of the 404 recorded `Plan:` headers is absolute
  - **DONE WHEN:** a `Plan:` header that names a folder gives the `does not name a readable plan` problem in every command instead of a crash, and an absolute path inside the checkout gets the same answer from `decisions check`, `plans summary` and `status resume` (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts does not crash on a Plan header that names a folder` fails on the thrown `EISDIR`
    - `.bkit/core/engine/commands/workflow/plans.test.ts` `plans summary counts an owner Accept whose Plan header is an absolute path inside the checkout` fails on `reviewed: false`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** In a plan with Windows line endings, code fences are no longer recognised, so a ticked example inside a fence puts an unconfirmed sensitive-file list into the build brief
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:340` · **Goal:** in · **Confidence:** proven · **Evidence:** the new `FENCE` pattern ends in `(.*)$`, and `.` does not match a carriage return, so `nextFence` returns `null` for a fence line that ends in one; the build before this diff returns the fence. `briefText` splits the plan on `\n` only (`context.ts:2813`). `context brief` on the same scratch plan leaves the ci.yml line out with LF endings and includes it with CRLF endings. `LOW` because it needs a CRLF plan that also quotes a ticked confirmation box in a fence, and no such plan was seen
  - **DONE WHEN:** `nextFence` reads a fence line that ends in a carriage return as it reads one without, for openers and closers, `PLAN_FENCE` in `scripts/harvest/bkit-harvest.mjs` stays equal to `FENCE`, and `briefText` gives the same sensitive-file result for LF and CRLF plans (`dist/` rebuilt)
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `nextFence opens and closes on fence lines that end in a carriage return` fails on `null` for an opening fence
    - `.bkit/core/engine/commands/workflow/context.test.ts` `briefText withholds an unconfirmed list from a CRLF plan that quotes a ticked box in a code fence` fails on the list appearing in the brief

<!-- bkit:task 7 end -->
