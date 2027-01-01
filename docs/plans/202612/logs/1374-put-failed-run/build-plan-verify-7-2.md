Verdict: PASS
Failures: 0
Fixable: false
Tasks: 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-7-1.md`: `CONCERNS`, 1 gap. The direct Git call of `isBkitOwnRepo` in `package-roots.ts` still took a folder inside the checkout for a repository of its own.
- `build-plan-gaps-remediate-7-1-log.md`: reports that gap as fixed. This check confirms the fix (commit `1d4667174`).

## Notes

- **Result:** TASK 17 meets the `DONE WHEN` of the current plan.
- **Subject:** the two commands that the caller named, not the merged range. `build-diff-7-2.md` is `partial diff coverage` and also holds the merge of `dev`, so no verdict here rests on it.
- **After the merge:** every non-blank line that the group added to its source, test and `dist/` files is still in the current files. Only `branches.test.ts`, `ledgers.ts`, `worktrees.ts` and the built copies of the last two differ from the group's end, through the merge. The merge added no direct Git call to `branches.ts`, `ledgers.ts` or `worktrees.ts`.
- **Earlier gap closed:** `isBkitOwnRepo` passes its environment through `gitReadEnv`, in the source and in `dist/`.
- **Probe by this check (Git 2.56, built helpers in `dist/`, throwaway repository):**
  - Plain Git accepted the planted folder as a repository (exit 0). `runGit` refused it, and `isBkitOwnRepo` returned `false` for it.
  - `isBkitOwnRepo` still returned `true` for the package root and for its linked worktree.
  - `gitReadEnv` kept two existing `GIT_CONFIG_*` entries and added its own as the third.
  - `gitCallEnv` left `commit`, `push`, `worktree`, `update-ref` and `cherry-pick` unchanged, also behind `-c`, `-C` and `--literal-pathspecs`.
- **Line limit:** 65 added lines in the engine sources without tests (62 and 3), counted with `git diff --numstat`. The limit in the current plan is 65, so no line is left.
- **Where the limit comes from:** the brief still holds the older text, "never above 60 (owner, Q86 A, 31 December 2026)". Commit `6fa198978`, which holds the code, also changed the plan to 65 and names the manager as the source. The step log says the same. No other record of that raise was found in this run's `status.jsonl` or in `docs/decisions.jsonl`. This check judged against the current plan.
- **Left-out direct calls:** the six that `DONE WHEN` names are unchanged. The others match the reasons in the step log: the direct calls in `branches.ts` run in the folder from `topLevel`, on temporary files, or call `gh`.
- **`gitEnv`:** unchanged.
- **Existing assertions:** none changed. The test files lose only import lines and the signature and `cwd` line of the `run` helper in `repo.test.ts`.
- **New import:** `package-roots.ts` is the first file in `shared/` that imports from `ledgers/`. It makes no import cycle, its header comment names the import, and no rule against it was found.
- **Tests run by this check:**
  - `package-roots.test.ts`, `repo.test.ts` and `telemetry.test.ts` in full: 400 passed.
  - `branches.test.ts` and `steps.test.ts`, filtered to the three planned tests: 3 passed, 597 skipped by the filter.
  - The rest of those two files and the group gate were not run here.
- **Capability register:** `pnpm bkit:graph:check` exits 0. `docs/capabilities.md` matches a rebuild at `1d4667174`.
- **`dist/`:** read, not rebuilt, because this check runs no build.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, 0 gaps, 0 unproven. The test that the fix added to `package-roots.test.ts` is not a planned test, so the audit does not list it. The fix log says that it failed without the change; this check did not repeat that run.
- **Already landed:** three guards were green before the change, and the tests step accepted each because `gitEnv` adds no Git setting:
  - `a step's base is found in a linked worktree and in a submodule's checkout`
  - `repo info keeps the Git settings that the environment already holds`
  - `a commit hook does not see the settings of bkit's own Git calls`
- **Text ceiling:** neither of the two commands shows a change to `bkit-text-ceiling.json`. Its change since `d3abed965` came with the merge.
- **Decision record:** `build-decision-1-1.md` was read. It covers nothing in this group.
- **Missing input:** `build-plan-current.md` does not exist.

## Identified Gaps Log

None

