diff --git a/.bkit/core/engine/checks/status-holes.test.ts b/.bkit/core/engine/checks/status-holes.test.ts
index 89952066d..2e787d6d5 100644
--- a/.bkit/core/engine/checks/status-holes.test.ts
+++ b/.bkit/core/engine/checks/status-holes.test.ts
@@ -2549,6 +2549,49 @@ describe("check — Step 8 and Step 10 attribution", () => {
     expect(holes(rows)).toEqual([]);
     expect(check(rows, build).verdict).toBe("CLEAN");
   });
+
+  it("reports the verify calls of a group gate rerun when the run restarted after a fix step", () => {
+    const rows = [
+      ...step8(1),
+      ...fix("build-plan-gaps-remediate", 1),
+      stepRow("build-start-workflow"),
+      ...gateRerun(1),
+    ];
+    expect(holes(rows)).toEqual([owedVerify]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("reports the verify calls of a holistic gate rerun when the run restarted after a fix step", () => {
+    const rows = [
+      ...step10(),
+      ...fix("build-plan-gaps-remediate-holistic"),
+      stepRow("build-start-workflow"),
+      ...holisticRerun(),
+    ];
+    expect(holes(rows)).toEqual([
+      {
+        step: "build-plan-verify-holistic",
+        missing: ["counters derive", "context diff", "steps finish"],
+      },
+    ]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("reports no hole on a gate rerun when a pause follows the fix step and the restart", () => {
+    const restarted = [stepRow("build-start-workflow"), ...pause()];
+    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...restarted];
+    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
+    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...restarted];
+    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
+  });
+
+  it("reports no hole on a gate rerun when the run restarts after the pause that followed the fix step", () => {
+    const paused = [...pause(), stepRow("build-start-workflow")];
+    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...paused];
+    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
+    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...paused];
+    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
+  });
 });
 
 describe("historical status logs", () => {
diff --git a/.bkit/core/engine/checks/status-holes.ts b/.bkit/core/engine/checks/status-holes.ts
index aae63c42c..ea088cde8 100644
--- a/.bkit/core/engine/checks/status-holes.ts
+++ b/.bkit/core/engine/checks/status-holes.ts
@@ -924,19 +924,20 @@ export function check(
     ),
   );
   /**
-   * True when the run paused or restarted after `key`'s last row before item `before`, and since
-   * then no group started and no code or fix step ran after the last pause or restart.
+   * True when the run paused or restarted after `key`'s last row before item `before`, no group
+   * started since that row, and a pause follows each code or fix step run since it. A restart
+   * alone does not clear a code or fix step.
    */
   const resumedSince = (key: string, before: number): boolean => {
     let last = before - 1;
     while (last >= 0 && rowKey(last) !== key) last -= 1;
     if (last < 0) return false;
     const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
-    const resumed = since.map((k) => resumeKeys.has(k)).lastIndexOf(true);
+    const changed = since.map((k) => changeKeys.has(k)).lastIndexOf(true);
     return (
-      resumed !== -1 &&
+      since.some((k) => resumeKeys.has(k)) &&
       !since.includes(`${workflow}-group-start`) &&
-      !since.slice(resumed + 1).some((k) => changeKeys.has(k))
+      (changed === -1 || since.lastIndexOf(`${workflow}-decision`) > changed)
     );
   };
   // Groups whose verify round already journaled `status route`, until the group starts again.
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index c61964c5a..c640853b6 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -999,6 +999,24 @@ describe("resolveActiveRun", () => {
     expect(resolveActiveRun({ cwd: root })).toBeUndefined();
   });
 
+  it("selects the checkout-changed run when local dev is behind origin/dev and an unfinished log landed in between", () => {
+    const root = repoWithRuns("902-y");
+    // `origin/dev` moves one commit past local `dev`, landing another feature's unfinished log.
+    sh(root, "checkout", "-q", "-b", "claude/topic");
+    seedRun(root, "903-z");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "landed log");
+    sh(root, "update-ref", "refs/remotes/origin/dev", "HEAD");
+    const own = seedRun(root, "901-x");
+    sh(root, "add", "-A");
+    sh(root, "commit", "-q", "-m", "own run");
+    expect(resolveActiveRun({ cwd: root })).toEqual({
+      workflow: "build",
+      file: own,
+      bookRoot: root,
+    });
+  });
+
   it("journals a --file-less command into the active feat/FID run when three stale IN_PROGRESS logs exist", async () => {
     const root = repoWithRuns("901-x", "902-y", "903-z", "904-w");
     sh(root, "checkout", "-q", "-b", "feat/901-x");
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index 537c5db1a..f1e6d044b 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -634,18 +634,18 @@ function lockedRuns(top: string, root: string): ActiveRun[] {
 }
 
 /**
- * The `status.jsonl` files the checkout `top` changed: commits since the merge base with
- * the trunk branch, the working tree and untracked files.
+ * The `status.jsonl` files the checkout `top` changed: commits since the merge base nearest
+ * `HEAD` among the trunk branches that exist, the working tree and untracked files.
  */
 function changedLogs(top: string): string[] {
   const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
   let base = "HEAD";
+  let ahead = Infinity;
   for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
     const found = git(top, ["merge-base", "HEAD", trunk]);
-    if (found) {
-      base = found;
-      break;
-    }
+    if (!found) continue;
+    const count = Number(git(top, ["rev-list", "--count", `${found}..HEAD`]));
+    if (count < ahead) [base, ahead] = [found, count];
   }
   const listed = [
     git(top, ["diff", "--name-only", base, "--", spec]),
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 471a241a2..8ad4ce4c3 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -16,3 +16,5 @@
 {"schema":3,"ts":1798592285110,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":15,"lastConfirmed":1798592285110}
 {"schema":3,"ts":1798592932508,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":16,"lastConfirmed":1798592932508}
 {"schema":3,"ts":1798593511749,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":17,"lastConfirmed":1798593511749}
+{"schema":3,"ts":1798594071566,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":18,"lastConfirmed":1798594071566}
+{"schema":3,"ts":1798595517269,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":19,"lastConfirmed":1798595517269}
diff --git a/dist/checks/status-holes.js b/dist/checks/status-holes.js
index 2f689a7aa..0abe6363c 100644
--- a/dist/checks/status-holes.js
+++ b/dist/checks/status-holes.js
@@ -702,8 +702,9 @@ export function check(rows, contract, options = {}) {
     // Code and fix steps: their output needs a verify round of its own.
     const changeKeys = new Set(["plan-tasks", "plan-gaps-remediate", "plan-gaps-remediate-holistic"].map((step) => `${workflow}-${step}`));
     /**
-     * True when the run paused or restarted after `key`'s last row before item `before`, and since
-     * then no group started and no code or fix step ran after the last pause or restart.
+     * True when the run paused or restarted after `key`'s last row before item `before`, no group
+     * started since that row, and a pause follows each code or fix step run since it. A restart
+     * alone does not clear a code or fix step.
      */
     const resumedSince = (key, before) => {
         let last = before - 1;
@@ -712,10 +713,10 @@ export function check(rows, contract, options = {}) {
         if (last < 0)
             return false;
         const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
-        const resumed = since.map((k) => resumeKeys.has(k)).lastIndexOf(true);
-        return (resumed !== -1 &&
+        const changed = since.map((k) => changeKeys.has(k)).lastIndexOf(true);
+        return (since.some((k) => resumeKeys.has(k)) &&
             !since.includes(`${workflow}-group-start`) &&
-            !since.slice(resumed + 1).some((k) => changeKeys.has(k)));
+            (changed === -1 || since.lastIndexOf(`${workflow}-decision`) > changed));
     };
     // Groups whose verify round already journaled `status route`, until the group starts again.
     const routedGroups = new Set();
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index 0aab4d740..b76db17dd 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -458,18 +458,20 @@ function lockedRuns(top, root) {
     return found;
 }
 /**
- * The `status.jsonl` files the checkout `top` changed: commits since the merge base with
- * the trunk branch, the working tree and untracked files.
+ * The `status.jsonl` files the checkout `top` changed: commits since the merge base nearest
+ * `HEAD` among the trunk branches that exist, the working tree and untracked files.
  */
 function changedLogs(top) {
     const spec = ":(glob)docs/plans/*/logs/*/status.jsonl";
     let base = "HEAD";
+    let ahead = Infinity;
     for (const trunk of [DEV, `origin/${DEV}`, MAIN, `origin/${MAIN}`]) {
         const found = git(top, ["merge-base", "HEAD", trunk]);
-        if (found) {
-            base = found;
-            break;
-        }
+        if (!found)
+            continue;
+        const count = Number(git(top, ["rev-list", "--count", `${found}..HEAD`]));
+        if (count < ahead)
+            [base, ahead] = [found, count];
     }
     const listed = [
         git(top, ["diff", "--name-only", base, "--", spec]),
diff --git a/docs/testing.md b/docs/testing.md
index 51c40251c..4cde6a08a 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -878,7 +878,7 @@ The merge gate shells out to `gh api` against the GitHub Actions REST surface. T
 
 #### Tier-3 fail-open advisory channel
 
-The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. A `"{BKIT}"` that is a flag's value (`--bkit="{BKIT}"`) is not a call. Build Step 8 and Step 10 each have two writers, the verify step and the gate, and each writer's calls are judged and reported on their own. A gate's calls in Step 8 are required only when the gate wrote its row, except a `status route` behind a `**If** … is not held →` line, which stays optional. A visit that wrote only the gate's row owes no verify-step calls when a `build-decision` or `build-start-workflow` row follows the last verify row, no `build-group-start` row does, and no `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last of those pause or restart rows. A repeat `build-plan-verify` round of a group owes no `status route` once an earlier round of that group journaled it, until the group starts again. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
+The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. A `"{BKIT}"` that is a flag's value (`--bkit="{BKIT}"`) is not a call. Build Step 8 and Step 10 each have two writers, the verify step and the gate, and each writer's calls are judged and reported on their own. A gate's calls in Step 8 are required only when the gate wrote its row, except a `status route` behind a `**If** … is not held →` line, which stays optional. A visit that wrote only the gate's row owes no verify-step calls when a `build-decision` or `build-start-workflow` row follows the last verify row, no `build-group-start` row does, and a `build-decision` row follows each `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row written after that verify row, so a restart alone never clears a code or fix step. A repeat `build-plan-verify` round of a group owes no `status route` once an earlier round of that group journaled it, until the group starts again. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
 
 Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256 of the workflow markdown text that produced it) and `parentSha` (the commit the run closed on). `bkit completeness check` takes no markdown path; it always reads the current `.bkit/core/workflows/bkit-{workflow}.md`. To replay against the markdown the verdict was made from, check out the row's `parentSha` in a scratch worktree (`git worktree add {tmp} {parentSha}`), build there, and run `pnpm bkit completeness check --workflow={workflow} --file={status.jsonl}`; a changed `sourceSha` on the current markdown means the current check no longer reads the same contract, so diff the verdicts with that in mind.
 
