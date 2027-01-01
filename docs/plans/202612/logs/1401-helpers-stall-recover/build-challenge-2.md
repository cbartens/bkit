Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A helper logs a command that has its own single quotes around a variable, the shell fills the value in, and the secret is committed with the report
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:131` · **Goal:** in · **Confidence:** likely · **Evidence:** this round's changes leave the sentence as it was: all four prompts still ask for `echo '…'>>` (`bkit-build-plan-tasks.md:131`, `bkit-build-plan-gaps-remediate.md:99`, `bkit-debug-failure-remediate.md:94`, `bkit-debug-failure-soak.md:104`), and none mentions quotes inside the command. Run again in a scratch shell with a made-up value: the two usual forms (`BKIT_TEST_REPORT="$(mktemp)" …` and a variable in double quotes) were logged as written, and a command with its own single quotes was logged with the value filled in. The words "without secret values" are the only other guard, and a helper that logs the variable's name has followed them. `steps finish` scrubs only the finding fields (`steps.ts:2245-2247`), not the report. `LOW`, because no command that these prompts name holds a single quote; only a project's own tool, run without `bkit:test:file`, can bring one. The open row in `docs/deferrals.jsonl` with the key `1401-helpers-stall-recover-challenge-low-bkit-core-prompts-bkit-build-plan-tasks-md-131-bea3698b` records it. · **Prior:** C1-5
  - **DONE WHEN:** the four prompts, the clause `helper-run-log-line` and the local entry of `bkit-build-plan-tasks` in `.bkit/instructions.md` ask for the `RUN` line in a form in which the shell fills in nothing, whatever quotes the command holds (for example a here-document with a quoted `'EOF'`), and the copies on the five hosts match. The planned test `every run log line leaves out environment values` holds the exact text `echo '…'>>`, so the fix takes that test over. The prompts have used 199 of the 200 words that the owner approved ("Q45 A"), so a longer wording needs a new approval of the count.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `every run log line survives a command with its own quotes` fails on the four prompts asking for the line with `echo '…'>>`, which ends at the first single quote of the command

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A chat follows the catalog's timer command, keeps the helper snapshot in the run's log folder, and the computer's name and the user's home path are committed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/.bkit/workflows.md:50` · **Goal:** in · **Confidence:** likely · **Evidence:** this round rewrote the check for leftover commands in § Helper fallback accounting, and the section still never says where `{HELPER_SNAPSHOT}` goes or that it is removed afterwards. The five `manage` prompts send every worker to this section (`.claude/commands/manage.md:600`). Only `bkit-build.md:137` says "private session", and only its line 143 removes the file; a worker that runs plan, design or debug reads neither. Run again in a scratch repository with the built command: a snapshot in `docs/plans/202612/logs/1-x/` held the computer's name in `host` and the home path in `checkout`, and `git add -A` listed it for staging, which is what a finished step uses by default (`steps.ts:1125`). `docs/security.md` § PII allows absolute checkout paths only in private receipts, and `docs/data-schema.md` § Private outbox records calls the snapshot private. No tracked file in this repository is a snapshot, and the two values are no secret, so the finding is `LOW`. The open row in `docs/deferrals.jsonl` with the key `1401-helpers-stall-recover-challenge-low-bkit-core-bkit-workflows-md-50-d6579b31` records it. · **Prior:** C2-6
  - **DONE WHEN:** § Helper fallback accounting in `.bkit/core/.bkit/workflows.md`, and its copy `.bkit/workflows.md`, say to keep the snapshot in the private session folder, outside the checkout, and to remove it when the helper has ended, as `bkit-build.md` does.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the catalog keeps the helper snapshot outside the checkout` fails on § Helper fallback accounting, which names `--snapshot` and no place for the file

<!-- bkit:task 2 end -->

