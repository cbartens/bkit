Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An edit that another agent saves while a commit check passes is staged into that commit, unformatted and unlinted
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.lintstagedrc.json:6` · **Goal:** out · **Confidence:** proven · **Evidence:** still there, in a smaller window. In a scratch clone of `1372efa08`, a stand-in `prettier` appended a line to the unstaged `LICENSE.md` and then ran the real one: `git commit` of one engine test exited 0 and the commit held `LICENSE.md` too. The same edit made while the staged check ran its lint stayed out of the commit and unstaged, so only the `lint-staged` formatter run is left. lint-staged stages every tracked file that changed during its tasks (`node_modules/lint-staged/lib/gitWorkflow.js:407`). The behaviour is older than this run and is recorded as an open out-of-goal row in `docs/deferrals.jsonl` · **Prior:** C1-5
  - **DONE WHEN:** a commit holds only the paths that were staged when its check started, or the check refuses the commit and names the added path. No agent can settle it: lint-staged has no flag that limits what it stages, so the fix is a new step in a protected file. The owner decides between that step, committing by path in a shared checkout, and accepting the window
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `a passing commit check stages no file that was not staged before it` fails on the extra path in `git diff --cached --name-only`, where a stand-in `prettier` in the test's stub folder appends to a committed, unstaged file and then runs the real `prettier`. A stand-in lint no longer shows the fault

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An agent whose hook source is refused follows the only advice printed, `Run Prettier with --write to fix`, commits again, and the mirrors it rendered before no longer match the source
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:69` · **Goal:** in · **Confidence:** proven · **Evidence:** the script passes on prettier's own message and adds nothing. In a scratch clone, a badly formatted line was put in `.bkit/core/hooks/readguard-engine.js` and in its five mirrors, so source and mirrors agreed. The commit was refused with `Code style issues found in the above file. Run Prettier with --write to fix.` After `prettier --write` and `git add` of the source, the commit exited 0, and `cli.ts check` went from 6 pending writes (the clone's own baseline) to 11: the five mirrors had drifted. That is the drift this issue closes. The second success criterion expects the author to render the mirrors again, but only `docs/deployments.md` § Pre-push checklist says so. Rated `LOW` because `bkit check` at the start of the pre-push hook still finds the drift
  - **DONE WHEN:** a refused hook source also prints that, after formatting, the author runs `pnpm tsx .bkit/core/engine/cli.ts upgrade` and stages the source with its mirrors. A refusal for a lint error alone does not print it. The script is a protected file, so the caller confirms that the owner's approval in `build-decision-1-3.md` covers the edit
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `says to render the mirrors again when it refuses a hook source` fails on `cli.ts upgrade` missing from the output, where the scratch repo stages one badly formatted hook source

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** An agent's commit is refused for a lint error, and the refusal also tells it that `node_modules` is missing and asks whether it meant to install, although the checkout has its packages
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:65` · **Goal:** in · **Confidence:** proven · **Evidence:** unchanged since round 2; the call is now at line 68. In a scratch worktree with a `node_modules` folder, `pnpm bkit:gate:format` on a staged lint error exited 1 and printed `WARN   Local package.json exists, but node_modules missing, did you mean to install?` once. Recorded as an open `low-severity` row in `docs/deferrals.jsonl` · **Prior:** C2-1
  - **DONE WHEN:** a lint refusal in a checkout that has `node_modules` prints the lint error and no advice to install packages, and the temporary folder is still removed without touching the checkout's `node_modules`. The script is a protected file, so the caller confirms that the owner's approval in `build-decision-1-3.md` covers the edit
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `gives no install advice when it refuses a lint error` fails on `did you mean to install` in the output, where the scratch repo has an empty `node_modules` folder and a staged engine test with a lint error

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A developer hides a local edit to a root file such as `.mcp.json` with `git update-index --skip-worktree`, and every later commit of an engine or hook source is refused
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-check-staged.mjs:61` · **Goal:** in · **Confidence:** proven · **Evidence:** unchanged since round 2; the `git checkout-index` call is now at line 65. In a scratch worktree with the flag on `.mcp.json`, a commit of one clean engine test exited 1 with `.mcp.json has skip-worktree enabled; use '--ignore-skip-worktree-bits' to checkout`; with the flag removed, the same commit exited 0. Rated `LOW` because nothing in the repo sets the flag, and the refusal names the file. Recorded as an open `low-severity` row in `docs/deferrals.jsonl` · **Prior:** C2-2
  - **DONE WHEN:** a skip-worktree flag on a file outside the commit does not decide whether the commit passes, and the copy holds the index content of that file. The script is a protected file, as in TASK 3
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `passes a clean staged file while another file has the skip-worktree flag` fails on the run exiting 1, where the scratch repo sets the flag on `.prettierrc.json` and stages a clean engine test

<!-- bkit:task 4 end -->
