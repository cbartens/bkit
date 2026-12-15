Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An existing plan with an unticked `Breaking Changes confirmed` box lists `.github/workflows/*` under `Sensitive-file changes`; when Step 4 runs `bkit-build-plan-convert`, Process step 3 instructs the agent to keep every section except `Agent Execution Runbook` as written, preserving the unconfirmed list so `bkit-build-plan-tasks` edits the workflow with no owner approval
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-convert.md:73` · **Goal:** in
  - **DONE WHEN:** `.bkit/core/prompts/bkit-build-plan-convert.md` Process step 3 aligns with Contract line 35 (`Sensitive-file changes`) and `docs/security.md` § Trust boundaries (Agent host): the existing-plan branch (`line 73`) explicitly replaces `Sensitive-file changes` with `None` whenever the plan's `Breaking Changes confirmed` box is not ticked (keeping only the other non-runbook sections as written), and the new-plan `Else` branch (`line 74`) writes `## Breaking Changes & Naming Review` with `**Sensitive-file changes:** None`; host prompt mirrors are refreshed to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan` fails on `bkit-build-plan-convert.md` Process step 3 keeping every section except `Agent Execution Runbook` as written with no `Breaking Changes confirmed` / `Sensitive-file changes` reset and omitting `Breaking Changes & Naming Review` on the `Else` branch

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Driven by an untrusted issue `Tasks` block or while creating a test helper or config, `bkit-build-plan-tests` creates an unlisted sensitive file (such as `.github/workflows/*.yml`, `.env*` or a guard config) or modifies a sensitive file named in `TEST FIRST`, and `steps finish` commits it in Step 7 before `bkit-build-plan-tasks` runs because `bkit-build-plan-tests` carries no `Sensitive files` rule or `BLOCKED` branch and `sourceTouched` (`steps.ts:1223-1226`) permits both added files absent from `CREATE:` and modified files named in `TEST FIRST`
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tests.md:63` · **Goal:** in
  - **DONE WHEN:** per `docs/security.md` § Untrusted Content & Prompt Injection (per-file prompt coverage is load-bearing because subagents spawn self-contained without `.agents/rules.md`) and decision `1155-sensitive-files-simple-plan-rule`, `bkit-build-plan-tests` is a `sensitive-files` carrier in `.bkit/instructions.md` (`carry:` and `prompt: verbatim:`) carrying the verbatim `**Sensitive files:**` bullet, Process step 6 (`bkit-build-plan-tests.md:91`) adds a `Sensitive files` `BLOCKED` branch that undoes any part already applied and logs `BLOCKED` instead of editing or creating a sensitive file, `Test-only files` (`bkit-build-plan-tests.md:63`) drops the `tsconfig.json` example, `CARRIERS` in `.bkit/core/engine/tools/instructions.test.ts` is widened to match, and host prompt mirrors are refreshed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit` fails on `bkit-build-plan-tests.md` lacking a `**Sensitive files:**` bullet and a `Sensitive files` `BLOCKED` branch while its `Test-only files` line still names `tsconfig.json`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After the owner approves `Fix now` for one narrow `.github/workflows/ci.yml` change on `TASK N`, `bkit-build-plan-tasks` or a later `bkit-build-plan-gaps-remediate` pass (which receives older sensitive-file `Fix now` decision files via `bkit-build.md:910, 1023`) makes a different, unapproved change to `.github/workflows/ci.yml` (such as adding `continue-on-error: true` or widening `permissions:`) under `TASK N`, because the `Fix now` opt-out (`sensitive-file-fix-now`) checks only `bkit decisions answers` (which omits the change description, `decisions.ts:1280-1293`) for `owner`, `fixTask`, file and rule without verifying that the edit matches the change approved in that decision file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/prompts/bkit-build-plan-tasks.md:103` · **Goal:** in
  - **DONE WHEN:** consistent with decision `1155-ci-diff-needs-specific-owner-approval` and `docs/security.md` § Trust boundaries (Agent host), `.bkit/core/workflows/bkit-build.md:218` requires a `Sensitive files` Decision Pause question to state both the blocked file and the specific change from the `BLOCKED` reason, and the `sensitive-file-fix-now` clause in `.bkit/instructions.md`, `.bkit/core/prompts/bkit-build-plan-tasks.md:103` and `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md:106` (plus host mirrors) permits a sensitive-file edit under `Fix now` only when it matches the specific change approved in that decision file's question and `Owner:` lines, refusing any other change to that file.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `build sensitive-file Fix now opt-out covers only the change the decision file approved` fails on the `Proceed only when` sentence in `bkit-build-plan-tasks.md:103` and `bkit-build-plan-gaps-remediate.md:106` binding only to `fixTask`, file and rule with no check against the change approved in the decision file, and `bkit-build.md:218` not naming the blocked change in the question

<!-- bkit:task 3 end -->
