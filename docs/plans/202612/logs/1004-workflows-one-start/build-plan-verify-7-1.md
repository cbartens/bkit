Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: none
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None for group 7. The gap it closes comes from `build-plan-verify-holistic-1-10.md`.

## Notes

- **How I checked:** about 80 prompts and answers through the built commands of `eab848050` (before) and `bf6167fff` (after), each with and without the log folder, in throwaway repos with a `gh` stand-in.
- **What works:** the three planned tests pass, and so do their dialogues on the built command. `101 please`, `101, 102`, `(101) please`, `**101** please`, `"101" please`, `101: please`, `#101 101` and `#102 101` now go on as they do without the folder. `101/102` already did.
- **Better than asked:** `/bkit-ship #101` and `GitHub issue: 101` with a log folder `101` now start on the issue. Before, they ended in exit 3.
- **Nothing lost in:**
  - `branch=101`, `feat/101`, paths under `docs/plans/`, the answer `feat/101`, issue URLs, `owner/repo#101`, `102-import`, `ENG-101` and `eng-101-slug`.
  - A repository without a tracker, and design, plan, build and debug.
- **For the fix of gap 1:**
  - `branch=101` must keep the feature `101`, so a wider word edge needs an exception for it.
  - `<id>101</id>` and `<github_issue>101</github_issue>` with a log folder `101` still end in exit 3, as before. They are issue references, not bare numbers, so they are no gap of their own. The code comment "skips every number" is not true for them.
- **For the fix of gap 2:** passing the unfiltered text to `resolveWorkflowFid` brings the old gap back, because that function searches it with `namedFid` again. No test covers this dialogue, so the full test file passes.
- **Rest of `DONE WHEN`:** one shared `isBareNumber` serves all three places. The three engine files have 10185 lines together. No workflow, prompt or protected file changed.
- **Folded statements:** `featureText` and the copy of `facts` do the same as before.
- **Tests:** `workflows.test.ts` in part, by test name: 28 passed, 493 skipped by the filter, exit 0. The code commit changed no test file, and the tests commit removed no line from `workflows.test.ts`.
- **Test-first audit:** `Enforced: true`, 0 gaps, 0 unproven.
- **Known and decided, no gap:** the deferral `workflow-start-exits-3-on-feature-id-of-another-issue`.
- **Not run:** the full `workflows.test.ts`, the group gate, lint, type check and build. Linear and Jira starts that need the tracker end at exit 80 here, so I could not follow them further.

## Identified Gaps Log

TASK 24: a bare number that touches other punctuation is still read as a feature id. With a tracker and a log folder `101`, `/bkit-ship 101,102` answered with `claude/x` starts with `fid` = `101`, and `/bkit-ship #101,102` with that answer exits 3; without the folder they start as `x-claude-x` and `101-export-csv-report`. The same happens for `101;102`, `101|102`, `101+102`, `please ship 101,thanks` and `issue=101`. Cause: the filter at `workflows.ts:992-996` splits words only at white space, `#` and `:`, while `namedFid` (`fids.ts:436`) ends a word at every character except `\w`, `/` and `-`. This breaks "With a tracker, ship reads no bare number as a feature id, before and after the branch question is answered" and the sentence at `.bkit/core/.bkit/workflows.md:1820` — Fixable: true
TASK 24: ship lost the issue question for a bare number when the answered branch has no word in its name, also without a log folder. `/bkit-ship 101 please` answered with an existing branch `101` asked for the issue before `bf6167fff` and, after `#101`, started as `101-export-csv-report`; now it starts without an issue as feature `ship` (tried on GitHub, Linear and Jira; on GitHub also `101 and 102`, `102 please`, `101 now` and the branch `2026/12`). Cause: `resolveWorkflowFid` gets `fidText` (`workflows.ts:1150`), which no longer holds the number, so its `bareNumbers(prompt)` check (`fids.ts:768`) finds nothing and it mints a name. This breaks "Ship never starts on a bare number and never drops it" — Fixable: true
