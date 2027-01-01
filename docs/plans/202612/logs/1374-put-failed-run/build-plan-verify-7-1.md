Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: none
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

None

## Notes

- **Result:** TASK 17 meets its `DONE WHEN` except for one direct Git call in `package-roots.ts`. That call starts no command, so the gap is a wrong answer about the folder, not a way to run a planted command.
- **Shared helpers:** `runGit`, `runTool` (when its command is Git) and both `gitRaw` helpers use `gitCallEnv`. The direct calls use `gitReadEnv`, a second new helper that the plan does not name and that `gitCallEnv` builds on.
- **Probe by this check:** the built helpers in `dist/` ran against a planted Git folder in a throwaway repository on Git 2.56. Plain Git ran the planted command. Through `runGit`, `gitRaw` of `ledgers.ts`, `runTool`, `resolveGitSha` and `resolveRepoSlug`, no read command and no `fetch` did. A linked worktree, a worktree of a bare repository and a call inside `.git` still worked.
- **Listed commands stay unprotected, as the plan says:** `runGit` with `commit` or `update-ref`, started in the planted folder itself, still ran the planted command, and `worktree list` still took the folder for a repository. The call sites of the listed commands that were read start from a top folder found by a protected lookup, or stop at a protected call that fails first.
- **Other left-out calls:** the reasons in the step log hold. The direct calls in `branches.ts` get their folder from `topLevel`, and `remoteHas`, `cleanupRead` and `hash-object` in `worktrees.ts` get theirs from `repoRoot` or a worktree path. The six calls that `DONE WHEN` names are unchanged, as the manager decided on 31 December 2026.
- **`gitEnv`:** unchanged.
- **Line limit:** 62 added lines in the engine sources without tests, counted with `git diff --numstat` from `d3abed965`. The limit is 65.
- **Existing assertions:** none changed. The three test files lose only import lines and the signature and `cwd` line of the `run` helper in `repo.test.ts`.
- **Tests run by this check:** `pnpm exec vitest run` on `branches.test.ts`, `repo.test.ts` and `steps.test.ts`, filtered to the five planned tests: 5 passed, 637 skipped by the filter. The rest of those files, `worktrees.integration.test.ts` and the group gate were not run here.
- **Test-first audit:** `Enforced: true`, `Verdict: PASS`, 0 gaps, 0 unproven.
- **Already landed:** three guards were green before the change, and the tests step accepted each because `gitEnv` adds no Git setting:
  - `a step's base is found in a linked worktree and in a submodule's checkout`
  - `repo info keeps the Git settings that the environment already holds`
  - `a commit hook does not see the settings of bkit's own Git calls`
- **Step log against the commit:** the log says that `pnpm bkit:generate` was not run. The commit does hold the regenerated `dist/` files, `DETAILS.md` and `docs/capabilities.md`.
- **Text ceiling:** `bkit-text-ceiling.json` is unchanged in this group.
- **Decision record:** `build-decision-1-1.md` was read. It does not cover the gap.
- **Missing input:** `build-plan-current.md` does not exist.

## Identified Gaps Log

TASK 17: `.bkit/core/engine/shared/package-roots.ts` `isBkitOwnRepo` — its direct `git rev-parse --path-format=absolute --show-toplevel --git-common-dir` still takes a folder inside the checkout for a repository of its own. The task names this file, `DONE WHEN` allows only six direct calls to stay as they are, and this one is not among them. The step log leaves it out for a reason of its own ("rev-parse runs no command"), not because the call always runs in the top folder, and names no decision for it. Probe: in a planted folder Git exits 0 and prints that folder as top and as Git folder, and `isBkitOwnRepo` returns `true` when the folder lies directly in the package root; with the entry of `gitReadEnv` the same call exits 128. Fix: pass the call's environment through `gitReadEnv` (about 2 added lines, 62 of 65 are used), then rebuild `dist/` — Fixable: true
