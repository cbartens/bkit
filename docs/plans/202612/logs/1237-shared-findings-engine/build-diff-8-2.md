diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index e8b6eacad..63c1dda0f 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -1349,4 +1349,89 @@ describe("bkit review unit", () => {
     );
     expect(badStatusWf.code, badStatusWf.err).not.toBe(0);
   });
+
+  it("review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Rejected round-1 high finding");
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 99;\n");
+    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
+    spawnSync("git", ["commit", "-q", "-m", "round-1 fix edits src/a.ts"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    });
+    const r2Sha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    }).stdout.trim();
+
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Rejected round-1 high finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "rejected",
+        basis: "ran",
+        why: "disproved by unit test in round 1",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha,
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:15:00Z",
+        round: 2,
+        attempt: 2,
+        parentSha: r2Sha,
+        verdict: "PASS",
+        challengeFindings: [],
+      },
+    ]);
+
+    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
+    expect(res.code, res.err).toBe(0);
+    expect(res.json?.round).toBe(2);
+    expect(res.json?.findings).toEqual([]);
+    expect(res.json?.unsettledHigh).toEqual([]);
+    expect(res.json?.widened).toEqual([]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 89016705d..3e61b3f33 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -468,12 +468,32 @@ export const reviewCommand: CommandSpec = {
             freshCurrentKeys.add(c.key);
           }
         }
+        const targetStepRow = active
+          .filter(
+            (r) =>
+              r.type === "step-done" &&
+              r.step === step &&
+              (typeof r.round === "number" ? r.round : 1) === targetRound,
+          )
+          .at(-1);
+        const targetSnapshot =
+          targetStepRow !== undefined
+            ? snapshotFindings(targetStepRow.challengeFindings ?? targetStepRow.reviewFindings, {
+                prefix: stepPrefix(step),
+                round: targetRound,
+              })
+            : undefined;
+        const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
+        const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
         const unsupersededPriorRejectedChecks = checks.filter(
           (c) =>
             c.round < targetRound &&
             c.result === "rejected" &&
             !freshCurrentIds.has(c.id) &&
-            !freshCurrentKeys.has(c.key),
+            !freshCurrentKeys.has(c.key) &&
+            (targetSnapshot === undefined ||
+              targetSnapshotIds.has(c.id) ||
+              targetSnapshotKeys.has(c.key)),
         );
         const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
         const stale = {
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 739695985..1d6c72429 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2519,4 +2519,69 @@ describe("modelsBlock", TIMEOUT, () => {
       "FAIL",
     );
   });
+
+  it("build challenge verdict in run-facts folds unsettled round-1 HIGH finding when round 2 finishes PASS with empty findings", () => {
+    const started: StatusEvent = {
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-10-01T00:00:00Z",
+    };
+    const round1Done: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 1,
+      round: 1,
+      verdict: "CONCERNS",
+      failures: 1,
+      at: "2026-10-01T00:01:00Z",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: "src/h.ts:10|HIGH|Unsettled round-1 high finding",
+          severity: "HIGH",
+          location: "src/h.ts:10",
+          title: "Unsettled round-1 high finding",
+          goal: "in",
+          confidence: "possible",
+          confidenceMarked: true,
+        },
+      ],
+    };
+    const round1Check: StatusEvent = {
+      type: "finding-check",
+      workflow: "build",
+      at: "2026-10-01T00:02:00Z",
+      id: "C1-1",
+      key: "src/h.ts:10|HIGH|Unsettled round-1 high finding",
+      step: "build-challenge",
+      round: 1,
+      attempt: 1,
+      result: "unsettled",
+      basis: "ran",
+      why: "could not reproduce in round 1",
+      evidence: { run: "pnpm test", files: ["src/h.ts"] },
+      sha: "",
+    };
+    const round2Done: StatusEvent = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      parentSha: "",
+      artifacts: [],
+      attempt: 2,
+      round: 2,
+      verdict: "PASS",
+      failures: 0,
+      at: "2026-10-01T00:10:00Z",
+      challengeFindings: [],
+    };
+    expect(
+      buildBlock([started, round1Done, round1Check, round2Done], [], []).challenge?.verdict,
+    ).toBe("CONCERNS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 38867b808..458c39532 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -43,7 +43,13 @@ import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
-import { deriveFindingStatuses, reviewVerdict, snapshotFindings } from "./review-findings.js";
+import {
+  activeRunRows,
+  deriveFindingStatuses,
+  reviewVerdict,
+  snapshotFindings,
+  type SnapshotFinding,
+} from "./review-findings.js";
 import { readTestFirst } from "./tests.js";
 
 type Row = StatusEvent & Record<string, unknown>;
@@ -286,27 +292,61 @@ export function buildBlock(
         .map((r) => String(r.key)),
     ).size;
     findings = { total: f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW, ...f };
-    const round = typeof ch.round === "number" ? ch.round : 1;
-    const snap = snapshotFindings(ch.challengeFindings, { prefix: "C", round });
-    if (snap !== undefined) {
-      const derived = deriveFindingStatuses({
-        findings: snap,
-        rows,
-        workflow: "build",
-        step: "build-challenge",
-        round,
-        planTasks: allPlanTasks,
-      });
-      challengeVerdict = reviewVerdict({
-        headerVerdict: str(ch.verdict) ?? "PASS",
-        derived: derived.findings,
-      });
-    } else if (ch.challengeFindings === null) {
-      challengeVerdict = reviewVerdict({
-        headerVerdict: str(ch.verdict) ?? "PASS",
-        derived: [],
-        missingReport: true,
-      });
+    const activeChallengeSteps = activeRunRows(rows, "build").filter(
+      (r) => r.type === "step-done" && r.step === "build-challenge",
+    );
+    const latestCh = activeChallengeSteps.at(-1);
+    if (latestCh !== undefined) {
+      const round = typeof latestCh.round === "number" ? latestCh.round : 1;
+      const folded: SnapshotFinding[] = [];
+      const idxByKey = new Map<string, number>();
+      const idxById = new Map<string, number>();
+      let hasSnapshot = false;
+      let missingReport = false;
+      for (const r of activeChallengeSteps) {
+        const rowRound = typeof r.round === "number" ? r.round : 1;
+        if (rowRound > round) continue;
+        if (r.challengeFindings === null) {
+          missingReport = true;
+          continue;
+        }
+        const snap = snapshotFindings(r.challengeFindings, { prefix: "C", round: rowRound });
+        if (snap === undefined) continue;
+        hasSnapshot = true;
+        for (const item of snap) {
+          const existingIdx = idxByKey.get(item.key) ?? idxById.get(item.id);
+          if (existingIdx !== undefined) {
+            const prev = folded[existingIdx]!;
+            if (prev.key !== item.key) idxByKey.delete(prev.key);
+            if (prev.id !== item.id) idxById.delete(prev.id);
+            folded[existingIdx] = item;
+            idxByKey.set(item.key, existingIdx);
+            idxById.set(item.id, existingIdx);
+          } else {
+            const idx = folded.length;
+            folded.push(item);
+            idxByKey.set(item.key, idx);
+            idxById.set(item.id, idx);
+          }
+        }
+      }
+      if (hasSnapshot || missingReport) {
+        const derived = hasSnapshot
+          ? deriveFindingStatuses({
+              findings: folded,
+              rows,
+              workflow: "build",
+              step: "build-challenge",
+              round,
+              planTasks: allPlanTasks,
+            }).findings
+          : [];
+        challengeVerdict = reviewVerdict({
+          headerVerdict: str(latestCh.verdict) ?? "PASS",
+          derived,
+          ...(missingReport ? { missingReport: true } : {}),
+        });
+      }
     }
   }
   return {
diff --git a/DETAILS.md b/DETAILS.md
index c55cdec82..f95ee03e6 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2568 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2569 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 2fc80f125..36a6d9527 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -380,10 +380,26 @@ export const reviewCommand = {
                         freshCurrentKeys.add(c.key);
                     }
                 }
+                const targetStepRow = active
+                    .filter((r) => r.type === "step-done" &&
+                    r.step === step &&
+                    (typeof r.round === "number" ? r.round : 1) === targetRound)
+                    .at(-1);
+                const targetSnapshot = targetStepRow !== undefined
+                    ? snapshotFindings(targetStepRow.challengeFindings ?? targetStepRow.reviewFindings, {
+                        prefix: stepPrefix(step),
+                        round: targetRound,
+                    })
+                    : undefined;
+                const targetSnapshotIds = new Set(targetSnapshot?.map((f) => f.id) ?? []);
+                const targetSnapshotKeys = new Set(targetSnapshot?.map((f) => f.key) ?? []);
                 const unsupersededPriorRejectedChecks = checks.filter((c) => c.round < targetRound &&
                     c.result === "rejected" &&
                     !freshCurrentIds.has(c.id) &&
-                    !freshCurrentKeys.has(c.key));
+                    !freshCurrentKeys.has(c.key) &&
+                    (targetSnapshot === undefined ||
+                        targetSnapshotIds.has(c.id) ||
+                        targetSnapshotKeys.has(c.key)));
                 const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
                 const stale = {
                     staleIds: new Set([...currentStale.staleIds, ...priorStale.staleIds]),
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index ea905e110..087960b6e 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -15,7 +15,7 @@ import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { deriveFindingStatuses, reviewVerdict, snapshotFindings } from "./review-findings.js";
+import { activeRunRows, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { readTestFirst } from "./tests.js";
 const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
 /** Minutes to one decimal. */
@@ -225,28 +225,64 @@ export function buildBlock(rows, plans, deferrals) {
             r.by?.step === "build-challenge")
             .map((r) => String(r.key))).size;
         findings = { total: f.CRITICAL + f.HIGH + f.MEDIUM + f.LOW, ...f };
-        const round = typeof ch.round === "number" ? ch.round : 1;
-        const snap = snapshotFindings(ch.challengeFindings, { prefix: "C", round });
-        if (snap !== undefined) {
-            const derived = deriveFindingStatuses({
-                findings: snap,
-                rows,
-                workflow: "build",
-                step: "build-challenge",
-                round,
-                planTasks: allPlanTasks,
-            });
-            challengeVerdict = reviewVerdict({
-                headerVerdict: str(ch.verdict) ?? "PASS",
-                derived: derived.findings,
-            });
-        }
-        else if (ch.challengeFindings === null) {
-            challengeVerdict = reviewVerdict({
-                headerVerdict: str(ch.verdict) ?? "PASS",
-                derived: [],
-                missingReport: true,
-            });
+        const activeChallengeSteps = activeRunRows(rows, "build").filter((r) => r.type === "step-done" && r.step === "build-challenge");
+        const latestCh = activeChallengeSteps.at(-1);
+        if (latestCh !== undefined) {
+            const round = typeof latestCh.round === "number" ? latestCh.round : 1;
+            const folded = [];
+            const idxByKey = new Map();
+            const idxById = new Map();
+            let hasSnapshot = false;
+            let missingReport = false;
+            for (const r of activeChallengeSteps) {
+                const rowRound = typeof r.round === "number" ? r.round : 1;
+                if (rowRound > round)
+                    continue;
+                if (r.challengeFindings === null) {
+                    missingReport = true;
+                    continue;
+                }
+                const snap = snapshotFindings(r.challengeFindings, { prefix: "C", round: rowRound });
+                if (snap === undefined)
+                    continue;
+                hasSnapshot = true;
+                for (const item of snap) {
+                    const existingIdx = idxByKey.get(item.key) ?? idxById.get(item.id);
+                    if (existingIdx !== undefined) {
+                        const prev = folded[existingIdx];
+                        if (prev.key !== item.key)
+                            idxByKey.delete(prev.key);
+                        if (prev.id !== item.id)
+                            idxById.delete(prev.id);
+                        folded[existingIdx] = item;
+                        idxByKey.set(item.key, existingIdx);
+                        idxById.set(item.id, existingIdx);
+                    }
+                    else {
+                        const idx = folded.length;
+                        folded.push(item);
+                        idxByKey.set(item.key, idx);
+                        idxById.set(item.id, idx);
+                    }
+                }
+            }
+            if (hasSnapshot || missingReport) {
+                const derived = hasSnapshot
+                    ? deriveFindingStatuses({
+                        findings: folded,
+                        rows,
+                        workflow: "build",
+                        step: "build-challenge",
+                        round,
+                        planTasks: allPlanTasks,
+                    }).findings
+                    : [];
+                challengeVerdict = reviewVerdict({
+                    headerVerdict: str(latestCh.verdict) ?? "PASS",
+                    derived,
+                    ...(missingReport ? { missingReport: true } : {}),
+                });
+            }
         }
     }
     return {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 2db4c3c8c..6e34acc4a 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2568 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2569 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -295,7 +295,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>24 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>70 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
@@ -474,6 +474,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_tasks -->|11| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
@@ -528,7 +529,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|8| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_commands_workflow_counters -->|8| n_bkit_core_engine_commands_workflow_loops
   n_bkit_core_engine_commands_workflow_ledgers -->|8| n_bkit_core_engine_shared_json
-  n_bkit_core_engine_commands_workflow_run_facts -->|8| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_summary_findings -->|8| n_bkit_core_engine_commands_workflow_challenge
@@ -567,6 +567,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
@@ -982,7 +983,7 @@ flowchart LR
   linkStyle 230 stroke:#59636eb3,stroke-width:3px
   linkStyle 231 stroke:#59636eb3,stroke-width:3px
   linkStyle 232 stroke:#59636eb3,stroke-width:3px
-  linkStyle 233 stroke:#59636e80,stroke-width:2px
+  linkStyle 233 stroke:#59636eb3,stroke-width:3px
   linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
   linkStyle 236 stroke:#59636e80,stroke-width:2px
@@ -1025,6 +1026,7 @@ flowchart LR
   linkStyle 273 stroke:#59636e80,stroke-width:2px
   linkStyle 274 stroke:#59636e80,stroke-width:2px
   linkStyle 275 stroke:#59636e80,stroke-width:2px
+  linkStyle 276 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
