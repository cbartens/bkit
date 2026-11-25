# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 3: A consumer whose git config sets `diff.external` (difftastic's documented global setting), `diff.noprefix=true`, `color.diff=always` or a textconv driver on a leftover gets a set-aside patch that `git apply` rejects, so every resume with a code leftover stops at exit 9 — open
  - TASK 4: A failed step that staged a source file and then deleted or reverted its tree copy (`AD` or `MM` with the tree at `HEAD`) gets that staged edit committed in the carry commit, because the leftover list reads only `git diff HEAD` and the commit takes the whole index — open
  - TASK 5: A leftover nested git repository (an untracked folder holding its own `.git`, listed by git as `vendor/lib/`) makes `fs.rmSync` throw `ERR_FS_EISDIR` after the tracked leftovers were already restored, so setup crashes with no JSON, no sentinel and no exit 9, and does so again on every resume — open
  - TASK 6: When the `git ls-tree` that sorts tracked from untracked leftovers fails, its result is not checked, so every tracked leftover is treated as untracked: it is removed from the index and deleted from the tree, and the carry commit then records those deletions in `HEAD` — open
  - TASK 7: A staged leftover outside the record rides into the record-only carry commit while `carriedAside` reports it set aside — open

## The work

<!-- bkit:task 3 start -->
- [ ] **TASK 3:** A consumer whose git config sets `diff.external` (difftastic's documented global setting), `diff.noprefix=true`, `color.diff=always` or a textconv driver on a leftover gets a set-aside patch that `git apply` rejects, so every resume with a code leftover stops at exit 9
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:682` · **Round:** 1
  - **DONE WHEN:** `setAside` builds the patch with plumbing that ignores porcelain diff config (`git diff-index --cached --binary -p --no-renames HEAD`, or `git diff` with `--no-ext-diff --no-textconv --no-color --src-prefix=a/ --dst-prefix=b/`), and the read-back check runs `git apply --cached --check --whitespace=nowarn`, so a repo with `diff.external`, `diff.noprefix`, `color.diff=always`, a `diff.<driver>.textconv` attribute or `apply.whitespace=error` still writes a patch that applies on the pre-carry `HEAD` and the resume exits 0. Reproduced in a scratch repo: each of `diff.external=/bin/echo`, `diff.noprefix=true`, `color.diff=always` and a textconv driver makes `git apply --cached --check` of the porcelain patch exit 128 or 1, while the `diff-index` patch built under the same config exits 0. Cross-ref: `.agents/rules.md` § Project Goals (Runs finish unattended); the plan's Success Criteria (the patch applies on the pre-carry `HEAD`).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)` fails on setup exiting 9 with "does not apply on HEAD", where the test sets those three keys with `git config` in `f.repo`, edits a tracked `src/app.ts` beside a record file, and expects exit 0 and `applyOn(f, before, r.json.asidePatch)` giving back the edit
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover with a textconv diff driver is set aside byte for byte` fails on setup exiting 9, where the test commits `.gitattributes` with `*.lockb diff=lockb`, sets `diff.lockb.textconv` to a script that upper-cases its input, edits a tracked `deps.lockb`, and expects exit 0 and the patch giving back the exact edited bytes
<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->
- [ ] **TASK 4:** A failed step that staged a source file and then deleted or reverted its tree copy (`AD` or `MM` with the tree at `HEAD`) gets that staged edit committed in the carry commit, because the leftover list reads only `git diff HEAD` and the commit takes the whole index
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:823` · **Round:** 1
  - **DONE WHEN:** the carry commit can only hold record paths: `carryLeftovers` adds `git diff --cached -z --name-only --no-renames HEAD` to the leftover list (so an index-only change is set aside, staged content included, or the resume exits 9 naming it), checks the result of the record `git add`, and commits with the record as pathspec (`git commit -m … -- <record>` or `--only`), so no staged non-record path reaches `HEAD`; a resume whose only leftover is index-only no longer returns `sha: null` with nothing logged. Reproduced in a scratch repo: a record file plus `src/staged.ts` staged then deleted (`AD`) gives a leftover list of the record file alone, and `git add -A -- <record>` then `git commit -m carry` commits both files. Cross-ref: the plan's Success Criteria ("its carry commit's file list holds no other path"); `.bkit/core/.bkit/workflows.md` `resumed` row ("a refused edit never moves `HEAD`").
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged leftover deleted from the tree never rides into the carry commit` fails on `git show --name-only --format= HEAD` listing `src/staged.ts` beside the record file, where the test writes `src/staged.ts`, runs `git add` on it, deletes it, writes a record file, and expects the carry commit to hold the record path only and `git ls-files src/staged.ts` to be empty after setup
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit whose tree copy is back at HEAD is set aside, not committed` fails on the carry commit holding `src/app.ts` with the staged text, where the test commits `src/app.ts` as "one", stages "two", writes "one" back to the tree, and expects `git show HEAD:src/app.ts` to be "one" and "two" to be in `r.json.asidePatch`
<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->
- [ ] **TASK 5:** A leftover nested git repository (an untracked folder holding its own `.git`, listed by git as `vendor/lib/`) makes `fs.rmSync` throw `ERR_FS_EISDIR` after the tracked leftovers were already restored, so setup crashes with no JSON, no sentinel and no exit 9, and does so again on every resume
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:725` · **Round:** 1
  - **DONE WHEN:** a folder entry from `git ls-files --others` (a path ending in `/`) never reaches `fs.rmSync` or the patch: it is left in place, named in the log, and kept out of `carriedAside` (an untracked folder does not block `git rebase`), and any removal error in the untracked loop (`rmSync`, `readdirSync`, `rmdirSync`) is caught and returned as `{ error }` so the resume exits 9 instead of throwing. Reproduced: `git ls-files -z --others --exclude-standard` lists a nested repository as `nested/`; `git add` of it fails (exit 128) when it has no commit, and with a commit stages only a gitlink, so the patch holds `Subproject commit <sha>` and none of its files; Node's `fs.rmSync("<wt>/nested/", { force: true })` throws `ERR_FS_EISDIR`. The dispatcher in `.bkit/core/engine/commands/lib.ts` rethrows any error that is not a `CommandError`. Cross-ref: `docs/observability.md` (a failing command prints a structured error with `effects`), which an uncaught throw skips.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover nested git repository never crashes the resume and keeps its files` fails on `setup` rejecting with `ERR_FS_EISDIR`, where the test runs `git init` in `vendor/lib`, commits one file there, leaves an uncommitted `vendor/lib/wip.txt`, edits a tracked `src/app.ts` beside a record file, and expects exit 0, `vendor/lib/wip.txt` unchanged on disk, `carriedAside` equal to `["src/app.ts"]`, and stderr naming `vendor/lib/`
<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** When the `git ls-tree` that sorts tracked from untracked leftovers fails, its result is not checked, so every tracked leftover is treated as untracked: it is removed from the index and deleted from the tree, and the carry commit then records those deletions in `HEAD`
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:702` · **Round:** 1
  - **DONE WHEN:** `setAside` checks `ok` on the `ls-tree -r -z --name-only HEAD` call and returns `{ error }` before the first `restore`, `rm --cached` or `fs.rmSync`, so a failed listing leaves the tree, the index and `HEAD` as found and the resume exits 9 naming the reason; the `rm --cached` result in the untracked loop is checked the same way. Today a failed call yields `stdout` = empty, so `inHead` = `{""}`, `tracked` = `[]`, and each tracked path goes through `git rm --cached` plus `fs.rmSync`; the commit that follows (no pathspec) commits the staged deletions. The patch still holds the edits, but the fail-open happens before a destructive step that must fail closed.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a failed HEAD listing stops the set-aside before any tracked file is touched` fails on `src/app.ts` being deleted and its deletion committed, where the test puts first on `PATH` a `git` wrapper that exits 1 for `ls-tree -r -z --name-only HEAD` and passes every other call to the real git, edits a tracked `src/app.ts` beside a record file, and expects exit 9, `src/app.ts` still holding the edit, `git ls-files src/app.ts` non-empty and `HEAD` unchanged
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** A staged leftover outside the record rides into the record-only carry commit while `carriedAside` reports it set aside
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/worktrees.ts:805` · **Round:** 1
  - **DONE WHEN:** The carry commit holds the record paths only, whatever the index held: a staged change outside the record (a staged edit whose working copy equals `HEAD`, a staged new file edited or deleted after staging) goes into the patch and out of the index, or the commit is limited to the record paths (`git commit` with the record as pathspec); a refused `git rm --cached` at `worktrees.ts:724` stops the set-aside instead of being ignored; and `carriedAside` names only paths the carry commit does not hold.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a staged edit outside the record never rides into the carry commit` fails on `git show --name-only --format= HEAD` listing `src/app.ts` (edit staged, then its working copy put back to `HEAD`'s bytes, so `git diff HEAD` never lists it) and `src/new.ts` (staged new, then edited again, so `git rm --cached` refuses) beside the record file
<!-- bkit:task 7 end -->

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
