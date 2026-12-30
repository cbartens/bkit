Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An agent's commit is refused for a lint error, and the refusal also tells it that `node_modules` is missing and asks whether it meant to install, although the checkout has its packages
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:65` · **Goal:** in · **Confidence:** proven · **Evidence:** the script runs `pnpm bkit:lint:file` inside the private copy, which holds the exported `package.json` but no `node_modules`. When the lint fails, pnpm 10.34.9 prints `WARN   Local package.json exists, but node_modules missing, did you mean to install?`. In a scratch clone that has a `node_modules` folder, `pnpm bkit:gate:format` printed that line once on a lint refusal. With the checkout's `node_modules` linked into the copy, as `scripts/gate/bkit-check-dist.mjs` does, the same refusal still named the lint error and the line was gone. The commit is refused correctly; only the advice is wrong, and following it runs an install in a checkout that several agents share
  - **DONE WHEN:** a lint refusal in a checkout that has `node_modules` prints the lint error and no advice to install packages, and the temporary folder is still removed without touching the checkout's `node_modules`. The script is a protected file, and `build-decision-1-3.md` Q1 approves creating it for the private copy, so the caller confirms that this approval covers the edit
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `gives no install advice when it refuses a lint error` fails on `did you mean to install` in the output, where the scratch repo has an empty `node_modules` folder and a staged engine test with a lint error

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A developer hides a local edit to a root file such as `.mcp.json` with `git update-index --skip-worktree`, and every later commit of an engine or hook source is refused
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:61` · **Goal:** in · **Confidence:** proven · **Evidence:** the script exports every root file, `scripts`, `tests` and `.bkit/core` with `git checkout-index --stdin`, which exits 1 when one named path carries the skip-worktree flag. In a scratch clone with the flag on `.mcp.json` and one clean engine test staged, both `pnpm bkit:gate:format` and `git commit -- {path}` exited 1 with `.mcp.json has skip-worktree enabled; use '--ignore-skip-worktree-bits' to checkout`. `lint-staged` alone, which is all the gate ran before this change, exited 0 in the same state. Rated `LOW` because nothing in the repo sets the flag, and the refusal names the file
  - **DONE WHEN:** a skip-worktree flag on a file outside the commit does not decide whether the commit passes, and the copy holds the index content of that file. Passing `--ignore-skip-worktree-bits` to `checkout-index` did this in the scratch clone: the check and `lint-staged` both exited 0. The script is a protected file, as in TASK 1
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged file while another file has the skip-worktree flag` fails on the run exiting 1, where the scratch repo sets the flag on `.prettierrc.json` and stages a clean engine test

<!-- bkit:task 2 end -->
