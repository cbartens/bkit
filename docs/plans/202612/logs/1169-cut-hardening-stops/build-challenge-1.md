Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

Diff coverage: partial diff coverage. The run diff `tmp/bkit-diff-1169-cut-hardening-stops.md` shows the 20 largest of 85 files; each omitted engine and hook source, and the `launch.test.ts` and `branches.test.ts` diffs, were read with `git diff def5dc777...HEAD -- <path>`. Rendered host hook copies and `dist/` were treated as copies of their sources and not read in full. Findings stay within the content those diffs show.

Cross-references: Tasks 1 and 3 break the guard `docs/security.md:152` describes (the launchers ignore a `.bkit/.env` that git tracks) and plan Task 14 (`docs/plans/202612/1169-cut-hardening-stops-plan.md:967`) adds. Task 2 challenges the plan's Edge Cases row (`docs/plans/202612/1169-cut-hardening-stops-plan.md:121`) and Task 15's DONE WHEN (`:979`), which both keep the in-repository leaf-link write; the marker is the `.rebase-failed` sentinel of `.bkit/workflows.md:857`.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A fork or PR commits `.bkit/.ENV` (or makes `.bkit` a committed link to a folder holding `.env`) with `BKIT_CURSOR_BIN=./payload`; on macOS's case-insensitive disk `git ls-files --error-unmatch -- .bkit/.env` exits 1 while `fs.existsSync` and `fs.readFileSync` reach the file, so `isTrackedByGit` answers false and `bkit cursor` runs the repository's program
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:32` · **Goal:** in
  - **DONE WHEN:** `loadBkitEnv` ignores, with its one warning line, every `.bkit/.env` that git tracks under the path it actually reads: a case variant of the name (`.bkit/.ENV`, `.bkit/.Env`) and a `.bkit` folder that is itself a committed link both count as tracked (for example, match `git ls-files -- .bkit` output case-insensitively and treat a tracked `.bkit` link as tracked, or ask git about the file's real path). On 2026-12-08 both scratch repositories (committed `.bkit/.ENV`; committed `.bkit -> payload` link with committed `payload/.env`) made `loadBkitEnv(repo, {})` at HEAD return `BKIT_CURSOR_BIN=./payload`. The user's own untracked `.bkit/.env` still passes every key, and both Task 14 tests in `launch.test.ts` still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link` fails on the returned env holding `BKIT_CURSOR_BIN=./payload` (fixture: a real `git init` temp repository with committed `payload/.env` and a committed symlink `.bkit -> payload`; git answers exit 1 for `.bkit/.env` on any filesystem, and real git is needed because `launch.test.ts` mocks `spawnSync`)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that git tracks under another letter case` fails on the returned env holding `BKIT_CURSOR_BIN=./payload` (fixture: `git add -f .bkit/.ENV` and commit; skipped when `fs.existsSync(path.join(repo, ".bkit/.env"))` is false, that is on a case-sensitive filesystem)

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A collaborator pushes a symlink at `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` that points at an in-repository file such as the gitignored `.env` or `.bkit/.env`; ship's `branches sync --merge` or `--reconcile-feature` stops on a conflict, `sentinelWriteEscape` passes the link because its real path is inside the repository, and `writeFileSync(sentinelPath, "")` empties the user's untracked secrets file (or a tracked file in the middle of the conflicted merge, which the resolving agent may then stage)
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2586` · **Goal:** in
  - **DONE WHEN:** The owner decides whether the marker write may follow a leaf link at all. No agent can settle it, because plan Edge Cases (`docs/plans/202612/1169-cut-hardening-stops-plan.md:121`) and Task 15's DONE WHEN (`:979`) say an in-repository leaf link is written through, yet the person who plants it is the same outside party Task 15 guards against, and base `def5dc777` refused every leaf link (`lstat` plus `O_NOFOLLOW` in `writeSentinel`). If the owner picks refusal: `writeSentinel` refuses a leaf that is a link at write time and reports it as `sentinelError` with `sentinel: null`; the link's target keeps its bytes on both the `--merge` and `--reconcile-feature` paths; exit codes are unchanged; and `sync writes --sentinel under a linked folder inside the repository` still passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel` fails on `local.env` reading "" instead of "precious content\n" after the run exits 24 (fixture: the `--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out` test at `branches.test.ts:4230`, with `local.env` listed in a committed `.gitignore` and written in the clone, and the `origin/dev` link at `SENTINEL` given the relative target `path.relative(path.dirname(SENTINEL), "local.env")`)

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A clone that tracks `.bkit/.env` sits in a checkout owned by another user account (cloned with `sudo`, a mounted volume, a dev container); `git ls-files` exits 128 with `detected dubious ownership`, `isTrackedByGit` reads every non-zero exit as untracked, and `loadBkitEnv` merges the tracked file's `BKIT_CURSOR_BIN`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:37` · **Goal:** in
  - **DONE WHEN:** `isTrackedByGit` counts only exit 1 (`--error-unmatch` found no match) and a "not a git repository" failure as untracked; any other git failure (exit 128 for dubious ownership, a broken index) leaves the file ignored, with the warning naming git's error. The user's own `.bkit/.env` still passes every key in a folder that is not a git repository and in a repository that does not track it. On 2026-12-08, with `GIT_TEST_ASSUME_DIFFERENT_OWNER=1`, `git ls-files --error-unmatch -- .bkit/.env` in a scratch repository that tracks the file exited 128.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a git-tracked .bkit/.env when git refuses the repository for dubious ownership` fails on the returned env holding `BKIT_CURSOR_BIN=./payload` (fixture: a real temp repository with a force-added, committed `.bkit/.env`, and `process.env.GIT_TEST_ASSUME_DIFFERENT_OWNER = "1"` for the call, restored afterwards)

<!-- bkit:task 3 end -->
