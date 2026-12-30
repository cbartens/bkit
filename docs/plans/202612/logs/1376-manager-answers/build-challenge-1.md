Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager approves a guard fix, the fix drops a "must be blocked" case, the summary reads `FAIL`, and starting the build again makes that `FAIL` disappear
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:864` · **Goal:** in · **Confidence:** proven · **Evidence:** `summaryVerb` passes only the rows since the last `workflow-started` (`workflows.ts:3409`), and `workflows start` moves the earlier decision files to `build-run-{n}/`. Run in a throwaway repo with the built `dist/`: run 1 printed `Manager-approved guard fix: a must-block case changed or went in tests/fixtures/guard-tiers/hard.json: git stash clear`; after `workflow-failed` and a new `workflow-started` the line was gone, with the case still missing. Breaks the Success Criterion on guard fixes
  - **DONE WHEN:** the build and debug summaries compare the "must be blocked" cases when any run in `status.jsonl` holds a manager approval of a guard file, not only the current run, unless a newer owner answer covers the same question
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows summary keeps the guard FAIL after the build is started again` fails on the second run's summary not naming the removed case

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A manager approves a change to `shell-lex.js`, the part of the guard that splits shell commands, and the answer is recorded although a "must be blocked" case is already gone
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:453` · **Goal:** in · **Confidence:** proven · **Evidence:** `shell-permissions.ts:154-159` builds the guard from `shell-lex.js` and three `guardrails-*.js` files, but `GUARD_FILE` names only the latter. In a throwaway repo with one case removed, `decisions apply --by=manager` refused `guardrails-cmd.js` (exit 7) and recorded `shell-lex.js`, `antigravity-hook.js`, `.claude/settings.json` and `.codex/rules/bkit.rules` (exit 0). The last two hold the hosts' own deny lists (`docs/security.md:22`). `summary.ts:876` uses the same pattern, so it stays silent too
  - **DONE WHEN:** `namesGuardFile` is true for every source the guard is built from (`shell-lex.js` and `antigravity-hook.js` included) and for the files that hold a host's deny list, and stays false for `src/hooks/useThing.ts`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names shell-lex.js or a host deny list` fails on the answer being recorded with a case removed

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** In a consumer's repo a manager approves a change to the consumer's own hook, `.claude/hooks/block-prod.cjs`, and the engine records it although there are no cases to compare
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:454` · **Goal:** in · **Confidence:** proven · **Evidence:** the hook-folder part of `GUARD_FILE` matches a bare folder, a glob or a brace, but no named file. In a throwaway repo without case files, `decisions apply --by=manager` on that hook exited 0 and wrote the answer. The plan's Edge Cases table says "The repo has no "must be blocked" cases to compare (a consumer's own hook)": the owner decides
  - **DONE WHEN:** a manager's `Fix now` on a named file in a host's hook or plugin folder is refused with exit 7 when the repo has no cases to compare, and nothing is written
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a consumer's own hook when there are no must-block cases` fails on the answer being recorded

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A manager approves a change to `config/prod.env`, `.aws/credentials` or `.travis.yml` by mistake, and the engine records it instead of sending it to the owner
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1423` · **Goal:** in · **Confidence:** proven · **Evidence:** `decisions apply --by=manager` exited 0 in a throwaway repo for `config/prod.env`, `.aws/credentials`, `.travis.yml`, `bitbucket-pipelines.yml` and `deploy.sh`, and 7 for `.github/workflows/ci.yml`. In debug, `decisions record --by=manager` recorded `config/prod.env` too. The pattern also misses `.buildkite/pipeline.yml`, `cloudbuild.yaml`, `config/master.key`, `certs/server.pem`, `id_rsa`, `service-account.json`, `bin/deploy`, `Procfile`, `render.yaml` and `Pulumi.yaml`. Before this build a miss mattered only with an owner's words attached; now a miss means the manager may approve. The plan's last task covers only the paths it lists
  - **DONE WHEN:** `whoMayAnswer` gives the owner every path named above for a `Fix now` and for a plan-review `Accept`, while `process.env`, `import.meta.env` and `docs/deployments.md` still do not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `the owner keeps named env files, key files and the other CI and deployment files` fails on `config/prod.env` going to the manager

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** An ordinary gap in an app page such as `src/app/releases/page.tsx` stops an unattended run, because its `Fix now` now goes to the owner
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:2025` · **Goal:** in · **Confidence:** proven · **Evidence:** `whoMayAnswer` tests the pattern on every item's title and text, not only on `Sensitive files` items. For the ordinary gap "Task 3 [src/app/releases/page.tsx:12]: the list is not sorted", and for the same gap in `src/release/notes.ts` or `src/lib/secrets/mask.ts`, it returns the owner; the old pattern matched none of them. Rated `LOW` because it errs on the safe side, and no ordinary item among the 739 in this repo's 413 past build decision files changes hands (items titled `Sensitive files` were not counted)
  - **DONE WHEN:** an ordinary gap in a source file under `src/` whose folder is called `release`, `releases` or `secrets` goes to the manager for `Fix now`, and every path in the two existing owner-only tests still goes to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an ordinary gap in an app source folder named releases stays with the manager` fails on the answer going to the owner

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** In debug, the owner approves the guard change that a manager's fix ended up making, and the summary still reads `FAIL` for the rest of the run
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/summary.ts:874` · **Goal:** in · **Confidence:** proven · **Evidence:** `bkit-debug.md` Step 6 records the owner's `Approve` only as an `owner-answer` row, which names no question, so nothing replaces the manager's `debug.sensitive-file` row. In a throwaway repo the `FAIL` line was the same before and after an `owner-pause` and `owner-answer` pair. The plan says that the owner decides after such a `FAIL`. Rated `LOW` because it errs on the safe side
  - **DONE WHEN:** an owner's approval in debug that is newer than the manager's approval of the same file ends the guard `FAIL`, and an `owner-answer` row that carries `by: manager` does not
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an owner's later debug approval of the same guard file ends the manager's guard FAIL` fails on the verdict staying `FAIL`

<!-- bkit:task 6 end -->
