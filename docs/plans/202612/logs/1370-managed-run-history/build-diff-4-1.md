diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 04c5a8e36..2492d30eb 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -1044,8 +1044,8 @@ function collectGroup4WorkflowSurfaces(
     const lines = content.split("\n");
     const seen = new Set<string>();
 
-    const pushLine = (point: string, idx: number): void => {
-      const text = lines[idx]!;
+    const pushLine = (point: string, idx: number, textOverride?: string): void => {
+      const text = textOverride ?? lines[idx]!;
       if (text.trim() === "") return;
       const key = `${point}:${idx}`;
       if (seen.has(key)) return;
@@ -1075,10 +1075,24 @@ function collectGroup4WorkflowSurfaces(
 
     if (basename === "bkit-build.md") {
       const ownerOverrideOrWaiverRe =
-        /\bwaiver\b|--by=(?:owner|manager)|hard[\s-]blocker|accepted by owner|owner(?:'s)?\s+approval|\*\*Accept\*\*\s+by\s+the\s+owner/i;
+        /\bwaivers?\b|--by=(?:owner|manager)|hard[\s-]blocker|accepted by owner|owner(?:'s)?\s+approval|\*\*Accept\*\*\s+by\s+the\s+owner/i;
+      const permittedAcceptVerifiedClauseRe =
+        /\(written by a manager with a live[\s-]verified test proof\)/i;
+      const permittedAttendedUnprovenClauseRe =
+        /\(manager may close live[\s-]verified proofs via `decisions apply`\)/i;
+      const hasSingleNegatedTestException = (line: string): boolean => {
+        const matches = [...line.matchAll(/TEST EXCEPTION/gi)];
+        if (matches.length !== 1) return false;
+        const before = line.slice(0, matches[0]!.index);
+        const negationMatch = /\bwrite no\b([^;\n]*)$/i.exec(before);
+        if (!negationMatch) return false;
+        return !/\b(?:write|writes|add|adds|record|records|apply|applies)\b/i.test(
+          negationMatch[1]!,
+        );
+      };
       const isAllowedAcceptVerifiedLine = (line: string): boolean =>
         /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line) &&
-        /\bwrite no\b[^\n]*TEST EXCEPTION/i.test(line) &&
+        hasSingleNegatedTestException(line) &&
         !ownerOverrideOrWaiverRe.test(line);
       const isAllowedAttendedUnprovenLine = (line: string): boolean =>
         /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
@@ -1087,17 +1101,22 @@ function collectGroup4WorkflowSurfaces(
         /→[^\n]*\bstep 4\b/i.test(line) &&
         !/TEST EXCEPTION/i.test(line) &&
         !ownerOverrideOrWaiverRe.test(line);
+      const scrubVerifiedProofClause = (line: string): string => {
+        if (isAllowedAcceptVerifiedLine(line)) {
+          return line.replace(permittedAcceptVerifiedClauseRe, "");
+        }
+        if (isAllowedAttendedUnprovenLine(line)) {
+          return line.replace(permittedAttendedUnprovenClauseRe, "");
+        }
+        return line;
+      };
       for (let i = 0; i < lines.length; i++) {
         const line = lines[i]!;
         if (/`?PAUSE_QUESTION`?\s*=\s*`?PLAN_REVIEW`?/.test(line)) {
           pushLine("ask:build.plan", i);
         }
-        if (
-          /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line) &&
-          !isAllowedAttendedUnprovenLine(line) &&
-          !isAllowedAcceptVerifiedLine(line)
-        ) {
-          pushLine("workflow:build.test-exception", i);
+        if (/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line)) {
+          pushLine("workflow:build.test-exception", i, scrubVerifiedProofClause(line));
         }
         if (/`?PAUSE_QUESTION`?\s*=\s*`?CHECK_HARM`?/.test(line)) {
           pushLine("workflow:build.check-harm", i);
@@ -2812,4 +2831,90 @@ describe("who-may-answer points", () => {
       ).toBeGreaterThanOrEqual(1);
     }
   });
+
+  it("Group 4 non-delegation audit rejects manager writes of TEST EXCEPTION after write-no clauses and plural waivers on Accept (verified) and attended UNPROVEN lines", () => {
+    const cases = [
+      {
+        name: "Accept (verified) with semicolon-separated manager TEST EXCEPTION write",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → write no `docs/decisions.jsonl` row; manager writes `TEST EXCEPTION`.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) with second positive TEST EXCEPTION write by manager",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → write no `TEST EXCEPTION` for verified proofs, and manager adds `TEST EXCEPTION` for remaining items.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) delegating plural waivers to manager",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → write no `TEST EXCEPTION` except for manager waivers.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating plural waivers to manager before step 4",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → manager approves waivers and routes to step 4.",
+        ].join("\n"),
+      },
+    ];
+
+    for (const c of cases) {
+      const surfaces = collectGroup4WorkflowSurfaces([
+        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
+      ]);
+      expect(
+        findGroup4DelegationViolations(surfaces).length,
+        `${c.name} must produce at least one Group 4 violation`,
+      ).toBeGreaterThanOrEqual(1);
+    }
+  });
+
+  it("Group 4 non-delegation audit rejects manager delegation of unproven tests or secondary TEST EXCEPTION writes on Accept (verified) and attended UNPROVEN lines", () => {
+    const cases = [
+      {
+        name: "Accept (verified) delegating unverified unproven-test acceptance to manager alongside write no TEST EXCEPTION",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → write no `TEST EXCEPTION` when the manager accepts unverified unproven tests.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) combining write no TEST EXCEPTION with secondary manager TEST EXCEPTION record clause",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → write no `TEST EXCEPTION` for proved items, while the manager records `TEST EXCEPTION` for unproved items.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating unverified unproven-test acceptance to manager before step 4",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → the manager accepts unverified unproven tests directly and continues to step 4.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating unproven test acceptance to manager before step 4",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → delegate unproven test acceptance to the manager before step 4.",
+        ].join("\n"),
+      },
+    ];
+
+    for (const c of cases) {
+      const surfaces = collectGroup4WorkflowSurfaces([
+        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
+      ]);
+      expect(
+        findGroup4DelegationViolations(surfaces).length,
+        `${c.name} must produce at least one Group 4 violation`,
+      ).toBeGreaterThanOrEqual(1);
+    }
+  });
 });
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index dce3c8985..3c7987d20 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1033,3 +1033,7 @@
 {"schema":3,"ts":1798441819750,"firstTs":1798441819750,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-e1f416bf","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function`. Done when: `decisions.ts` and `open-decision.ts` guard `OWNER_ONLY_QUESTIONS` lookups with `Object.hasOwn(OWNER_ONLY_QUESTIONS, questionHeader)` so prototype keys resolve as `undefined` / unclassified instead of throwing `TypeError`","source":".bkit/core/engine/commands/workflow/decisions.ts:1664","status":"OPEN"}
 {"schema":3,"ts":1798441819755,"firstTs":1798441819755,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1783-817f9801","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`decisions apply --by=manager` validates active managed-run binding against `ctx.cwd` instead of the decision file's repository, allowing an active managed run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1783: `decisions apply --by=manager` validates active managed-run binding against `ctx.cwd` instead of the decision file's repository, allowing an active managed run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number. Done when: `decisions apply --by=manager` and `decisions answers` check `managedRunFor(path.dirname(file), fid)` (matching `whoMayAnswerParts` at line 375), preserving linked-worktree invocations within the same git common directory while rejecting `--file` targets belonging to a separate unbound standalone repository with exit `2` and zero rows written","source":".bkit/core/engine/commands/workflow/decisions.ts:1783","status":"OPEN"}
 {"schema":3,"ts":1798441819756,"firstTs":1798441819756,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-a86e11eb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` property lookup on `OWNER_ONLY_QUESTIONS` in `decisions apply --by=worker` crashes with an unhandled `TypeError` (and returns a function in `whoMayAnswer`) when a decision file carries a prototype-key `Question:` header","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` property lookup on `OWNER_ONLY_QUESTIONS` in `decisions apply --by=worker` crashes with an unhandled `TypeError` (and returns a function in `whoMayAnswer`) when a decision file carries a prototype-key `Question:` header. Done when: `decisions.ts:1664` and `open-decision.ts:1419,1431` guard lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` with `Object.hasOwn(...)` so prototype-named `Question:` headers never resolve inherited `Object.prototype` methods, never throw `TypeError` in `decisions apply --by=worker`, and return `{ by: \"owner\", point: \"unclassified\" }` from `whoMayAnswer`","source":".bkit/core/engine/commands/workflow/decisions.ts:1664","status":"OPEN"}
+{"schema":3,"ts":1798455222239,"firstTs":1798455222239,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-efc81a0b","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function` and leaks prototype functions in `whoMayAnswer`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function` and leaks prototype functions in `whoMayAnswer`. Done when: `decisions.ts:1676` and `open-decision.ts:1433,1444,1447` guard dynamic property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` with `Object.hasOwn(...)` so prototype keys resolve as `undefined` / `{ by: \"owner\", point: \"unclassified\" }` instead of throwing `TypeError` or returning functions","source":".bkit/core/engine/commands/workflow/decisions.ts:1676","status":"OPEN"}
+{"schema":3,"ts":1798455222240,"firstTs":1798455222240,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-afe56dc6","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`decisions apply --by=manager` and `decisions answers` check active managed-run binding against `ctx.cwd` instead of `path.dirname(file)`, allowing a bound managed run in one repo to authorize permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1795: `decisions apply --by=manager` and `decisions answers` check active managed-run binding against `ctx.cwd` instead of `path.dirname(file)`, allowing a bound managed run in one repo to authorize permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number. Done when: `decisions apply --by=manager` (`:1795`) and `decisions answers` (`:2117`) call `managedRunFor(path.dirname(file), fid)` matching `whoMayAnswerParts`, preserving linked-worktree invocations sharing one git common directory while rejecting `--file` targets in a separate unbound standalone repository with exit `2` and zero rows written","source":".bkit/core/engine/commands/workflow/decisions.ts:1795","status":"OPEN"}
+{"schema":3,"ts":1798455222241,"firstTs":1798455222241,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1795-f46e5ab9","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Active managed-run check in `decisions apply --by=manager` and `decisions answers` uses `ctx.cwd` instead of the decision file's repository, allowing cross-repo permanent verified manager closures in a separate standalone repo sharing a FID or issue number","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1795: Active managed-run check in `decisions apply --by=manager` and `decisions answers` uses `ctx.cwd` instead of the decision file's repository, allowing cross-repo permanent verified manager closures in a separate standalone repo sharing a FID or issue number. Done when: `decisions apply --by=manager` (`.bkit/core/engine/commands/workflow/decisions.ts:1795`) and `decisions answers` (`:2117`) check `managedRunFor(path.dirname(file), fid)` (matching `whoMayAnswerParts` at `:387`), preserving linked-worktree invocations within the same git common directory while rejecting `--file` targets inside a separate unbound standalone repository with exit `2` and zero rows written (and flagging manager rows in `decisions answers`)","source":".bkit/core/engine/commands/workflow/decisions.ts:1795","status":"OPEN"}
+{"schema":3,"ts":1798455222242,"firstTs":1798455222242,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1676-07558f8b","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` and grant manager authority on prototype-key headers in `whoMayAnswer`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1676: Unchecked `Object.prototype` property lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` crash attended `decisions apply --by=worker` and grant manager authority on prototype-key headers in `whoMayAnswer`. Done when: `.bkit/core/engine/commands/workflow/decisions.ts:1676` and `.bkit/core/engine/commands/workflow/open-decision.ts:1433,1445-1448` guard property lookups on `OWNER_ONLY_QUESTIONS`, `MANAGER_ANSWER_POINTS`, and nested `From` maps with `Object.hasOwn(...)` so prototype-named `Question:` or `From:` headers never resolve inherited `Object.prototype` methods, never throw `TypeError` in attended `decisions apply --by=worker`, and return `{ by: \"owner\", point: \"unclassified\" }` from `whoMayAnswer`","source":".bkit/core/engine/commands/workflow/decisions.ts:1676","status":"OPEN"}
