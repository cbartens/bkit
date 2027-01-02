Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** After the new exit 17 for remote-only commits, following its advice with `--pr` puts a code file from the PR branch on `dev`, because only a call without `--pr` checks that the close carries documents alone
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3454` · **Goal:** out · **Confidence:** proven · **Evidence:** The message at `branches.ts:3454` says to merge `origin/{branch}` into the checkout and repeat the command, and the printed command carries `--pr`. `landPr` runs the `CLOSE_DOCS` check (`branches.ts:3509-3516`) only inside `if (prNumber === undefined)`, and neither `mergeDevIntoPrBranch` nor `mergePr` checks which files the PR brings. Run with the built CLI in a scratch repository with a `gh` stand-in: a second clone had pushed `src/app.ts` to the PR branch, the first call exited 17, `git merge origin/feat/12-x` followed, and the repeated call exited 0 with `src/app.ts` on the remote `dev` under the subject `docs(12-x): design DONE bkit [skip ci]`, so no CI runs for it there. The same state without `--pr` stopped with exit 17 and named `src/app.ts`. For a merge that GitHub accepts at once the gap is older than this build, while the advice that leads to it after a refused merge is new in round 3 (both read in the code, not run). No row in `docs/deferrals.jsonl` or `docs/failures.jsonl` was found for it. Rated MEDIUM because it needs a person with push access to the PR branch, and an honest commit is enough.
  - **DONE WHEN:** A `branches land --pr={n}` call whose PR is still open stops with the existing exit 17 and names the files when the PR branch, local or as fetched from `origin`, carries a file that `CLOSE_DOCS` does not allow. It does so before it pushes the branch, merges the PR or prints the merge step for the GitHub MCP. A PR that holds only documents and ledgers lands as it does now, and a PR that is already merged is still finished.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `a --pr re-run stops when a merged remote commit brings a non-doc file to dev` fails on exit 0 with `src/app.ts` on the remote `dev`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3638` · **Goal:** in · **Confidence:** proven · **Evidence:** Round 3 changed neither side. `repeatLand` (`branches.ts:3638-3644`) prints every flag as `--name='value'`, `--token` included, and `landVerb` logs that line at `branches.ts:3803`. The token pattern at `.bkit/core/engine/commands/workflow/scrub-secrets.ts:20` needs a character other than a quote after `token=`. Run again on made-up values, the built `scrubSecrets` redacted the bare form and kept the quoted one. `scrubFailureFiles` (`workflows.ts:676`) writes this text back to `{workflow}-stderr.md`, and the failure comment quotes it; that last hop was read in the code, not run. The new exit 17 for remote-only commits prints the command too, so one more stop reaches it. Rated LOW because the token is a per-run lock id that only works with access to the checkout, and `workflows fail` releases that lock. An open row in `docs/deferrals.jsonl` (key ending `branches-ts-3620-ff2acfb0`) already records it. · **Prior:** C1-5
  - **DONE WHEN:** `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `redacts a shell-quoted --token value in the error and stderr files` fails on the quoted value still being in both files
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `removes a shell-quoted checkout path that holds an apostrophe from the error and stderr files` fails on the quoted path still being in both files

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** The temporary push-check exemption for this branch is still in `.husky/pre-push`, and no check stops it from landing on `dev`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** likely · **Evidence:** `.husky/pre-push:521-524` still runs `bkit:gate:min` instead of the full gate for a push of `feat/981-design-stop-between` alone, and the branch's diff against `origin/dev` still adds those four lines. The plan's `Sensitive-file changes` do not list this file. The owner allowed the lines under the decision `1147-cloud-branches-push-with-short-checks`, which says they are removed before landing. The `.husky/pre-push` entry in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:307` treats everything from `# Slop base on a dev push` to `# disk prune` as a bkit-only region, so that test passes with the lines present. Rated LOW because the exemption names one branch, so it does not match a push of `dev`. An open row in `docs/deferrals.jsonl` (key ending `husky-pre-push-521-142a7856`) already records it. · **Prior:** C1-6
  - **DONE WHEN:** the diff that lands on `dev` holds no change to `.husky/pre-push`, as the owner decision `1147-cloud-branches-push-with-short-checks` requires. Remove the lines after the last cloud push of this branch and before landing, together with the test below.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the pre-push hook picks no gate by the name of one feature branch` fails on `.husky/pre-push` comparing `$BRANCH` with `feat/981-design-stop-between`

<!-- bkit:task 3 end -->
