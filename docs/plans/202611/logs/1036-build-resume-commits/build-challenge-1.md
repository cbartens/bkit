Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A resume whose only non-record leftover is a file staged and then deleted from the tree gets a set-aside patch that holds the whole tree, the run's record and the copied `.env` (`SECRET=1`) included, because an empty path list makes `git add -A --pathspec-from-file=-` stage everything
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:687`
  - **DONE WHEN:** `setAside` runs the scratch-index `git add -A --pathspec-from-file=- --pathspec-file-nul` only when the filtered path list is non-empty, so the patch holds the `rest` paths and nothing else: no record path (it is committed by the carry commit) and no `bkit.workflows.worktree.copy` or `BKIT_OWN_COPY` entry. Today a `rest` made only of staged-then-deleted (`AD`) paths is filtered to an empty list (neither in the `HEAD` scratch index nor on disk), and git reads an empty pathspec file under `-A` as "the whole tree": reproduced in a scratch repo, `printf '' | git --literal-pathspecs add -A --pathspec-from-file=- --pathspec-file-nul` against a `read-tree HEAD` scratch index exits 0 and stages the untracked record file and the modified `.env`. The patch then copies the main checkout's secret into the outbox and duplicates the record, so `git apply` of it on the post-carry `HEAD` fails on the record files that already exist. Cross-ref: the plan's Security & Privacy row ("the copied `.env` entries are never leftovers and never enter it"); `copyExcludes` in `worktrees.ts` ("no bkit commit may carry them"); `docs/security.md` § Workflow comment ownership (the outbox is private, but the plan promises the entry never reaches it).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry` fails on the patch text containing `SECRET=1` (the fixture's untracked, unignored `.env` that setup copied in) and `build-notes.md`, where the test writes `src/staged.ts`, runs `git add` on it, deletes it, writes `${recordRel}/build-notes.md`, moves dev, runs setup, and expects exit 0, the patch to contain `src/staged.ts`, and the patch to contain neither `SECRET=1` nor `build-notes.md`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A transient failure of the unchecked `git diff-index --cached -z --name-only` listing in `setAside` drops every unstaged edit and untracked file from the patch, and the restore and removal that follow wipe them from the tree while setup exits 0 and `carriedAside` names them as saved
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:695`
  - **DONE WHEN:** every git listing that `setAside` and `carryLeftovers` read before a destructive step checks `ok` and returns `{ error }` (or, in `carryLeftovers`, stops before `setAside`) when it fails: the `ls-files -z` that builds `held` (line 673), the `diff-index --cached -z --name-only --no-renames HEAD` that builds `wtChanged` (line 695), and the three `rawList` calls (line 854). A failed listing leaves the tree, the index and `HEAD` as found, and the resume exits 9 naming the reason. Today a failed `wtChanged` call gives `stdout` = empty, so `wtChanged` = `{""}` and every path counts as index-only: each path's real-index entry overwrites the scratch index (the `HEAD` blob for an unstaged edit, a removal for an untracked file), so the patch keeps only the staged changes. When at least one leftover is staged, the patch is non-empty, `git apply --check` passes, `git restore --source=HEAD` puts the unstaged edits back at `HEAD` and the untracked loop deletes the untracked files, and neither is in the patch. Same class as the plan's TASK 6 (an unchecked listing feeding a destructive step), at the listings that task did not cover. Cross-ref: the plan's Edge Cases ("A leftover is never removed before the patch holding it is written and readable"); `.agents/rules.md` § Project Goals (Runs finish unattended does not excuse a fail-open delete).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed index listing stops the set-aside before any unstaged edit is lost` fails on exit 0 with `src/app.ts` back at "one" and "+two" missing from `r.json.asidePatch`, where the test commits `src/app.ts` ("one") and `src/b.ts` ("B1"), writes "two" to `src/app.ts` unstaged, writes and `git add`s "B2" to `src/b.ts`, writes a record file, moves dev, puts first on `PATH` a `git` wrapper (the pattern of the plan's TASK 6 test) that exits 1 for `diff-index --cached -z --name-only --no-renames HEAD` and passes every other call to the real git, and expects exit 9, `src/app.ts` still "two" and `HEAD` unchanged

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A nested git repository folder that setup leaves in place still counts as a leftover after the carry commit, so the journal-row cut and `--autostash` are both switched off: with the shipped pre-commit template (its `bkit disk prune` appends an `engine-call` row to `status.jsonl` during the carry commit) every resume stops at exit 9, and the rebase error names `status.jsonl`, not the folder
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1707`
  - **DONE WHEN:** the post-carry checks in the resume branch (`journalRowsAppended` at line 1707 and the `--autostash` choice at line 1712, both through `hasLeftovers`) ignore an untracked folder entry ending in `/` (a nested repository `carryLeftovers` left in place), so engine-call and friction rows a hook appended are still cut and put back, and a tracked copy entry setup copied over is still stashed by `--autostash`. Today `git status --porcelain --untracked-files=all` lists the folder as `?? vendor/lib/` (checked in a scratch repo); `journalRowsAppended` returns null on that line, `hasLeftovers` is true, the rebase runs without `--autostash` on a tree with an unstaged `status.jsonl` (or `.env`), and git refuses it. The folder is never set aside, so the next resume stops the same way until a human removes it. The plan's TASK 5 stopped the crash; its DONE WHEN says an untracked folder does not block `git rebase`, which is true of git but not of setup's own checks. Cross-ref: the `.bkit/core/.bkit/workflows.md` `resumed` row ("a nested git repository folder stays, logged"; `engine-call` rows "cut from those files before the rebase and appended again after it"); `.husky/pre-commit` (the template's `bkit disk prune` block).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended` fails on exit 9 (rebase refused on the unstaged `status.jsonl` row), where the test commits a `workflow-started` row to the run's `status.jsonl`, installs the `hookDirtiedResume` pre-commit hook that appends an `engine-call` row, runs `git init` in `vendor/lib` and commits one file there, writes the record plan file, moves dev, and expects exit 0, the tip of dev to be an ancestor of `HEAD`, and the `engine-call` row back at the end of `status.jsonl`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A record file the failed run staged and then deleted (`AD` in a log folder) makes the record-only carry commit fail with "pathspec did not match any file(s) known to git", so the resume exits 9 after the other leftovers were already set aside
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:888`
  - **DONE WHEN:** the carry commit's pathspec names only record paths that `HEAD` or the index still holds after the record `git add -A` (an `AD` record path, which that `add` drops from the index, is left out of the `git commit -- …` list and out of the commit), so a record holding one staged-then-deleted log still commits the rest and the resume exits 0. Today `rawList(["diff", "--cached", …])` lists the `AD` path, `isRunRecord` puts it in `record`, `git add -A -- …record` removes it from the index, and `git commit -- …record` then exits 1 because git checks each pathspec against the index overlaid with `HEAD` and neither holds it; the rebase refuses on the record files left staged and setup exits 9. The next resume finds nothing at that path and goes through, so one run is lost to the Failure Path. Cross-ref: the plan's Success Criteria ("A build resume … commits only the record"); `.agents/rules.md` § Project Goals (Runs finish unattended).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a record file staged then deleted never stops the carry commit` fails on exit 9 with `carriedSha` null, where the test writes `${recordRel}/gone.md`, runs `git add` on it, deletes it, writes `${recordRel}/build-notes.md`, moves dev, and expects exit 0, `git show --name-only --format= HEAD` to be `${recordRel}/build-notes.md`, and `git ls-files ${recordRel}/gone.md` to be empty

<!-- bkit:task 4 end -->
