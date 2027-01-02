Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Coverage: partial diff coverage. The supplied diff shows 20 of its 50 files, at most 500 lines each. Beyond it, read with `git diff origin/dev...HEAD` or at HEAD: the start command in `workflows.ts` with its helpers, every other changed engine file, and Steps 1 and 2 of the five workflow sources. Read only in part: the 3,330 changed lines of `workflows.test.ts`, the other tests and the guides. Not read: the compiled `dist/` files and the rendered host copies. Every observation below comes from `dist/cli.js` at d31006567 in throwaway repositories; no Vitest file was run.

Earlier rounds: fixed are C1-1, C1-2, C1-3, C1-4, C1-5, C1-7, C1-8, C2-3, C2-4, C2-6 and C2-7. Still open as recorded LOW rows are C1-6, C1-9 and C2-5; they get no block here.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The owner writes `/bkit-ship #101 claude/fix-login`, a branch that another machine or a cloud session pushed and this checkout has never fetched, and ship drops the name without a word and goes on to merge `feat/101-export-csv-report`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:843` · **Goal:** in · **Confidence:** proven · **Evidence:** the start fetches only `origin dev` (`workflows.ts:912`), and `branchNames` (`workflows.ts:843-854`) and `parsePromptBranches` (`branches.ts:909-921`) know a branch only from `refs/heads` and `refs/remotes/origin`, so a branch that only `origin` holds is no branch word. Observed with `dist/cli.js`, feat/101-export-csv-report and claude/fix-login on `origin`, the second never fetched: `/bkit-ship #101 claude/fix-login` and `/bkit-ship #101 hotfix-login` (same setup) give `go` with `shipBranch` feat/101-export-csv-report, `branchWarning` null and no advisory; from a checkout on claude/other the first ships claude/other; without any feat/101 branch it creates an empty feat/101-export-csv-report; `/bkit-ship claude/fix-login` creates an empty feat/dev-claude-fix-login; `/bkit-ship #101 branch=claude/fix-login` and the reply `claude/fix-login` to the branch question exit 3 with `branch claude/fix-login does not exist`. The setup itself finds the branch: `worktrees setup --workflow=ship --branch=claude/fix-login` gives `branch` claude/fix-login on the same repository, with the `dist` of `origin/dev` and with this one, and `origin/dev`'s `bkit-ship.md` passed the prompt's branch straight to it, so the loss is new in this build. The `DONE WHEN` of the plan's task 7 says: "A ship whose prompt or answer names a branch never returns `go` with a different `shipBranch`". `.bkit/workflows.md` (`Branch eligibility`) says that ship takes "the branch the prompt names" first.
  - **DONE WHEN:** In a ship prompt and in an answer to ship's branch question, a branch that exists on `origin` counts as an existing branch also when this checkout has never fetched it, with and without a `/` and as `branch={name}`, and the same rules for targets, sentences and questions apply to it. The question about a checkout of another issue offers such `feat/{ISSUE_ID}-` branches too. When `origin` cannot be read, the start goes by the branches it knows, as now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start ships a branch of origin that this checkout never fetched` fails on `shipBranch` feat/101-export-csv-report for `/bkit-ship #101 claude/fix-login`, and on exit 3 for `/bkit-ship #101 branch=claude/fix-login`, after a second clone pushed claude/fix-login

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner mistypes the branch in a ship prompt (`/bkit-ship #101 claude/fix-logn`), and ship drops the unknown name without a word and goes on to merge `feat/101-export-csv-report`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/workflows.ts:771` · **Goal:** in · **Confidence:** proven · **Evidence:** `promptWords` (`workflows.ts:771`) skips every word that is not an existing branch, and `parsePromptBranches` reports `missing` only for `branch=` (`branches.ts:919`). Observed with `dist/cli.js`, feat/101-export-csv-report and claude/fix-login present: `/bkit-ship #101 claude/fix-logn` and `/bkit-ship #101 branch claude/fix-logn` give `go` with `shipBranch` feat/101-export-csv-report, a lock, `branchWarning` null and no advisory; `/bkit-ship claude/fix-logn` creates an empty feat/dev-claude-fix-logn. Only `/bkit-ship #101 branch=claude/fix-logn` exits 3 with `branch claude/fix-logn does not exist`. The `DONE WHEN` of the plan's task 8 says: "A missing branch that the prompt itself names still exits 3 in ship." On `origin/dev`, `bkit-ship.md` passed the name to `worktrees setup --branch`, which never shipped another branch for it. Clear ways to write an existing branch are lost in the same silent way, and the row `ship-start-drops-or-repeats-on-rare-branch-word-forms` does not list them: `--branch=claude/fix-login`, `branch:claude/fix-login`, `refs/heads/claude/fix-login`, `Claude/Fix-Login`, and a GitHub `/tree/claude/fix-login` link
  - **DONE WHEN:** In a ship prompt that holds only references, branch names and the words `PLAIN_PROMPT_WORD` allows, a word with a `/` that is a valid branch name but no existing branch, merge target, issue reference, URL or existing path exits 3 with `branch {name} does not exist`, no lock left and nothing posted, as `branch={name}` does. The same holds for the word after `branch`. Each of the five written forms at the end of the evidence, the `/tree/` URL included, ships the existing branch it names or is refused in the same way, never with another `shipBranch`. Sentences, and `debug`, work as they do now.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows start refuses a mistyped branch name in a ship prompt` fails on exit 0 with `shipBranch` feat/101-export-csv-report for `/bkit-ship #101 claude/fix-logn`, where exit 3 and `branch claude/fix-logn does not exist` are expected

<!-- bkit:task 2 end -->
