Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Text in a CI log runs as a shell command, or expands a secret variable into the committed report, when the diagnosis agent appends a word-for-word log line through `echo` or an unquoted heredoc
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-debug-failure-diagnose.md:100` · **Goal:** unnamed-attacker · **Confidence:** possible · **Evidence:** lines 100-101 tell the agent to append with `echo {log entry}` or a heredoc and never say to stop shell expansion, while line 200 asks for log lines quoted word for word. `docs/security.md` § Untrusted Content & Prompt Injection lists CI and runtime logs as attacker-controlled. A shell check with a harmless variable and command confirmed that an unquoted heredoc expands both and a quoted one expands neither; no agent was observed doing this. No prompt or workflow source names a quoted delimiter. The gap is older than this diff, which rewords line 100 and keeps the shared append wording. Six prompts carry the heredoc line from `.bkit/instructions.md:3699`
  - **DONE WHEN:** the shared append wording tells the agent to write any text taken from logs, diffs or web pages through a heredoc with a quoted delimiter (`<<'EOF'`), never through `echo`, in every prompt that carries it, and the installed copies match
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/agent-wording.test.ts` `prompts append quoted log text through a heredoc the shell does not expand` fails on `bkit-debug-failure-diagnose.md`, whose append step names no quoted delimiter

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Pushing this branch with its commits as they are publishes a consumer's name and checkout path in the public repo, because the redaction cleaned the gate log's current text and not the two commits that show the old text
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/plans/202612/logs/1272-use-evidence-summaries/build-holistic-gate-1-1.md:5` · **Goal:** out · **Confidence:** proven · **Evidence:** lines 5-19 now read `a consumer checkout`, and a search of every file this branch changes finds no consumer name or path. Commit `c5d54e2c5` still adds the 15 old lines and `597ab2857` shows them as removed lines. `docs/security.md` § Public repo content counts history as public. The branch is not on the remote. `LOW` because 69 files on `origin/dev` already hold the same path, so a push reveals nothing new. The cause stays: `scripts/ci/bkit-machine-lock.sh:536` prints the lock holder's checkout, so the next gate log can hold a consumer's path again. #1297 tracks it (deferral `1234-owner-answer-chat-challenge-out-of-goal-scripts-ci-bkit-machine-lock-sh-482-153d84f6`)
  - **DONE WHEN:** this branch reaches a remote only as one squashed commit, and a search of that commit, gate logs written after `597ab2857` included, finds no consumer name, checkout path or run label. The change to the lock script and its template copy stays with #1297
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line holding the first holder's absolute checkout path, and turns green only with the #1297 script fix

<!-- bkit:task 2 end -->
