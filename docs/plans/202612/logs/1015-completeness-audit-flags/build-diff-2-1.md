diff --git a/.bkit/core/engine/checks/status-holes.test.ts b/.bkit/core/engine/checks/status-holes.test.ts
index 8bcfa6eaf..89952066d 100644
--- a/.bkit/core/engine/checks/status-holes.test.ts
+++ b/.bkit/core/engine/checks/status-holes.test.ts
@@ -2475,6 +2475,80 @@ describe("check — Step 8 and Step 10 attribution", () => {
       { step: "build-plan-gaps-remediate", missing: ["counters progress"] },
     ]);
   });
+
+  /** One Step 9 fix round, `step` naming the loop it repairs. */
+  const fix = (step: string, group?: number): StatusRow[] => [
+    ...calls("loops next", "counters progress", "steps finish"),
+    stepRow(step, group),
+    ...calls("loops next"),
+  ];
+  // Neither the verify round that was due nor its own `steps finish` ran before the gate.
+  const owedVerify = {
+    step: "build-plan-verify",
+    missing: ["counters derive", "context diff", "steps finish"],
+  };
+
+  it("reports the verify calls of a group gate rerun when a fix step ran after the pause", () => {
+    const rows = [...step8(1), ...pause(), ...fix("build-plan-gaps-remediate", 1), ...gateRerun(1)];
+    expect(holes(rows)).toEqual([owedVerify]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("reports the verify calls of a group gate rerun when a fix step ran after a restart", () => {
+    const rows = [
+      ...step8(1),
+      stepRow("build-start-workflow"),
+      ...fix("build-plan-gaps-remediate", 1),
+      ...gateRerun(1),
+    ];
+    expect(holes(rows)).toEqual([owedVerify]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("reports the verify calls of a group gate rerun when a code step ran after the pause", () => {
+    // A whole Step 7 visit of the same group, with no new `build-group-start` row.
+    const code: StatusRow[] = [
+      ...calls("context brief", "status route", "steps done", "context brief", "steps finish"),
+      stepRow("build-plan-tests", 1),
+      ...calls("counters derive", "tests red", "steps finish"),
+      stepRow("build-plan-tasks", 1),
+      ...calls("tasks open"),
+    ];
+    const rows = [...step8(1), ...pause(), ...code, ...gateRerun(1)];
+    expect(holes(rows)).toEqual([owedVerify]);
+    expect(check(rows, build).verdict).toBe("HOLEY");
+  });
+
+  it("reports the verify calls of a holistic gate rerun when a fix step ran after the pause", () => {
+    const rows = [
+      ...step10(),
+      ...pause(),
+      ...fix("build-plan-gaps-remediate-holistic"),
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
+  it("reports no hole on a gate rerun when the fix step ran before the pause", () => {
+    const group = [...step8(1), ...fix("build-plan-gaps-remediate", 1), ...pause()];
+    expect(holes([...group, ...gateRerun(1)])).toEqual([]);
+    const holistic = [...step10(), ...fix("build-plan-gaps-remediate-holistic"), ...pause()];
+    expect(holes([...holistic, ...holisticRerun()])).toEqual([]);
+  });
+
+  it("reports no hole on a gate rerun when only a takeover test was recorded after the pause", () => {
+    // § Pending takeovers records the tests and writes no code step row. The row stands
+    // without its calls, so Step 7 is judged on the row and only the gate visit is measured.
+    const rows = [...step8(1), ...pause(), stepRow("build-plan-tests", 1), ...gateRerun(1)];
+    expect(holes(rows)).toEqual([]);
+    expect(check(rows, build).verdict).toBe("CLEAN");
+  });
 });
 
 describe("historical status logs", () => {
diff --git a/.bkit/core/engine/checks/status-holes.ts b/.bkit/core/engine/checks/status-holes.ts
index 967e1a95d..aae63c42c 100644
--- a/.bkit/core/engine/checks/status-holes.ts
+++ b/.bkit/core/engine/checks/status-holes.ts
@@ -916,15 +916,27 @@ export function check(
   };
   const groupOf = (stepRows: StatusRow[]): number | undefined =>
     stepRows.map((r) => r["group"]).find((g): g is number => typeof g === "number");
-  /** True when the run paused or restarted after `key`'s last row before item `before`, and no group started since. */
+  const resumeKeys = new Set([`${workflow}-decision`, `${workflow}-start-workflow`]);
+  // Code and fix steps: their output needs a verify round of its own.
+  const changeKeys = new Set(
+    ["plan-tasks", "plan-gaps-remediate", "plan-gaps-remediate-holistic"].map(
+      (step) => `${workflow}-${step}`,
+    ),
+  );
+  /**
+   * True when the run paused or restarted after `key`'s last row before item `before`, and since
+   * then no group started and no code or fix step ran after the last pause or restart.
+   */
   const resumedSince = (key: string, before: number): boolean => {
     let last = before - 1;
     while (last >= 0 && rowKey(last) !== key) last -= 1;
     if (last < 0) return false;
     const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
+    const resumed = since.map((k) => resumeKeys.has(k)).lastIndexOf(true);
     return (
-      (since.includes(`${workflow}-decision`) || since.includes(`${workflow}-start-workflow`)) &&
-      !since.includes(`${workflow}-group-start`)
+      resumed !== -1 &&
+      !since.includes(`${workflow}-group-start`) &&
+      !since.slice(resumed + 1).some((k) => changeKeys.has(k))
     );
   };
   // Groups whose verify round already journaled `status route`, until the group starts again.
@@ -993,7 +1005,7 @@ export function check(
       v.unit.keys.some((k) => !branchOnly.has(k)) &&
       rowsOf.length > 0 &&
       rowsOf.every((r) => typeof r.step === "string" && branchOnly.has(r.step));
-    // A gate re-run after a pause or restart owes none of the verify step's calls.
+    // A gate re-run after a pause or restart, with no code or fix step since, owes no verify calls.
     const verifyNotOwed =
       primary !== undefined && primaryRow === undefined && resumedSince(primary, firstRow);
     const required = (c: RequiredCall): boolean => {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 487849dbf..a2197a84f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -10,3 +10,5 @@
 {"schema":3,"ts":1798589906076,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":9,"lastConfirmed":1798589906076}
 {"schema":3,"ts":1798590275338,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":10,"lastConfirmed":1798590275338}
 {"schema":3,"ts":1798590666121,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":11,"lastConfirmed":1798590666121}
+{"schema":3,"ts":1798590900164,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":12,"lastConfirmed":1798590900164}
+{"schema":3,"ts":1798591807016,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1015#issuecomment-8201748834"],"recurrenceCount":13,"lastConfirmed":1798591807016}
diff --git a/dist/checks/status-holes.js b/dist/checks/status-holes.js
index 8d579e736..2f689a7aa 100644
--- a/dist/checks/status-holes.js
+++ b/dist/checks/status-holes.js
@@ -698,7 +698,13 @@ export function check(rows, contract, options = {}) {
         return item?.kind === "step" ? item.key : "";
     };
     const groupOf = (stepRows) => stepRows.map((r) => r["group"]).find((g) => typeof g === "number");
-    /** True when the run paused or restarted after `key`'s last row before item `before`, and no group started since. */
+    const resumeKeys = new Set([`${workflow}-decision`, `${workflow}-start-workflow`]);
+    // Code and fix steps: their output needs a verify round of its own.
+    const changeKeys = new Set(["plan-tasks", "plan-gaps-remediate", "plan-gaps-remediate-holistic"].map((step) => `${workflow}-${step}`));
+    /**
+     * True when the run paused or restarted after `key`'s last row before item `before`, and since
+     * then no group started and no code or fix step ran after the last pause or restart.
+     */
     const resumedSince = (key, before) => {
         let last = before - 1;
         while (last >= 0 && rowKey(last) !== key)
@@ -706,8 +712,10 @@ export function check(rows, contract, options = {}) {
         if (last < 0)
             return false;
         const since = items.slice(last + 1, before).map((_, i) => rowKey(last + 1 + i));
-        return ((since.includes(`${workflow}-decision`) || since.includes(`${workflow}-start-workflow`)) &&
-            !since.includes(`${workflow}-group-start`));
+        const resumed = since.map((k) => resumeKeys.has(k)).lastIndexOf(true);
+        return (resumed !== -1 &&
+            !since.includes(`${workflow}-group-start`) &&
+            !since.slice(resumed + 1).some((k) => changeKeys.has(k)));
     };
     // Groups whose verify round already journaled `status route`, until the group starts again.
     const routedGroups = new Set();
@@ -774,7 +782,7 @@ export function check(rows, contract, options = {}) {
             v.unit.keys.some((k) => !branchOnly.has(k)) &&
             rowsOf.length > 0 &&
             rowsOf.every((r) => typeof r.step === "string" && branchOnly.has(r.step));
-        // A gate re-run after a pause or restart owes none of the verify step's calls.
+        // A gate re-run after a pause or restart, with no code or fix step since, owes no verify calls.
         const verifyNotOwed = primary !== undefined && primaryRow === undefined && resumedSince(primary, firstRow);
         const required = (c) => {
             if (c.secondary)
diff --git a/docs/testing.md b/docs/testing.md
index 6f6c45301..51c40251c 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -878,7 +878,7 @@ The merge gate shells out to `gh api` against the GitHub Actions REST surface. T
 
 #### Tier-3 fail-open advisory channel
 
-The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. A `"{BKIT}"` that is a flag's value (`--bkit="{BKIT}"`) is not a call. Build Step 8 and Step 10 each have two writers, the verify step and the gate, and each writer's calls are judged and reported on their own. A gate's calls in Step 8 are required only when the gate wrote its row, except a `status route` behind a `**If** … is not held →` line, which stays optional. A visit that wrote only the gate's row owes no verify-step calls when a `build-decision` or `build-start-workflow` row follows the last verify row and no `build-group-start` row does. A repeat `build-plan-verify` round of a group owes no `status route` once an earlier round of that group journaled it, until the group starts again. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
+The run-completeness check (`.bkit/core/engine/checks/status-holes.ts`) is **advisory, fail-open**: its CLI MUST exit 0 with a delta report on stdout (never non-zero), even on a known-holey fixture. A day-one blocking gate on a corpus that is 25-65% holey is noise that gets disabled, and once disabled it stays disabled (decision `384-tier3-promotion`). Promotion to a blocking gate is gated on one release of fail-open signal without muting — recorded in `docs/decisions.jsonl`, cross-linked from deferral `384-promote-status-hole-detector-from-advisory-to-gate`. The check covers all five workflows (design, plan, build, debug, ship): it derives each workflow's expected steps and `"{BKIT}"` commands from `.bkit/core/workflows/bkit-{workflow}.md` at runtime, never a hand-maintained table. The contract also names the step rows a workflow writes outside its numbered steps by design, so a run's rows for them are never `unexpected`: `pauseRows` (the Decision Pause row of `DECISION_ROUTES`, `build-decision`) and `subRows` (rows an engine verb a step calls writes itself, `tests red` → `build-tests-red`, which stays inside the calling step's visit). Any other row key written outside a numbered step is an `orphanSteps` entry. A row key belongs to the first step that writes it; a later step that also writes it (build Step 9 rewrites `build-plan-tests`) charges the row to whichever of the two has the visit open, else to the one that also writes the next row. A call is optional, never required, when it sits under a `- **If**` / `- **Else**` bullet or a `N. **If**` sub-step, in a sub-step an **If** line names as its target, in a `**Name:**` block an **If** line routes to, or written in the same sentence after an inline `**If** … →`. A call in the block below an inline **If** line stays required, because there the condition may only change the call (build Step 11 sub-step 5 drops one `--report` when `CHALLENGE_SIZE` = small). A call written below a step's last `steps finish` / `steps done --step=` line outside any arm counts after the step's row, and so does a call in an arm below an earlier `steps finish` in an arm. When a visit wrote only rows that the step writes inside arms (build Step 15 pausing after `build-test-proof`), the calls below the first such `steps finish` are not required. A `"{BKIT}"` that is a flag's value (`--bkit="{BKIT}"`) is not a call. Build Step 8 and Step 10 each have two writers, the verify step and the gate, and each writer's calls are judged and reported on their own. A gate's calls in Step 8 are required only when the gate wrote its row, except a `status route` behind a `**If** … is not held →` line, which stays optional. A visit that wrote only the gate's row owes no verify-step calls when a `build-decision` or `build-start-workflow` row follows the last verify row, no `build-group-start` row does, and no `build-plan-tasks`, `build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` row follows the last of those pause or restart rows. A repeat `build-plan-verify` round of a group owes no `status route` once an earlier round of that group journaled it, until the group starts again. `anywhereCalls` holds the calls the workflow's `**Contract:**` block lets the orchestrator run at any point (`bkit ledgers append`, named in the **Friction** bullet); like a workflow-level call, a journaled one is never `unexpected` and never required. The CI sweep and `bkit completeness check` both check each run on its own (each `workflow-started` row to the next of that workflow), and `bkit completeness check` renders the contract for the tracker of the repo holding the `--file`. Fixtures: a per-workflow corpus in `checks/status-holes.test.ts`, plus `tests/fixtures/status-holes/status.jsonl` (a closed design run with step holes) for the sweep-liveness bats case.
 
 Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256 of the workflow markdown text that produced it) and `parentSha` (the commit the run closed on). `bkit completeness check` takes no markdown path; it always reads the current `.bkit/core/workflows/bkit-{workflow}.md`. To replay against the markdown the verdict was made from, check out the row's `parentSha` in a scratch worktree (`git worktree add {tmp} {parentSha}`), build there, and run `pnpm bkit completeness check --workflow={workflow} --file={status.jsonl}`; a changed `sourceSha` on the current markdown means the current check no longer reads the same contract, so diff the verdicts with that in mind.
 
