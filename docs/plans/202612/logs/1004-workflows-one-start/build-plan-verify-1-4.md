Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

`Group 1`

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-1-1.md` (at `6ac72ccad`): `CONCERNS`, 19 gaps.
- `build-plan-verify-1-2.md` (at `bac4cfdcc`): `CONCERNS`, 7 gaps.
- `build-plan-verify-1-3.md` (at `98a0c8fea`): `CONCERNS`, 1 gap. It is closed now.

## Notes

The code is complete: a refused worktree setup now exits 3, and every test file I ran passes. Two documentation gaps remain in Task 5, which attempt 3 called complete. Neither needs a code change or a new choice.

- **The gap of attempt 3:** Closed. An error from the worktree setup or the rebase exits 3 with its message, and a ship of `dev` or `main` still gives `route: "stop"`. Two new tests cover the old codes 7 and 13. I read the code for other ways to reach 7, 13 or 2 with a wrong meaning and found none.
- **Where the two gaps come from:** The gap in `docs/observability.md` was there at attempts 1 to 3 and was missed. In `.bkit/core/.bkit/workflows.md`, "exit 7" became wrong with the fix `16ba8b388`, and the missing `prs-probe` was there before.

**Checks run at `16ba8b388`, each test file on its own through `bkit-test-powers.mjs`**

<!-- prettier-ignore -->
| Check | Result |
| --- | --- |
| `workflows.test.ts` | 262 of 262 pass |
| `workflows.integration.test.ts` | 25 of 25 pass |
| `workflow-lock-snippet.integration.test.ts` | 48 pass, 5 skipped |
| 43 other test files: those the tasks name, plus `locks`, `steps`, `summary`, `ledger-integrity` and `install/hosts` | all pass |
| `bkit-check-dist.mjs --ref=HEAD`, `pnpm bkit:text:ceiling check`, `instructions.ts`, `cli-doc.ts`, `pnpm bkit:graph:check`, `node dist/cli.js check`, `help`, `workflows start --help` | exit 0 |
| The searches in the `DONE WHEN` of Tasks 3 and 4 | as asked; `--lock-held` is left only in a test that proves it is refused |
| Condition lines in Step 1 | design 8, plan 8, build 10, debug 9, ship 10 (limit 10) |

- **Diff read:** The supplied diff says partial diff coverage. This attempt read the fix commit, the whole `start` code, Steps 1 and 2 of the five workflows and the doc changes. The line-by-line review of the other changed tests is kept from attempts 1 and 2. Since attempt 3 only `workflows.ts`, its test, its `dist/` file and two ledgers changed.
- **Start conditions record:** 20 or so of its corrected `workflows.ts` line references were sampled and point at the named code.
- **Decisions ledger:** The update of `test-suite-guard-reasons` is committed.
- **Unproven tests in the audit report (the owner answers them at the end of the build):** in `workflows.test.ts`, `workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none`, `workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid`, `workflows start releases the lock before the run opens and keeps it with its token after` and `workflows start resumes the open run and prints the step to continue at`; in `workflows.integration.test.ts`, `workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held`. On the old code each fails at the unknown flag `--prompt-file`, not at its later assertions.
- **`build-decision-1-1.md`:** It is the plan review and accepts no gap, so none was waived on it (assumed, not the owner's acceptance).
- **`bkit-text-ceiling.json`:** Only `workflows.ceiling` changed, from 59108 down to 55281. No `reason` changed.
- **Outside the plan's files, still out of date:** `docs/deployments.md` lines 670 and 679 name the `worktree-setup` commit. Attempt 3 also lists `.bkit/core/.bkit/README.md` line 26 and comments in `status-holes.ts`, `comply.ts` and `ship-invariants.test.ts`; I did not check those again.
- **Side effects of the checks:** `node dist/cli.js check` rewrote `.bkit/advisories.md`, and the graph check refreshed `docs/graphify-out/`. `git status` lists neither.

## Identified Gaps Log

2 gaps, both in documentation. The gap of attempt 3 is closed.

TASK 5: `docs/observability.md` § `[bkit-workflows]` prefix: the plan's `Documentation Updates` row for this file is only partly done. It asks for the unwired tracker notice and the failed part of a setup, and the paragraph on `bkit workflows start` names neither; a text search for "wired" and for "setup" finds no such line in the file. Add both to that paragraph: `Tracker not wired — proceeding without issue ID.`, and the reason of a start that exits 3 (worktree setup, rebase, runtime record or resume point). No test needed — Fixable: true
TASK 5: `.bkit/core/.bkit/workflows.md` (and its copy `.bkit/workflows.md`) does not match `workflows start` in two places. Line 232 says a design or plan branch that carries unpushed `dev` work is "refused at Step 1 (exit 7)", but since `16ba8b388` Step 1 exits 3 for every refused setup, as the plan asks; 7 is now only the code of `worktrees setup` itself. In § `bkit workflows start`, the bullet on exit 80 names `issue-fetch` and `blocked-by` and leaves out `prs-probe`, where debug looks up the PR through MCP and re-runs with `--open-pr={number}` or `--open-pr=none`. Correct both, then re-render the copy. No test needed — Fixable: true
