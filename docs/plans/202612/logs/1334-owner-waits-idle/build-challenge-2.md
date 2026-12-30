Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Pushing or landing this branch publishes a consumer's repository name, absolute checkout path and one of its feature ids in the public repo, because two gate logs committed since the last push keep the machine-lock wait lines
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `docs/plans/202612/logs/1334-owner-waits-idle/build-holistic-gate-1-5.md:5` · **Goal:** out · **Confidence:** proven · **Evidence:** Lines 5-34 of `build-holistic-gate-1-5.md` (commit `fb7f47706`) and lines 5-20 of `build-holistic-gate-1-4.md` (commit `ce6072532`) name a lock holder by its path in another repo: 46 lines in all, and no other added line of the branch holds one. The supplied diff leaves the run's logs out, so it does not show them. `docs/security.md` § Public repo content and § PII, and `.agents/rules.md` **Consumer names**, forbid it. Nothing is public yet: `origin/feat/1334-owner-waits-idle` stands at `74065efd7`, whose logs hold no such line. The lines come from `scripts/ci/bkit-machine-lock.sh:536`, which this branch does not change. That cause is already deferred as `1234-owner-answer-chat-challenge-out-of-goal-scripts-ci-bkit-machine-lock-sh-482-153d84f6` and belongs to #1297.
  - **DONE WHEN:** before the branch reaches a remote, neither its files nor any commit that gets pushed holds the consumer's repository name, checkout path or feature id. Each such holder in the two logs reads `a consumer checkout`, and commits `ce6072532` and `fb7f47706` are not pushed with the old text (one squashed commit is enough). The same search runs again over every gate log committed later. The fix to the lock script and its template copy stays with #1297.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` `the wait line names the lock holder without its checkout path` fails on the stderr wait line of a second caller holding the first holder's absolute checkout path

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** The owner-approved unstick attempt is already used up, the manager runs the earlier grant command again, and the engine says that the allowance is in place, so another attempt can start without the owner's yes
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/counters.ts:1461` · **Goal:** in · **Confidence:** proven · **Evidence:** The new branch compares the caller's `--value` with the limit and never counts the attempts in the log. The printed `grantCommand` fixes `--value` at the count of that moment (`counters.ts:389`). Scratch run with `dist/cli.js`, `maxEscalate` 1: owner's yes, grant with `--value=1`, then a second manager episode. `counters escalate` reports `used: 2`, `max: 2`, `route: ask-owner`, while the first grant command prints "an earlier grant's allowance is in place." Before this change it printed only the refusal. With `--all-runs`, the same line also appears for a grant of an earlier, failed run that does not count in the active one. A higher cap is owner-only (`.bkit/core/.bkit/workflows.md:1128`). Rated LOW because the grant itself stays refused (exit 1, no row), `manage.md` § Unsticking a worker checks `counters escalate` first, and that command prints the correct count and a new grant command. No command refuses the extra `directed-fix` row afterwards.
  - **DONE WHEN:** a refused escalate grant says that an allowance is in place only when the active run's own count of manager episodes is below its limit, whatever `--value` or `--all-runs` says. When that count is at the limit and the run is not headless, it names the two rows and the stop route instead. The planned tests of TASK 6 and TASK 7 still pass, the check in `continuedByOwnerEscalate` stays as strict as it is, and `dist/commands/workflow/counters.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `a stale escalate grant after the granted attempt is used up does not say the allowance is in place` fails on the output saying that the allowance is in place while `counters escalate` reports 2 of 2 used

<!-- bkit:task 2 end -->
