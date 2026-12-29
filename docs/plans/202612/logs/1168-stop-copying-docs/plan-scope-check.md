Verdict: CONCERNS
Failures: 3
Redesign: false

<!-- verdict:end -->

# Plan Scope Check

Lens: Scope audit — scope, criteria, verification.

## CRITICAL

- (plan edit) **Task 4 — the README art script repoint has no check that can fail.** The DONE WHEN check `grep -c -E "(^|[^/])\.bkit/(comparison|pipeline)\.md"` on `scripts/readme/readme-art.mjs` only sees the comment at line 190. The file is actually read at line 202, which builds the path from separate segments (`join(dirname(...), "..", "..", ".bkit", "comparison.md")`), so the grep prints 0 whether or not line 202 changes. Once Task 5's `upgrade` deletes `.bkit/comparison.md`, a missed line 202 makes the script throw `ENOENT`, and nothing in the plan runs it: no test references `readme-art` (`rg -l readme-art` finds only the script itself). Fix: add to Task 5's DONE WHEN (it runs after the copy is deleted) that `node scripts/readme/readme-art.mjs "$(mktemp -d)"` exits 0. The optional output-directory argument (`process.argv[2]`, line 20) keeps the check from writing into `.github/assets/`. Alternatively, change the Task 4 check to look for the `".bkit", "core", ".bkit", "comparison.md"` segments.
- (plan edit) **Success criterion 5 has no automated check and no `Derived Test Matrix` row.** The issue's criterion 5, "The `.bkit/core/.bkit/README.md` rows for the dropped docs (lines 436 and 437) link to a copy a reader can open", is checked only by the advisory Manual Verification Step 4. Task 4's planned test (`no payload doc names a package doc that install does not copy`) only proves the old `.bkit/pipeline.md` text is gone. It would also pass if the two rows were deleted, which is option C of Q3, the one the plan itself says fails criterion 5. Fix: add a matrix row and a Task 4 TEST FIRST case, or at least a DONE WHEN check. Either must assert that `.bkit/core/.bkit/README.md` holds a link to `https://github.com/cbartens/bkit/blob/main/.bkit/core/.bkit/pipeline.md` and one to `…/comparison.md`, and that both target files exist in the repo.
- (plan edit) **Task 4 — removing the `{{BKIT_MANAGED_MARKER}}` line from `.bkit/core/.bkit/comparison.md` and `.bkit/core/.bkit/pipeline.md` is never checked.** It is planned work: it appears in `Architecture & Component Changes` under `[MODIFY]`, in `Documentation Updates`, and as decision `1168-retired-doc-sources-drop-managed-marker`. No DONE WHEN, test or Gate item checks it, and no existing test pins the marker in either source (the `BKIT_MANAGED_MARKER` hits in `*.test.ts` all test token rendering). Fix: add to Task 4's DONE WHEN that `grep -c "BKIT_MANAGED_MARKER"` prints 0 for both files.

## OPTIONAL

- **Breaking change 2 has no test.** The plan says that on a project installed by an earlier release, `bkit check` exits 1 and lists the two pending removals until `bkit upgrade` runs. This is also the Edge Cases row "`bkit check` or `bkit upgrade --dry-run` on a 6.3.0 project". The matrix covers only the module-level dry-run write set (Task 2), not the exit code of `check`. Consider adding this to the Task 2 CLI case in `upgrade.integration.test.ts`: before the upgrade, `check` exits 1 and names both paths.
- **Two edge cases are not tested.** The Edge Cases table lists an unreadable or missing `.bkit/version`, separately from a missing entry. It also says uninstall with `--force` / `--nuke` deletes the copy. No matrix row covers either case. Consider a case with a malformed `.bkit/version` in the Task 2 `core.integration.test.ts` block.
- **No error handling is planned for a failed delete in `migrateRetiredDocs`.** If `fs.rmSync(rel)` fails (for example `EACCES` or `EPERM` on a read-only file), nothing catches it, so the whole `upgrade` aborts partway. Consider stating whether a failed delete warns and continues, as the keep branches do, or stops the upgrade, and test the chosen behaviour.
- **The `Derived Test Matrix` Static row names a command, not a file.** Its `Target file` cell is `pnpm bkit:gate:static`, and the column is meant to name a target file. Consider naming the files the static gate checks (`.bkit/core/.bkit/README.md`, `README.md`, `DETAILS.md` …), or keeping the gate in Task 4's DONE WHEN only.
- **One `Process Sketch` line uses `IF` instead of the required `WHEN`.** The line is `IF a copy differs from its recorded hash …`. The scenario rules ask for `WHEN X → THEN Y` lines.
- **The new links in `README.md` and `DETAILS.md` are not checked.** Task 4's grep proves the old link paths are gone but does not prove the new links resolve. That includes the kept anchors such as `#frameworks`. Consider a DONE WHEN check that every rewritten link target exists under `.bkit/core/.bkit/` and that each anchor matches a heading.
- **The kept-copy case is untested past the first upgrade.** After upgrade, an edited copy stays and keeps its old `canonicalHashes` entry. The plan does not say whether `bkit check` then reports anything about that unlisted file. Consider one assertion in the edited-copy case that a following `check` exits 0, or that it shows the expected advisory.

## OUT OF SCOPE

- **A link-resolution check for the human-facing docs.** The check would cover relative links in `README.md` and `DETAILS.md`. It would catch the whole class of breakage that this plan's bkit-repo follow-through avoids by hand. It belongs in its own issue.
- **The `kn-13-canonicalhashes-vs-tier3hashes-distinct-purposes-shar` knowledge correction.** The plan already lists it under `Suggested Scope Expansion`, so it stays out of this plan, as written.
