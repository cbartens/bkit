Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Claude's settings let through a `-f` force push whose redirect is written `1>` or without a space (`git push origin dev -f 1> push.log`, `git push origin dev -f>push.log`), and neither the plan nor the ledger names these two forms
      **Severity:** LOW · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/install/shell-permissions.ts:289` · **Goal:** in · **Confidence:** likely · **Evidence:** probe of the 99 generated Claude rows, which equal the live ones in `.claude/settings.json`, against the whole command text: the old row `git push * -f*` matched both forms, and no row matches them now. The rows at lines 289-290 need a space, then `2>` or `>`, right after `-f`. bkit's guard classifier still calls both a `force-push` hard deny, so the gap opens only where the hook is missing or has crashed. Not run in Claude Code, which may cut the redirect off before it matches. The plan's `Still open in Claude's settings` and the open row `claude-deny-misses-short-flag-force-push-before-amp-redirect-or-later-pipe` in `docs/failures.jsonl` name only `&>` and a later `2>&1 | tail`
  - **DONE WHEN:** the owner has chosen, together with the open `&>` row: either (A) more Claude rows, or (B) the gap is accepted, and that failure row and the plan's `Still open` line name `1>` and `-f>` too. No agent can settle it: "Q150 B" covers its three rows and nothing else. For choice A, `git push * -f 1>*`, `git push * -f>*` and `git push * -f &>*` match neither ordinary push in `Success Criteria` (probed)
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/index.integration.test.ts` `Claude's deny rows refuse a short-flag force push before every spelling of an output redirect` fails on no row matching the whole text `git push origin dev -f 1> push.log` or `git push origin dev -f>push.log` (choice A only)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** After removing the four old deny rows, `bkit upgrade` tells the person how "to keep a removed grant" in `.claude/settings.local.json`, and following that puts the refusal of ordinary pushes back
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:920` · **Goal:** out · **Confidence:** proven · **Evidence:** run again in this round: `writeTier2JsonContained` from `dist/`, on a scratch `.claude/settings.json` with two of the old rows, printed `[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.` The filter at lines 920-922 still counts a removed `permissions.deny` row as a grant. Already deferred as `1399-force-push-patterns-challenge-low-bkit-core-engine-install-write-ts-920-ff19b4ef` · **Prior:** C1-3
  - **DONE WHEN:** the advice line counts only entries removed from `permissions.allow`. A removed `permissions.deny` or `permissions.ask` row still gets its own `removed …` line and no advice to add it back. The existing advice tests for Linear grants pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `a retired deny row prints no advice to keep a removed grant` fails on the advice line being printed for `Bash(git push * +*)`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** If the four trial lines in the pre-push hook land, a later code push of a branch with this name runs `bkit:gate:min` and skips type checks, lint and most tests
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.husky/pre-push:521` · **Goal:** out · **Confidence:** likely · **Evidence:** the four lines are still at `.husky/pre-push:521-524`, and a comparison with the merge base `21aba59bb` shows them as the file's only change. The hook was read, not run, in this round. C1-5 is about the same four lines. Both are already deferred, as `1399-force-push-patterns-challenge-low-husky-pre-push-521-f361e901` and `1399-force-push-patterns-challenge-low-husky-pre-push-521-cac7e2bd` · **Prior:** C1-4
  - **DONE WHEN:** under the decision `1147-cloud-branches-push-with-short-checks`, the four lines are gone from `.husky/pre-push` before the code reaches `dev`, and the full gate has run on the result. The manager removes them, so this build does not edit the file. The subject of the last commit pushed does not start with `Revert "`, because the hook then skips the unit and integration tests
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts` `.husky/pre-push: a code push of feat/1399-force-push-patterns runs the full gate` fails on the hook choosing `bkit:gate:min` for that branch

<!-- bkit:task 3 end -->
