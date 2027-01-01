Verdict: CONCERNS
Failures: 4
Fixable: true
Tasks: 7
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

None

## Notes

- **Judged:** the group diff at `d7b6ea98d`, by reading the code and by running the built `dist/cli.js` in throwaway repos with a stand-in `gh`.
- **Planned tests:** all 11 exist and pass, and the code step changed no test file. The four gaps are cases that the `DONE WHEN` fields cover and the planned tests do not.
- **Gaps of TASK 9 and TASK 10:** they share one root cause. When a correction picks nothing, `start` keeps the unread issue and reads it again. Nothing wrong is written and no lock is left. In the normal case, with the question still pending, both tasks work.
- **TASK 7:** satisfied. With the feature's worktree on `feat/101-export`, a ship that names `claude/fix-export` in the prompt or in an answer exits 3, names both branches and leaves no lock. A ship or debug that names no branch still resumes that worktree.
- **Checked for breakage, none found:**
  - A prompt that names a feature, for plan by its logged name, and for design, plan, build and debug by `feat/101-export`.
  - Debug with an unchanged prompt, called twice.
  - An issue-less repeat start, with and without the answer file, under `tracker = none`. It keeps its name and lock.
  - An exit 80 re-run with the same, now stale, answer file. It goes on with the saved issue.
  - `worktrees setup --branch`: `start` passes it only for ship and debug, and the verb refuses it for the others.
- **No gap, worth knowing:**
  - `/bkit-ship #101 feat/101-export feat/102-import` answered `B` exits 3, because the prompt names #101 and the picked branch belongs to #102. That is safe, but the answer is a real branch and stays saved, so a corrected `A` in the same session exits 3 too. The same happens after the TASK 7 refusal of an answered branch.
  - A letter in Markdown bold (`**B**`) is read as a missing branch and exits 3 in ship. `B, please` gets the question again. The plan names neither form.
  - `/bkit-debug branch=feat/nope` answered with a branch outside `feat/` starts an issue-less run called `dev-debug`, without the branch's name in it.
- **Group 3:** a ship branch without a slash in the prompt (TASK 11) and the stricter reading of issue answers (TASK 12) were not judged.
- **Test-first audit (`build-tests-green-2-1.md`):** enforced, PASS, 0 gaps, 0 unproven.
- **Decision records:** `build-decision-1-1.md` to `build-decision-1-3.md` belong to group 1. None accepts a gap of this group.
- **Ledger points of the landing review:** committed in `e810a2456`, as the caller states. Not re-read.
- **Tests run, all exit green:** `workflows.test.ts` 288 passed, `worktrees.test.ts` 139, `workflows-close.test.ts` with `worktrees.integration.test.ts` 251 (3 skipped), `workflows.integration.test.ts` 25, `fids.test.ts` with `conventions.test.ts` 231.
- **Not run:** the full suite, the group gate, `pnpm build`, the typecheck and the check that `dist/` matches the source.

## Identified Gaps Log

TASK 6: `.bkit/core/engine/commands/workflow/workflows.ts` `featureText` (line 674) — an answered branch replaces only the prompt words with `branch=` or `feat/`; other branch names stay in the text the issue is read from. With Linear, branches `fix/ENG-101` and `fix/other`, `/bkit-ship fix/ENG-101 fix/other` answered `B` returns `go` with `shipBranch` fix/other under `issueId` ENG-101 and `fid` eng-101-title, so the picked branch ships under the issue of the branch that was not picked. `DONE WHEN` asks that the answer replaces every branch name of the prompt — Fixable: true
TASK 8: `.bkit/core/engine/commands/workflow/workflows.ts` `readAnswer` (line 666) — a reply that gives the letter of "Name another branch" together with an existing name picks nothing: `C) feat/101-three` and `C: feat/101-three` in ship, and `A) feat/101-real` in debug, get the same question again, while `C feat/101-three` works. `DONE WHEN` asks that a reply containing one existing branch name picks that branch — Fixable: true
TASK 9: `.bkit/core/engine/commands/workflow/workflows.ts` `startFromPrompt` (line 803) — after an answer that could not be read, a reply without a valid key does not bring the issue question back: on Linear, `ENG-999` (exit 80) and then `#1004` keeps issue `ENG-999` in `start-state.json` and exits 80 on it again. `DONE WHEN` asks that the question is asked again, and the new bullet in `.bkit/core/.bkit/workflows.md` says so too — Fixable: true
TASK 10: `.bkit/core/engine/commands/workflow/workflows.ts` `startFromPrompt` (line 803) — same root cause as the TASK 9 gap: on GitHub, `#999` (exit 80) and then `not #101 but #102` re-reads `#999` and exits 80, where `DONE WHEN` asks that a reply naming more than one issue gets the issue question again — Fixable: true
