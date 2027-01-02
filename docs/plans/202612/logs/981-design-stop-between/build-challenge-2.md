Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3604` · **Goal:** in · **Confidence:** proven · **Evidence:** `repeatLand` (`branches.ts:3601-3607`) prints every flag as `--name='value'`, `--token` included, on one of the verb's last stderr lines. `TOKEN_SHAPES` in `.bkit/core/engine/commands/workflow/scrub-secrets.ts` matches `token=` only when the next character is not a quote. Calling the built `scrubSecrets` on sample text gave `--token=<redacted>` for the bare form and left the quoted value in place. The checkout path has the same gap when it holds an apostrophe: the bare path became `.`, and the quoted path stayed whole, although the plan's `Security & Privacy` relies on that removal and `docs/security.md` keeps paths out of tracked records. `scrubFailureFiles` (`workflows.ts:676`) writes this text back to `{workflow}-stderr.md`, and the comment quotes it (`workflows.ts:1006`); that last hop was read in the code, not run. Rated LOW because the token is a per-run lock id that only works with access to the checkout, and `workflows fail` releases that lock.
  - **DONE WHEN:** `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `redacts a shell-quoted --token value in the error and stderr files` fails on the quoted value still being in both files
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `removes a shell-quoted checkout path that holds an apostrophe from the error and stderr files` fails on the quoted path still being in both files

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The temporary push-check exemption for this branch is still in `.husky/pre-push`, and no check stops it from landing on `dev`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** likely · **Evidence:** `.husky/pre-push:521-524` runs `bkit:gate:min` instead of the full gate for every push of `feat/981-design-stop-between`, which departs from the gate order in `docs/testing.md:10-14`. The plan's `Sensitive-file changes` do not list this file. The owner allowed the lines under the decision `1147-cloud-branches-push-with-short-checks`, which says they are removed before landing, and commit `9a7981297` says the same. The `.husky/pre-push` entry in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:307` treats everything from `# Slop base on a dev push` to `# disk prune` as a bkit-only region, so that test passes with the lines present. Rated LOW because the exemption names one branch and a push to `dev` does not match it.
  - **DONE WHEN:** the diff that lands on `dev` holds no change to `.husky/pre-push`, as the owner decision `1147-cloud-branches-push-with-short-checks` requires. Remove the lines after the last cloud push of this branch and before landing, together with the test below, because that decision records that the full checks cannot pass on the cloud machine yet.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the pre-push hook picks no gate by the name of one feature branch` fails on `.husky/pre-push` comparing `$BRANCH` with `feat/981-design-stop-between`

<!-- bkit:task 2 end -->
