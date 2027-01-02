Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The shell quotes in the printed repeat command stop the failure scrub from redacting it, so a landing that stops in **Failure Path** puts the lock token in the committed stderr file and the tracker comment
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:3620` · **Goal:** in · **Confidence:** proven · **Evidence:** Round 2 changed neither side. `repeatLand` (`branches.ts:3617-3626`) still prints every flag as `--name='value'`, `--token` included, and `landVerb` logs that line at `branches.ts:3785`. The token pattern at `.bkit/core/engine/commands/workflow/scrub-secrets.ts:20` still needs a character other than a quote after `token=`. Calling the built `scrubSecrets` on made-up values redacted the bare form and left the quoted value in place. In a scratch repository whose path holds an apostrophe, the bare path became `.` and the shell-quoted path stayed whole, although the plan's `Security & Privacy` relies on that removal and `docs/security.md` § PII keeps paths out of tracked records. `scrubFailureFiles` (`workflows.ts:760`) writes this text back to `{workflow}-stderr.md`, and the comment quotes it (`workflows.ts:1006`); that last hop was read in the code, not run. The new exit 17 for a commit or document missing on `origin/dev` also prints the command and enters **Failure Path**, so one more stop reaches it. Rated LOW because the token is a per-run lock id that only works with access to the checkout, and `workflows fail` releases that lock. An open row in `docs/deferrals.jsonl` (key ending `branches-ts-3604-ff2acfb0`) already records it. · **Prior:** C1-5
  - **DONE WHEN:** `scrubSecrets` redacts a `token=` value that is wrapped in single or double quotes, and removes the checkout path in its shell-quoted form too. The command that `branches land` prints on stderr is unchanged, so it still runs as printed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `redacts a shell-quoted --token value in the error and stderr files` fails on the quoted value still being in both files
    - `.bkit/core/engine/commands/workflow/workflows-close.test.ts` `removes a shell-quoted checkout path that holds an apostrophe from the error and stderr files` fails on the quoted path still being in both files

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The temporary push-check exemption for this branch is still in `.husky/pre-push`, and no check stops it from landing on `dev`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** likely · **Evidence:** `.husky/pre-push:521-524` is unchanged since round 1 and still runs `bkit:gate:min` instead of the full gate for a push of `feat/981-design-stop-between` alone. The plan's `Sensitive-file changes` do not list this file. The owner allowed the lines under the decision `1147-cloud-branches-push-with-short-checks`, which says they are removed before landing. The `.husky/pre-push` entry in `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:307` treats everything from `# Slop base on a dev push` to `# disk prune` as a bkit-only region, so that test passes with the lines present. Rated LOW because the exemption names one branch, and a push to `dev` leaves `PUSH_BRANCH_SHA` empty (`.husky/pre-push:177-178`), so it does not match. An open row in `docs/deferrals.jsonl` (key ending `husky-pre-push-521-142a7856`) already records it. · **Prior:** C1-6
  - **DONE WHEN:** the diff that lands on `dev` holds no change to `.husky/pre-push`, as the owner decision `1147-cloud-branches-push-with-short-checks` requires. Remove the lines after the last cloud push of this branch and before landing, together with the test below, because that decision records that the full checks cannot pass on the cloud machine yet.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/dogfood-templates.test.ts` `the pre-push hook picks no gate by the name of one feature branch` fails on `.husky/pre-push` comparing `$BRANCH` with `feat/981-design-stop-between`

<!-- bkit:task 2 end -->
