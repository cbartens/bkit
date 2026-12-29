Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `validateEvidence` accepts `http(s)://` URLs with credential query or fragment parameters, persisting live tokens into committed `status.jsonl` and public summaries
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:612` · **Goal:** in
  - **DONE WHEN:** `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:592-614` rejects any `http(s)://` URL whose query parameters (`u.searchParams`) or hash fragment (`u.hash`) carry a non-empty credential parameter (`token`, `access_token`, `id_token`, `refresh_token`, `auth_token`, `private_token`, `api_key`, `apikey`, `secret`, `client_secret`, `password`, `passwd`, `x-amz-signature`, `x-amz-security-token`, `x-amz-credential`, `x-goog-signature`, `x-goog-credential`, matched case-insensitively), exits 2 with nothing written to `status.jsonl`, redacts those credential parameter values from its usage error message while still accepting benign query/fragment URLs like `?v=1#top` (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses http(s):// --evidence URLs with credential query or fragment parameters and redacts their values from errors` fails on `decisions record` exiting 0 and writing `?token=`, `?api_key=`, `?access_token=`, `?X-Amz-Signature=`/`?X-Amz-Security-Token=` and `#access_token=` URLs verbatim to `status.jsonl`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `validateEvidence` echoes raw credentials in usage errors for non-`http(s)` URIs, malformed `http(s)` passwords containing `/`, `?` or `#`, and multi-URL inputs
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:588` · **Goal:** in
  - **DONE WHEN:** `validateEvidence` in `.bkit/core/engine/commands/workflow/decisions.ts:587-663` redacts embedded authority credentials across all rejected URI schemes (such as `ftp://`, `postgresql://`, `redis://`), passwords containing `/`, `?` or `#` before `@`, and multiple URLs separated by whitespace before interpolating `--evidence` into any `CommandError` message (`docs/security.md` § Input validation, § Public repo content; `.agents/rules.md` § Secrets in output), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `redacts credentials from --evidence errors for non-http URIs, slash-in-password URLs and multi-URL strings` fails on `decisions record` echoing raw credentials for `ftp://user:dummy-pass@example.com/docs`, `postgresql://admin:dummy-pass@db.example:5432/app`, `redis://:dummy-pass@cache.example:6379`, `https://user:a/b@example.com/docs`, and `https://example.com/docs https://user:dummy-pass@private.example/api`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `decisions record --from-settled` bypasses the repository-boundary and symlink checks when `--artifact` is also passed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1203` · **Goal:** in
  - **DONE WHEN:** `decisionsCommand.verbs.record` in `.bkit/core/engine/commands/workflow/decisions.ts:1201-1212` validates that `--from-settled` resolves to a regular file inside `fs.realpathSync(top)` (rejecting out-of-repo paths, escaping symlinks and non-files with exit 2 and nothing written) regardless of whether `--artifact` is passed (`docs/security.md` § Trust boundaries, § Input validation), and `dist/commands/workflow/decisions.js` is rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `refuses --from-settled outside the repo or via an escaping symlink even when --artifact is passed` fails on `decisions record --from-settled=<outsideFile> --artifact=docs/plans/202612/logs/fid/plan-settled-1.md` exiting 0 and appending rows from outside the checkout to `status.jsonl`

<!-- bkit:task 3 end -->
