diff --git a/.bkit/templates/scripts/graphify/bkit-graphify.sh b/.bkit/templates/scripts/graphify/bkit-graphify.sh
index e00fbac2c..ce5b0dde4 100755
--- a/.bkit/templates/scripts/graphify/bkit-graphify.sh
+++ b/.bkit/templates/scripts/graphify/bkit-graphify.sh
@@ -465,6 +465,10 @@ case "${1:-build}" in
       *) echo "[graph] unknown refresh option: $2" >&2; usage >&2; exit 1 ;;
     esac
     if [ "$mode" = worktree ]; then
+      if [ -n "$(git ls-files -u)" ]; then
+        echo "[graph] the index has unmerged paths — resolve them first" >&2
+        exit 1
+      fi
       scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
       rc=0
       staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree') || rc=$?
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9bed76590..a2ddd242c 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -963,3 +963,9 @@
 {"schema":3,"ts":1798346365849,"firstTs":1798346365849,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1335-6a2c4807","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits and symlink file types, so a `bkit:graph:refresh` script can set the executable bit on an edited test file, replace an edited or deleted file with a symlink, or trigger a failed `git ls-files` without `refreshGraph` refusing the commit","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1335: `treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits and symlink file types, so a `bkit:graph:refresh` script can set the executable bit on an edited test file, replace an edited or deleted file with a symlink, or trigger a failed `git ls-files` without `refreshGraph` refusing the commit. Done when: `treeSnapshot` checks `runGit(...).ok` for every git invocation (failing closed if snapshot capture fails), uses `fs.lstatSync` instead of `fs.statSync`, and records entry kind, executable mode and symlink target alongside file content hashes so mode changes and symlink swaps outside `docs/capabilities.md` and `DETAILS.md` are caught as `stray` and refused before commit; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` graph-refresh tests still pass.","source":".bkit/core/engine/commands/workflow/steps.ts:1335","status":"OPEN"}
 {"schema":3,"ts":1798346365855,"firstTs":1798346365855,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-scripts-gate-bkit-gate-changed-mjs-761-05739f18","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:761: The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`. Done when: `runCli` in `scripts/gate/bkit-gate-changed.mjs` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `prose` and `format`) before invoking `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.","source":"scripts/gate/bkit-gate-changed.mjs:761","status":"OPEN"}
 {"schema":3,"ts":1798346365856,"firstTs":1798346365856,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-out-of-goal-scripts-graphify-bkit-graphify-sh-469-c3f240f4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`bkit-graphify.sh refresh --worktree` and its shipped consumer template allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index and TOCTOU/lock-collision window on shared hosts and leaking the file permanently when `git add -A` or `git write-tree` fails under `set -euo pipefail`","description":"Out-of-goal MEDIUM build challenge finding at scripts/graphify/bkit-graphify.sh:469: `bkit-graphify.sh refresh --worktree` and its shipped consumer template allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index and TOCTOU/lock-collision window on shared hosts and leaking the file permanently when `git add -A` or `git write-tree` fails under `set -euo pipefail`. Done when: Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, store `scratch_index` inside that directory, capture snapshot failure without `set -e` skipping cleanup (removing the scratch directory via `trap` and emitting `[graph] could not snapshot the working tree`), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.. Tests: `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree stores its scratch index in a private 0700 directory and cleans it up on snapshot failure` fails on `GIT_INDEX_FILE` being placed directly inside `$TMPDIR` rather than a `0700` subdirectory and remaining on disk in `$TMPDIR` without `[graph] could not snapshot the working tree` when `git add -A` exits non-zero after `git read-tree HEAD`.","remediation":"Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, store `scratch_index` inside that directory, capture snapshot failure without `set -e` skipping cleanup (removing the scratch directory via `trap` and emitting `[graph] could not snapshot the working tree`), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.","source":"scripts/graphify/bkit-graphify.sh:469","status":"OPEN"}
+{"schema":3,"ts":1798387291155,"firstTs":1798387291155,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-scripts-gate-bkit-gate-changed-mjs-222-e92c1ca9","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`readTableRoots` treats a blank/whitespace `scripts[\"format:tables:check\"]` as declared with default roots (disagreeing with `declaresScript`) and drops every tracked Markdown file when `format:tables:check` passes `.` as its target root (`f === \".\" || f.startsWith(\"./\")` matches no normalised path)","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:222: `readTableRoots` treats a blank/whitespace `scripts[\"format:tables:check\"]` as declared with default roots (disagreeing with `declaresScript`) and drops every tracked Markdown file when `format:tables:check` passes `.` as its target root (`f === \".\" || f.startsWith(\"./\")` matches no normalised path). Done when: `readTableRoots` returns `null` when `scripts[\"format:tables:check\"]` is empty or whitespace-only (matching `declaresScript`), and `planChanged` matches every non-excluded tracked `.md` file when a parsed table root is `.`; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.","source":"scripts/gate/bkit-gate-changed.mjs:222","status":"OPEN"}
+{"schema":3,"ts":1798387291157,"firstTs":1798387291157,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1335-d8f169c6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits, and symlink file types, so a `bkit:graph:refresh` script can flip the executable bit on an edited file, replace an edited or deleted file with a symlink of matching bytes, or encounter a failing `git diff` / `git ls-files` / `git hash-object` call without `refreshGraph` refusing the commit","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1335: `treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits, and symlink file types, so a `bkit:graph:refresh` script can flip the executable bit on an edited file, replace an edited or deleted file with a symlink of matching bytes, or encounter a failing `git diff` / `git ls-files` / `git hash-object` call without `refreshGraph` refusing the commit. Done when: `treeSnapshot` checks `runGit(...).ok` for every git command (failing closed on snapshot errors), uses `fs.lstatSync` instead of `fs.statSync`, and records entry kind, executable mode bit, and symlink target alongside file hashes so mode flips and symlink swaps outside `docs/capabilities.md` and `DETAILS.md` are caught as `stray` and refused before commit; `dist/commands/workflow/steps.js` is rebuilt and existing `steps.test.ts` graph-refresh tests still pass.","source":".bkit/core/engine/commands/workflow/steps.ts:1335","status":"OPEN"}
+{"schema":3,"ts":1798387291158,"firstTs":1798387291158,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-scripts-gate-bkit-gate-changed-mjs-795-a64475c0","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`runCli`'s `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and walks symlinked directories or reads external targets outside the repository, omitting the `fs.lstatSync(...).isFile()` guard enforced by the `format` and `prose` stages","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:795: `runCli`'s `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and walks symlinked directories or reads external targets outside the repository, omitting the `fs.lstatSync(...).isFile()` guard enforced by the `format` and `prose` stages. Done when: `runCli` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `format` and `prose`) before running `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.","source":"scripts/gate/bkit-gate-changed.mjs:795","status":"OPEN"}
+{"schema":3,"ts":1798387291159,"firstTs":1798387291159,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1590-499e316e","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`restoreGraphOutputs` in `steps finish` writes saved graph bytes with `fs.writeFileSync` without checking `lstatSync` or removing symlinks and directories first, so a `bkit:graph:refresh` script that replaces `docs/capabilities.md` or `DETAILS.md` with a symlink causes rollback to overwrite the symlink target (including files outside the repository) and leave the symlink behind, or throws uncaught `EISDIR` on a directory inside `finally`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1590: `restoreGraphOutputs` in `steps finish` writes saved graph bytes with `fs.writeFileSync` without checking `lstatSync` or removing symlinks and directories first, so a `bkit:graph:refresh` script that replaces `docs/capabilities.md` or `DETAILS.md` with a symlink causes rollback to overwrite the symlink target (including files outside the repository) and leave the symlink behind, or throws uncaught `EISDIR` on a directory inside `finally`. Done when: `restoreGraphOutputs` removes any symlink or directory at `abs` with `fs.rmSync(abs, { recursive: true, force: true })` (checked via `fs.lstatSync`) before calling `fs.writeFileSync(abs, bytes)`, uses `{ recursive: true, force: true }` when `bytes === null`, and isolates per-entry errors so a failure on one graph output never skips restoring the other or crashes `finally`; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` graph-refresh rollback tests still pass.","source":".bkit/core/engine/commands/workflow/steps.ts:1590","status":"OPEN"}
+{"schema":3,"ts":1798387291160,"firstTs":1798387291160,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-scripts-gate-bkit-gate-changed-mjs-796-05739f18","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:796: The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`. Done when: `runCli` in `scripts/gate/bkit-gate-changed.mjs` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `prose` and `format`) before invoking `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.","source":"scripts/gate/bkit-gate-changed.mjs:796","status":"OPEN"}
+{"schema":3,"ts":1798387291161,"firstTs":1798387291161,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-out-of-goal-scripts-graphify-bkit-graphify-sh-469-a73e14c3","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`bkit-graphify.sh refresh --worktree` and its shipped consumer template still allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index, TOCTOU/lock-collision race window on shared hosts, and untrapped cleanup leak on signal termination","description":"Out-of-goal MEDIUM build challenge finding at scripts/graphify/bkit-graphify.sh:469: `bkit-graphify.sh refresh --worktree` and its shipped consumer template still allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index, TOCTOU/lock-collision race window on shared hosts, and untrapped cleanup leak on signal termination. Done when: Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, set `scratch_index=\"$scratch_dir/index\"`, remove `$scratch_dir` immediately after snapshotting and via `trap` during the snapshot (before `at_commit` installs its own `EXIT` trap), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.. Tests: `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree stores its scratch index inside a private 0700 directory instead of mktemp -u in TMPDIR` fails on `GIT_INDEX_FILE` being placed directly inside `$TMPDIR` (with `dirname \"$GIT_INDEX_FILE\"` equal to `$TMPDIR` rather than a `0700` subdirectory) during `git read-tree HEAD`.","remediation":"Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, set `scratch_index=\"$scratch_dir/index\"`, remove `$scratch_dir` immediately after snapshotting and via `trap` during the snapshot (before `at_commit` installs its own `EXIT` trap), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.","source":"scripts/graphify/bkit-graphify.sh:469","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index 6a68648c4..77e395ea4 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -727,7 +727,7 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 
 - **Raw Vitest:** `vitest.test-lock.ts` makes heavy root runs queue for the machine-wide `tests` lock in global setup; runs filtered entirely to existing files, watch mode, CI and nested runs with a live owner bypass acquisition. The lock script keeps its 60-second default wait without a TTY and honours an inherited wait budget. When the config loads, `testWorkers` sets `maxWorkers` from an inherited `BKIT_TEST_WORKERS`, else no limit under `CI=true` / `CI=1`, else the `workers` value of `bash scripts/ci/bkit-machine-lock.sh slots`, so the script is the only place that holds the slot rule (for example 4 workers on 10 local cores). The global setup then asks the lock for the same slot count and takes whichever slot is free, so a raw run and a gate hold both slots at once; it waits only while every slot is held. `BKIT_TEST_SLOTS=1` gives one slot at full width.
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant or set with `vi.setConfig`, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
-- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `mirror` also runs for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files outside `docs/plans` and `docs/audits` (`tables`). Runs every stage, and exits 1 when any fails.
+- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage); Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `mirror` also runs for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files outside `docs/plans` and `docs/audits` (`tables`). Runs every stage, and exits 1 when any fails.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
 - **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. The first try writes nothing: it prints each source's old ceiling, change and new ceiling, and the command to run after the owner's yes in chat, which adds `--approved` with the new counts (`docs/security.md` § Word ceiling update). It refuses when those counts are no longer the current totals. No workflow or hook calls it. It refuses when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; `lower --worktree` counts the files on disk instead, with no `git add`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 571f04d88..8d1406bfe 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -100,7 +100,35 @@ const AGENT_SOURCE_FILES = new Set([
   ".bkit/authoring.md",
   ".bkit/core/AGENTS.md",
 ]);
-const MIRROR_PREFIXES = [".claude/", ".cursor/", ".opencode/", ".codex/", ".agents/"];
+const MIRROR_PREFIXES = [
+  ".claude/",
+  ".cursor/",
+  ".opencode/",
+  ".codex/",
+  ".agents/",
+  "docs/templates/",
+];
+const ROOT_MIRROR_FILES = new Set(["AGENTS.md", "CLAUDE.md", "GEMINI.md"]);
+const INSTALLED_AUDIT_TEMPLATE = /^docs\/templates\/bkit-audit-[^/]+\.md$/;
+const isInstalledBkitMirror = (f) =>
+  f.startsWith(".bkit/") &&
+  !f.slice(".bkit/".length).includes("/") &&
+  !f.endsWith(".jsonl") &&
+  f !== ".bkit/stats.md";
+const isMirrorFile = (f) =>
+  MIRROR_PREFIXES.some((p) => f.startsWith(p)) ||
+  ROOT_MIRROR_FILES.has(f) ||
+  isInstalledBkitMirror(f);
+const isInstructionsFile = (f) =>
+  isAgentSource(f) || f === ".agents/rules.md" || INSTALLED_AUDIT_TEMPLATE.test(f);
+const HARVEST_SOURCE = /^scripts\/harvest\/[^/]+\.(?:mjs|js|ts)$/;
+const GRAPHIFY_RULES = /^scripts\/graphify\/bkit-graph-[^/]+-rules\.json$/;
+const GRAPH_OUTPUT_DOCS = new Set(["docs/capabilities.md", "DETAILS.md"]);
+const isGraphInput = (f) =>
+  (f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")) ||
+  HARVEST_SOURCE.test(f) ||
+  GRAPHIFY_RULES.test(f) ||
+  GRAPH_OUTPUT_DOCS.has(f);
 const RECORD_TREES = ["docs/plans/", "docs/audits/"];
 /** Extensions and dotfile names prettier formats; any other changed file would only be skipped by --ignore-unknown. */
 const PRETTIER_EXTENSIONS = new Set([
@@ -259,9 +287,9 @@ export function planChanged(files, root = ROOT) {
   const agentChanged = normalised.some(isAgentSource);
   return {
     slopDelta: normalised.some((f) => CODE_FILE.test(f)),
-    instructions: agentChanged,
-    bkitCheck: agentChanged || normalised.some((f) => MIRROR_PREFIXES.some((p) => f.startsWith(p))),
-    graphCheck: normalised.some((f) => f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")),
+    instructions: normalised.some(isInstructionsFile),
+    bkitCheck: agentChanged || normalised.some(isMirrorFile),
+    graphCheck: normalised.some(isGraphInput),
     tableFiles:
       tableRoots === null
         ? []
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index bce8a63ef..ddb9b6c29 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -207,6 +207,50 @@ test("planChanged schedules instructions and bkitCheck for host hook drivers and
   }
 });
 
+test("planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md", () => {
+  for (const input of [
+    ".bkit/workflows.md",
+    ".bkit/version",
+    "docs/templates/bkit-plan.md",
+    "docs/templates/bkit-audit-security.md",
+    "AGENTS.md",
+    "CLAUDE.md",
+    "GEMINI.md",
+  ]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.bkitCheck, true, `${input}: expected bkitCheck=true`);
+  }
+
+  for (const input of ["docs/templates/bkit-audit-security.md", ".agents/rules.md"]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.instructions, true, `${input}: expected instructions=true`);
+  }
+
+  for (const input of [".bkit/issues.jsonl", ".bkit/stats.md", "README.md"]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.bkitCheck, false, `${input}: expected bkitCheck=false`);
+    assert.equal(plan.instructions, false, `${input}: expected instructions=false`);
+  }
+});
+
+test("planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs", () => {
+  for (const input of [
+    "scripts/harvest/bkit-harvest.mjs",
+    "scripts/graphify/bkit-graph-drift-rules.json",
+    "scripts/graphify/bkit-graph-eager-rules.json",
+    "docs/capabilities.md",
+    "DETAILS.md",
+  ]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.graphCheck, true, `${input}: expected graphCheck=true`);
+  }
+
+  for (const input of ["README.md", "docs/testing.md", "scripts/gate/bkit-gate-changed.mjs"]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.graphCheck, false, `${input}: expected graphCheck=false`);
+  }
+});
+
 /**
  * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
  * .gitignore'd paths, so a probe there would never reach the format check.
diff --git a/scripts/graphify/bkit-graphify.sh b/scripts/graphify/bkit-graphify.sh
index 9aa9ade50..b8c3cdfe3 100755
--- a/scripts/graphify/bkit-graphify.sh
+++ b/scripts/graphify/bkit-graphify.sh
@@ -466,6 +466,10 @@ case "${1:-build}" in
       *) echo "[graph] unknown refresh option: $2" >&2; usage >&2; exit 1 ;;
     esac
     if [ "$mode" = worktree ]; then
+      if [ -n "$(git ls-files -u)" ]; then
+        echo "[graph] the index has unmerged paths — resolve them first" >&2
+        exit 1
+      fi
       scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
       rc=0
       staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree') || rc=$?
diff --git a/tests/shell/bkit-graphify-refresh.bats b/tests/shell/bkit-graphify-refresh.bats
index 279826506..94aafe66a 100644
--- a/tests/shell/bkit-graphify-refresh.bats
+++ b/tests/shell/bkit-graphify-refresh.bats
@@ -155,3 +155,27 @@ STANDIN
   remaining=$(find "$snap_tmp" -maxdepth 1 -name 'graph-index-*')
   [ -z "$remaining" ]
 }
+
+@test "refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched" {
+  git checkout -q -b side
+  echo side-change > src.txt
+  git add src.txt
+  git commit -q -m side
+  git checkout -q -
+  echo main-change > src.txt
+  git add src.txt
+  git commit -q -m main
+  run git merge side
+  [ "$status" -ne 0 ]
+  [ -n "$(git ls-files -u)" ]
+  local before_caps before_details rc=0
+  before_caps="$(cat docs/capabilities.md)"
+  before_details="$(cat DETAILS.md)"
+  bash "$GRAPHIFY" refresh --worktree >"$WORK/stdout.txt" 2>"$WORK/stderr.txt" || rc=$?
+  [ "$rc" -eq 1 ]
+  grep -q 'the index has unmerged paths — resolve them first' "$WORK/stderr.txt"
+  [ "$(cat docs/capabilities.md)" = "$before_caps" ]
+  [ "$(cat DETAILS.md)" = "$before_details" ]
+  run grep -q '<<<<<<<' docs/capabilities.md DETAILS.md
+  [ "$status" -ne 0 ]
+}
