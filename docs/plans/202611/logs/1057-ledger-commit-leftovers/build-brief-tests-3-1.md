# Brief: group 3 — Challenge round 2 findings (tests)

Plan: Ledger commit leftovers Implementation Plan

## Why and what

### Context & Goals

Make a ledger commit's explicit path literal, restrict the all-months bookkeeping allowance to its CI caller, and validate run identifiers before journal lookup. Strengthen the refusal test and document the accepted tracked-lock race. The build covers rows 1–5 of [Ledger commit leftovers](https://github.com/cbartens/bkit/issues/1057).

The current owner instruction limits tests to disposable fixtures and mocked boundaries. Use benign malformed identifiers, such as an uppercase slug or a five-digit month. Record existing evidence and safe observations for rows 6–8 in the build report. The manager owns integration and this build ends held with `publish=false`.

## Where it fits

- Group 1: Ledger boundaries and accepted lock behavior — done
  - TASK 1: Make an explicit commit path literal in every Git selection. — done
  - TASK 2: Limit the all-months exemption to the bookkeeping CI caller. — done
  - TASK 3: Validate supplied run identifiers before journal lookup. — done
  - TASK 4: Make the pending refusal test discriminate at the validation boundary. — done
  - TASK 5: Document the accepted lock race and synchronize the delivered artifacts. — done
- Group 2: Challenge round 1 findings — done
  - TASK 6: `bkit ledgers commit --path` from a subdirectory resolves `HEAD:${parent}` against the repository root, letting a replaced tracked file ancestor be deleted alongside the named file and falsely refusing valid nested files when a same-named root blob exists — done
  - TASK 7: `bkit ledgers commit --path` crashes with an unhandled `ENOTDIR` or `ELOOP` exception instead of `CommandError(EXIT_STAGE)` when a path traverses a regular file or symlink cycle — done
- Group 3: Challenge round 2 findings — this group
  - TASK 8: `bkit ledgers commit --path` from a subdirectory skips ancestors at or above `root`, silently deleting a replaced tracked file from `HEAD` or dropping a staged new file from the index alongside committing the named file — open

## The work

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** `bkit ledgers commit --path` from a subdirectory skips ancestors at or above `root`, silently deleting a replaced tracked file from `HEAD` or dropping a staged new file from the index alongside committing the named file
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1250` · **Round:** 2
  - **DONE WHEN:** `commitOnePath` resolves the repository toplevel and `root`'s repo-relative prefix (for example via `gitRaw(root, ["rev-parse", "--show-toplevel"])` and `gitRaw(root, ["rev-parse", "--show-prefix"])`, failing with `EXIT_STAGE` if either fails) and runs the ancestor loop across every ancestor from the target file's parent all the way up to the repository toplevel using `--literal-pathspecs` `ls-files` and `ls-tree` at the toplevel, so invoking `bkit ledgers commit --path=file.md` from a subdirectory `sub` (or `sub/deeper`, or with `--root=<repo>/sub`) refuses with `EXIT_STAGE` and leaves `HEAD` and `.git/index` byte-unchanged whenever `sub` or an ancestor above `root` replaced a tracked file in `HEAD` (staged-deleted or unlinked on disk), a tracked symlink in `HEAD`, or a staged new file in the index, while preserving Task 6's positive controls for valid nested files and literal pathspec directory names (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/architecture.md` § Package boundaries, `docs/security.md` § Input validation). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root refuses tracked or staged file ancestors at or above root` fails on `commitBookkeeping` with `root` set to `sub` or `sub/deeper` returning `committed` and deleting a replaced tracked file `sub` from `HEAD` (both staged-deleted and unstaged-deleted) or dropping a staged new file `sub` from the index alongside committing `sub/file.md` or `sub/deeper/leaf.md`
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Missing pattern-looking explicit paths preserve HEAD and the index | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| A real filename containing Git pathspec characters commits alone | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| The checker refuses an all-months value without the explicit CI allowance | Unit with Git boundary assertions | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 2 |
| subdirectory root checks HEAD ancestors relative to root | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 6 |
| non-directory and symlink-loop path ancestors fail with EXIT_STAGE | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 7 |
| subdirectory root refuses tracked or staged file ancestors at or above root | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 8 |
