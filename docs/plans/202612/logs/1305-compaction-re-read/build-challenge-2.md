Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** The trial lines in the pre-push hook can land on `dev` unnoticed, and a later push of a branch with this name then skips type checks, lint and most tests
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** likely · **Evidence:** `.husky/pre-push:521-524` picks `bkit:gate:min` for one literal branch name, and `package.json:58` shows that this gate runs no type check, no lint and only three test files. `.bkit/core/engine/audits/repo/dogfood-templates.test.ts:318-325` exempts this region, so no existing test rejects the lines. It stays LOW because it covers one branch name pushed on its own, and the owner approved it for this run only · **Prior:** C2-5
  - **DONE WHEN:** under decision `1147-cloud-branches-push-with-short-checks`, the four lines of commit `481ae1095` are gone from `.husky/pre-push` before the code reaches `dev`, and the full gate has run on the result. The manager removes them, so this build does not edit the file. The test below goes in with or after the removal.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `.husky/pre-push: no single branch name selects the minimum gate` fails on the hook comparing `BRANCH` with one literal `feat/` branch name

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A compacted `publish=false` build whose `runtime assert` prints no runtime is told to publish, because every result that is not LOCAL falls under "otherwise true"
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:768` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/workflows/bkit-build.md:764-768` sets false for LOCAL only. In a scratch repo, `status route` and `runtime assert` both exit 4 and print no value when the log has no `runtime-resolved` row (`.bkit/core/engine/commands/workflow/runtime.ts`, `assert`). It is LOW because Step 2 writes that row, or stops, before the section can apply. The open deferral `1305-compaction-re-read-landing-low-no-recorded-runtime-read-as-publish` already records the same point
  - **DONE WHEN:** § After a compaction sub-step 2 sets `PUBLISH` = false when `runtime` is LOCAL or when `runtime assert` prints none, and true only for a printed runtime that is not LOCAL. **Publish resolution** in `.bkit/core/.bkit/workflows.md` says the same, and the rendered copies match. The existing test `a compacted build chat holds an unknown publish value back on a local run only` passes unchanged. A raise of the workflow word ceiling has its approval under `docs/security.md` § Word ceiling update.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a compacted build chat holds publish back when no runtime is recorded` fails on sub-step 2 naming no case for a missing runtime ahead of "otherwise true"

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A compacted build chat that lost its lock token passes the lock check on a lock that a newer run of the same feature took, and goes on in that run
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/workflows/bkit-build.md:776` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/workflows/bkit-build.md:776-780` drops an unheld `--token` and relies on exit 6 for "another run's" lock, but `owns` in `.bkit/core/engine/commands/workflow/locks.ts:234-237` compares only the workflow and the feature when no token is given. In a scratch repo, `workflows start --lock-held` on a lock that a separate `locks acquire` took exits 0 without a token and 6 with a wrong one. It is LOW because both chats run as the same user in the same checkout, and a second run can take the lock only after 30 idle minutes or once the first run has ended. The open deferral `1305-compaction-re-read-landing-low-old-chat-continues-newer-run` already records the same point
  - **DONE WHEN:** a chat without its token is told apart from the run that holds the lock before it goes on, or the owner has accepted the risk. No agent can settle this, because each way gives something up: stopping every chat without a token also stops unattended runs that lost only the token, and tying the lock to the chat's session changes the lock file and every command that reads it. The owner chooses.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `--lock-held without a token refuses a lock that another run of the same feature took` fails on `workflows start` exiting 0 instead of 6

<!-- bkit:task 3 end -->
