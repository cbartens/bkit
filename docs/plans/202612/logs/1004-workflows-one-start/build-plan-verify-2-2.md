Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 7, 8, 9, 10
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

- `build-plan-verify-2-1.md`: CONCERNS with four gaps, in tasks 6, 8, 9 and 10. TASK 7 was satisfied.
- `build-plan-gaps-remediate-2-1-log.md`: all four reported fixed, in commit `606476360`.

## Notes

- **Judged:** the group diff at `606476360`, by reading the code and by running the built `dist/cli.js` in throwaway repos with a stand-in `gh`. The same calls were run on the `dist/` of `d7b6ea98d` and `e810a2456` for comparison.
- **The four gaps of attempt 1:**
  - TASK 6: the reported case is closed. With `fix/ENG-101 fix/other` answered `B`, the run no longer takes ENG-101. The same change broke answer `A`, which is the gap below.
  - TASK 8: closed. `C) feat/101-three`, `C: feat/101-three` and, in debug, `A) feat/101-three` pick the named branch.
  - TASK 9: closed. On Linear, `ENG-999` and then `#1004` gets the question again with no issue saved, and a valid key after that is read.
  - TASK 10: closed. On GitHub, `#999` and then `not #101 but #102` gets the question again, and `B` after that starts on #102.
- **The two added points:**
  - An option letter in bold works for branch and issue questions, Stop included.
  - A refused branch answer is dropped, and the corrected answer starts the run, when the refusal comes in the same call that read the answer. Checked for ship and debug.
- **No gap, worth fixing with the one below:** a refused branch answer stays saved when an exit 80 comes between the answer and the refusal, which is the normal path on Linear without an API key.
  - Seen with `/bkit-ship ENG-101 feat/eng-101-a feat/eng-102-b`: `B` exits 80, the re-run exits 3 because the branch belongs to ENG-102, and a corrected `A` exits 3 on the same branch.
  - Nothing wrong is shipped, and the `DONE WHEN` of TASK 8 covers only branches that do not exist. The new sentence in `.bkit/core/.bkit/workflows.md`, that a new reply replaces an answer the start refused, is not true there.
- **No gap, for information:** `A) feat/101-two`, where A is `feat/101-one`, follows the letter and ships `feat/101-one`. `_B_` is read as a missing branch, exits 3, and can be corrected.
- **Planned tests:** all 11 exist and pass. The fix only added tests (7) and removed no line of the test file.
- **Test-first audit (`build-tests-green-2-2.md`):** enforced, PASS, 0 gaps, 0 unproven.
- **Decision records:** `build-decision-1-1.md` to `build-decision-1-3.md` belong to group 1. None accepts a gap of this group.
- **Word limits:** the group does not change `bkit-text-ceiling.json`.
- **Group 3:** tasks 11 and 12 were not judged.
- **Tests run, all green:** `workflows.test.ts` with `worktrees.test.ts` 434 passed; `workflows-close.test.ts`, `workflows.integration.test.ts` and `fids.test.ts` 369 passed; `conventions.test.ts` with `cli-doc.test.ts` 24 passed.
- **Not run:** the full suite, the group gate, `pnpm build`, the typecheck, `worktrees.integration.test.ts`, and a full comparison of `dist/` with the source. The `dist/` build did show the new behaviour in the probes.

## Identified Gaps Log

TASK 6: `.bkit/core/engine/commands/workflow/workflows.ts` `featureText` (line 678) — since the fix in `606476360`, the picked branch is left out of the text the issue and feature id are read from unless it starts with `feat/`; the prompt's words for it are dropped and nothing replaces them. With Linear, branches `fix/ENG-101` and `fix/other`, and feature `eng-101-export` logged, `/bkit-ship fix/ENG-101 fix/other` answered `A` returns `go` with `shipBranch` fix/ENG-101 but an empty `issueId` and `fid` dev-ship, while `/bkit-ship fix/ENG-101` gives ENG-101 and eng-101-export. Before the fix, answer `A` gave ENG-101. Same in debug and on Jira. `DONE WHEN` asks that the answer replaces the branch names, and that the run, labels and comment belong to the picked branch's feature — Fixable: true
