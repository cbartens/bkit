diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 2d292a9e8..f06756929 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1195,6 +1195,7 @@ function candidateAdditionBacked(
 export function selectCandidateReview(
   input: CandidateReviewInput,
   log?: (message: string) => void,
+  options?: { writeArtifact?: boolean },
 ) {
   const reasons: string[] = [];
   const statusFile = resolveContainedCandidatePath(input.cwd, input.status);
@@ -1213,6 +1214,18 @@ export function selectCandidateReview(
   ) {
     reasons.push("uncontained or forbidden candidate path");
   }
+  const caseInsensitive = process.platform === "darwin" || process.platform === "win32";
+  const artifactAliasesInput =
+    artifactFile !== null &&
+    [sourceFile, statusFile, planFile, diffFile, destFile].some(
+      (file) =>
+        file !== null &&
+        (artifactFile === file ||
+          (caseInsensitive && artifactFile.toLowerCase() === file.toLowerCase())),
+    );
+  if (artifactAliasesInput) {
+    reasons.push("candidate artifact path aliases an input or report file");
+  }
   const validRevisions =
     isGitObjectSha(input.planRevision) &&
     isGitObjectSha(input.reviewedRevision) &&
@@ -1571,7 +1584,12 @@ export function selectCandidateReview(
       ...evidence,
       `## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}`,
     ].join("\n\n") + "\n";
-  if (!pendingFull.length && artifactFile !== null) {
+  if (
+    (options?.writeArtifact ?? true) &&
+    !pendingFull.length &&
+    artifactFile !== null &&
+    !artifactAliasesInput
+  ) {
     fs.mkdirSync(path.dirname(artifactFile), { recursive: true });
     fs.writeFileSync(
       artifactFile,
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index a8dce9c29..957198af1 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -3956,6 +3956,54 @@ describe("disabled candidate challenge round 2 findings (group 11)", () => {
   });
 });
 
+describe("disabled candidate challenge round 2 findings (group 12)", () => {
+  it("selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts", () => {
+    const { input, coverage, diff } = candidateFixture();
+    const destBefore = reviewBody(coverage);
+    write(CANDIDATE_DEST, destBefore);
+
+    const protectedFiles: Array<[string, string]> = [
+      [CANDIDATE_SOURCE, fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8")],
+      [STATUS, fs.readFileSync(path.join(cwd, STATUS), "utf-8")],
+      [CANDIDATE_PLAN, fs.readFileSync(path.join(cwd, CANDIDATE_PLAN), "utf-8")],
+      [diff, fs.readFileSync(path.join(cwd, diff), "utf-8")],
+      [CANDIDATE_DEST, destBefore],
+    ];
+
+    for (const [target, before] of protectedFiles) {
+      selectCandidateReview({ ...input, artifact: target });
+      const after = fs.readFileSync(path.join(cwd, target), "utf-8");
+      expect(after, `selectCandidateReview overwrote aliased ${target}`).toBe(before);
+      expect(after, `aliased ${target} should not become selected context`).not.toMatch(
+        /^# Selected context\b/,
+      );
+    }
+
+    const sourceAfter = fs.readFileSync(path.join(cwd, CANDIDATE_SOURCE), "utf-8");
+    expect(sourceAfter).toContain("Verdict:");
+    expect(sourceAfter).toContain("## Review Coverage");
+
+    validateCandidateCoverage({ ...input, artifact: CANDIDATE_DEST, report: CANDIDATE_DEST });
+    const destAfterAlias = fs.readFileSync(path.join(cwd, CANDIDATE_DEST), "utf-8");
+    expect(destAfterAlias).toBe(destBefore);
+    expect(destAfterAlias).toContain("Verdict:");
+    expect(destAfterAlias).toContain("## Review Coverage");
+    expect(destAfterAlias).not.toMatch(/^# Selected context\b/);
+
+    const contextPath = path.join(cwd, CANDIDATE_CONTEXT);
+    expect(fs.existsSync(contextPath)).toBe(false);
+    const nonAliased = validateCandidateCoverage({ ...input, report: CANDIDATE_DEST });
+    expect(nonAliased.valid).toBe(true);
+    expect(fs.existsSync(contextPath)).toBe(false);
+
+    const sentinel = "pre-existing context sentinel\n";
+    write(CANDIDATE_CONTEXT, sentinel);
+    const repeatValidation = validateCandidateCoverage({ ...input, report: CANDIDATE_DEST });
+    expect(repeatValidation.valid).toBe(true);
+    expect(fs.readFileSync(contextPath, "utf-8")).toBe(sentinel);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 68e636bcb..e443e9e82 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -154,7 +154,7 @@ export function validateCandidateCoverage(input: CandidateReviewInput & { report
   const reportFile = resolveContainedCandidatePath(input.cwd, input.report);
   const read = reportFile !== null ? readTextFile(reportFile) : { ok: false as const };
   const coverage = read.ok ? readCandidateCoverage(read.text) : null;
-  const selected = selectCandidateReview(input);
+  const selected = selectCandidateReview(input, undefined, { writeArtifact: false });
   if (reportFile === null) reasons.push("uncontained or forbidden candidate report path");
   if (coverage === null) reasons.push("missing or invalid review coverage");
   if (selected.scope !== "candidate") reasons.push(...selected.reasons);
diff --git a/DETAILS.md b/DETAILS.md
index 84a251f56..d7f09860c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2820 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2825 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 4ccbb59d5..72738b6df 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -966,7 +966,7 @@ function candidateAdditionBacked(input, task, rows) {
     return false;
 }
 /** Fixture-only selection. No production command dispatches a candidate review. */
-export function selectCandidateReview(input, log) {
+export function selectCandidateReview(input, log, options) {
     const reasons = [];
     const statusFile = resolveContainedCandidatePath(input.cwd, input.status);
     const sourceFile = resolveContainedCandidatePath(input.cwd, input.sourceReport);
@@ -982,6 +982,14 @@ export function selectCandidateReview(input, log) {
         planFile === null) {
         reasons.push("uncontained or forbidden candidate path");
     }
+    const caseInsensitive = process.platform === "darwin" || process.platform === "win32";
+    const artifactAliasesInput = artifactFile !== null &&
+        [sourceFile, statusFile, planFile, diffFile, destFile].some((file) => file !== null &&
+            (artifactFile === file ||
+                (caseInsensitive && artifactFile.toLowerCase() === file.toLowerCase())));
+    if (artifactAliasesInput) {
+        reasons.push("candidate artifact path aliases an input or report file");
+    }
     const validRevisions = isGitObjectSha(input.planRevision) &&
         isGitObjectSha(input.reviewedRevision) &&
         isGitObjectSha(input.currentRevision);
@@ -1284,7 +1292,10 @@ export function selectCandidateReview(input, log) {
         ...evidence,
         `## Complete comparison\n\n${completeDiff ?? "Diff unavailable."}`,
     ].join("\n\n") + "\n";
-    if (!pendingFull.length && artifactFile !== null) {
+    if ((options?.writeArtifact ?? true) &&
+        !pendingFull.length &&
+        artifactFile !== null &&
+        !artifactAliasesInput) {
         fs.mkdirSync(path.dirname(artifactFile), { recursive: true });
         fs.writeFileSync(artifactFile, Buffer.concat([
             Buffer.from(`# Selected context\n\n${JSON.stringify(headerMetadata, null, 2)}\n\n`),
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 980d54836..2d1ff7646 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -45,7 +45,7 @@ export function validateCandidateCoverage(input) {
     const reportFile = resolveContainedCandidatePath(input.cwd, input.report);
     const read = reportFile !== null ? readTextFile(reportFile) : { ok: false };
     const coverage = read.ok ? readCandidateCoverage(read.text) : null;
-    const selected = selectCandidateReview(input);
+    const selected = selectCandidateReview(input, undefined, { writeArtifact: false });
     if (reportFile === null)
         reasons.push("uncontained or forbidden candidate report path");
     if (coverage === null)
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 633aa5981..97df48381 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2820 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2825 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>141 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>145 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
@@ -294,7 +294,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_junit["junit<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>86 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>87 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
@@ -420,6 +420,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
+  n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -429,7 +430,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
