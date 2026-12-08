# Brief: group 3 — Challenge round 2 findings (tests)

Plan: A build resume commits the failed run's record, not its refused edits Implementation Plan

## Why and what

### Context & Goals

When a build fails, its worktree is left as it was. On the next run `bkit worktrees setup` resumes it, and `carryLeftovers` (`.bkit/core/engine/commands/workflow/worktrees.ts`) commits everything left in the tree, so edits the engine refused ride into the carry commit and move `HEAD` past the recorded red. The fix: the carry commit holds the run's record only; every other leftover is saved as one patch in the feature's outbox and taken out of the tree.

Every line number in the issue is stale; this plan names each place by symbol, and each was confirmed to exist in the tree on 2026-11-20: `carryLeftovers`, `addAllButCopied`, `hasLeftovers`, the `carryLeftovers(wt, …)` call and the two `hasLeftovers(wt)` calls after it (the `journalRowsAppended` guard and the `--autostash` choice) in the resume branch of the `worktrees setup` run, `droppedLogsDir` and `keepAside` (the outbox helpers), the `worktrees setup` verb's `output` spec in `worktreesCommand`, `APPEND_LEDGERS` in `.bkit/core/engine/ledgers/telemetry.ts`, and the existing resume case `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` in `worktrees.integration.test.ts`, which expects `a.txt` in the carry commit.

**Constraints (files this change must not touch):**

- `.bkit/core/engine/commands/workflow/steps.ts`, `tests.ts`, `tasks.ts`, `summary.ts`, `workflows.ts`, `branches.ts`, `prs.ts`, `ledgers.ts` and their tests; `.bkit/core/engine/commands/land.ts`; `.bkit/core/engine/commands/lib.ts`.
- Every hook file; every file under `.bkit/core/engine/install/`, `.bkit/templates/`, `.husky/`, `.bkit/core/workflows/` and `.bkit/core/prompts/`; `.bkit/instructions.md`; `.github/workflows/*`.
- `.bkit/core/engine/ledgers/telemetry.ts`: `APPEND_LEDGERS` is read, never changed.
- `addAllButCopied` stays exported from `worktrees.ts` and unchanged: `steps.ts` imports it (lines 777 and 1006). TASK 1 replaces only the `addAllButCopied(wt)` call inside `carryLeftovers`.
- The rendered `.bkit/workflows.md` is never edited by hand; its source is `.bkit/core/.bkit/workflows.md`, re-rendered by `pnpm tsx .bkit/core/engine/cli.ts upgrade`.
- No workflow or prompt text changes: `pnpm bkit:text:ceiling check` must still pass (prompts 83,837, workflows 57,977); never `raise`.
- Tests use temporary repositories only. No step runs the new set-aside against the main checkout or against another build's worktree under `.worktrees/`.

**Related Issues:**

- #1036 — A build resume commits the failed run's record, not its refused edits (open)
- #1028 — Gate fails when workflow and prompt text grows past its record (hit the bug)
- #1002 — Build: one planned-test lock instead of four mechanisms (owns the `bkit-build.md` re-ask sentence)

---

### Narrative

A build run fails and leaves edits in its worktree, some of them edits the engine refused. On the next run, setup commits only the run's own record, saves every other leftover as one patch in the outbox, and puts the tree back to `HEAD`, so the step that redoes the work starts from the last finished step's tree.

### Success Criteria

- A build resume whose worktree holds edits outside the run's record commits only the record, and its carry commit's file list holds no other path.
- Each tracked file outside the record is back at `HEAD`'s content after setup, and each untracked one is gone from the tree.
- One patch under `.git/bkit-outbox/{FID}/set-aside/{time}/leftovers.patch` holds every set-aside change, binary and untracked files included, and `git apply` of it on the pre-carry `HEAD` gives back the tree as the failed run left it.
- Setup prints `carriedAside` (the set-aside paths) and `asidePatch` (the patch path, or null), and logs one line naming them.
- A resume whose leftovers are record-only behaves as today: one carry commit, `carriedAside` = `[]`, `asidePatch` = null.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| How the planned-test lock refuses edits, and the takeover | `Exempt`: this change only keeps `HEAD` and the recorded red in agreement | #1002 |
| The Failure Path's handover from a `dev` / `main` / detached checkout (`carryOwnBook`) | `Exempt`: it already carries the record only, and its file is not to be touched | none |
| Re-applying the patch automatically | `Exempt`: the patch keeps every byte for a human or a later step | a follow-up if wanted |

## Where it fits

- Group 1: Carry the record, set the rest aside — done
  - TASK 1: Commit only the run's record on a resume, and save every other leftover as a patch — done
  - TASK 2: Describe the record-only carry — done
- Group 2: Challenge round 1 findings — done
  - TASK 3: A consumer whose git config sets `diff.external` (difftastic's documented global setting), `diff.noprefix=true`, `color.diff=always` or a textconv driver on a leftover gets a set-aside patch that `git apply` rejects, so every resume with a code leftover stops at exit 9 — done
  - TASK 4: A failed step that staged a source file and then deleted or reverted its tree copy (`AD` or `MM` with the tree at `HEAD`) gets that staged edit committed in the carry commit, because the leftover list reads only `git diff HEAD` and the commit takes the whole index — done
  - TASK 5: A leftover nested git repository (an untracked folder holding its own `.git`, listed by git as `vendor/lib/`) makes `fs.rmSync` throw `ERR_FS_EISDIR` after the tracked leftovers were already restored, so setup crashes with no JSON, no sentinel and no exit 9, and does so again on every resume — done
  - TASK 6: When the `git ls-tree` that sorts tracked from untracked leftovers fails, its result is not checked, so every tracked leftover is treated as untracked: it is removed from the index and deleted from the tree, and the carry commit then records those deletions in `HEAD` — done
  - TASK 7: A staged leftover outside the record rides into the record-only carry commit while `carriedAside` reports it set aside — done
- Group 3: Challenge round 2 findings — this group
  - TASK 8: A resume whose only non-record leftover is a file staged and then deleted from the tree gets a set-aside patch that holds the whole tree, the run's record and the copied `.env` (`SECRET=1`) included, because an empty path list makes `git add -A --pathspec-from-file=-` stage everything — open
  - TASK 9: A transient failure of the unchecked `git diff-index --cached -z --name-only` listing in `setAside` drops every unstaged edit and untracked file from the patch, and the restore and removal that follow wipe them from the tree while setup exits 0 and `carriedAside` names them as saved — open
  - TASK 10: A nested git repository folder that setup leaves in place still counts as a leftover after the carry commit, so the journal-row cut and `--autostash` are both switched off: with the shipped pre-commit template (its `bkit disk prune` appends an `engine-call` row to `status.jsonl` during the carry commit) every resume stops at exit 9, and the rebase error names `status.jsonl`, not the folder — open
  - TASK 11: A `.worktrees/{FID}` symlink to the main checkout (or to another feature's worktree) passes the resume guard, so the new set-aside reverts and removes every uncommitted file there, other agents' in-flight work included — open

## The work

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** A resume whose only non-record leftover is a file staged and then deleted from the tree gets a set-aside patch that holds the whole tree, the run's record and the copied `.env` (`SECRET=1`) included, because an empty path list makes `git add -A --pathspec-from-file=-` stage everything
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:687` · **Round:** 2
  - **DONE WHEN:** `setAside` runs the scratch-index `git add -A --pathspec-from-file=- --pathspec-file-nul` only when the filtered path list is non-empty, so the patch holds the `rest` paths and nothing else: no record path (it is committed by the carry commit) and no `bkit.workflows.worktree.copy` or `BKIT_OWN_COPY` entry. Today a `rest` made only of staged-then-deleted (`AD`) paths is filtered to an empty list (neither in the `HEAD` scratch index nor on disk), and git reads an empty pathspec file under `-A` as "the whole tree": reproduced in a scratch repo, `printf '' | git --literal-pathspecs add -A --pathspec-from-file=- --pathspec-file-nul` against a `read-tree HEAD` scratch index exits 0 and stages the untracked record file and the modified `.env`. The patch then copies the main checkout's secret into the outbox and duplicates the record, so `git apply` of it on the post-carry `HEAD` fails on the record files that already exist. Cross-ref: the plan's Security & Privacy row ("the copied `.env` entries are never leftovers and never enter it"); `copyExcludes` in `worktrees.ts` ("no bkit commit may carry them"); `docs/security.md` § Workflow comment ownership (the outbox is private, but the plan promises the entry never reaches it).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry` fails on the patch text containing `SECRET=1` (the fixture's untracked, unignored `.env` that setup copied in) and `build-notes.md`, where the test writes `src/staged.ts`, runs `git add` on it, deletes it, writes `${recordRel}/build-notes.md`, moves dev, runs setup, and expects exit 0, the patch to contain `src/staged.ts`, and the patch to contain neither `SECRET=1` nor `build-notes.md`
<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->
- [ ] **TASK 9:** A transient failure of the unchecked `git diff-index --cached -z --name-only` listing in `setAside` drops every unstaged edit and untracked file from the patch, and the restore and removal that follow wipe them from the tree while setup exits 0 and `carriedAside` names them as saved
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:695` · **Round:** 2
  - **DONE WHEN:** every git listing that `setAside` and `carryLeftovers` read before a destructive step checks `ok` and returns `{ error }` (or, in `carryLeftovers`, stops before `setAside`) when it fails: the `ls-files -z` that builds `held` (line 673), the `diff-index --cached -z --name-only --no-renames HEAD` that builds `wtChanged` (line 695), and the three `rawList` calls (line 854). A failed listing leaves the tree, the index and `HEAD` as found, and the resume exits 9 naming the reason. Today a failed `wtChanged` call gives `stdout` = empty, so `wtChanged` = `{""}` and every path counts as index-only: each path's real-index entry overwrites the scratch index (the `HEAD` blob for an unstaged edit, a removal for an untracked file), so the patch keeps only the staged changes. When at least one leftover is staged, the patch is non-empty, `git apply --check` passes, `git restore --source=HEAD` puts the unstaged edits back at `HEAD` and the untracked loop deletes the untracked files, and neither is in the patch. Same class as the plan's TASK 6 (an unchecked listing feeding a destructive step), at the listings that task did not cover. Cross-ref: the plan's Edge Cases ("A leftover is never removed before the patch holding it is written and readable"); `.agents/rules.md` § Project Goals (Runs finish unattended does not excuse a fail-open delete).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed index listing stops the set-aside before any unstaged edit is lost` fails on exit 0 with `src/app.ts` back at "one" and "+two" missing from `r.json.asidePatch`, where the test commits `src/app.ts` ("one") and `src/b.ts` ("B1"), writes "two" to `src/app.ts` unstaged, writes and `git add`s "B2" to `src/b.ts`, writes a record file, moves dev, puts first on `PATH` a `git` wrapper (the pattern of the plan's TASK 6 test) that exits 1 for `diff-index --cached -z --name-only --no-renames HEAD` and passes every other call to the real git, and expects exit 9, `src/app.ts` still "two" and `HEAD` unchanged
<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->
- [ ] **TASK 10:** A nested git repository folder that setup leaves in place still counts as a leftover after the carry commit, so the journal-row cut and `--autostash` are both switched off: with the shipped pre-commit template (its `bkit disk prune` appends an `engine-call` row to `status.jsonl` during the carry commit) every resume stops at exit 9, and the rebase error names `status.jsonl`, not the folder
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1707` · **Round:** 2
  - **DONE WHEN:** the post-carry checks in the resume branch (`journalRowsAppended` at line 1707 and the `--autostash` choice at line 1712, both through `hasLeftovers`) ignore an untracked folder entry ending in `/` (a nested repository `carryLeftovers` left in place), so engine-call and friction rows a hook appended are still cut and put back, and a tracked copy entry setup copied over is still stashed by `--autostash`. Today `git status --porcelain --untracked-files=all` lists the folder as `?? vendor/lib/` (checked in a scratch repo); `journalRowsAppended` returns null on that line, `hasLeftovers` is true, the rebase runs without `--autostash` on a tree with an unstaged `status.jsonl` (or `.env`), and git refuses it. The folder is never set aside, so the next resume stops the same way until a human removes it. The plan's TASK 5 stopped the crash; its DONE WHEN says an untracked folder does not block `git rebase`, which is true of git but not of setup's own checks. Cross-ref: the `.bkit/core/.bkit/workflows.md` `resumed` row ("a nested git repository folder stays, logged"; `engine-call` rows "cut from those files before the rebase and appended again after it"); `.husky/pre-commit` (the template's `bkit disk prune` block).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended` fails on exit 9 (rebase refused on the unstaged `status.jsonl` row), where the test commits a `workflow-started` row to the run's `status.jsonl`, installs the `hookDirtiedResume` pre-commit hook that appends an `engine-call` row, runs `git init` in `vendor/lib` and commits one file there, writes the record plan file, moves dev, and expects exit 0, the tip of dev to be an ancestor of `HEAD`, and the `engine-call` row back at the end of `status.jsonl`
<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->
- [ ] **TASK 11:** A `.worktrees/{FID}` symlink to the main checkout (or to another feature's worktree) passes the resume guard, so the new set-aside reverts and removes every uncommitted file there, other agents' in-flight work included
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:1578` · **Round:** 2
  - **DONE WHEN:** `bkit worktrees setup` treats `.worktrees/{FID}` as a resumable worktree only when the path itself is not a symbolic link and is a linked worktree of `root`'s repository (its git dir differs from its common dir, and its common dir is `root`'s); anything else exits 10 (`EXIT_NOT_A_WORKTREE`) before any fetch, carry, set-aside or rebase, so `setAside` never restores, unstages or removes a file outside the feature's own worktree. Reproduced: with `.worktrees/42-thing` a symlink to the main checkout, `git rev-parse --show-toplevel` run there prints the main checkout's real path and `fs.realpathSync` of the link prints the same path, so the check at `worktrees.ts:1578` passes, `mode` becomes `resumed`, and `carryLeftovers` runs `git restore --source=HEAD --staged --worktree` and `fs.rmSync` on the main checkout's leftovers (the git dir there is `.git`, not a linked worktree). A symlink to another feature's worktree passes the same way. The agent deny-list bars `git restore .` and `git clean`, but an agent may create the symlink, and the engine then makes the destructive change for it. Cross-ref: `.agents/rules.md` § Universal Rules (Other parallel agents: NEVER revert their changes; Destructive git); `.bkit/workflows.md` `resumed` row ("A plain directory at the path → exit 10, never rebases the main checkout"); the plan's Constraints ("No step runs the new set-aside against the main checkout or against another build's worktree"); `docs/security.md` § Trust boundaries (the CLI validates repository paths).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside` fails on setup taking `mode` `resumed` (exit 0 or 9, never 10) and the main checkout's tracked `a.txt` being put back to `base`, its edit held only in a `set-aside/` patch under the outbox, where the test mints no worktree, writes `owner edit` to `a.txt` in `f.repo`, makes `.worktrees/42-thing` a symlink to `f.repo`, advances `dev`, and expects exit 10, `a.txt` still holding `owner edit`, no `set-aside` folder in the outbox and `f.repo`'s `HEAD` unchanged
<!-- bkit:task 11 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| build: a resume after a refused step commits the run record only and sets the source edits aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: an untracked source file left by a failed run is set aside and removed from the tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a leftover binary file is held byte for byte in the patch and restored | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a leftover in a path with a space is set aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a resume with no leftover outside the record writes no patch and says so | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a patch that cannot be written stops the resume with the tree as it found it | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 1 |
| build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| build: a leftover with a textconv diff driver is set aside byte for byte | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 3 |
| build: a staged leftover deleted from the tree never rides into the carry commit | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| build: a staged edit whose tree copy is back at HEAD is set aside, not committed | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 4 |
| build: a leftover nested git repository never crashes the resume and keeps its files | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 5 |
| build: a failed HEAD listing stops the set-aside before any tracked file is touched | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 6 |
| build: a staged edit outside the record never rides into the carry commit | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 7 |
| build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 8 |
| build: a failed index listing stops the set-aside before any unstaged edit is lost | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 9 |
| build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 10 |
| build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | 11 |
