Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A commit made with `git --literal-pathspecs`, as `bkit ledgers commit --path` makes it, skips the whole staged check without a message, so a lint error or a badly formatted hook source is committed
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:22` · **Goal:** in · **Confidence:** proven · **Evidence:** `git --literal-pathspecs` passes `GIT_LITERAL_PATHSPECS=1` on to the commit hook. The script's `git()` (`:22-33`) hands its whole environment to `git diff --cached`, which then reads the `:(glob)` pathspecs of `ENGINE` and `HOOKS` (`:13-18`) as plain file names, matches nothing and exits 0, so `run()` returns 0 at `:54`. `commitOnePath` in `.bkit/core/engine/commands/workflow/ledgers.ts:1319-1327` commits any single file that way. Run in a scratch clone of this branch with the gate as its commit hook: a plain `git commit -- {path}` of an engine test with a lint error and of a badly formatted hook source was refused (exit 1 each), and `node dist/cli.js ledgers commit --mode=commit --path={path}` committed both (exit 0 each). lint-staged deletes this variable for the same reason (`node_modules/lint-staged/lib/index.js:90-92`), so the checks did not have this hole while they ran inside it. The hook sources are now left out of `.lintstagedrc.json` too, so in this mode nothing checks or formats them. The workflows use `--path` for the plan file only, and the pre-push gate runs the lint and the format check again, which limits the harm
  - **DONE WHEN:** the script checks the same staged files whether or not `GIT_LITERAL_PATHSPECS` is set, for example by leaving that variable out of the environment of its `git` calls, and it still inherits `GIT_INDEX_FILE`, so `git commit -- {path}` keeps checking that commit's content
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `refuses a bad engine file and a bad hook source in a commit made with literal pathspecs` fails on the commit exiting 0: with the gate as the scratch repo's `pre-commit` hook, run `git --literal-pathspecs commit` once with a staged lint error and once with a staged badly formatted hook source

<!-- bkit:task 1 end -->
