Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An owner's old `Accept` approves sensitive-file changes the owner never saw, once the plan's list changes and a resume rewrites the `PLAN_REVIEW` question
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:397` · **Goal:** in · **Confidence:** proven · **Evidence:** `open-decision.ts:397` matches an answer row to its question by file name and question number only, and `approvedPlanReviewSensitiveChanges` (`open-decision.ts:1999`) then trusts it for whatever list the file holds now. When the plan's unticked list changes after the owner's answer, `checkProblem` refuses the file, so `openDecision` (`open-decision.ts:2163`) reopens even a finished `PLAN_REVIEW` with `questions: 0`, `counted: true`. `bkit-build.md:65-67` then rewrites the question with the new list and runs no new `decisions counts`. Probe on `dist/`, with an owner `Accept` recorded on a review that listed nothing (and again on one listing only `ci.yml`), then a `release.yml` entry added to the plan and the question rewritten: `decisions check` exit 0, `decisions apply --by=worker` exit 0 with `hardBlockers: []`, `decisions answers` printed the `release.yml` entry as `approvedSensitive`, `plans summary` printed `reviewed: true`. The same state with an earlier `Accept (assumed)` by a worker ends in `decisions route` exit 6 with no question left to ask the owner, so the run stops instead
  - **DONE WHEN:** an answer to a `PLAN_REVIEW` counts only for the sensitive-file list its question held when the answer was recorded (for example, `decisions apply` stores that list or its hash on the `decision-answer` row and the fold compares it). After a rewrite with a different list, `Q1` reads as unanswered for `owner`, `manager` and `worker` rows alike, `approvedSensitive` is `null`, `plans summary` prints `reviewed: false`, `decisions apply --by=worker` lists `Q1` under `hardBlockers`, and the resume asks the owner. An unchanged list keeps its approval across a resume. `dist/` is rebuilt. An existing planned test that hand-writes an owner row and then expects approval goes through a takeover task if the row shape changes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `an owner Accept does not approve a PLAN_REVIEW list written after it` fails on `decisions answers` printing the new list as `approvedSensitive` after the owner accepted a different list, and after the owner accepted a review with no list
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list` fails on `openDecision` returning `null` for the rewritten file, because the old answer settles it

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A `PLAN_REVIEW` question can still hold its sensitive-file list inside an HTML comment, so an `Accept` approves entries a rendered view may hide
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1572` · **Goal:** in · **Confidence:** proven · **Evidence:** `listedSensitiveChanges` (`open-decision.ts:1572`) and `showsWholeList` (`open-decision.ts:1533`) read the question's raw lines. Probe: a label inside a comment or a code fence is now refused when the closing line follows it directly, but accepted when a blank line comes before the closing line. A commented-out entry inside the plan's own list is also carried into `approvedSensitive`. LOW because no honest path writes one: of 182 plans, 4 have a comment in the list, all of them `prettier-ignore` markers. Not tested: which hosts hide comments when they show the question · **Prior:** C2-10
  - **DONE WHEN:** `decisions check` refuses a `PLAN_REVIEW` whose `Sensitive-file changes:` label sits inside an HTML comment, whatever blank lines surround it, and a commented-out list entry is either refused or left out of `approvedSensitive` and the brief alike. A visible code fence and a `prettier-ignore` marker stay allowed. The tests that pin the whole list, comments included (`extractSensitiveChanges returns the whole list text, fences, comments and subheadings included`), change with it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `checkProblem refuses a Sensitive-file changes label inside an HTML comment with a blank line before its end` fails on `checkProblem` returning `null` for that question

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A ticked `Breaking Changes confirmed` line quoted inside the sensitive-file list reads as the owner's tick while the real box is unticked
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:932` · **Goal:** in · **Confidence:** proven · **Evidence:** `isBreakingChangesConfirmed` (`plan-blocks.ts:932`) accepts any ticked line in the section, and `briefText` (`context.ts`) hands the list to the build agents on that result. Probe: a list with a nested ticked line of that name above an unticked `Human Confirmation` box returned `true`. LOW because no real path produces it: 0 of 182 plans hold a ticked line in that section above `Human Confirmation`
  - **DONE WHEN:** a section with any unticked `Breaking Changes confirmed` box is unconfirmed, whatever other ticked line it holds, and a section whose only box is ticked stays confirmed. `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `isBreakingChangesConfirmed is false while the Human Confirmation box is unticked` fails on `isBreakingChangesConfirmed` returning `true` for a ticked line nested in the list above an unticked box

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** An unclosed HTML comment opener in earlier plan prose, outside backticks, hides the whole `Sensitive-file changes` list, so a worker or manager may accept a plan review that belongs to the owner
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/plan-blocks.ts:858` · **Goal:** in · **Confidence:** proven · **Evidence:** `stripFencesAndComments` (`plan-blocks.ts:858`) keeps a comment opened mid-line running past the end of its paragraph, where Markdown shows it as plain text. Probe: with that text in an earlier section, `extractSensitiveChanges` returned an empty string for a plan with a listed `ci.yml` change. Backticked openers, the C2-6 case, are read correctly. LOW because no edit is approved through it (`approvedSensitive` stays `null`, so the build prompts block the edit and the owner is asked later) and the survey of 182 plans found none affected
  - **DONE WHEN:** an HTML comment opener that sits mid-line and has no closer in its paragraph is read as text, so the later `Breaking Changes` section keeps its list and its box state. A comment that starts its line keeps running to its closer. `dist/` is rebuilt
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` `extractSensitiveChanges keeps the list after an unclosed comment opener in earlier prose` fails on `extractSensitiveChanges` returning an empty string

<!-- bkit:task 4 end -->
