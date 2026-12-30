Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A refused commit silently deletes an edit that another agent saved in the same checkout while the check ran
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.lintstagedrc.json:7` · **Goal:** in · **Confidence:** proven · **Evidence:** when an entry fails, lint-staged 17.7.0 runs `git reset --hard HEAD` and re-applies a snapshot taken before the check (`node_modules/lint-staged/lib/gitWorkflow.js:275`, `:566-567`), so a tracked file saved in between goes back to its old content. Observed in scratch repos with this config: a badly formatted hook source and an engine test with a lint error were each refused, and an edit to an unrelated tracked file, saved during the check, was gone with no message, also under a real `git commit`. With the config before this run, the same two staged files passed and the edit stayed; only a file that Prettier could not parse triggered the reset. The check took 0.3 to 0.7 s. The plan's own premise is that several agents share one checkout.
  - **DONE WHEN:** a refused commit check leaves every edit saved during it in the working tree, or the owner accepts the loss and `docs/deployments.md` § Pre-push checklist names it. No agent can settle it: the flags belong in the `bkit:gate:format` script of `package.json`, a protected file that the approved list in `build-decision-1-1.md` does not name, and each option has a cost. The owner decides: A) run `lint-staged --no-revert --continue-on-error`, which kept the edit in a scratch run, but leaves Prettier's rewrites and the other agent's edit staged after a refusal; B) accept the window.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `a refused commit keeps an edit saved to another tracked file during the check` fails on the edit being reset: run lint-staged with the flags that `bkit:gate:format` passes, and let the scratch `bkit:lint:file` script append to a committed file and exit 1

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** An edit that another agent saves while a commit check passes is staged into that commit, unformatted and unlinted
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.lintstagedrc.json:6` · **Goal:** out · **Confidence:** proven · **Evidence:** after the entries pass, lint-staged stages every tracked file whose unstaged diff changed during the check, not only the staged files it matched (`node_modules/lint-staged/lib/gitWorkflow.js:383`, `:408`). Observed in a scratch repo: a plain `git commit` of one engine test also committed an unrelated tracked file saved during the check; `git commit -- <path>` did not. The config before this run did the same, so the behaviour is older than this diff. The added lint makes the check of an engine file longer (0.25 s to 0.63 s in the scratch repo): an edit saved 0.2 s after the backup was swept in with the new config and not with the old one.
  - **DONE WHEN:** a commit holds only the paths that were staged when its check started, or the check refuses the commit and names the added path. No agent can settle it: lint-staged has no flag that limits what it stages, so the fix is a new step in `.husky/pre-commit` or `bkit:gate:format`, both protected files that the plan leaves unchanged or does not name. The owner decides between that step, committing by path in a shared checkout, and accepting the window.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/lint-staged.integration.test.ts` `a passing commit check stages no file that was not staged before it` fails on the extra path in `git diff --cached --name-only`: run the repo's `bkit:gate:format` command, and let the scratch `bkit:lint:file` script append to a committed file and exit 0

<!-- bkit:task 2 end -->
