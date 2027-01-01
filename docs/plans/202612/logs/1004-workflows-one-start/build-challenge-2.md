Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `/bkit-ship #101 to release/1.0` ships `release/1.0` into `dev` without a question, although the prompt names it only as the merge target
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:781` · **Goal:** in · **Confidence:** proven · **Evidence:** Runs of the built `dist/cli.js workflows start` in a throwaway repo with the branches `feat/101-export-csv-report` and `release/1.0` returned `route: go`, `shipBranch: release/1.0`, `fid: 101-export-csv-report` for `#101 to release/1.0` and `#101 into release/1.0`. `#101 not claude/fix-export` returned `shipBranch: claude/fix-export`, the branch the owner ruled out. `workflows.ts:768-773` applies the merge-target check and the sentence check (`sure`) only to words in `bare`, and `workflows.ts:953` keeps names with a `/` out of `bare`. Such a word reaches `parsePromptBranches` (`.bkit/core/engine/commands/workflow/branches.ts:912`) as it stands. The only sign is `branchWarning`, which `bkit-ship.md` line 175 emits before it continues. Ship then merges that branch and its close deletes it locally and on `origin` (`worktrees remove --branch={SHIP_BRANCH}`, guide § Lifecycle; that later part was read, not run). A run with `BKIT_RUNTIME=CLOUD_CLAUDE` and the session on the feature branch also returned `shipBranch: release/1.0`. When `.worktrees/101-export-csv-report` already exists on the feature branch, a local start exits 3 instead, and when the prompt also names the feature branch, it asks. At the base, Step 1 sub-step 7 of `bkit-ship.md` had the agent pass "the branch the session prompt names", so the engine's reading is new here. `manager-landing-review-3.md` says that names with a slash stay as they are; this finding reports the harm of that sentence for the same wording the manager rated MEDIUM for `staging`, so the fix needs the manager to widen the rule.
  - **DONE WHEN:** in a ship prompt, an existing branch with a `/` that stands after `to`, `into` or `onto` (also with `the`) is the merge target and is never the shipped branch, as for a name without a `/`. One that stands directly after `not` is never shipped without the branch question. `branch={name}`, a prompt that only lists references and branch names, and `debug` work as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash in its name` fails on `/bkit-ship #101 to release/1.0` and `/bkit-ship #101 into release/1.0` returning `shipBranch` = `release/1.0` instead of `feat/101-export-csv-report`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start asks when the prompt rules out a branch with a slash in its name` fails on `/bkit-ship #101 not claude/fix-export` returning `route: "go"` with `shipBranch` = `claude/fix-export` instead of `askKind: "branch-select"`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A ship prompt names `claude/fix-export` in backticks, with end punctuation or as `origin/hotfix-login`, the name is dropped without a word, and ship goes on to merge the feature branch instead
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:780` · **Goal:** in · **Confidence:** proven · **Evidence:** Runs of the built `dist/cli.js workflows start` with `feat/101-export-csv-report` and the named branch present returned `route: go`, `shipBranch: feat/101-export-csv-report`, `namedBranch: null` and no `branchWarning` for each of these prompts: `#101 claude/fix-export.`, the same name in backticks, `(claude/fix-export)`, `#101, claude/fix-export, please`, `origin/hotfix-login`, `origin/claude/fix-export`, and `branch=hotfix-login` in backticks. With a worktree of the feature present, a quoted `"release/1.0"` gave the same result. `workflows.ts:780` hands every word that is not in `bare` to `parsePromptBranches` raw, and `branches.ts:912-923` skips a word that is not an exact ref name. A name without a `/` is cleaned of the same marks first (`unwrapped`, `workflows.ts:767`): `#101 [hotfix-login]` ships `hotfix-login`. `.bkit/workflows.md` § Branch eligibility promises that ship ships the branch the prompt names. `manager-landing-review-3.md` rated the same silent drop of `hotfix-login.` and `main.` as a fault to fix, and its sentence that names with a slash stay as they are leaves this half open, so the manager has to widen the rule. Names under `feat/` are not affected, because the feature id is read from them.
  - **DONE WHEN:** in a ship prompt, a word that is an existing branch with a `/` once its quotes, backticks, brackets and end punctuation are removed names that branch. `origin/{name}` names the branch `{name}` when `origin` has it, and `origin/dev` and `origin/main` stop the run as `dev` and `main` do. A quoted `branch={name}` reads as `branch={name}`. `debug` reads its prompt as it does now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch with a slash named in quotes or with end punctuation` fails on `/bkit-ship #101 claude/fix-export.` and on the name in backticks returning `shipBranch` = `feat/101-export-csv-report` instead of `claude/fix-export`
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads origin/ before a branch name as that branch` fails on `/bkit-ship #101 origin/hotfix-login` returning `shipBranch` = `feat/101-export-csv-report` instead of `hotfix-login`

<!-- bkit:task 2 end -->
