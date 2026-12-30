diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 337eb51d9..e38e769ab 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -1042,6 +1042,35 @@ describe("resolveActiveRun", () => {
     });
   });
 
+  it("returns undefined in the main checkout on dev when the locked run lives in its own feat/FID worktree", () => {
+    const root = repoWithRuns("901-x", "902-y");
+    const worktree = path.join(root, ".worktrees", "901-x");
+    sh(root, "worktree", "add", "-q", "-b", "feat/901-x", worktree);
+    const lockFile = (fid: string) =>
+      path.join(path.dirname(path.join(root, logRel(fid))), ".lock");
+    const lock = (fid: string) => {
+      const at = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
+      fs.writeFileSync(lockFile(fid), `${at} build ${fid} 0a1b2c3d\n`);
+    };
+    lock("901-x");
+    // The locked run works in its worktree, so the main checkout's copy of its log is not it.
+    expect(resolveActiveRun({ cwd: root })).toBeUndefined();
+    // Its own worktree still finds it.
+    expect(resolveActiveRun({ cwd: worktree })).toEqual({
+      workflow: "build",
+      file: path.join(worktree, logRel("901-x")),
+      bookRoot: worktree,
+    });
+    // A locked run working in the main checkout, with no worktree on its branch, is still
+    // found by its lock, beside the skipped one.
+    lock("902-y");
+    expect(resolveActiveRun({ cwd: root })).toEqual({
+      workflow: "build",
+      file: path.join(root, logRel("902-y")),
+      bookRoot: root,
+    });
+  });
+
   it("journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist", async () => {
     const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
     sh(root, "checkout", "-q", "-b", "feat/901-x");
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 8ae1c86a0..06ac75aca 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -609,10 +609,16 @@ const LOCK_IDLE_MS = 1800 * 1000;
 
 /**
  * The IN_PROGRESS runs under `top` whose workflow lock in the main checkout `root` names
- * them and is live.
+ * them and is live, less each run whose `feat/{fid}` branch a worktree other than `top` holds.
  */
 function lockedRuns(top: string, root: string): ActiveRun[] {
   const found: ActiveRun[] = [];
+  let worktrees: string | undefined;
+  const heldElsewhere = (fid: string): boolean => {
+    worktrees ??= git(top, ["worktree", "list", "--porcelain"]) ?? "";
+    const holder = parseWorktreeHolding(worktrees, `feat/${fid}`);
+    return holder !== null && realPath(holder) !== realPath(top);
+  };
   for (const month of subdirs(path.join(root, "docs", "plans"))) {
     for (const fid of subdirs(path.join(root, "docs", "plans", month, "logs"))) {
       const lock = path.join(root, "docs", "plans", month, "logs", fid, ".lock");
@@ -627,7 +633,7 @@ function lockedRuns(top: string, root: string): ActiveRun[] {
       const active = [at, ...stepped].some(
         (t) => typeof t === "string" && Date.now() - Date.parse(t) < LOCK_IDLE_MS,
       );
-      if (active) found.push({ workflow, file, bookRoot: top });
+      if (active && !heldElsewhere(fid)) found.push({ workflow, file, bookRoot: top });
     }
   }
   return found;
@@ -660,7 +666,7 @@ function changedLogs(top: string): string[] {
  *
  * With neither, the first of these that applies decides:
  * 1. On a `feat/*` branch, only that feature's run; a suffix that is not a slug finds none.
- * 2. The run under a live workflow lock.
+ * 2. The run under a live workflow lock, unless another worktree holds its `feat/{fid}` branch.
  * 3. The IN_PROGRESS run this checkout changed.
  * 4. The only IN_PROGRESS run in the checkout.
  * Several matches at one level find none. From the main checkout a feature worktree's run
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9bb2cb948..f05aa2d21 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -28,3 +28,5 @@
 {"schema":3,"ts":1798597940402,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":27,"lastConfirmed":1798597940402}
 {"schema":3,"ts":1798598372726,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":28,"lastConfirmed":1798598372726}
 {"schema":3,"ts":1798598869296,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":29,"lastConfirmed":1798598869296}
+{"schema":3,"ts":1798599050590,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":30,"lastConfirmed":1798599050590}
+{"schema":3,"ts":1798599441219,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":31,"lastConfirmed":1798599441219}
diff --git a/DETAILS.md b/DETAILS.md
index c5fffc584..776df0fa2 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>382 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3025 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 34d1b46bc..5b3891b7f 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -433,10 +433,16 @@ function allLogs(top) {
 const LOCK_IDLE_MS = 1800 * 1000;
 /**
  * The IN_PROGRESS runs under `top` whose workflow lock in the main checkout `root` names
- * them and is live.
+ * them and is live, less each run whose `feat/{fid}` branch a worktree other than `top` holds.
  */
 function lockedRuns(top, root) {
     const found = [];
+    let worktrees;
+    const heldElsewhere = (fid) => {
+        worktrees ??= git(top, ["worktree", "list", "--porcelain"]) ?? "";
+        const holder = parseWorktreeHolding(worktrees, `feat/${fid}`);
+        return holder !== null && realPath(holder) !== realPath(top);
+    };
     for (const month of subdirs(path.join(root, "docs", "plans"))) {
         for (const fid of subdirs(path.join(root, "docs", "plans", month, "logs"))) {
             const lock = path.join(root, "docs", "plans", month, "logs", fid, ".lock");
@@ -451,7 +457,7 @@ function lockedRuns(top, root) {
                 .filter((e) => e.type === "step-done" || e.type === "workflow-started")
                 .map((e) => e.at);
             const active = [at, ...stepped].some((t) => typeof t === "string" && Date.now() - Date.parse(t) < LOCK_IDLE_MS);
-            if (active)
+            if (active && !heldElsewhere(fid))
                 found.push({ workflow, file, bookRoot: top });
         }
     }
@@ -479,7 +485,7 @@ function changedLogs(top) {
  *
  * With neither, the first of these that applies decides:
  * 1. On a `feat/*` branch, only that feature's run; a suffix that is not a slug finds none.
- * 2. The run under a live workflow lock.
+ * 2. The run under a live workflow lock, unless another worktree holds its `feat/{fid}` branch.
  * 3. The IN_PROGRESS run this checkout changed.
  * 4. The only IN_PROGRESS run in the checkout.
  * Several matches at one level find none. From the main checkout a feature worktree's run
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e9d25e435..c96ed71e0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>382 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3024 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3025 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>549 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>306 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -275,7 +275,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>118 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>119 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
diff --git a/docs/observability.md b/docs/observability.md
index ae51bada9..a158ca77b 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -169,7 +169,7 @@ Compliance grader stderr. Canonical grep patterns:
 - `[bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted` — `bkit workflows close` found no `engine-call` row for the run; one line per close on stderr, stdout and the exit code unchanged.
 - `[bkit-telemetry] journal write failed: {message}` — the engine-call / friction journal at command dispatch could not write a row; logged once per command run, the command's exit code is unchanged. An invocation-bound call (`--invocation`) writes its `engine-call` row to the issuing run's own `status.jsonl`, never another worktree's, so `bkit completeness check` counts it; `bkit status invocation` records itself as the run's `invocation` event instead, and a runless audit or utility invocation writes no row.
 
-The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. A command with neither `--file` nor `--fid` takes its run from the `feat/{FID}` branch. On any other branch it takes the run under a live workflow lock, then the run the checkout changed, then the only `IN_PROGRESS` run in the checkout; several matches journal nothing. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
+The journal seam writes `engine-call` and `friction` rows to the active run's `status.jsonl` / `.bkit/friction.jsonl`. A command with neither `--file` nor `--fid` takes its run from the `feat/{FID}` branch. On any other branch it takes the run under a live workflow lock (unless another worktree has its `feat/{FID}` branch checked out), then the run the checkout changed, then the only `IN_PROGRESS` run in the checkout; several matches journal nothing. `BKIT_ENGINE_JOURNAL=off` is its kill switch: any other value (or unset) leaves it on. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes no `engine-call` row; its friction row is still written. A command run while the run's repo has a rebase paused (its git dir holds `rebase-merge` or `rebase-apply`) writes no `engine-call` row either, so `git rebase --continue` finds no unstaged change in the tracked `status.jsonl`. Rows are evidence for `bkit completeness check`; the seam never changes an exit code.
 
 ### `[bkit-steps]` prefix
 
diff --git a/docs/testing.md b/docs/testing.md
index 4cde6a08a..c31b33761 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -982,7 +982,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/install/shell-permissions.test.ts` | Unit | The hard-deny rows rendered into each host's own deny list (Claude `permissions.deny`, OpenCode `permission.bash`, Codex `.codex/rules/bkit.rules` from `buildCodexRules`, Cursor `.cursor/cli.json` from `buildCursorShellDeny`) agree with `classifyShell` on every canonical command, with each host's hook-only gaps declared; `verifyShellPermissionParity` reports a row that is neither rendered nor on the host's hook-only list. Every Codex `match` example is denied by `classifyShell` and every `not_match` example is not; every Cursor entry denies its own sample under Cursor's matcher. No rendered row denies what the hook allows: `rm -rf` and `chmod -R 777` below the root or home folder, `git push origin HEAD`, `git stash list` and a commit whose quoted message ends in `-n` pass; the bare root and home forms and `git stash drop` / `clear` stay denied. |
 | `.bkit/core/engine/commands/workflow/context.test.ts` | Unit | Untrusted-content fence: identical at every workflow write site, no second fence from shipped fetch blocks, `Context:` names untrusted `Read:` paths. |
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
-| `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month; an unflagged call resolves by the `feat/{FID}` branch, then a live workflow lock, then the checkout's changed logs); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
+| `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month; an unflagged call resolves by the `feat/{FID}` branch, then a live workflow lock, skipping a run whose branch another worktree holds, then the checkout's changed logs); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
 | `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, `repeatTests` from repeated failing tests on the fix step's test step (omitting removed strategy fields, legacy `strategy` rows readable), run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. |
 | `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2). |
 | `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures validation (`--strategy` rejected), a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `scope` (a `build-holistic-gate` row without `scope` refused; fix and diagnose rows need no `strategy`), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call. `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing, killed, past its time limit or leaving `package.json` malformed or deleted (finish exits 1 with `generate: failed` and a friction row, and writes no step row or commit, whatever the verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). `steps finish --step=build-decision` refuses `route=continue` when a code file was committed after the verify step's commit despite `Source changed: false`, while an uncommitted edit does not count. `--attempt-of=build-decision:next` takes the number `counters derive` gives: past every superseded pause and every number a `build-decision` row of the active run already used, so a third pause never reuses a settled pause's number. |
