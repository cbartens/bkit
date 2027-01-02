Verdict: PASS
Failures: 0
Fixable: false
Tasks: 13, 14, 16, 17, 18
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
- `build-plan-verify-4-2.md`: `CONCERNS`, 1 gap (`SWITCH_TO` too narrow), replaced by the directed fix.
- `build-plan-verify-4-3.md`: `CONCERNS`, 1 gap (no feature branch offered without an issue), closed by 71848cfd8.

## Notes

Tasks 13, 14, 16, 17 and 18 are satisfied. The gap of attempt 3 is closed, and no new gap was found.

- **Evidence:** 79 prompt runs with `--post` on two builds (`dist/` before the fix, at e2621ed03, and now), in scratch repos for GitHub, Linear and no tracker. `workflows.test.ts` (436 tests) and `fids.test.ts` (214 tests) pass. `scripts/gate/bkit-check-dist.mjs --ref=HEAD` exits 0.
- **The fix:** without an issue, from a checkout on a `feat/` branch, the question now offers the named branch first and the checkout's branch second. This holds for `staging`, `release/2.0`, `hotfix-login` and `claude/fix-login` with each of the three trackers, and for a feature branch that exists only locally. Answer `B` ships the feature branch, and answer `A` ships the named one.
- **Nothing added where the rule says so:** from `dev`, and from a checkout on `claude/a` or `hotfix-login`, the question is unchanged. The planned case `switch to hotfix-login` keeps its result. A named branch that is the checkout's own branch is listed once.
- **Side effect, no gap:** every other unsure branch question without an issue also lists the checkout's feature branch now, for example for `not claude/fix-login` and `please look at the docs first`. With an issue the question already did this.
- **Unchanged by the fix:** all 23 sampled prompts that name an issue or start from a checkout on issue 101 with GitHub, the `dev` and `main` targets, `branch={name}` alone and `debug` give the same result on both builds. `switch to hotfix-login branch=claude/a` names two branches and asked before too; its question now also lists the checkout's feature branch.
- **New tests:** the two `workflows start offers the checkout's feature branch` rows cover a name after `to` and one after `switch`, with no tracker. The build before the fix offers only the named branch for both prompts, so they fail without the code. The commit only adds lines to the test file.
- **Changed planned test:** the last case of `workflows start asks about a branch word after switch, change or set` follows the owner's answer Q132 A. Not loosened.
- **Test-first audit:** enforced, 0 gaps, 0 unproven, all 10 planned tests red and then green. No `Taken over`, `Updated tests` or `Already landed` section.
- **Accepted forms:** the `LOW` deferral `ship-start-drops-or-repeats-on-rare-branch-word-forms` names them.
- **Decision records:** 1-4 is the owner's `Fix now` for Task 16. No record was used to accept a gap.
- **Outside this group, not a gap:** `/bkit-ship #102` from a checkout on `feat/101-export-csv-report`, when no branch has the feature id of #102, returns `go` and ships `feat/101-export-csv-report` under issue 102. The build at 9e9f5cc7d does the same, and the prompt names no branch. A text search found no ledger row for it, and none was added here.
- **Not run:** the gates, `pnpm build`, lint, type checks and `workflow-shape.test.ts`. Linear prompts with an issue and Jira were not tried. The 716 runs of attempt 3 were not repeated, as ordered.

## Identified Gaps Log

None

