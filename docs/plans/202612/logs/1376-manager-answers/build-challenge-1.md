Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A manager approves a guard fix, the fix drops a case from the installed Codex or Antigravity guard's own test, and the answer and the summary both let it through
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:489` · **Goal:** in · **Confidence:** proven · **Evidence:** `CASE_TEST` takes only `guardrails-*`, `gateguard-*` and `shell-permissions.test.ts`. `codex-hook-commands.integration.test.ts:130-186` and `antigravity-hook-commands.integration.test.ts:148` also hold cases that expect `deny` from the installed guard. With the whole case `a subagent's first cat .env is held after the parent's hold` removed in a scratch repo, `decisions record --by=manager` on `guardrails-retry.js` exited 0 and the summary read `CONCERNS` with no guard line. Commit `5ebd177f8` changed guard sources and that Codex test together
  - **DONE WHEN:** a changed or removed line in `antigravity-hook-commands`, `claude-hook-commands` or `codex-hook-commands.integration.test.ts` under `.bkit/core/engine/audits/hooks/` refuses a manager's answer on a guard file with exit 7 and makes the summary read `FAIL`, and no guard or must-block case is changed
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager refuses a guard fix when a line of a host's hook command test went` fails on the answer being accepted with the line removed
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `a guard fix gives FAIL when a line of a host's hook command test went` fails on the verdict reading CONCERNS instead of FAIL

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** In debug, the owner approves what a manager-approved guard fix changed, no command can record that answer, and every later debug and build run of the feature ends in `FAIL`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1809` · **Goal:** in · **Confidence:** proven · **Evidence:** the plan says that the owner decides after this `FAIL`. In a scratch repo the guard line stayed after an `owner-pause` and `owner-answer` pair, after `workflows start --workflow=debug` and after `workflows start --workflow=build`. `decisions record --by=owner` exits 2, and `status row --type=decision-answer` is refused. In round 1 a restart still ended it; since `earlierRows` (`workflows.ts:3496`) it lasts until the change is undone or lands by hand. An import line widened in `guardrails-tiers.test.ts`, with a case added, was enough. The limit in the plan's Assumptions covers an owner's answer that a restart moves away, not an answer that cannot be recorded. A hand-written `by: owner` row with the same question cleared it, so `earlierGuardFix` needs no change · **Prior:** C1-6
  - **DONE WHEN:** the owner's `Approve` in debug is recorded by an engine command as a `decision-answer` row with `by: owner` and the same question, that row ends the guard `FAIL` in the same run and in later debug and build runs, an `owner-answer` row with `by: manager` does not, and `earlierGuardFix` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `record --by=owner writes the owner's debug approval of a protected edit` fails on exit 2 with no row written
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `an owner's recorded debug approval of the same guard file ends the manager's guard FAIL in this run and the next` fails on the summary still naming the must-block case

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A build is started again, the owner approves the guard change, and the summary still reads `FAIL`, because the manager's question wrote the same file with a line range
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:475` · **Goal:** in · **Confidence:** proven · **Evidence:** `guardFilesIn` keeps a line range, square brackets and `**` as part of the name, although its comment promises the name without the line number. In a scratch repo the approval "Fix `.bkit/core/hooks/shell-lex.js:12-20`" was recorded as `guardFiles: [".bkit/core/hooks/shell-lex.js:12-20"]`; after `workflows start`, the owner's answer under the same title naming `.bkit/core/hooks/shell-lex.js` left the guard line in place. With `:12` instead of `:12-20` it cleared. 33 of the 61 past questions in this repo that name a guard file hold such a spelling, most of them `[file:line]`. Rated `LOW` because it errs on the safe side and needs a restart, the same title and two spellings
  - **DONE WHEN:** `guardFilesIn` returns `.bkit/core/hooks/shell-lex.js` for that path written with `:12`, `:12-20`, `[...:12]`, `**...**` or in backticks, glob and brace names stay as written, it is still empty only when `namesGuardFile` is false, and `earlierGuardFix` is unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager records a guard file without its line range or brackets` fails on `guardFiles` holding `.bkit/core/hooks/shell-lex.js:12-20`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** An ordinary gap in an app page such as `src/app/releases/page.tsx`, or one that only mentions a host settings file, stops an unattended run, because its `Fix now` goes to the owner
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:2050` · **Goal:** in · **Confidence:** proven · **Evidence:** the pattern is still tested on every item's title and text. `src/app/releases/page.tsx:12`, `src/release/notes.ts` and `src/lib/secrets/mask.ts` still match. Of this repo's 739 past questions, one ordinary `Fix now` moved from the manager to the owner since `d385ff183`: `719-cloud-variants-add/build-decision-2-1.md` Q1, "Correct the stale Codex install test", whose text mentions `.codex/config.toml` (Task 16's lines). Deferred as `low-severity` in `docs/deferrals.jsonl`. Rated `LOW` because it errs on the safe side · **Prior:** C1-5
  - **DONE WHEN:** an ordinary gap in a source file under `src/` whose folder is called `release`, `releases` or `secrets` goes to the manager for `Fix now`, and every path in the owner-only tests still goes to the owner
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an ordinary gap in an app source folder named releases stays with the manager` fails on the answer going to the owner

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** A manager answers a question that names an owner-only folder or the hook folder without its last slash, and the engine does not recognise it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:1471` · **Goal:** in · **Confidence:** proven · **Evidence:** `infra`, `terraform`, `k8s` and `.github` in inline code do not match `OWNER_ONLY_PROTECTED_PATH`, and `.bkit/core/hooks` and `.claude/hooks` without a slash do not match `GUARD_FILE` (`decisions.ts:453`); each matches with the slash. Deferred as `low-severity` in `docs/deferrals.jsonl`. Rated `LOW` because questions name files, and the authority table tells the manager to ask about any other file of these kinds · **Prior:** C1-11
  - **DONE WHEN:** a folder that is recognised with its last slash is also recognised without it when it stands as a path (in inline code, or as the file of a `Sensitive files` title), and plain prose such as "the infra team" still does not match
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an owner-only folder named without its last slash goes to the owner` fails on a `Fix now` for `infra` in inline code going to the manager
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `apply --by=manager compares the cases when the question names the hook folder without a slash` fails on the answer being recorded with a case removed

<!-- bkit:task 5 end -->

