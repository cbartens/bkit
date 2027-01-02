Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 13, 14, 17, 18
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-4-1.md`: `CONCERNS`, 4 gaps, closed before attempt 2.
- `build-plan-verify-4-2.md`: `CONCERNS`, 1 gap (`SWITCH_TO` too narrow). The directed fix replaced that rule, and the prompts its gap line quotes now ask the branch question.

## Notes

Tasks 13, 14, 17 and 18 are satisfied. Task 16 has one gap: without an issue, the branch question does not offer the feature branch of the checkout.

- **Evidence:** 716 prompt runs with `--post` on three builds (`dist/` at 9e9f5cc7d, at 6226fd27c before the directed fix, and now), in scratch repos for GitHub, Linear and no tracker. The 403 prompts of the earlier comparison are among them. `workflows.test.ts` and `fids.test.ts` pass (648 tests).
- **Checks that exit 0:** `scripts/gate/bkit-check-dist.mjs --ref=HEAD` and `tools/instructions.ts` (report only). `bkit:text:ceiling check` printed `ok`.
- **Rule 1:** holds in every prompt tried. A name after `to`, `into` or `onto` is never shipped without a question, unless `branch={name}` names it too.
- **Rule 2:** every prompt with the whole word `switch`, `change` or `set` before such a name asks, in any case, wrapped, over two lines, with `origin/`, and with and without a `/`. With an issue the question offers the named branch and the feature branch. The gap is the case without an issue.
- **Rule 3:** holds. `ship the CSV change to dev`, `switch to dev` and `set the base to main` ship the feature branch without a question.
- **Against the build before the fix:** 71 of the 403 prompts differ. 69 now ask. `switch to dev` and `set the branch to dev` now ship the feature branch instead of stopping.
- **No gap, but worth knowing:**
  - `#101 switch to branch claude/fix-login` ships that branch without a question, as on both older builds, because `branch` stands between `to` and the name.
  - `switching to X`, `ship the change-set to X` and `switch/change to X` ship the feature branch, because the rule needs the whole word.
  - `#101 ship the change to feat/102-import`, answered with `A`, exits 3, because the branch belongs to another issue. 9e9f5cc7d did the same without the question.
- **Changed planned test:** the last case of `workflows start asks about a branch word after switch, change or set` follows the owner's answer Q132 A. `build-tests-red-4-2.md` shows it failing first. Not loosened.
- **Extra tests changed:** 15 rows that expected a silent choice now expect the question, as `build-directed-fix-4-3.md` lists. The red run of these rows and of the two new tests is stated there; it was not replayed.
- **Test-first audit:** enforced, 0 gaps, 0 unproven, all 10 planned tests red and then green. No `Taken over`, `Updated tests` or `Already landed` section.
- **Removed code:** `SWITCH_TO`, `NOUN_MARK`, `CLAUSE_BREAK` and `endsInSwitchTo` are gone from the source and `dist/`.
- **Accepted forms:** the `LOW` deferral `ship-start-drops-or-repeats-on-rare-branch-word-forms` names them.
- **Decision records:** 1-4 is the owner's `Fix now` for Task 16. No record was used to accept a gap.
- **Not run:** the gates, `pnpm build`, lint and type checks. Linear prompts with an issue and Jira were not tried.

## Identified Gaps Log

TASK 16: `.bkit/core/engine/commands/workflow/workflows.ts` `offered` in `startFromPrompt` — without an issue, the branch question leaves out the feature branch even when the checkout is on it, because `offered` lists only `feat/{issue}-` branches and is empty when `issue` is empty. In a repo with no tracker, from a checkout on `feat/101-export-csv-report`, `/bkit-ship ship the CSV change to staging` offers only `staging` and `Name another branch`; `release/2.0` and `switch to hotfix-login` do the same, and so does a Linear repo whose checkout names no issue. Before the directed fix the first two shipped the feature branch, and a plain `/bkit-ship` still does. No branch is shipped silently, and replying with the feature branch's name works, but answer `A` ships the merge target. DONE WHEN: ship asks the branch question "and offers the named branch and the feature branch, with and without a `/` and with and without an issue". The case from `dev` without an issue has no feature branch, so the planned test's `switch to hotfix-login` must keep its result. No test covers a feature checkout without an issue — Fixable: true
