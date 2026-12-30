Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager approves an edit of the network allowlist by mistake, and the shell guard then lets a command send a secret to a host it refused before
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1424` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/guardrails-tiers.js:910` denies a fetch that carries a secret-named variable unless every host is in `.bkit/allowlist.json` (read at `:965`), which install writes from the `allowed-domains` block of `.agents/context.md`. Neither `OWNER_ONLY_PROTECTED_PATH` nor `GUARD_FILE` (`decisions.ts:453`) matches these names. Observed in a scratch repo with `tmp/probe-sec2-allowlist.ts`: `decisions record --by=manager` exits 0 for `.bkit/allowlist.json` and for `.agents/context.md` with `allowed-domains` in the reason, the control `.claude/settings.json` exits 7, and the installed Claude hook answers `deny` before the added host and allows the same call after it. Row 2 of the plan's table keeps "letting anything new through" with the owner. The must-block cases use fixed hosts, so comparing them would not notice an added host. The deferral `1376-owner-only-path-list-missing-names-and-slow-lines` lists CI, key and deployment names, not this file
  - **DONE WHEN:** a manager answer whose question, reason or artifact names `.bkit/allowlist.json` or the `allowed-domains` block goes to the owner in `decisions apply`, `decisions record` and a plan review that lists the change, and a question on `.agents/context.md` that does not mention `allowed-domains` is still the manager's
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the network allowlist stays with the owner` fails on `whoMayAnswer` returning `manager` for `Fix now` and for a plan review's `Accept`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the network allowlist` fails on exit 0 and a recorded row

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A manager-approved guard fix drops a "must be blocked" case of a host's installed hook, and the engine accepts it, because three hook tests are not compared
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:489` · **Goal:** in · **Confidence:** proven · **Evidence:** `CASE_TEST` takes only `guardrails-*`, `gateguard-*` and `shell-permissions` tests. `antigravity-hook-commands.integration.test.ts:141`, `claude-hook-commands.integration.test.ts:138` and `codex-hook-commands.integration.test.ts:130` in `.bkit/core/engine/audits/hooks/` also assert that the shell or edit guard refuses or asks. The Codex shell guard's separate hold for a subagent is asserted only at `codex-hook-commands.integration.test.ts:160`. Observed in scratch repos with `tmp/probe-sec2-cases.ts`: after one such line is removed from any of the three, `decisions apply --by=manager` exits 0 and writes the row; the same removal in `guardrails-tiers.test.ts` exits 7. The summary calls the same `mustBlockProblem` (`summary.ts:944`), so by reading it stays `CONCERNS` and not `FAIL`, against the plan's row 2 and its success criterion on the summary. Same kind of gap as the fixed C1-10, in other files
  - **DONE WHEN:** the comparison in `decisions apply`, `decisions record` and the summary also covers the three `*-hook-commands.integration.test.ts` files, and a guard fix that only adds lines to them is still accepted
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a line of a host's hook command test went` fails on exit 0 for each of the three files
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when a line of a host's hook command test went` fails on the verdict reading `CONCERNS`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A manager answers a question that names an owner-only folder or the hook folder without its last slash, and the engine does not recognise it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1430` · **Goal:** in · **Confidence:** proven · **Evidence:** observed with `tmp/probe-sec2-folders.ts`: `infra`, `terraform`, `k8s`, `.github`, `deploy` and `releases` do not match `OWNER_ONLY_PROTECTED_PATH`, and `.bkit/core/hooks` and `.claude/hooks` do not match `GUARD_FILE`, while `infra/`, `.github/`, `.bkit/core/hooks/` and `.claude/hooks/` do. Unchanged since round 1 and already deferred in `docs/deferrals.jsonl:1059` · **Prior:** C1-11
  - **DONE WHEN:** a folder that is recognised with its last slash is also recognised without it when it stands as a path (in inline code, or as the file of a `Sensitive files` title), and plain prose such as "the infra team" still does not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an owner-only folder named without its last slash stays with the owner` fails on `whoMayAnswer` returning `manager` for a `Sensitive files` title that names `infra`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names the hook folder without its last slash` fails on exit 0 with a must-block case removed

<!-- bkit:task 3 end -->
