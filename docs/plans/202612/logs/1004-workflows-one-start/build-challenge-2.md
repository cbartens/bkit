Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

Coverage: partial diff coverage. Read from `git diff origin/dev...HEAD`: the engine sources under `.bkit/core/engine/`, the ship workflow, the added lines of the build and debug workflows, and most guide changes. Not read: the design and plan workflows, most test files, the render snapshots, `dist/` and the host mirrors. The built `dist/cli.js` was run, not compared with its source.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `/bkit-ship #101 --branch=claude/fix-export` drops the named branch without a word, and ship goes on to merge `feat/101-export-csv-report`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:824` · **Goal:** in · **Confidence:** proven · **Evidence:** Runs of the built `dist/cli.js workflows start` in a throwaway repo with `feat/101-export-csv-report`, `claude/fix-export`, `hotfix-login` and `release/1.0` returned `route: go`, `shipBranch: feat/101-export-csv-report`, `namedBranch: null`, no `branchWarning` and no advisory for `#101 --branch=claude/fix-export`, `#101 --branch=hotfix-login`, `#101 Branch=claude/fix-export`, `#101 branch:claude/fix-export` and `#101 https://github.com/o/r/tree/claude/fix-export`. Two checks are lost the same way: `#101 --branch=main` ships the feature branch instead of stopping, and `#101 --branch=nope/none` ships it instead of exiting 3. `workflows.ts:764` and `workflows.ts:824` know only the lower-case prefix `branch=` at the start of a word, and `PLAIN_PROMPT_WORD` (`workflows.ts:750`) counts the other spellings as options without a meaning. `.bkit/core/.bkit/workflows.md` § Branch eligibility says that ship ships the branch the prompt names, and the table `Branch choice` of the same guide (line 1495) writes the option as `--branch=`. At the base the agent read the branch from the prompt (`bkit-ship.md` Step 1 sub-step 7), so the silent drop is new for ship. The rest of the chain was read, not run: ship merges the chosen branch and its close deletes it. The row `ship-start-drops-or-repeats-on-rare-branch-word-forms` lists twelve other forms and none of these. The forms of C2-6 and C2-7 now give the right branch.
  - **DONE WHEN:** in a ship prompt, `--branch={name}` and `branch={name}` in any letter case mean the same: an existing branch ships without a question, `dev` and `main` stop the run, and a name that does not exist exits 3. A word that holds an existing branch name after `branch:` or in a GitHub `tree/` URL of this repository ships that branch or asks the branch question, and never ships another branch without a word. `branch={name}`, merge targets after `to`, `into` or `onto`, and `debug` work as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads --branch= and Branch= in a ship prompt as branch=` fails on `/bkit-ship #101 --branch=claude/fix-export` and `/bkit-ship #101 Branch=claude/fix-export` returning `shipBranch` = `feat/101-export-csv-report` instead of `claude/fix-export`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses dev, main and a missing branch after --branch=` fails on `/bkit-ship #101 --branch=main` returning `route: "go"` instead of `"stop"`, and on `/bkit-ship #101 --branch=nope/none` returning exit 0 instead of 3
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start does not drop a branch named after branch: or in a tree URL` fails on `/bkit-ship #101 branch:claude/fix-export` and `/bkit-ship #101 https://github.com/o/r/tree/claude/fix-export` returning `route: "go"` with `shipBranch` = `feat/101-export-csv-report`

<!-- bkit:task 1 end -->
