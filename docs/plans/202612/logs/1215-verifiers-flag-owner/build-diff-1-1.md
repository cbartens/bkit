diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
index 008bf9b34..dc4deff93 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-verify.md
@@ -62,7 +62,7 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -71,7 +71,7 @@ tools:
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -80,26 +80,27 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -109,7 +110,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.bkit/core/prompts/bkit-build-plan-verify.md b/.bkit/core/prompts/bkit-build-plan-verify.md
index 244678748..9e2cc1cd9 100644
--- a/.bkit/core/prompts/bkit-build-plan-verify.md
+++ b/.bkit/core/prompts/bkit-build-plan-verify.md
@@ -64,7 +64,7 @@ autoCompactWindow: 300000
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -73,7 +73,7 @@ autoCompactWindow: 300000
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -82,26 +82,27 @@ autoCompactWindow: 300000
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -111,7 +112,7 @@ autoCompactWindow: 300000
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 04a02b025..47da4d8fb 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10507,7 +10507,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Pre-merge CI** | Ship re-resolves CI against the PR head it is about to merge (`bkit runs gate` at Step 10), not the read taken at Step 2: on Path B the Step 4 merge of `origin/dev` moves the head before `gh pr merge`, so the earlier read describes a SHA that is no longer being merged. A failed query is not a pass — an API error (403 on PAT scope, for one) is gate code 20, never green. Anything short of a `completed` run whose capstone concluded `success` refuses the merge. |
 | **Artifact tree** | A subagent's artifact is asserted under the working directory its dispatch supplied: `{WORKTREE_PATH}` for every worktree-phase agent, ship's included. The subagent's reported path is not evidence: the working-directory line in the dispatch Context is prose, and agents have written to the main checkout despite it. design / plan additionally assert no `{FID}` artifact is left untracked in the main checkout before the close squash — an untracked file at the same path makes `git merge --squash` fail with `untracked working tree files would be overwritten`. |
 | **Main-checkout staging** | Every `git add` and every `git commit` that targets the main checkout carries an explicit pathspec. `add` alone is not enough: a pathspec-less `git commit` commits the whole index, sweeping in work a user staged themselves. Worktree-phase `git add -A` is unrestricted, because that tree holds only this feature's work. |
-| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (the `bkit.workflows.worktree.copy` entries and `.bkit/.env` excepted) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
+| **Close squash** | design / plan close, every runtime: `bkit branches land` fetches `origin/dev`, adds a detached `.worktrees/_land-{FID}` there, squashes `{BRANCH}` into it with `-X ours`, then appends back any `.jsonl` row the branch added that the squash dropped (a ledger without `merge=union`, e.g. a consumer's `.bkit/friction.jsonl`). Non-zero squash, staged non-doc files (`CLOSE_DOCS`; a staged path that is local `dev`'s own content — a branch carrying unpushed `dev` commits — is named as such, with the unpushed count and `git push origin dev`), or a staged `{FID}-design.md` / `{FID}-plan.md` blob that differs from the branch's → stop; nothing pushed, branch and worktree kept — presence on `dev` proves nothing on a re-run, and `-X ours` keeps `dev`'s side of a conflicting hunk. Roadmap row, then commit via `bkit ledgers commit --squash-of={BRANCH}` and `git push origin HEAD:dev`. Push rejected because `dev` moved → drop the throwaway worktree, refetch, rebuild, push again: `LAND_ATTEMPTS` pushes, waits doubling from `LAND_BACKOFF_START_S` to `LAND_BACKOFF_CAP_S` with jitter; all used → exit 8, nothing landed. A push with no server answer → exit 8, nothing landed, no PR. A server refusal → PR close (roadmap commit on the branch in the checkout holding it, push, open or reuse the PR, squash-merge; a refused merge on an OPEN PR → merge `origin/dev`'s `docs/` and ledger commits into the branch in the checkout holding it (ledger conflicts union, other `docs/` conflicts take `dev`; any other conflict → exit 17) and push, then retry on the same schedule, then exit 17 with the PR left open — never GitHub's server-side update-branch, which ignores `merge=union` and conflicts on every ledger both sides appended to). The throwaway worktree is removed on every path. `RUNTIME_DEVPUSHES=true` only, after landing: local `dev` fast-forwards to the landed commit when that is a pure fast-forward (`merge --ff-only` when the main checkout is on `dev`, else the pointer alone); local `dev` already past the landed commit and on `origin/dev` (a later close fast-forwarded it) → `current`; local-only commits on `dev` (listed as `origin/dev..dev`) or git refusing (an uncommitted edit the move would overwrite) skip it with a log line, never failing the close; then the workflow-created worktree and `feat/{FID}` go. Nothing is deleted until `origin/dev` holds the branch's work: any file the branch changed that differs on `origin/dev` (`.jsonl`: any line the branch added that `origin/dev` lacks; `docs/roadmap.md` excepted) → exit 18, branch and worktree kept; uncommitted or untracked files in `.worktrees/{FID}` (excepted: the `bkit.workflows.worktree.copy` entries, `.bkit/.env`, and, when they are the only change and nothing is staged, the `engine-call` rows the engine appended after `HEAD` to the run's `status.jsonl`) → close succeeds, worktree and branch kept (`worktree.reason: uncommitted`) with the file list logged. The main checkout is never written to: the `close-transport` row is written only when the run's own checkout is the branch (`RUNTIME_DEVPUSHES=false`); otherwise its `shape` / `sha` / `scan` go to a log line and the cross-check reads the landed commit's copy. Gate 12 reads `status.jsonl` from `origin/dev` (`bkit steps gate --ref=origin/dev`), so it passes whether or not local `dev` moved. |
 ```
 
 ### tracker-writes-are-best-effort
@@ -11927,7 +11927,7 @@ Give it that name as one literal string, not a name built when the tests run (a
 ```text
 **Role:** Senior verifier checking that plan deliverables actually exist in the codebase.
 Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+Each entry ends `— Fixable: true` or `— Fixable: false`.
 Determine `Mode` from input Context (`Group` or `Holistic`).
 **If** `Mode` = `Group`:
 The supplied briefs' task blocks are the work.
@@ -11935,7 +11935,7 @@ Judge them against the supplied group diff (the changes since the group started)
 **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
 Check that every task field and gate maps to real changes in the codebase.
 Find missing components, skipped steps and unimplemented edge cases.
-A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 **If** `Mode` = `Holistic`:
 Run the same task and gate check across every group of the plan.
 Check the integration between groups:
@@ -11944,25 +11944,26 @@ The API contracts match.
 Shared state is consistent.
 Cross-domain boundaries are respected.
 Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-`Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+`Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
 **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
 `delete-still-referenced` → read each hit:
 **If** the hit is a different thing with the same name → no gap.
 **Else** → `Fixable: true`.
-`Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+`Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
 `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
 **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
 **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
 **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
 **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
 `Enforced: false` → record the reason in `Notes`. No gap.
-`Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+`Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
 A gap you leave `Fixable: false` is a `FAIL`.
 For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
 `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
 A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
 **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
 **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
 **If** the task is not satisfied, or its work is missing:
 Leave it off that line, and append its log entry.
@@ -11971,13 +11972,13 @@ Set `Failures` = the count of unresolved gaps.
 Set `Fixable`:
 **If** any of those gaps is `Fixable: true` → `true`.
 **Else** → `false`.
-Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
 Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
 **If** any unresolved gap is `Fixable: false` → `FAIL`.
 **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
 **If** `Mode` = `Holistic` **and** the `Groups Verified` count differs from the plan's group count → `CONCERNS`.
 **Else** → `PASS`.
-`Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
+`Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
 ```
 
 #### bkit-debug-abort-handover
diff --git a/.bkit/version b/.bkit/version
index 41c1aeda5..864aa704b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -21,7 +21,7 @@
     ".claude/agents/bkit-build-challenge-2.md": "2512c68e28fed0c5f9dd7e623570c1b09800585a16490085ed1973634239eaa5",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
     ".claude/agents/bkit-build-plan-gaps-remediate.md": "fa904207992738587ebf3512f3393d54ac69a101a9633e428f99debb56ccc435",
-    ".claude/agents/bkit-build-plan-verify.md": "ce451f7bc06c3de052c8495e2f55904c16a7eaa271f8d601f7ed30daa5bafeca",
+    ".claude/agents/bkit-build-plan-verify.md": "f3364902995ef2eb3f1652c31984ad159b1bee50d80166d38c4124eeccb789d4",
     ".claude/agents/bkit-debug-abort-handover.md": "41290d660abf1af6d4ed3f92911a76ecf2c493d247462acef0589cd2de4b1a1a",
     ".claude/agents/bkit-debug-failure-diagnose.md": "afec54cb0180bb77489c0be0d42a89510eb5c5f4da6f865abfa37f67d233870d",
     ".claude/agents/bkit-debug-failure-remediate.md": "58c63015437327bfbfcee01f4c198b5c88d0e464bd6bad0198aa9934ab8d11cd",
@@ -53,7 +53,7 @@
     ".cursor/agents/bkit-build-challenge-2.md": "c84e4c1059f99b9a4475e4c4c61ac69ce50ee0f4f93aa8075a4cf694f2420c1a",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
     ".cursor/agents/bkit-build-plan-gaps-remediate.md": "2dd9a4684e85999a040df0cf81be0c08d2d33c848f11b7308680fe898462cd10",
-    ".cursor/agents/bkit-build-plan-verify.md": "ca5db7a338b8ae7c18ba9e6a514cefbe4884498c89620d84c8c4e61e0ed78c61",
+    ".cursor/agents/bkit-build-plan-verify.md": "9aec25b9e8a5463a68cadb20667e0c06add2caacf232796361ece9e3a5b15f2d",
     ".cursor/agents/bkit-debug-abort-handover.md": "f121e816cf473e2ffc5cd15be88232d7320826e50f9ca32bc70c0d9c83700178",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "67a2eeaf23495ad9114a9bd0b71a1402768de0989480c6d964e89257cf495951",
     ".cursor/agents/bkit-debug-failure-remediate.md": "35a5ec36bb296b93950408f3ef9b780940dd015526544fcf4114392428c8bb47",
@@ -79,7 +79,7 @@
     ".opencode/agents/bkit-build-challenge-2.md": "efb311c27af98553d83b6d8472018f2ee1f9479ebd2245b9395d88f18ece0d70",
     ".opencode/agents/bkit-build-install-skills.md": "0708da65441cd8554bf20b19bdcdb7dd81efd95346ec9a8721b52a33d4b2378a",
     ".opencode/agents/bkit-build-plan-gaps-remediate.md": "45cd5a59ca3b272a7c2c54c2ebf3fead4ea8a5365ffa50bb8978b64c7b1a82b7",
-    ".opencode/agents/bkit-build-plan-verify.md": "8fc34baf1908c08a22f5030d16446fd66656be4b3b4bc8a14a1dc9302cce2828",
+    ".opencode/agents/bkit-build-plan-verify.md": "d8b1a9c3bc2aa9df3d67657b24f46ae97916ba72a36357ab88d03d656a7a14f0",
     ".opencode/agents/bkit-debug-abort-handover.md": "1292bda556da8b149b173a08fcc0033c7f309a160f596331c75185da08e74a3c",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "d5ce258727e22b8f186d39be0fd7a9cad00ca1a6a44b276c5686c44e56f8b726",
     ".opencode/agents/bkit-debug-failure-remediate.md": "df880cc17ce864db4a709faef591e1d2433c346d288084dd0289791c8177583d",
@@ -119,7 +119,7 @@
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
     ".codex/agents/bkit-build-plan-current.toml": "9c3654bc337c267d94180b120cae0fd16d76628d08b93cfdaa50936f0c8a2e17",
     ".codex/agents/bkit-build-plan-gaps-remediate.toml": "630c3e354d0371e33d4aefc2dd031905f2fa184cc5f44b66cde3f900070772c3",
-    ".codex/agents/bkit-build-plan-verify.toml": "ae55f1cede71ad42a02abf42b7639e0a9dd7180f5c2165fa85e4d17138584324",
+    ".codex/agents/bkit-build-plan-verify.toml": "1851fc01a8318baf6b2e618b84f0eb6ab02b5a5d842815038b0ed0aa0d12e47a",
     ".codex/agents/bkit-debug-abort-handover.toml": "b4615a7e65b82f16e8dc7b24b569f475ee6704ccd8fc6e415d25dd6f938a9df0",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "e88971c5cf936188e70af4f2ba226964711309224c37ffa94c515da5d68662b9",
     ".codex/agents/bkit-debug-failure-remediate.toml": "30092bd1c3cb3cca7fbed86ca1387d369cbfdb7cabcbbb5f4c0046219e5eda5b",
diff --git a/.claude/agents/bkit-build-plan-verify.md b/.claude/agents/bkit-build-plan-verify.md
index 892489afa..729f9dc79 100644
--- a/.claude/agents/bkit-build-plan-verify.md
+++ b/.claude/agents/bkit-build-plan-verify.md
@@ -65,7 +65,7 @@ autoCompactWindow: 300000
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -74,7 +74,7 @@ autoCompactWindow: 300000
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -83,26 +83,27 @@ autoCompactWindow: 300000
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -112,7 +113,7 @@ autoCompactWindow: 300000
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.codex/agents/bkit-build-plan-verify.toml b/.codex/agents/bkit-build-plan-verify.toml
index 39ea26af5..ef224e194 100644
--- a/.codex/agents/bkit-build-plan-verify.toml
+++ b/.codex/agents/bkit-build-plan-verify.toml
@@ -52,7 +52,7 @@ developer_instructions = """
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -61,7 +61,7 @@ developer_instructions = """
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -70,26 +70,27 @@ developer_instructions = """
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -99,7 +100,7 @@ developer_instructions = """
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.cursor/agents/bkit-build-plan-verify.md b/.cursor/agents/bkit-build-plan-verify.md
index bff290c2d..0462ab509 100644
--- a/.cursor/agents/bkit-build-plan-verify.md
+++ b/.cursor/agents/bkit-build-plan-verify.md
@@ -62,7 +62,7 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -71,7 +71,7 @@ tools:
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -80,26 +80,27 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -109,7 +110,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/.opencode/agents/bkit-build-plan-verify.md b/.opencode/agents/bkit-build-plan-verify.md
index 2d8061532..0db225f40 100644
--- a/.opencode/agents/bkit-build-plan-verify.md
+++ b/.opencode/agents/bkit-build-plan-verify.md
@@ -63,7 +63,7 @@ tools:
    - For each gap, append the entry at EOF with Bash `echo {log entry} >> {output}`.
      - **If** the entry spans several lines → append it with a heredoc instead.
    - Each `{log entry}` is the gap's report `logLine`, with your decided `Fixable: true` or `Fixable: false` in place of the engine's `Fixable: null`.
-   - Each entry ends `— Fixable: true` or `— Fixable: false`, because the gap remediation reads that ending.
+   - Each entry ends `— Fixable: true` or `— Fixable: false`.
    - **If** any gap is `Fixable: false` → set `Verdict` = `FAIL` with `Edit` immediately, without waiting for the step that sets `Verdict`.
 5. Determine `Mode` from input Context (`Group` or `Holistic`).
 6. **If** `Mode` = `Group`:
@@ -72,7 +72,7 @@ tools:
    - **If** a brief has a `Deviations` section → judge the tasks it names as the owner's instructions there direct.
    - Check that every task field and gate maps to real changes in the codebase.
    - Find missing components, skipped steps and unimplemented edge cases.
-   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group there is no group gate, so the holistic gate and the build's final test run cover a failing test.
+   - A failing test that the group gate (`bkit:gate:static-unit`, run on the files changed since the group started) runs is not a gap, unless a task's `DONE WHEN` or `TEST FIRST` names that test: the workflow routes the gate's result itself. After the last group, the holistic gate and the final test run cover it.
 7. **If** `Mode` = `Holistic`:
    - Run the same task and gate check across every group of the plan.
    - Check the integration between groups:
@@ -81,26 +81,27 @@ tools:
      - Shared state is consistent.
      - Cross-domain boundaries are respected.
    - Log each integration gap as one gap: append `INTEGRATION: {what does not work together, naming the groups or tasks} — Fixable: true|false` with Bash `echo >>`, and describe it under `Integration Gaps`.
-     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`, because the holistic fix round closes it.
+     - `Fixable: false` only when closing the gap needs a choice the plan does not make; the owner then decides. Every other gap is `Fixable: true`.
      - **If** a supplied decision record accepts the gap → no gap. Name the record in `Notes`.
 8. **If** a test-first audit report is supplied (its header has `Enforced`, `Verdict` and `Gaps`) → decide each of its gaps. A gap's `fixable` stands unless it is `null`. Decide each `null` one from the diff it names:
    - `delete-still-referenced` → read each hit:
      - **If** the hit is a different thing with the same name → no gap.
      - **Else** → `Fixable: true`.
-   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is never a gap by itself: judge the rewritten test as you judge a new planned test of its task, against that task's `DONE WHEN` and its `Derived Test Matrix` row, and list it in `Notes`.
-   - `Unproven` section → list each test in `Notes`. No gap: the engine could not prove that test red before its code existed, and the owner answers it once, at the end of the build.
+   - `Taken over` section → each test is an earlier task's planned test that a later task rewrote, with the line diff since its owner's red. It is no gap by itself: judge it as a new planned test of its task (its `DONE WHEN` and `Derived Test Matrix` row), and list it in `Notes`.
+   - `Unproven` section → list each test in `Notes`. No gap: the owner answers it once, at the end of the build.
    - `Updated tests` section → each test is an existing test the tests step changed. Its entry carries the engine's line diff of the test's own lines since `base`, and says whether the change is additive (no line removed). Read that diff, and the supplied group diff when the entry says the lines could not be read:
      - **If** the update only adds expectations → no gap. An additive change is one unless an added line disables or overrides an earlier expectation (a skip, an early return, a reassignment).
      - **Else** → the update removes or loosens an expectation. The tests step restores it and keeps the additions, because no code step may rewrite a planned test:
        - **If** a supplied earlier verify report of the group already logged `test-loosened` for that test → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: false``, because the tests step loosened it again, so the owner decides.
        - **Else** → append ``TASK {N}: `{file}` `{name}` — test-loosened: {what} — Fixable: true``, and name the test on the header's `Loosened` line, which sends it back to the tests step.
    - `Enforced: false` → record the reason in `Notes`. No gap.
-   - `Already landed` section → list each test, and the reason the tests step gave for its pass, in `Notes`. No gap.
+   - `Already landed` section → list each test and the tests step's reason in `Notes`. No gap.
    - A gap you leave `Fixable: false` is a `FAIL`.
 9. For each task, check that the codebase satisfies its `DONE WHEN` (a file exists, a signature matches, a test passes, a behaviour shows) and that the task has no test-first audit gap:
    - `BLOCKED` log lines, `docs/deferrals.jsonl` rows and out-of-scope notes never satisfy it.
    - A gap that a supplied decision record accepts (per `bkit decisions answers --file=<the record>`) is no gap. Name the record in `Notes`.
    - **If** it shows `assumed: true` → add `assumed, not the owner's acceptance` to that note, because an assumed accept is taken without the owner.
+   - A raise in `bkit-text-ceiling.json` that changes a tier's `reason` is the owner's record of it (only the owner's `update` writes it), so no gap. Name the file in `Notes`. A lowered ceiling, a raise with no `reason` change, and a task needing a raise while the file is unchanged keep their gap status.
    - **If** the task is satisfied → name its number on the header's `Tasks` line. The workflow ticks the plan.
    - **If** the task is not satisfied, or its work is missing:
      - Leave it off that line, and append its log entry.
@@ -110,7 +111,7 @@ tools:
     - Set `Fixable`:
       - **If** any of those gaps is `Fixable: true` → `true`.
       - **Else** → `false`.
-    - Set `Loosened` = the tests you logged `test-loosened` at `Fixable: true`, each as `` `{file}` `{name}` ``, comma-separated; `none` when there are none.
+    - Set `Loosened` = the tests logged `test-loosened` at `Fixable: true`, formatted as the header line shows.
     - Set `Verdict` from the `Fixable` values you decided, never from the report's `null`. First match wins:
       - **If** any unresolved gap is `Fixable: false` → `FAIL`.
       - **If** any unresolved gap is `Fixable: true` → `CONCERNS`.
diff --git a/DETAILS.md b/DETAILS.md
index 6bca4fd55..5570246f9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2479 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 33b325f59..dce9eb04f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2479 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -312,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>88 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>89 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index a08780e8c..3ca86dcb0 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "prompts": {
-    "ceiling": 84102,
+    "ceiling": 84100,
     "reason": "885 landing: 885 own growth already raised on its branch (prompts +443, workflows +49) plus the owner's 11 Dec Decision order and Smallest change wording (prompts +127), on top of dev's 1180 limits"
   },
   "workflows": {
