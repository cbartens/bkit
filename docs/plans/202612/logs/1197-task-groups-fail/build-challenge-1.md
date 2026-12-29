Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit-graphify.sh refresh --worktree` skips the unmerged-paths check that plain `refresh` enforces, snapshotting git conflict markers into the throwaway build and overwriting `docs/capabilities.md` and `DETAILS.md` with corrupted conflict-marked output (and wiping hand-edited sections if a conflict duplicates the `graphify:start` / `graphify:end` markers)
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/graphify/bkit-graphify.sh:468` · **Goal:** in · **Confidence:** proven · **Evidence:** `scripts/graphify/bkit-graphify.sh:293-330,468-475`, `.bkit/templates/scripts/graphify/bkit-graphify.sh:467-474`, `.bkit/core/.bkit/templates.md:844`
  - **DONE WHEN:** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` refuse `refresh --worktree` before snapshotting whenever `git ls-files -u` reports unmerged paths, printing `[graph] the index has unmerged paths — resolve them first` to stderr, exiting 1, and leaving `docs/capabilities.md` and `DETAILS.md` unchanged; all existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched` fails on `bash "$GRAPHIFY" refresh --worktree` exiting `0` and writing conflict markers (`<<<<<<<`) into `docs/capabilities.md` and `DETAILS.md` instead of exiting `1` with `unmerged paths` and keeping both files unchanged.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `planChanged` omits 59 `canonicalHashes`-tracked mirrors (installed `.bkit/*` catalog/config mirrors, `.bkit/version`, `docs/templates/*`, and root managed entry files `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) from `bkitCheck` and omits 36 `instructions.ts` corpus files (`docs/templates/bkit-audit-*.md` and `.agents/rules.md`) from `instructions`, so direct edits or stale mirrors on those paths skip `bkit check` and the instructions dry-run in `bkit:gate:changed`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:103` · **Goal:** in · **Confidence:** proven · **Evidence:** `scripts/gate/bkit-gate-changed.mjs:98-103,262-263`, `.bkit/core/engine/install/manifest.ts:127-166`, `.bkit/core/engine/tools/instructions.ts:238-240`, `.agents/rules.md` § Repo Authoring (`Install to mirror`), `docs/testing.md:730`
  - **DONE WHEN:** `planChanged` schedules `bkitCheck` for every installed mirror directory and file checked by `bkit check` (`docs/templates/`, installed `.bkit/*` mirrors and `.bkit/version` excluding `.bkit/*.jsonl` ledgers and `.bkit/stats.md`, plus `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) and schedules `instructions` for `docs/templates/bkit-audit-*.md` and `.agents/rules.md` (matching `instructions.ts`'s `loadCorpus`), while keeping unrelated files out of both stages and keeping all existing `scripts/gate/bkit-gate-changed.test.mjs` cases green.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md` fails on `planChanged` returning `bkitCheck: false` for `.bkit/workflows.md`, `.bkit/version`, `docs/templates/bkit-plan.md`, `docs/templates/bkit-audit-security.md`, `AGENTS.md`, `CLAUDE.md`, and `GEMINI.md`, and `instructions: false` for `docs/templates/bkit-audit-security.md` and `.agents/rules.md`.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `planChanged` restricts `graphCheck` to `.bkit/core/engine/**/*.ts`, omitting `scripts/harvest/*.mjs`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md` even though all of them directly drive `pnpm bkit:graph:check`, so edits to those files skip the graph stage in `bkit:gate:changed` and fail pre-push or CI later
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:264` · **Goal:** in · **Confidence:** proven · **Evidence:** `scripts/gate/bkit-gate-changed.mjs:264`, `docs/capabilities.md:10,21,27,31-32,137,363`, `DETAILS.md:359`, `scripts/graphify/bkit-graphify-rollup.py:55,104-110`, `docs/testing.md:730`
  - **DONE WHEN:** `planChanged` sets `graphCheck: true` for `.bkit/core/engine/**/*.ts`, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md`, and `DETAILS.md`, `docs/testing.md:730` matches the updated `graph` trigger scope, unrelated files still return `graphCheck: false`, and all existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs` fails on `planChanged` returning `graphCheck: false` for `scripts/harvest/bkit-harvest.mjs`, `scripts/graphify/bkit-graph-drift-rules.json`, `docs/capabilities.md`, and `DETAILS.md`.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** `readTableRoots` treats a blank/whitespace `scripts["format:tables:check"]` as declared with default roots (disagreeing with `declaresScript`) and drops every tracked Markdown file when `format:tables:check` passes `.` as its target root (`f === "." || f.startsWith("./")` matches no normalised path)
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:222` · **Goal:** in · **Confidence:** proven · **Evidence:** `scripts/gate/bkit-gate-changed.mjs:162-167,217-235,271`, `scripts/prettier/bkit-insert-ignore.mjs:31,210-232`
  - **DONE WHEN:** `readTableRoots` returns `null` when `scripts["format:tables:check"]` is empty or whitespace-only (matching `declaresScript`), and `planChanged` matches every non-excluded tracked `.md` file when a parsed table root is `.`; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `planChanged returns empty tableFiles for whitespace format:tables:check and matches tracked Markdown under a dot root` fails on `planChanged(["docs/a.md"], repo).tableFiles` returning `["docs/a.md"]` for `"format:tables:check": "   "` and `[]` for `"format:tables:check": "node scripts/prettier/bkit-insert-ignore.mjs --check ."`.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** `treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits, and symlink file types, so a `bkit:graph:refresh` script can flip the executable bit on an edited file, replace an edited or deleted file with a symlink of matching bytes, or encounter a failing `git diff` / `git ls-files` / `git hash-object` call without `refreshGraph` refusing the commit
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1335` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1335-1349,1613-1652`, `docs/security.md` § Trust boundaries, `.agents/rules.md` § Threat model · **Prior:** C1-13
  - **DONE WHEN:** `treeSnapshot` checks `runGit(...).ok` for every git command (failing closed on snapshot errors), uses `fs.lstatSync` instead of `fs.statSync`, and records entry kind, executable mode bit, and symlink target alongside file hashes so mode flips and symlink swaps outside `docs/capabilities.md` and `DETAILS.md` are caught as `stray` and refused before commit; `dist/commands/workflow/steps.js` is rebuilt and existing `steps.test.ts` graph-refresh tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses a graph refresh that flips executable mode bits or replaces an edited file with a symlink` fails on `steps finish` exiting `0` and committing after `refresh.sh` runs `chmod +x src/a.test.ts` or swaps an edited file for a symlink pointing to identical content.

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** `runCli`'s `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and walks symlinked directories or reads external targets outside the repository, omitting the `fs.lstatSync(...).isFile()` guard enforced by the `format` and `prose` stages
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:795` · **Goal:** in · **Confidence:** likely · **Evidence:** `scripts/gate/bkit-gate-changed.mjs:748-765,795-796`, `scripts/prettier/bkit-insert-ignore.mjs:220`, `docs/testing.md:730` · **Prior:** C1-14
  - **DONE WHEN:** `runCli` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `format` and `prose`) before running `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips tracked markdown symlinks in the tables stage` fails on `bkit-gate-changed.mjs` passing a tracked `.md` symlink pointing to an unformatted external table file into `bkit-insert-ignore.mjs --check` and exiting `1` instead of skipping the symlink.

<!-- bkit:task 6 end -->
