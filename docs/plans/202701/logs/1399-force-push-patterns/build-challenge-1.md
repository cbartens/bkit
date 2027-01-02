Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** On Grok Build (the Cursor CLI), a force push with a Git option before `push`, such as `git -C ../x push upstream +dev`, is no longer refused by any bkit rule or hook
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:299` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/providers.md:350` says that on Grok Build no bkit hook sees a `Shell` call and that only the `deny` rows of `.cursor/cli.json` and `.claude/settings.json` hold. Cursor's rows let every `git -C` / `git -c` push through, a gap that `.bkit/core/engine/install/shell-permissions.test.ts:327` declares, so Claude's `git -* push* …` rows were the only bkit layer there. Probed with the repo's own matchers: `git -C ../x push origin feat/x +dev`, `git -C ../x push upstream +dev`, `git -C ../x push -u -f origin dev`, `git -C ../x push origin dev -f --tags` and `git -C ../x push origin dev -f 2>&1 | tail -5` were refused by the old Claude rows and now pass both files. Not run on Grok Build itself. The plan says the hook still refuses these forms, and the approved proposal (`build-input-1.md:544`) says Grok Build also reads the Cursor rows; neither covers a Git option before `push`. What is left is Grok's own Auto-review classifier, and `.bkit/providers.md:738` tells Cursor CLI users to pass `--force`
  - **DONE WHEN:** the owner has chosen, and the choice is a row in `docs/decisions.jsonl`: either (A) rows that refuse these forms on Grok Build again, in Claude's or Cursor's list, or (B) the gap is accepted and the Grok Build bullet at `.bkit/core/.bkit/providers.md:325` names it. No agent can settle it: "Q27 A" covers the seven listed rows and nothing else, the plan keeps Cursor's rows unchanged, and the owner was told that the hook or the Cursor rows still cover what is given up
  - **TEST FIRST:**
    - `.bkit/core/engine/install/shell-permissions.test.ts` `a force push after a git option is refused by the deny rows Grok Build loads` fails on `git -C ../x push upstream +dev` and `git -C ../x push origin dev -f --tags` being allowed by both Claude's and Cursor's rows (choice A only)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Claude's settings let through a `-f` force push when its output goes to `tail` or a file (`git push origin dev -f 2>&1 | tail -5`) or when another flag stands before `-f` (`git push -u -f origin dev`), which is wider than the three forms the owner accepted
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:286` · **Goal:** in · **Confidence:** proven · **Evidence:** probe of the old and new rows with the matching that `index.integration.test.ts:1211` uses, on the whole command text (not run in Claude Code itself). Refused before, allowed now: `git push origin dev -f 2>&1 | tail -5`, `git push origin dev -f > push.log`, `git push -u -f origin dev`, `git push --tags -f origin dev`, `git push upstream -f dev`, `git push origin -fu dev`, `git push origin dev -fu`. `git push * -f` needs `-f` to be the last text, and by the plan's own account a redirect or `tail` makes Claude Code check the whole text. The plan's `Breaking Changes` and the accepted question name only `feat/x +dev`, `upstream +dev` and `dev -f --tags`. The must-block tests miss it because no row in `SHELL_GATES` has a redirect, a pipe or a flag before `-f`. The hook refuses all seven (`deny/hard` in the same probe), so the gap opens where the hook is missing or has crashed, which is what `.bkit/providers.md:610` says these rows are for
  - **DONE WHEN:** the owner has chosen, and the choice is a row in `docs/decisions.jsonl`: either (A) more rows for these forms, or (B) the wider gap is accepted, and the plan's `Edge Cases` and `Breaking Changes` and the `Shell / destructive` row of `.bkit/core/.bkit/providers.md` name the redirect, the pipe, a flag before `-f`, and `-fu` after `origin`. No agent can settle it: the plan's `Limit of the approval` stops the build for any row beyond the seven. For choice A, a row for `-f` in every position would again refuse `git push origin feat/x; rm -f nothing.txt`, but `git push * -f 2>*`, `git push * -f >*` and `git push -u -f *` match neither command in `Success Criteria` (probed)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows refuse a short-flag force push whose output goes to tail or a file` fails on no row matching the whole text `git push origin dev -f 2>&1 | tail -5` (choice A only)
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows refuse a short-flag force push with another flag before -f` fails on no row matching `git push -u -f origin dev` (choice A only)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** After removing the four old deny rows, `bkit upgrade` tells the person how "to keep a removed grant" in `.claude/settings.local.json`, and following that puts the refusal of ordinary pushes back
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:920` · **Goal:** out · **Confidence:** proven · **Evidence:** `writeTier2JsonContained` from `dist/`, run on a scratch `.claude/settings.json` with the four old rows, printed `[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.` `reportRetiredSettingsEntries` counts every retired `.claude/settings.json` list entry as a grant, `permissions.deny` included. The filter is older than this diff, but the four new rows make the line print in every project that upgrades from `v5.2.3`-`v6.4.0`. bkit never removes rows from `settings.local.json`, so a row copied there stays
  - **DONE WHEN:** the advice line counts only entries removed from `permissions.allow`. A removed `permissions.deny` or `permissions.ask` row still gets its own `removed …` line and no advice to add it back. The existing advice tests for Linear grants pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `a retired deny row prints no advice to keep a removed grant` fails on the advice line being printed for `Bash(git push * +*)`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** If the four trial lines in the pre-push hook land, a later code push of a branch with this name runs `bkit:gate:min` and skips type checks, lint and most tests
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** proven · **Evidence:** the repo's hook, run in a scratch repository with stub `pnpm` and `gh` and one code commit, chose `--gate=bkit:gate:min` for `feat/1399-force-push-patterns` and `--gate=bkit:gate:static-unit-integration` for `feat/other`. No plan task names the file, and no test or gate fails while the lines are there: `dogfood-templates.test.ts:307` leaves that whole part of the hook out of its comparison. A push to `dev` still runs the full gate
  - **DONE WHEN:** under the decision `1147-cloud-branches-push-with-short-checks`, the four lines of commit `e15d02027` are gone from `.husky/pre-push` before the code reaches `dev`, and the full gate has run on the result. The manager removes them (`build-input-1.md:33`), so this build does not edit the file. The subject of the last commit pushed does not start with `Revert "`, because `.husky/pre-push:201` then skips the unit and integration tests
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `.husky/pre-push: a code push of feat/1399-force-push-patterns runs the full gate` fails on the hook choosing `bkit:gate:min` for that branch

<!-- bkit:task 4 end -->
