Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. The supplied diff shows 20 of 234 files, clamped. Read at HEAD or as a diff: the engine sources behind `workflows start` (`workflows.ts` start path, `fids.ts`, `branches.ts`, `worktrees.ts`, `issues.ts`, `locks.ts`, `tracker.ts` and the smaller changed engine files), Steps 1 and 2 of the five workflow sources, the changed lines of `workflow-shape.test.ts`, and the start tests up to about line 9460 of `workflows.test.ts`. Read in part only: `.bkit/instructions.md`, the guides and `docs/`. Not read: generated copies (`dist/`, `.agents/`, `.claude/`, `.cursor/`, `.opencode/`, `.codex/`), snapshots and plan logs. Findings were observed by running `dist/cli.js` in throwaway repos with a stub `gh`; no Vitest file was run.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** From a checkout on `feat/101-export`, the owner picks `claude/b` in ship's branch question (or writes `/bkit-ship hotfix-login`), and the start ships that branch as feature 101-export and writes the ship labels and comment to #101
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:990` · **Goal:** in · **Confidence:** proven · **Evidence:** `workflows.ts:990-999` recovers the issue, and `resolveWorkflowFid` (`fids.ts:757-760`) takes the feature id, from the branch of the session's checkout when the naming text holds no `feat/` name, although `namedBranch` is set to another branch. Observed with `dist/cli.js`, features 101-export and 102-import recorded, the checkout on feat/101-export, under `BKIT_RUNTIME` LOCAL and CLOUD_CLAUDE: `/bkit-ship claude/a claude/b` answered `B`, `/bkit-ship hotfix-login hotfix-two` answered `B`, `/bkit-ship hotfix-login`, `/bkit-ship claude/fix-login` and `/bkit-ship branch=hotfix-login` all give `go`, `fid` 101-export, `issueId` 101 and the named branch as `shipBranch`, and with `--post` they write one label call and one comment to #101, with only a `branchWarning`. TASK 6 of the plan closed this for `feat/` names and for a checkout on `dev` only; its DONE WHEN says that the run, its labels and its comment belong to the picked branch's feature. `/bkit-debug claude/a claude/b` answered `B`, and `/bkit-debug claude/b`, also run claude/b under `fid` 101-export, without an issue or a comment. `.bkit/workflows.md` (`Step 1 FID resolution`) documents the checkout's `feat/{FID}` branch as a source and does not name this case. For a name with a `/` the base did the same (read, not run). · **Prior:** C1-1
  - **DONE WHEN:** A ship or debug whose prompt or answer names a branch takes neither its issue nor its feature id from the session's checkout when that checkout is on a different branch. Without an issue in the prompt and without a feature in the branch name, the run is issue-less under a feature id of its own, and nothing is written to the checkout's issue. Without a named branch, both still use the checkout's branch. The FID sentence of `.bkit/workflows.md` says the same.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships the picked branch outside the feature of the session's checkout` fails on `fid` 101-export, `issueId` 101 and a comment on #101 after the answer `B` picks claude/b in a checkout on feat/101-export
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch the prompt names outside the feature of the session's checkout` fails on `issueId` 101 for `/bkit-ship hotfix-login` in a checkout on feat/101-export

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner writes ``/bkit-ship #101 `claude/fix-login` `` (or the name with a full stop, comma or brackets), and ship drops the named branch without a word and goes on to merge `feat/101-export-csv-report`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:780` · **Goal:** in · **Confidence:** proven · **Evidence:** `shipPromptBranches` (`workflows.ts:777-781`) hands a word with a `/` to `parsePromptBranches` as typed (`w.raw`), and that parser (`branches.ts:909-921`) skips a token that is no existing ref. Only a word without a `/` is cleaned first (`w.text`). Observed with `dist/cli.js`, branches feat/101-export-csv-report and claude/fix-login: `/bkit-ship #101` followed by `` `claude/fix-login` ``, `claude/fix-login.`, `claude/fix-login, please`, `(claude/fix-login)`, `"claude/fix-login"`, `**claude/fix-login**`, `origin/claude/fix-login`, or ``ship `claude/fix-login`, not the feature branch`` each give `go` with `shipBranch` feat/101-export-csv-report, no `branchWarning` and no advisory. `claude/fix-login` bare and `` `hotfix-login` `` ship the named branch. On `origin/dev` the agent read the branch from the prompt (`--branch="{PROMPT_BRANCH}"`, `bkit-ship.md:223`), so the loss is new in this build (read, not run). `manager-landing-review-3.md` calls the same silent loss a fault for `hotfix-login.`, and says that names with a slash "stay as they are"; this finding reads that as the bare name, which keeps its behaviour. · **Prior:** C1-7
  - **DONE WHEN:** In a ship prompt, a word with a `/` that is an existing local or `origin` branch once its quotes, backticks, brackets, emphasis and end punctuation are removed, also when it is written as `origin/{branch}`, counts as that branch, exactly as the bare name does now. Ship never returns `go` for another branch without a question. `debug` and `branches parse` read their prompts as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a wrapped or punctuated branch name with a slash` fails on `shipBranch` feat/101-export-csv-report for `` `claude/fix-login` ``, `claude/fix-login.` and `origin/claude/fix-login`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** With Linear read through MCP, the owner's first branch is refused after its issue was read, the owner picks the branch of another issue, and every further start exits 80 although the issue files it asks for are there
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1046` · **Goal:** in · **Confidence:** proven · **Evidence:** `reuse` is `state.issueFiles === undefined || state.issueFiles === issue` (`workflows.ts:1046`), and `state.issueFiles` changes only after a successful read (`workflows.ts:1057`), so files written for the new issue after exit 80 are never used. Observed with `dist/cli.js`, tracker linear, features eng-101-a and eng-102-b recorded, `.worktrees/eng-101-a` on another branch: `/bkit-ship feat/eng-101-a feat/eng-102-b` answered `A` exits 80; after the files for ENG-101 are written it exits 3 (the worktree is on another branch); answered `B` it exits 80 `issue-fetch`; after the files for ENG-102 are written it exits 80 again, and again on the next re-run, with `start-state.json` still holding `issueFiles` ENG-101. The workflow's rule for exit 80 is to write the files and re-run, so the agent repeats this without end. The deferral `1004-workflows-one-start-stale-issue-facts-after-other-answer` is the opposite case (old files used for a new issue). On `origin/dev` the agent wrote the files and went on without a second read (read, not run).
  - **DONE WHEN:** After an exit 80 for an issue, the next start in that session uses the issue files written since then for that issue, also when an earlier issue of the session was read before. Files of the earlier issue are still not used for the new one.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read` fails on a second exit 80 for ENG-102 after its files were written

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The owner writes `/bkit-ship #101 to release/2.0`, naming the merge target, and ship goes on to merge the branch `release/2.0` itself
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:768` · **Goal:** in · **Confidence:** proven · **Evidence:** the merge-target check `MERGE_TARGET` (`workflows.ts:736`) is applied only to a word without a `/` (`workflows.ts:768-771`); a word with a `/` reaches `parsePromptBranches` and counts as the branch to ship. Observed with `dist/cli.js`, branches feat/101-export-csv-report, release/2.0 and staging: `/bkit-ship #101 to release/2.0` and `/bkit-ship #101 into release/2.0` give `go`, `issueId` 101, `shipBranch` release/2.0; `/bkit-ship #101 to staging` gives `shipBranch` feat/101-export-csv-report. On `origin/dev` the agent chose the branch from the prompt (`bkit-ship.md:223`), so nothing took the merge target by rule (read, not run). · **Prior:** C1-7
  - **DONE WHEN:** The manager or owner has decided which of two rules in `manager-landing-review-3.md` wins here: a word after `to`, `into` or `onto` is the merge target "whatever its name is", or "names with a slash stay as they are". No agent can settle it, because both are decided texts and they give opposite results for this prompt. Recommended: the merge-target rule also covers a name with a slash, so that ship ignores it and ships the issue's own branch; `branch={name}` stays as it is.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ignores a merge target with a slash` fails on `shipBranch` release/2.0 for `/bkit-ship #101 to release/2.0`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** From a checkout on `feat/101-a`, the owner runs `/bkit-debug #102 branch=feat/102-b`, and the start returns the open PR of `feat/101-a` as the PR of this debug run, so Step 9 marks the other feature's PR `[verbose ci]`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:1171` · **Goal:** in · **Confidence:** proven · **Evidence:** the probe asks for `head: branch`, the branch of the session's checkout, and runs before the worktree of the named branch is set up (`workflows.ts:1168-1184`). Observed with `dist/cli.js`, PR 450 open on feat/101-a and PR 451 on feat/102-b: the prompt above and `/bkit-debug feat/102-b` both give `go`, `branch` feat/102-b, worktree 102-b, `pushMode` PR and `prNumber` 450, and the only PR call is `pr list --head feat/101-a`. `bkit-debug.md:672` then runs `prs verbose-ci --number={PR_NUMBER} --state=on`, and Step 11 probes again with `--head="{BRANCH}"` (`bkit-debug.md:731`), so `--state=off` goes to PR 451 or is skipped and PR 450 keeps the marker (both read, not run). LOW because the harm is a title marker and extra CI output on one PR, and because the base did the same with a bare `prs probe` (`origin/dev` `bkit-debug.md:318`; read, not run).
  - **DONE WHEN:** When a debug prompt or answer names a branch, `pushMode` and `prNumber` come from that branch's open PR, never from the PR of the session's checkout. Without a named branch the probe stays as it is, and a checkout on `dev` or `main` without a named branch is still LOCAL without a probe.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start probes the PR of the branch debug names` fails on a `pr list` call with `--head feat/101-a` and on `prNumber` 450 for `/bkit-debug #102 branch=feat/102-b` in a checkout on feat/101-a

<!-- bkit:task 5 end -->
