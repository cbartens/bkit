# Brief: group 1 — Carry the record, set the rest aside (tests)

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

- Group 1: Carry the record, set the rest aside — this group
  - TASK 1: Commit only the run's record on a resume, and save every other leftover as a patch — open
  - TASK 2: Describe the record-only carry — done

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Commit only the run's record on a resume, and save every other leftover as a patch
  - **READ:** `APPEND_LEDGERS` in `.bkit/core/engine/ledgers/telemetry.ts`: the ledger files that count as the run's record (read only, never changed)
  - **READ:** `docs/security.md`: the outbox is private, so the patch is written with mode 0600
  - **UPDATE:** `carryLeftovers` in `.bkit/core/engine/commands/workflow/worktrees.ts`: after the `dropped` step, split the leftovers into record paths (`docs/plans/{month}/logs/{FID}/**`, `docs/plans/{month}/{FID}-plan.md`, `docs/plans/{month}/{FID}-design.md`, and each `file` in `APPEND_LEDGERS`) and the rest; write the rest as one binary patch (tracked changes, deletions and untracked files, paths passed as null-separated lists so a space or a dash stays one path) to `{outbox}/set-aside/{time}/leftovers.patch`; read the patch back and check it applies on `HEAD` before anything leaves the tree; then restore each tracked path to `HEAD` and remove each untracked one by path (never a whole-tree clean); then stage the record paths only, in place of the `addAllButCopied(wt)` call; return `aside` and `patch` next to `sha` and `dropped`; a patch that cannot be written leaves the tree untouched, commits nothing, narrates the reason and lets the existing refused-carry path exit 9
  - **UPDATE:** `addAllButCopied` in `.bkit/core/engine/commands/workflow/worktrees.ts`: NOT changed and still exported (`steps.ts` imports it); only the call inside `carryLeftovers` is replaced
  - **UPDATE:** `droppedLogsDir` in `.bkit/core/engine/commands/workflow/worktrees.ts`: a sibling helper for `{outbox}/set-aside/{time}` follows its pattern
  - **UPDATE:** `worktreesCommand` in `.bkit/core/engine/commands/workflow/worktrees.ts`: the `setup` verb's `output` spec and its `ctx.emit` call gain `carriedAside` (`[]` when none) and `asidePatch` (null when none) next to `carriedSha` / `carriedDropped`, and one log line naming the paths and the patch
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: the new cases inside `describe("bkit worktrees setup — mint (resume)")`; the case `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` now expects `a.txt` set aside, back at `HEAD`'s content and named in `carriedAside`; the other resume cases the code change breaks (`resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it`, `commits leftovers when a copy entry points outside the checkout`, `never commits the entries setup copies in from the main checkout`, `never commits bkit's own .bkit/.env, even where .gitignore lost its line`, `a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code`, and the `hookDirtiedResume` / `hookDirtiedFriction` helpers with the case `puts friction rows back after a rebase onto a dev that appended to the same file`) leave their uncommitted file at a record path (for example `docs/plans/{MONTH}/{FID}-plan.md`) instead of `a.txt` / `left.txt`, keeping every other assertion
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.test.ts`: the adopt-in-place output expectation gains `carriedAside: []` and `asidePatch: null`
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts` passes; `addAllButCopied` is unchanged and still exported; `steps.ts` and every other file in the constraints list is untouched (`git diff --stat` shows none); the cli-doc check test (`.bkit/core/engine/tools/cli-doc.test.ts`) still passes (`pnpm cli:sync` renders no `output` keys into `cli.md`, so it changes nothing there); and `pnpm build && git add dist/` has run
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume after a refused step commits the run record only and sets the source edits aside` fails on the carry commit holding the edited test and source file, no patch being written, and the tree not being clean
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked source file left by a failed run is set aside and removed from the tree` fails on the untracked file being committed
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree` fails on no patch being written, so the `git apply` of "leftovers.patch" finds no file
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases` fails on `a.txt` being in the carry commit and in `HEAD` instead of set aside, with `carriedAside` missing — the existing test, changed here
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover binary file is held byte for byte in the patch and restored` fails on the binary file being committed instead of held in the patch
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed` fails on the file and its directory being committed
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a leftover in a path with a space is set aside` fails on the file with a space in its name being committed, not named in `carriedAside`
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume with no leftover outside the record writes no patch and says so` fails on `carriedAside` and `asidePatch` being missing from the output, where `[]` and null are expected, and on no `set-aside` folder being checked
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a patch that cannot be written stops the resume with the tree as it found it` fails on the leftover being committed or removed although the patch was never written, and the exit being 0 instead of 9
    - `.bkit/core/engine/commands/workflow/worktrees.test.ts` `works in the main checkout on its own branch: no worktree, no copy, no install` fails on the output lacking `carriedAside` and `asidePatch` — the existing test, changed here
  - **Test assertions (every new set-aside test above):** what the carry commit holds (`git show --name-only` lists the record paths only); what the patch restores (`git apply` of `leftovers.patch` on the commit before the carry commit gives the failed run's bytes, binary and untracked files included, in a scratch clone or a detached checkout of that commit inside the temporary repository); and `git status --porcelain` after the resume shows nothing but the copied `.env` and the rebase's own `status.jsonl` row. The patch-failure test makes `{outbox}/set-aside` a regular file in the temporary repository, then asserts the pre-resume status snapshot, every leftover's bytes and `HEAD` are unchanged, and the stderr names the reason. All tests use temporary repositories only.

<!-- bkit:task 1 end -->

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
| works in the main checkout on its own branch: no worktree, no copy, no install | Unit | `.bkit/core/engine/commands/workflow/worktrees.test.ts` | 1 |

### Planned tests that already exist

- TASK 1 `.bkit/core/engine/commands/workflow/worktrees.test.ts` `works in the main checkout on its own branch: no worktree, no copy, no install` — exists at `.bkit/core/engine/commands/workflow/worktrees.test.ts:119`; update that test in place: add expectations, never remove or loosen one
