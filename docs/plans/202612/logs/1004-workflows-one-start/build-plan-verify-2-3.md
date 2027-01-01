Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md`: CONCERNS with four gaps, in tasks 6, 8, 9 and 10. Fixed in `606476360`.
- `build-plan-verify-2-2.md`: CONCERNS with one gap, in TASK 6, and one noted point about a refused branch answer. Both reported fixed in `1e5b3063e`.

## Notes

- **Judged:** the group diff at `1e5b3063e`, by reading the code and by running the built `dist/cli.js` in throwaway repos with a stand-in `gh`.
- **The TASK 6 gap of attempt 2:** closed.
  - On Linear and Jira, for ship and debug, `fix/ENG-101 fix/other` answered `A` gives ENG-101 and the logged feature `eng-101-export`, the same as a prompt that names only `fix/ENG-101`.
  - Answer `B` gives an issue-less run, the same as a prompt that names only `fix/other`.
  - `ENG-101 fix/one fix/other` answered `B` keeps ENG-101.
- **The refused branch answer after an exit 80:** closed.
  - With `/bkit-ship ENG-101 feat/eng-101-a feat/eng-102-b`, `B` exits 80, the re-run exits 3 and drops the branch, and a corrected `A` starts the run. A mistyped name in between does not break that.
  - It also works when an issue question came first, and in debug when the exit 80 came from the pull request lookup. In the debug case the refusal released the lock.
- **Tasks 7 to 10:** still satisfied. Ship with a named branch was run from four places: `dev`, the feature's branch, the named branch and a linked worktree. It never returned `go` with another branch.
- **No gap, for information:**
  - After the run is open, a second `start` call in the same session whose worktree setup is refused now drops the saved branch. The next call asks the branch question again, although the run is open and its lock is held. Seen only after the worktree was switched to another branch by hand. Nothing wrong is shipped.
  - A corrected issue answer with the same text as the last reply is not read, because `start` cannot tell it from a re-run. Seen with `#999 #101 feat/101-one feat/101-two`: issue `A`, branch `B`, exit 80 on #999, then `B` for the issue exits 80 again. The reply `#101` works.
  - In debug, `ENG-101 branch=fix/gone` answered `fix/ENG-102` gets the issue question, because both keys are then named.
- **Planned tests:** all 11 exist and pass. The group removed no line of `workflows.test.ts`.
- **Test-first audit (`build-tests-green-2-3.md`):** enforced, PASS, 0 gaps, 0 unproven.
- **Decision records:** `build-decision-1-1.md` to `build-decision-1-3.md` belong to group 1. None accepts a gap of this group.
- **Word limits:** the group does not change `bkit-text-ceiling.json`.
- **Group 3:** tasks 11 and 12 were not judged.
- **Tests run, all green:** `workflows.test.ts` with `worktrees.test.ts` 440 passed; `workflows-close.test.ts`, `workflows.integration.test.ts` and `worktrees.integration.test.ts` 276 passed, 3 skipped; `fids.test.ts` with `branches.test.ts` 452; `conventions.test.ts` with `cli-doc.test.ts` 24; `summary.test.ts` 172.
- **Not run:** the full suite, the group gate, `pnpm build` and the typecheck. The `dist/` change of the last fix was compared with the source by reading only.
- **A probe that went wrong:** one probe used `workflows.worktrees: false`, which is not a setting, so bkit used its default and went on to the dependency install in a scratch repo under `tmp/`.
  - The call did not finish: it hit my 400-second limit, the kernel reported a process killed for lack of memory, and a repeat hit a 60-second limit. The cause was not looked into, and this group does not change the install code.
  - Afterwards `git status` and `node_modules` showed no change from it, and no process was left.

## Identified Gaps Log

None
