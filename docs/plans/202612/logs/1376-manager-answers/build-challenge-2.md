Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager approves a new entry in the `mcp-servers` block by mistake, and after the next upgrade every tool of that server, writes included, runs without a prompt
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1420` · **Goal:** in · **Confidence:** proven · **Evidence:** the pattern keeps the host permission files with the owner, but not the block in `.agents/context.md` that install and upgrade render into them (`install/cloud-env.ts:797` and `:814`, `install/modules/opencode.ts:389`; `.bkit/core/.bkit/providers.md:633` says every tool on a listed server runs without a prompt). Observed in scratch repos with `node tmp/1376-challenge3-2/mcp.mjs`: a question that names `mcp-servers` outright exits 0 and writes the manager's row for a build `Fix now`, a plan review `Accept` and `decisions record`, while `.claude/settings.json`, `.cursor/cli.json` and `.opencode/opencode.json` exit 7. `mcp-render.ts` in the same folder shows the added name become two allow rows for `.claude/settings.json`. It lets something through. Not in `docs/deferrals.jsonl` or an earlier round. The manager's order of 30 December leaves a question on this file that does not mention `allowed-domains` with the manager, but the finding he answered did not mention this block
  - **DONE WHEN:** a manager answer whose question or artifact names the `mcp-servers` block goes to the owner in `decisions apply`, `decisions record` and a plan review that lists the change, and a question on `.agents/context.md` that names neither block is still the manager's
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the mcp-servers block stays with the owner` fails on `whoMayAnswer` returning `manager` for `Fix now` and for a plan review's `Accept`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=manager refuses an edit of the mcp-servers block` fails on exit 0 and a recorded row

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In debug, a manager approves a new host for the network allowlist by mistake, and the engine records it, because the command in the workflow leaves out what the change is
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-debug.md:696` · **Goal:** in · **Confidence:** proven · **Evidence:** the pause shows `{what changes and why in plain English} ({file})`, but the command passes only `Q1 — Sensitive file: {file}`, so for `.agents/context.md` the engine never sees `allowed-domains`. Observed with `node tmp/1376-challenge3-2/probe.mjs`: the pause's whole question exits 7, the workflow's own command exits 0 and writes the row, also with "add api.example.com to the network allowlist" as the reason. In a build the same plain wording ("the network allowlist", "the allowed domains") exits 0 for a `Fix now` and for a plan review, and only the spelling `allowed-domains` exits 7. `debug-summary.mjs` shows the owner afterwards reads only the file name in a `CONCERNS` line. `guard.mjs` shows the installed Claude hook deny a call that carries a secret before a host is on the list and raise no objection after. It lets something through. Worse than the accepted limit, which assumes that the question can mention `allowed-domains`: the debug command's question never does, so only a manager who happens to write that word in `--reason` is refused · **Prior:** C2-6
  - **DONE WHEN:** the debug command passes the change as the pause words it, together with the file, so that an approval of a new host exits 7 there; a question that calls it the network allowlist or the allowed domains goes to the owner as `allowed-domains` does; and a question on `.agents/context.md` about anything else is still the manager's. The command's text is also pinned at `ask-point-authority.test.ts:151`, which changes with it
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` `debug records the manager's approval with the change, not only the file` fails on `--question='Q1 — Sensitive file: {file}'`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a question that calls it the network allowlist stays with the owner` fails on `whoMayAnswer` returning `manager`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A manager approves a new host in the list that bkit ships, and every install then lets the shell guard send a secret there
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1420` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/shared/egress.ts` is the other source of `.bkit/allowlist.json` (`install/cloud-env.ts:787`), and no pattern knows it. Observed with `probe.mjs`: a build `Fix now`, a plan review `Accept` and `decisions record` that name it all exit 0. Observed with `guard.mjs`: `skills.sh`, which only `egress.ts` declares, is refused without its row in the allowlist and allowed with it. It lets something through. Rated `LOW` because the file exists only in this repository, last changed on 29 October, and is engine code that a build may edit without a question. Same kind as the missing names in the deferral `1376-owner-only-path-list-missing-names-and-slow-lines`, which does not list it
  - **DONE WHEN:** a manager answer that names `.bkit/core/engine/shared/egress.ts` goes to the owner, or the deferral row lists the file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an edit of the shipped host list stays with the owner` fails on `whoMayAnswer` returning `manager`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A manager answers a question that names one of six hook tests without its full folder, and a "must be blocked" case removed from that test is not noticed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:467` · **Goal:** in · **Confidence:** proven · **Evidence:** the gap the round 3 brief notes as undecided. Observed with `node tmp/1376-challenge3-2/names.mjs`: with one assertion removed, `codex-hook-commands.integration.test.ts` and `audits/hooks/codex-hook-commands.integration.test.ts` exit 0 and the summary has no guard line, and the full path exits 7; the same for the `antigravity`, `claude` and `readguard-parity` tests. `guardrails-tiers.test.ts` alone exits 7. It lets something through. Rated `LOW` because the comparison still starts when the question also names a guard, so this path loses a test case and not a block, and because the workflow titles a `Sensitive files` question with the file's path. It is not only theory: of 396 past decision files, the two questions that name one of the six tests both use the short name (`1290-guard-hooks-refused/build-decision-1-2.md`, Q4 and Q6), each to add a case · **Prior:** C2-7
  - **DONE WHEN:** a question that names a test file of the hook folder by its file name alone, or by the end of its path, starts the comparison, an answer after only added lines is still accepted, and a test file outside that folder does not start it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names a hook test without its folder` fails on exit 0 with a line removed

<!-- bkit:task 4 end -->
