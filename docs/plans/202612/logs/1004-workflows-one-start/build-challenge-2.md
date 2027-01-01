Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `/bkit-ship #101 main` (or `dev`, or any branch name without a slash) drops the named branch without a word, and ship goes on to merge another branch
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:797` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/branches.ts:912` skips every prompt word that has no `/` unless it starts with `branch=`. Calling the built `parsePromptBranches` on `/bkit-ship #101 main`, `/bkit-ship main` and `/bkit-ship dev` returned `{"status":"none"}`, although `main` exists in the checkout; only `branch=main` returned `ok`. With no named branch, `shipBranch` in `.bkit/core/engine/commands/workflow/worktrees.ts:474-480` takes `feat/{FID}`, else the session's branch, so the refusal of `dev` / `main` at `worktrees.ts:2354-2360` never runs. At the base, Step 1 sub-step 7 of `bkit-ship.md` passed "the branch the session prompt names" as `--branch`, slash or not. Plan line 72 and line 198 promise `route: "stop"` for a ship prompt that names `dev` or `main`, and `.bkit/workflows.md` § Branch eligibility says the prompt is the authority on what to ship. Ship asks no regular question before the merge, so nobody sees the swap. The existing tests cover only `branch=dev` and `branch=main` (`workflows.test.ts` "workflows start routes ship across go ask and stop ...", `workflows.integration.test.ts`). The whole `workflows start` call was not run on such a prompt.
  - **DONE WHEN:** for `ship` only, a prompt word that is exactly `dev` or `main` ends in `route: "stop"` with the refusal message and no lock left, and a word without a slash that is an existing local or `origin` branch is used as the named branch, or asked about when the prompt names more than one. A word that only names the merge target (`/bkit-ship #101 to dev`) does not stop the run. `debug` reads its prompt as it does now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start stops ship when the prompt names dev or main without branch=` fails on `/bkit-ship #101 main` returning `route: "go"` with `shipBranch` = the feature branch instead of `stop`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships an existing branch the prompt names without a slash` fails on `/bkit-ship #101 hotfix-login` returning `shipBranch` = `feat/101-export-csv-report` instead of `hotfix-login`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner answers the issue question with "not #101, use #102", and the run starts on #101, the issue the owner ruled out
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:744` · **Goal:** in · **Confidence:** likely · **Evidence:** `workflows.ts:741-746` takes `.candidates[0]` of the reply, the first issue in text order, and saves it as `state.issue`. Calling the built `parsePromptIssues` returned `["101","102"]` for `not #101, use #102` and `["101"]` for `B, not #101`; the letter pattern at `workflows.ts:734` does not match `B,`, so the letter is lost as well. The five workflow files tell the agent to write the owner's reply as it is to `owner-answer.md`, so free text reaches this line. At the base, the answer went through `fids parse`, which exits 8 and asks again when more than one issue is named. Plan line 71 lets only a "valid choice" advance. The wrong issue then gets the lock, worktree, labels and start comment, and under `/bkit-ship` its branch is the one merged. Existing tests answer only with `A`, `#101` or `stop`. The whole `workflows start` call was not run on such a reply.
  - **DONE WHEN:** an answer picks an issue only when it is a single option letter, a letter with its option text (`A) Use #101 ...`), or one issue reference standing alone or after `use`. Any other reply that names an issue (`not #101, use #102`, `B, not #101`, `not #101`) saves no issue and returns the same question with `route: "ask"`. `stop` and `continue` work as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when the answer names more than one issue` fails on `.answer("not #101, use #102")` returning `route: "go"` with `issueId` `"101"` instead of `ask` with no lock
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start does not take the issue an answer rules out` fails on `.answer("B, not #101")` returning `issueId` `"101"`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The same call is repeated with the old `owner-answer.md` after a second question, and the answer to the issue question is taken as the owner's choice of branch
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:726` · **Goal:** in · **Confidence:** likely · **Evidence:** `workflows.ts:726-750` applies whatever `--answer-file` holds to the question now in `state.pendingAsk`. Nothing ties the file to the question it answered, and the file is neither removed nor remembered after use. For `/bkit-debug #101 #102 feat/101-one feat/101-two`, the answer `A` picks #101 and the call asks for the branch; repeating that call without a new reply picks `feat/101-one` with no answer from the owner. Under `/bkit-ship` that branch would be shipped. LOW because the workflow files tell the agent to write the new reply before each re-run, so no written path repeats the call this way.
  - **DONE WHEN:** an answer is used for one question only: repeating a call whose answer was already consumed returns the open question again, and a new reply with the same text (`A` twice) still counts as a new answer.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks again when a consumed answer file is passed a second time` fails on the repeated call returning `route: "go"` with `namedBranch` `"feat/101-one"` instead of `askKind: "branch-select"`

<!-- bkit:task 3 end -->
