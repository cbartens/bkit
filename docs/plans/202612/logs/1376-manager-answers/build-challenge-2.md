Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager approves a fix to the guard's shell lexer after a must-block case was removed, because the comparison does not know that file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:453` · **Goal:** in · **Confidence:** proven · **Evidence:** `GUARD_FILE` lists `guardrails-*` and `shell-permissions` only. `namesGuardFile(".bkit/core/hooks/shell-lex.js")` returns false in the built CLI, also inside a `Task {N} — {file} — Sensitive files` title. `.bkit/core/engine/install/shell-permissions.ts:157-162` loads `shell-lex.js` first of the four parts of the guard, and `.bkit/core/hooks/shell-lex.js:1` says it is spliced into every guardrails hook. So `decisions.ts:2532`, `decisions.ts:1868` and `summary.ts:858` skip `mustBlockProblem`. An honest manager reaches this with an ordinary lexer fix
  - **DONE WHEN:** a manager answer whose question names `.bkit/core/hooks/shell-lex.js` starts the must-block comparison in `decisions apply`, `decisions record` and the summary, and the `namesGuardFile` cases that must stay false still return false
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names the shell lexer` fails on the answer being accepted with a must-block case removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix that names the shell lexer gives FAIL when a case went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A manager approves a change to a host permission or hook-registration file that drops a deny rule or unhooks the guard, and no engine check sends it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Goal:** in · **Confidence:** proven · **Evidence:** in the built CLI both `OWNER_ONLY_PROTECTED_PATH` and `namesGuardFile` return false for `.bkit/shared/.claude/settings.json`, `.bkit/shared/.cursor/hooks.json`, `.bkit/shared/.codex/hooks.json`, `.bkit/shared/.opencode/opencode.json`, `.bkit/shared/.agents/plugins/bkit/hooks.json`, their installed copies, `.codex/rules/bkit.rules` and `.cursor/cli.json`, so `open-decision.ts:2039` gives `Fix now` to the manager. Before this change it was the owner's unless it carried out an earlier decision. These files hold deny rows and register the guard hook (`docs/security.md:22`), and `.bkit/core/hooks/guardrails-tiers.js:1046` lists the installed ones as live hook and permission files. The guard refuses edits to those, but not to the sources under `.bkit/shared/`, which every install copies. The must-block cases test the hook script, not its registration
  - **DONE WHEN:** a manager's `Fix now`, `Accept` of a plan review and debug `Approve` that name one of these source or installed files are refused with exit 7 and go to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `host permission and hook registration files stay with the owner` fails on a `Fix now` for `.bkit/shared/.claude/settings.json` returning by manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses a host permission or hook registration file` fails on the debug approval being recorded

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** In a consumer repo a manager approves an edit to a CI, deployment or secret file with a common name that the owner-only pattern does not list
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Goal:** in · **Confidence:** proven · **Evidence:** in the built CLI `OWNER_ONLY_PROTECTED_PATH` returns false for CI files (`.travis.yml`, `bitbucket-pipelines.yml`, `.buildkite/pipeline.yml`, `.drone.yml`), deployment and infrastructure files (`cloudbuild.yaml`, `buildspec.yml`, `Procfile`, `render.yaml`, `railway.json`, `firebase.json`, `Pulumi.yaml`, `cdk.json`, `charts/app/values.yaml`, `config/deploy.yml`, `bin/deploy`, `tools/deploy.sh`) and secret files (`config/secret.json`, `service-account.json`, `certs/server.pem`, `id_rsa`, `.aws/credentials`, `.sops.yaml`). `open-decision.ts:2039` then gives `Fix now` to the manager. bkit ships this engine to repos on any stack, and the plan's third success criterion says that the engine refuses wherever it can tell from the file. The landing review listed other names, and Task 10 of the plan adds only those
  - **DONE WHEN:** each file named in the evidence goes to the owner for `Fix now`, a plan review `Accept` and a debug `Approve`, the paths the plan excludes still do not match, and no old match over `git ls-files` is lost
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `CI, deployment and secret files of other common hosts stay with the owner` fails on a `Fix now` for `bitbucket-pipelines.yml` returning by manager

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A manager approves a fix to the edit guard whose own must-block test was weakened, because the comparison reads only the shell guard's tests
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:462` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/hooks/gateguard-engine.js:571` refuses every edit of a live hook, permission or ledger file, and `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts:1555` checks that refusal on all five hosts. `namesGuardFile` returns false in the built CLI for `.bkit/core/hooks/gateguard-engine.js` and `.claude/hooks/bkit-gateguard.cjs`, and `CASE_TEST` takes only `guardrails-*` and `shell-permissions` tests. So a manager's `Fix now` on that file is accepted with no comparison, and a must-block line that goes from the parity test is never reported, although the plan's limit for guard fixes is that every existing "must be blocked" test stays unchanged
  - **DONE WHEN:** a manager answer that names the edit guard's source or an installed copy starts the comparison, and a changed or removed line in a `gateguard-*` test under `.bkit/core/engine/audits/hooks/` refuses the answer and makes the summary read `FAIL`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses an edit guard fix when a line of its test went` fails on the answer being accepted with the line removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an edit guard fix gives FAIL when a line of its test went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A manager answers a question that names an owner-only folder or the hook folder without its last slash, and the engine does not recognise it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1430` · **Goal:** in · **Confidence:** proven · **Evidence:** in the built CLI `whoMayAnswer` gives `Fix now` to the manager for a `Sensitive files` item that names `.github`, `infra` or `terraform`, and `namesGuardFile` returns false for `.bkit/core/hooks`; each is recognised with a slash at the end. `LOW` because `bkit-build.md` titles these items with a file, so a bare folder name is unusual
  - **DONE WHEN:** a folder that is recognised with its last slash is also recognised without it when it stands as a path (in inline code, or as the file of a `Sensitive files` title), and plain prose such as "the infra team" still does not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an owner-only folder named without its last slash stays with the owner` fails on a `Fix now` for `.github` returning by manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `namesGuardFile finds the hook folder named without its last slash` fails on it returning false

<!-- bkit:task 5 end -->
