# Brief: group 2 — Challenge round 1 findings (tests)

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
- Group 2: Challenge round 1 findings — this group
  - TASK 6: `bkit ledgers commit --path` from a subdirectory resolves `HEAD:${parent}` against the repository root, letting a replaced tracked file ancestor be deleted alongside the named file and falsely refusing valid nested files when a same-named root blob exists — open
  - TASK 7: `bkit ledgers commit --path` crashes with an unhandled `ENOTDIR` or `ELOOP` exception instead of `CommandError(EXIT_STAGE)` when a path traverses a regular file or symlink cycle — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `bkit ledgers commit --path` from a subdirectory resolves `HEAD:${parent}` against the repository root, letting a replaced tracked file ancestor be deleted alongside the named file and falsely refusing valid nested files when a same-named root blob exists
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1234` · **Round:** 1
  - **DONE WHEN:** `commitOnePath` inspects each `HEAD` ancestor relative to `root` with `--literal-pathspecs` (for example `gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])`, refusing when `status === 0 && stdout !== "" && !stdout.startsWith("040000 tree ")`), so invoking `bkit ledgers commit --path=...` from a subdirectory (or with a subdirectory `--root`) refuses committing a file under a staged-deleted tracked file ancestor without mutating `HEAD` or the index and commits a valid nested tracked file even when an unrelated top-level blob shares the parent name (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/architecture.md` § Package boundaries). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root checks HEAD ancestors relative to root` fails on a subdirectory `root` committing both a staged-deleted tracked file ancestor and its new child file, and falsely refusing a valid nested file when an unrelated top-level file shares the parent name
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `bkit ledgers commit --path` crashes with an unhandled `ENOTDIR` or `ELOOP` exception instead of `CommandError(EXIT_STAGE)` when a path traverses a regular file or symlink cycle
  **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1222` · **Round:** 1
  - **DONE WHEN:** `commitOnePath` catches non-`ENOENT` filesystem errors from `fs.lstatSync(abs, { throwIfNoEntry: false })` (`ENOTDIR`, `ELOOP`, `ENAMETOOLONG`, `EACCES`) and throws `CommandError(EXIT_STAGE, ...)` naming `--path` while leaving `HEAD` and the index unchanged, so `runCommand` exits 4 with a `[bkit-ledgers]` diagnostic rather than propagating an uncaught exception (`docs/observability.md` § Signals and § Log Format, `docs/security.md` § Input validation). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `non-directory and symlink-loop path ancestors fail with EXIT_STAGE` fails on `bkit ledgers commit --path=tracked.md/child.md` and `--path=loop-a/child.md` throwing uncaught `ENOTDIR` / `ELOOP` errors instead of exiting 4 with `HEAD` and the index unchanged
<!-- bkit:task 7 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| Missing pattern-looking explicit paths preserve HEAD and the index | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| A real filename containing Git pathspec characters commits alone | Unit with real disposable Git repository | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 1 |
| The checker refuses an all-months value without the explicit CI allowance | Unit with Git boundary assertions | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 2 |
| subdirectory root checks HEAD ancestors relative to root | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 6 |
| non-directory and symlink-loop path ancestors fail with EXIT_STAGE | Unit | `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` | 7 |
