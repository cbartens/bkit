Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A consumer's `.agents/docs.md` has one Project Documents row bkit cannot parse (for example `| Runbook (wiki) | ... |`); the migration moves the map, deletes `docs/components.md`, prints `migrate:` and leaves the index listing the deleted path with no `docs/areas.md` row and no warning
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1124`
  - **DONE WHEN:** `buildUpdatedAreaIndex` no longer returns `null` silently when `index.unparsed` is non-empty. A parsed `docs/components.md` row is still rewritten to `docs/areas.md` (the unparsed guard applies only to inserting a new row, where a duplicate is the risk). When no row can be written, `syncAreaMap` prints a warning naming `.agents/docs.md` and the first unreadable row, as `syncProjectDocs` does with `indexProblem` at line 628. `syncAreaMap` never finishes with `outcome: "migrated"` and `docs/components.md` deleted while `.agents/docs.md` still lists `docs/components.md`. Cross-reference: `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" (`.agents/docs.md` rewrites `docs/components.md` or registers one canonical row) and `docs/architecture.md` § Project documents boundary ("register its row once").
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `never leaves the index listing a deleted docs/components.md when another row is unreadable` fails on an index of `AREA_INDEX_HEADER` + the `docs/components.md` row + `| Runbook (wiki) | ○ | ○ | ○ | ○ | ○ | Ops. |`: after `syncAreaMap(root, { dryRun: false })` the old file is gone, `.agents/docs.md` still contains `docs/components.md`, has no `docs/areas.md` row, and no `console.warn` call names `.agents/docs.md`.

<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Both maps exist and `docs/areas.md` holds a section the old map lacks; the merged write runs out of disk space partway, `fs.writeFileSync` has already truncated `docs/areas.md`, and the canonical map's unique sections are gone while the report says only `incomplete`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1402`
  - **DONE WHEN:** Every overwrite of an existing file in `syncAreaMap` (the merged `docs/areas.md` at line 1402, each link file at line 1420 and `.agents/docs.md` at line 1443) writes a sibling temporary file in the same directory and renames it over the target, removing the temporary file on failure. A failed write leaves the target's original bytes in place. This is a single-file write change, not a multi-file transaction. Cross-reference: plan line 384 ("An error or interruption retains recoverable original content and reports incomplete effects"); `docs/migrations.md` records only that `docs/components.md` stays intact, so the canonical map and link files have no such guarantee today.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.atomic.test.ts` `keeps the canonical map's original bytes when the merged write fails partway` fails on a partial `vi.mock("node:fs")` whose `writeFileSync` truncates any target path containing `docs/areas.md` and then throws `ENOSPC`: with old `## Billing` and new `## Identity` / `Owns sign-in.`, `docs/areas.md` on disk no longer contains `Owns sign-in.` after the run.
    - `.bkit/core/engine/install/project-docs.atomic.test.ts` `keeps a linked document's original bytes when its link rewrite fails partway` fails on the same mock aimed at `docs/architecture.md`: the file is empty after the run instead of still holding `See [map](components.md).`.

<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A consumer runs `bkit upgrade` in a linked worktree (or a submodule, or a reftable repository), where `.git` is a file; `readRepoTags` finds no tags, so a same-repo citation `blob/release-3/docs/components.md` is rewritten to `areas.md`, which does not exist at that tag
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:972`
  - **DONE WHEN:** `readRepoTags` lists tags through Git itself (`git for-each-ref --format=%(refname:strip=2) refs/tags` or `git tag --list`, run with `spawnSync` from `root`, as `readOriginSlug` already does for the origin URL), falling back to the direct `.git/refs/tags` / `.git/packed-refs` reads only when Git is unavailable. Links pinned to any repository tag stay untouched whether `.git` is a directory, a `gitdir:` file or a reftable store. Cross-reference: `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" ("links pinned to any tag or commit of the repository stay untouched"); plan TASK 19 DONE WHEN; `docs/architecture.md` § Environments (producer checkouts run in local Git worktrees, and `/bkit-*` builds run in `.worktrees/`).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `keeps non-semver tag citations when run from a linked worktree` fails on a real `git init` repo with origin `git@github.com:acme/app.git`, a commit, `git tag release-3` and `git worktree add`: `syncAreaMap` run in the worktree rewrites `https://github.com/acme/app/blob/release-3/docs/components.md` to `.../release-3/docs/areas.md`.

<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A README links the map as a badge `[![map](docs/map.svg)](docs/components.md)` or as HTML `<a href="docs/components.md">`; the link scanner does not match either, the old map is deleted, and the link now points at a missing file with nothing reported
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1057`
  - **DONE WHEN:** `rewriteMarkdownLinksToAreaMap` rewrites inline links whose link text contains brackets or an image, and `href="..."` / `src="..."` attributes in HTML outside code fences, through the same `rewriteMapHref` checks. Any remaining reference to `docs/components.md` that the scanner cannot rewrite is reported by path instead of being left silently. Cross-reference: `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" ("Current-checkout Markdown links ... rewrite to `docs/areas.md`").
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `rewrites badge-wrapped and HTML links to the migrated map` fails on a legacy `docs/components.md` and a `README.md` holding both forms: after the run `README.md` still contains `docs/components.md` twice and `report.linksUpdated` does not include `README.md`.

<!-- bkit:task 4 end -->
<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `docs/shared` is a symlink to a directory of shared guides that link `../components.md`; the scan skips the directory without reporting it, the old map is deleted, and those links break with no warning
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1097`
  - **DONE WHEN:** `listConsumerMarkdownFiles` adds every symlinked directory it does not enter to `skipped` (it adds only symlinked `.md` files today), so the existing `area migration skipped` warning names it. Cross-reference: plan line 384 ("Symlinks and out-of-tree links remain outside the mutation set and are reported").
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `reports a symlinked directory the link scan does not enter` fails on a legacy `docs/components.md` plus `docs/shared` symlinked to an out-of-tree directory holding `guide.md` with `[map](../components.md)`: `report.skipped` is `[]` instead of containing `docs/shared`.

<!-- bkit:task 5 end -->
<!-- bkit:task 6 start -->

- [ ] **TASK 6:** The checkout has a submodule `vendor/lib` that is itself a bkit consumer; its `README.md` links its own map as `/docs/components.md`; the parent's migration walks into the submodule, rewrites that link to `/docs/areas.md` (which the submodule does not have) and leaves the submodule dirty
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1102`
  - **DONE WHEN:** `listConsumerMarkdownFiles` does not descend into a directory that holds its own `.git` entry (file or directory), the boundary of a nested repository or submodule, and reports it in `skipped`. Root-absolute `/docs/components.md` links are rewritten only in files of the current checkout. Cross-reference: `docs/architecture.md` § Project documents boundary ("updating current-checkout links"); `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`".
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `leaves links inside a nested repository untouched` fails on a legacy root `docs/components.md`, a `vendor/lib/.git` file (`gitdir: ../../.git/modules/lib`) and `vendor/lib/README.md` with `[map](/docs/areas.md)`: after the run `vendor/lib/README.md` contains `/docs/areas.md`.

<!-- bkit:task 6 end -->
<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A repository with no `docs/components.md` and a `CLAUDE.md` symlinked to `AGENTS.md` (a common layout) gets `area migration skipped 1 Markdown file(s) ... check them for links to docs/components.md: CLAUDE.md` on every install and upgrade, forever, although there is nothing to migrate
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1297`
  - **DONE WHEN:** `syncAreaMap` runs the whole-repository link scan and prints the skipped-file warning only when a legacy `docs/components.md` is being migrated or reconciled (`oldRaw !== null`). The `preserved`, `starter-created` and left-alone outcomes walk no Markdown tree and print no area-migration skip warning, so a completed migration's reruns stay silent as well as byte-identical. Cross-reference: `docs/migrations.md` row "Responsibility map moved to `docs/areas.md`" ("completed reruns write nothing"); the left-alone case already breaks out of the read loop at line 1281 but still lists the tree and warns.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.test.ts` `prints no skipped-file warning when there is no legacy map` fails on a repo with a filled `docs/areas.md`, `AGENTS.md` and `CLAUDE.md` symlinked to it: a spied `console.warn` receives a line containing `area migration skipped`.

<!-- bkit:task 7 end -->
<!-- bkit:task 8 start -->

- [ ] **TASK 8:** On a Windows checkout with `core.autocrlf=true`, `.bkit/trackers.md` is checked out with CRLF; the fence regex in `extractFirstOuterFencedBody` never matches a line ending in `\r`, the installed guide reads as empty, and every upgrade from a fresh clone falsely reports that the embedded tracker guide template changed
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/template-copies.ts:145`
  - **DONE WHEN:** `detectEmbeddedGuideTemplateChanged` normalises `\r\n` and lone `\r` to `\n` in both the installed and the packaged `trackers.md` before extracting and comparing the guide, so a byte-for-byte guide that differs only in line endings reports `false`. A real wording change still reports `true`. Cross-reference: plan line 388 ("identify changes to the embedded guide body") and plan TASK 4 DONE WHEN; `project-docs.ts` already normalises CRLF for the same kind of comparison (`normalizeMapComparisonText`).
  - **TEST FIRST:**
    - `.bkit/core/engine/install/template-copies.test.ts` `detectEmbeddedGuideTemplateChanged ignores CRLF line endings in an unchanged trackers.md` fails on a temp consumer whose `.bkit/trackers.md` is the package's `trackers.md` (from `getBkitDocsRoot()`) with every `\n` replaced by `\r\n`: the function returns `true`.

<!-- bkit:task 8 end -->
<!-- bkit:task 9 start -->

- [ ] **TASK 9:** `docs/areas.md` stops being a regular file between the index write and the delete step (a parallel agent swaps it for a symlink); `syncAreaMap` returns `incomplete` without printing anything, and both callers discard the report, so install and upgrade finish with no trace of the unfinished migration
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/project-docs.ts:1465`
  - **DONE WHEN:** The `could not be verified before retiring` branch prints its error through `console.warn` with `LOG_PREFIX`, like every other `incomplete` branch in `syncAreaMap`, so each non-test `incomplete`, `unsafe` and `conflict` return prints at least one line. Cross-reference: plan line 384 ("reports incomplete effects"); `runCoreModule` (`.bkit/core/engine/install/modules/core.ts`) and `runUpgradeCommand` (`.bkit/core/engine/commands/install/upgrade.ts`) ignore the returned `AreaMapMigrationReport`, so the console line is the only report.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/project-docs.atomic.test.ts` `warns when the canonical map cannot be verified before retiring the old map` fails on a partial `vi.mock("node:fs")` whose `writeFileSync`, after writing `.agents/docs.md`, replaces `docs/areas.md` with a symlink: the report is `incomplete` but a spied `console.warn` receives no line containing `could not be verified`.

<!-- bkit:task 9 end -->
