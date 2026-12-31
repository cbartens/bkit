Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A comment that the owner deleted comes back as the plan when a build starts again, because the kept plan section is found by searching the earlier input for its heading, which a comment can also hold
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:3785` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `inputBeforeConvert` takes everything from the last `## Plan — {plan} — ` line of the earlier `build-input-{n}.md` to its end (`.bkit/core/engine/commands/workflow/workflows.ts:3785`). `inputVerb` writes comment text into that file as it stands, and nothing filters comments by author. Replayed with `dist/cli.js` in a scratch repo: an issue without a plan file, one comment that holds such a line with a `Success Criteria` section below it, a conversion, the comment deleted, then `workflows input` again. The new input had no comment, but a `## Plan — …` section with the comment's text and `converted: true`. `tests plan-check --input` then exited 1 with "the plan lost an accepted condition of the input — copy it word for word" for the comment's criterion, and `.bkit/core/workflows/bkit-build.md:643` hands that text to the converter as its task. Without that line in the comment, the new input had no plan section and the check found no lost condition. When the earlier input held a real plan section, that one won. On `dev` the input is written from the live issue each time, so a deleted comment is gone. The same search cuts a plan that quotes its own section heading: in a second replay the kept section held only the text after the quote, and the plan's `Success Criteria` were missing, so a lost criterion was not reported
  - **DONE WHEN:** the plan section that `workflows input` keeps is the whole text of the plan that the first conversion read, also after a second conversion, and there is none when no plan file existed then. No text of an issue comment, and no line inside the plan, changes where that section starts or what it holds. Every existing `workflows input` test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a deleted comment shaped like the plan heading does not come back as the plan` fails on the rebuilt input holding a plan section with the comment's text
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `the kept plan section is whole when the plan quotes its own section heading` fails on the plan's text above the quoted line missing from the rebuilt input

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Anyone who can comment on the issue can write a line in the owner's decision form, or a new Success Criteria section, and the plan check then refuses every plan without that line and stops checking the owner's own criteria
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1349` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** `acceptedConditions` still reads the whole build input without knowing which part a line comes from: a later `Success Criteria` heading empties the list (`.bkit/core/engine/commands/workflow/tests.ts:1349`), and any item that starts with `Decided (owner` counts. Replayed with `tests plan-check --input` from `dist/` in a scratch folder. A plan that lost one of the description's two criteria was refused with a plain comment, and had no `accepted` problem once the comment held its own `Success Criteria` section. A plan that kept both criteria was refused for a comment's `Decided (owner` line, with the comment's text in the message. `.bkit/core/workflows/bkit-build.md:643` passes that message to the converter on its `Context:` line, which `docs/security.md` § Untrusted Content & Prompt Injection calls the last trusted instruction. The open row `1316-build-takeover-gaps-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1256-8f0e1aa1` of `docs/deferrals.jsonl` already holds this finding, at its line of round 1 · **Prior:** C1-9
  - **DONE WHEN:** `tests plan-check --input` takes accepted conditions from the session prompt, the issue description and the existing plan, and never from an issue comment, also when a comment holds a line shaped like another part's heading. A comment can then neither add an accepted condition nor replace the description's Success Criteria. The flag's help, `.bkit/core/.bkit/trackers.md` and `.bkit/core/.bkit/workflows.md` say so, and the existing `plan-check` tests still pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check takes no accepted condition from an issue comment` fails on a plan that keeps every condition of the description being refused for the comment's `Decided (owner` line
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `a comment's Success Criteria do not replace the description's` fails on a plan that lost a criterion of the description being accepted

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Anyone who can comment on the issue can stall the build at its plan check with one long table row or many decision lines, because the check's time grows with the square of the comment's length
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1311` · **Goal:** unnamed-attacker · **Confidence:** proven · **Evidence:** the code is unchanged since round 2: the pattern `[ |]+$` starts again at every bar of a table row (`.bkit/core/engine/commands/workflow/tests.ts:1311`), and `unreadLine` reads the whole input again for each line that looks like a heading or a decision (`.bkit/core/engine/commands/workflow/tests.ts:1391`). Measured again with `tests plan-check --input` from `dist/`, as processor time, because the machine was under heavy load. A table row of 20,000 bars and a letter took 14 s, and one of 40,000 took 54 s. 1,000 decision lines took 4 s, 2,000 took 14 s and 3,750 (60,000 characters) took 46 s. 26 other shapes of a comment, most of them of 60,000 characters, each took less than 0.7 s. No condition is lost and no bad plan passes. The open row `1316-build-takeover-gaps-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-ts-1311-d4a9a336` of `docs/deferrals.jsonl` already holds this finding · **Prior:** C2-6
  - **DONE WHEN:** the time of `tests plan-check --input` grows in line with the length of the input for a long table row and for many `Success Criteria` or `Decided (owner` lines, the comparison of table rows gives the same result as today, `unreadLine` still names the first line that the reader missed, the code from `COMMENT` to the end of `unreadLine` stays within its 105 lines, and every existing `plan-check` test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads a table row of 60,000 bars in a comment within five seconds` fails on the check taking more than a minute
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check reads 4,000 owner decision lines in a comment within five seconds` fails on the check reading the whole input once for each line

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The next dependency audit skips the vendor advisories of `marked`, the package that reads untrusted issue text, because its list names `cross-spawn` as the only shipped runtime dependency
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/templates/bkit-audit-dependencies.md:492` · **Goal:** out · **Confidence:** likely · **Evidence:** `package.json:301` adds `marked` as the second shipped runtime dependency. `docs/templates/bkit-audit-dependencies.md:492` still calls `moxystudio/node-cross-spawn` "the shipped runtime dependency" for the vendor advisory lookup, and `docs/templates/bkit-audit-dependencies.md:485` checks for a single version of `cross-spawn` only. `LOW` because the package itself is clean today: the integrity value of `marked` 18.4.4 in `pnpm-lock.yaml` equals the one on npm, it has no install script and no dependency, and `pnpm audit --prod` reports no known vulnerability. The open row `1316-build-takeover-gaps-challenge-low-docs-templates-bkit-audit-dependencies-md-492-91619a88` of `docs/deferrals.jsonl` already holds this finding · **Prior:** C2-7
  - **DONE WHEN:** the project part of `docs/templates/bkit-audit-dependencies.md` (below `bkit:end`) names every package under `dependencies` in `package.json` in its single-version check and in its vendor advisory lookup, `markedjs/marked` included
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/templates-content.test.ts` `the dependency audit names every shipped runtime dependency` fails on `marked` missing from the project part of `docs/templates/bkit-audit-dependencies.md`

<!-- bkit:task 4 end -->
