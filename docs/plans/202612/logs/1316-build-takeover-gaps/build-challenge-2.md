Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Anyone who can comment on the issue can write a line in the owner's decision form, or a new Success Criteria section, and the plan check then refuses every plan without that line and stops checking the owner's own criteria
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1256` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `acceptedConditions` reads the whole build input and does not know which part a line comes from. `inputIssueParts` (`.bkit/core/engine/commands/workflow/workflows.ts:3680`) puts every issue comment without the `bkit:generated` marker into that file, and `parseComments` (`.bkit/core/engine/commands/workflow/issues.ts:98`) keeps only the body and the date, so the author is lost. Observed with `workflows input` and `tests plan-check --input` from `dist/` in a scratch folder, on a description with two access criteria and one owner decision, followed by a comment whose `author_association` is `NONE`: the plan that kept every condition of the description exited 1 with two `accepted` problems, both quoting the comment, and the plan that dropped both access criteria and carried the comment's decision line exited 0. `CONVERT_RETRY` (`.bkit/core/workflows/bkit-build.md:642`) then puts that comment text into the converter's `Context` line, which `docs/security.md` § Untrusted Content & Prompt Injection keeps for trusted instructions. `.bkit/core/.bkit/trackers.md:33` already counts only owner or collaborator comments as dated decisions on the guide issue, and the convert prompt never takes `Sensitive-file changes` from comment text.
  - **DONE WHEN:** `tests plan-check --input` takes accepted conditions from the session prompt, the issue description and the existing plan, and never from an issue comment, also when a comment holds a line shaped like another part's heading. A comment can then neither add an accepted condition nor replace the description's Success Criteria. The flag's help, `.bkit/core/.bkit/trackers.md` and `.bkit/core/.bkit/workflows.md` say so, any convert prompt edit stays within the approved `prompts` word limit, and the existing `plan-check` tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check takes no accepted condition from an issue comment` fails on a plan that keeps every condition of the description being refused for the comment's `Decided (owner` line
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a comment's Success Criteria do not replace the description's` fails on a plan that lost a criterion of the description being accepted

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A code fence left open in the session prompt or in a comment hides every later Success Criteria heading, and the plan check passes a plan that lost those criteria without saying that it compared none
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1263` · **Goal:** in · **Confidence:** proven · **Evidence:** the loop in `acceptedConditions` carries `fence` across the parts that `workflows input` joins (`.bkit/core/engine/commands/workflow/workflows.ts`, `inputVerb`), so an open fence in one part turns the headings of all later parts into fenced text. Observed from `dist/` in a scratch folder: a plan holding none of the description's criteria exited 1 with a plain session prompt and 0 when the same prompt ended in an open fence. A plan that lost a criterion of the existing plan exited 1 with no comment and 0 after a comment with an open fence, so an outside commenter can cause it too. It reopens the failure that this build closes as `build-plan-convert-drops-owner-accepted-condition` (`MEDIUM` in `docs/failures.jsonl`).
  - **DONE WHEN:** a code fence left open in one part of the build input does not change which Success Criteria `tests plan-check --input` reads from a later part, and a `Success Criteria` heading inside a closed fence is still ignored
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the criteria after a session prompt that leaves a code fence open` fails on a plan that lost a criterion of the description being accepted
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads the existing plan's criteria after a comment that leaves a code fence open` fails on a plan that lost a criterion of the existing plan being accepted

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A manager can answer `Fix now` on a planned test found wrong a second time, a question only the owner may answer, when its recommendation line mentions a protected or sensitive file
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1480` · **Goal:** in · **Confidence:** proven · **Evidence:** `OTHER_HARD_BLOCKER` names `test-loosened` and not `test-wrong`, while `.bkit/core/workflows/bkit-build.md:248` lists both as hard blockers. Observed by calling `whoMayAnswer` from `dist/` on two items that differ only in the label, with the owner's words and a link supplied: `test-loosened` gives `owner` (`workflow:build.hard-blocker-accept`), and `test-wrong` gives `manager` (`workflow:build.sensitive-file`). `LOW` because `Accept` stays with the owner, the manager must quote the owner's words, and an item that also carries `Fixable: false` or does not mention a protected file stays with the owner.
  - **DONE WHEN:** `whoMayAnswer` gives a `test-wrong` hard blocker to the owner in every wording in which it gives a `test-loosened` one to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `whoMayAnswer keeps a repeated test-wrong blocker owner-only when its text mentions a protected file` fails on the manager being allowed to answer `Fix now`

<!-- bkit:task 3 end -->
