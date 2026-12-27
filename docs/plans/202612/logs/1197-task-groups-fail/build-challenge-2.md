Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit-graphify.sh refresh --worktree` and its shipped consumer template still allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index, TOCTOU/lock-collision race window on shared hosts, and untrapped cleanup leak on signal termination
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/graphify/bkit-graphify.sh:469` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `scripts/graphify/bkit-graphify.sh:16`, `scripts/graphify/bkit-graphify.sh:468-473`, `.bkit/templates/scripts/graphify/bkit-graphify.sh:16`, `.bkit/templates/scripts/graphify/bkit-graphify.sh:467-472`, `docs/security.md:144` (§ Workflow comment ownership), `docs/security.md:281` (§ Shell-Edit Inspection) · **Prior:** C1-12
  - **DONE WHEN:** Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d "${TMPDIR:-/tmp}/graph-index-XXXXXX"`, set `scratch_index="$scratch_dir/index"`, remove `$scratch_dir` immediately after snapshotting and via `trap` during the snapshot (before `at_commit` installs its own `EXIT` trap), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.
  - **TEST FIRST:**
    - `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree stores its scratch index inside a private 0700 directory instead of mktemp -u in TMPDIR` fails on `GIT_INDEX_FILE` being placed directly inside `$TMPDIR` (with `dirname "$GIT_INDEX_FILE"` equal to `$TMPDIR` rather than a `0700` subdirectory) during `git read-tree HEAD`.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits and symlink file types, so a `bkit:graph:refresh` script can set the executable bit on an edited test file, replace an edited or deleted file with a symlink, or trigger a failed `git ls-files` without `refreshGraph` refusing the commit
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1335` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1335-1350`, `.bkit/core/engine/commands/workflow/steps.ts:1639-1653`, `dist/commands/workflow/steps.js:1059-1073`, `docs/security.md:276` (§ Shell-Edit Inspection) · **Prior:** C1-13
  - **DONE WHEN:** `treeSnapshot` checks `runGit(...).ok` for every git invocation (failing closed if snapshot capture fails), uses `fs.lstatSync` instead of `fs.statSync`, and records entry kind, executable mode and symlink target alongside file content hashes so mode changes and symlink swaps outside `docs/capabilities.md` and `DETAILS.md` are caught as `stray` and refused before commit; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` graph-refresh tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses mode or symlink changes made by a successful graph refresh` fails on a successful `bkit:graph:refresh` changing `src/a.test.ts` to executable (`chmod +x`) or replacing it with a symlink to identical bytes being committed with exit 0 instead of refused with `HEAD` unchanged.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `restoreGraphOutputs` in `steps finish` writes saved graph bytes with `fs.writeFileSync` without checking `lstatSync` or removing symlinks and directories first, so a `bkit:graph:refresh` script that replaces `docs/capabilities.md` or `DETAILS.md` with a symlink causes rollback to overwrite the symlink target (including files outside the repository) and leave the symlink behind, or throws uncaught `EISDIR` on a directory inside `finally`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1590` · **Goal:** in · **Confidence:** likely · **Evidence:** `.bkit/core/engine/commands/workflow/steps.ts:1583-1599`, `.bkit/core/engine/commands/workflow/steps.ts:1656-1672`, `dist/commands/workflow/steps.js:1276-1292`, `docs/security.md:276` (§ Shell-Edit Inspection)
  - **DONE WHEN:** `restoreGraphOutputs` removes any symlink or directory at `abs` with `fs.rmSync(abs, { recursive: true, force: true })` (checked via `fs.lstatSync`) before calling `fs.writeFileSync(abs, bytes)`, uses `{ recursive: true, force: true }` when `bytes === null`, and isolates per-entry errors so a failure on one graph output never skips restoring the other or crashes `finally`; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` graph-refresh rollback tests still pass.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish graph rollback unlinks a replaced symlink instead of overwriting its target` fails on a failing `bkit:graph:refresh` replacing `docs/capabilities.md` with a symlink to a sibling file causing `restoreGraphOutputs` to overwrite that sibling file with `"old capabilities\n"` and leave `docs/capabilities.md` as a symlink.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:796` · **Goal:** unnamed-attacker · **Confidence:** likely · **Evidence:** `scripts/gate/bkit-gate-changed.mjs:747-766`, `scripts/gate/bkit-gate-changed.mjs:795-796`, `scripts/prettier/bkit-insert-ignore.mjs:221-235`, `docs/security.md:276` (§ Shell-Edit Inspection) · **Prior:** C1-14
  - **DONE WHEN:** `runCli` in `scripts/gate/bkit-gate-changed.mjs` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `prose` and `format`) before invoking `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `changed gate skips tracked markdown symlinks in the tables stage` fails on a tracked symlink `docs/link.md` pointing to an unformatted markdown file or directory outside the repository causing the `tables` stage to follow the symlink and exit non-zero instead of skipping it.

<!-- bkit:task 4 end -->
