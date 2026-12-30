Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3

## Integration Gaps

0. How the three groups work together:

- **Group 1 and Group 2:** the hardened deletion, commit and restore code serves both `--fid` and `--all`. The keep list, the exit code 80 for an unreadable issue and the single commit of Group 1 still hold.
- **Group 2 and Group 3:** TASK 9 and TASK 10 need no code of their own. The issue reads end before `remove()` is called, and `uncommittedDeletions` runs for `--fid`, `--all` and `--dry-run` and only reports.
- **Contracts between modules:** `issueClosed` throws when a state cannot be read, and the verb turns that into a skipped feature and exit 80. `pruneFeature` commits nothing and checks no lock, as #1382 needs. `fidShipped` keeps its one earlier caller.
- **Docs and installed copies:** the sentences Group 1 wrote in `workflows.md` and `jsonl.md` still match the code after Group 2. The installed `cli.md`, `jsonl.md` and `workflows.md` differ from their sources only in the managed marker line.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md` (`PASS`, 0 gaps) covered Group 1 only, because Groups 2 and 3 did not exist yet.
- Group reports: `build-plan-verify-1-1.md` (`PASS`), `build-plan-verify-2-1.md` (`CONCERNS`, 4 gaps), `build-plan-verify-2-2.md` (`CONCERNS`, 1 gap), `build-plan-verify-2-3.md` (`PASS`) and `build-plan-verify-3-1.md` (`PASS`). The two `build-plan-gaps-remediate-2-*-log.md` files record all five gaps as fixed.

## Notes

- **Range judged:** `git diff 128dc4bcd...HEAD`, with `HEAD` at `6b5799747`. The supplied diff also holds earlier commits of the owner's local `dev`, which are not part of this feature.
- **Tests run here:** `plans.integration.test.ts`, `plans.test.ts`, `cli-doc.test.ts` and `instructions.test.ts`, with the `setpriv` prefix: 227 of 227 passed. All 24 `Derived Test Matrix` rows have their test. Both test-first audits supplied for Groups 2 and 3 have no gaps and no unproven tests.
- **Checks run here:** `bkit check`, `pnpm bkit:text:ceiling check` and `pnpm typecheck` pass. No word limit changed.
- **Real run of `dist/cli.js` on a throwaway repository with a stand-in `gh`,** holding seven features at once:
  - `--all --dry-run` changed nothing.
  - `--all` pruned the closed features and the shipped one without an issue in one commit of 7 deletions. It skipped the open, unreadable and unshipped ones with their reasons, and exited 80.
  - A leftover deletion was named and not committed, and another staged file stayed staged. The printed command brought the leftover back.
  - A second run made no commit.
  - The commands in `.bkit/jsonl.md` showed a pruned file's content again.
  - With the index lock held, `--fid` exited 1 and deleted nothing.
  - Neither `--all` nor `--fid`, and `--fid=../x`, each exit 2.
- **Not done here:** a by-hand comparison of `bkit fids find` before and after a prune. It needed `git checkout` in a throwaway clone, and the guard refused that once (`a branch switch in the main checkout`), so it was not repeated. The planned test `fids find, skills recommend and plans unreviewed answer the same after a prune` covers it and passes.
- **Taken from earlier reports, not repeated:**
  - The packed install of TASK 3 (`build-plan-tasks-1-log.md`). It ran before the Group 2 changes.
  - The identical `bkit stats` report (`build-plan-verify-holistic-1-1.md`), also from before Group 2.
  - The byte comparison of `dist/` with a fresh compile (`build-plan-verify-2-3.md`). `.bkit/core/` and `dist/` have not changed since that source commit, `ecbd0bba1`.
- **Not covered by a real service:** reading an issue from GitHub, Linear or Jira is tested only with stand-in replies. The recovery command was run on Linux only.
- **Protected edits:** `repo.ts`, `plans.ts`, `dist/`, `.bkit/version` and the installed copies match the list the owner accepted in `build-decision-1-1.md` (`PLAN_REVIEW`, Accept). The same record accepts that pruning the log folders `697` and `1234-owner-answer-hosts` removes them.
- **Open LOW items, none named by a task:** `docs/deferrals.jsonl` holds two for this feature: a feature whose files cannot be deleted ends `--all` early, and a mistyped `--fid` answers `files: 0`. `docs/failures.jsonl` holds three on the restore messages.
- **Known failure outside the plan:** two no-direnv cases of `husky-pre-push.integration.test.ts` exit 127 on this machine (`docs/failures.jsonl`). They were not run here.
- **Holistic gate:** its only report, `build-holistic-gate-1-1.md`, is from before Groups 2 and 3. The gate was not run here.

## Identified Gaps Log

None
