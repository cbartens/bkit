diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 4dff632ed..dc24eeab3 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -226,7 +226,10 @@ function candidateFullIdentity(value: unknown): value is CandidateFullReview {
 }
 
 /** The source report preserves the full obligation before the context copy is written. */
-export function persistCandidateFullReview(input: CandidateFullReview): void {
+export function persistCandidateFullReview(
+  input: CandidateFullReview,
+  log?: (message: string) => void,
+): void {
   if (!candidateFullIdentity(input))
     throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
   for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
@@ -276,8 +279,8 @@ export function persistCandidateFullReview(input: CandidateFullReview): void {
     "Pending Full Review",
     obligation,
   );
-  console.error(
-    `[bkit-context] pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`,
+  log?.(
+    `pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`,
   );
 }
 
@@ -299,7 +302,8 @@ export function pendingCandidateFullReviews(
         step.status === "DONE" &&
         (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"),
     )
-    .flatMap((step) => step.artifacts);
+    .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : []))
+    .filter((item): item is string => typeof item === "string" && item.length > 0);
   for (const sourceReport of verificationReports) {
     if (seen.has(sourceReport)) continue;
     seen.add(sourceReport);
@@ -622,7 +626,10 @@ function candidateAdditionBacked(
 }
 
 /** Fixture-only selection. No production command dispatches a candidate review. */
-export function selectCandidateReview(input: CandidateReviewInput) {
+export function selectCandidateReview(
+  input: CandidateReviewInput,
+  log?: (message: string) => void,
+) {
   const reasons: string[] = [];
   const pendingFull = pendingCandidateFullReviews(input.cwd, input.status);
   if (pendingFull.length)
@@ -918,8 +925,7 @@ export function selectCandidateReview(input: CandidateReviewInput) {
         fenced(Buffer.from(payload)),
       ]),
     );
-  if (reasons.length)
-    console.error(`[bkit-context] full review required: ${result.reasons.join("; ")}`);
+  if (reasons.length) log?.(`full review required: ${result.reasons.join("; ")}`);
   return result;
 }
 
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 83e7863fd..35d84e32c 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -688,9 +688,28 @@ describe("disabled candidate mandatory expansion recovery", () => {
     expect(fs.readFileSync(path.join(cwd, CANDIDATE_CONTEXT), "utf-8")).not.toContain(
       "## Pending Full Review",
     );
+    const beforeGate = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
+    expect(beforeGate.status, beforeGate.stderr).toBe(0);
+    expect(beforeGate.json).toMatchObject({ step: "build-plan-verify", group: 1 });
+    writeStatusRows([
+      ...readStatusRows(),
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-gate",
+        status: "DONE",
+        at: new Date(Date.now() + 1000).toISOString(),
+        group: 1,
+        attempt: 2,
+        parentSha: current,
+        verdict: "PASS",
+        artifacts: [],
+      },
+    ]);
     const resumed = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
     expect(resumed.status, resumed.stderr).toBe(0);
     expect(resumed.json?.step).not.toBe("build-plan-verify");
+    expect(resumed.json).toMatchObject({ step: "build-plan-tasks" });
     expect(
       readStatusRows()
         .filter((row) => row.type === "step-done")
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 0f9439970..bc9f0fe38 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -27,6 +27,7 @@ import {
   formatModelPin,
   parseEffortMap,
   parseModelLookup,
+  parseModelLookupForColumn,
 } from "./models";
 import { applyCodexSkill } from "../install/modules/codex";
 import * as fs from "node:fs";
@@ -51,7 +52,8 @@ function disabledCandidateVerifiers() {
     "utf-8",
   );
   const catalog = path.join(getBkitDocsRoot(), "prompts.md");
-  const claude = parseModelLookup(catalog);
+  const claude = parseModelLookupForColumn(catalog, "Anthropic");
+  const cursor = parseModelLookup(catalog);
   const codex = buildOpencodeModelLookup(catalog, "openai");
   const opencode = buildOpencodeModelLookup(catalog, "openrouter");
   const antigravity = buildAntigravityModelLookup(catalog);
@@ -61,8 +63,8 @@ function disabledCandidateVerifiers() {
       { host: "claude", text: source, pin: claude.get("bkit-build-plan-verify") },
       {
         host: "cursor",
-        text: applyT3(source, claude, effortMap),
-        pin: claude.get("bkit-build-plan-verify"),
+        text: applyT3(source, cursor, effortMap),
+        pin: cursor.get("bkit-build-plan-verify"),
       },
       {
         host: "codex",
@@ -89,7 +91,7 @@ function disabledCandidateVerifiers() {
 describe("disabled candidate verifier rendering", () => {
   it("production full contract remains in every rendered verifier", () => {
     const { source, rendered } = disabledCandidateVerifiers();
-    expect(source).toContain("model: claude-opus-5-5");
+    expect(source).toContain("model: claude-opus-5-6");
     expect(source).toContain("effort: high");
     expect(source).toContain("maxTurns: 100");
     for (const { host, text, body, pin } of rendered) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index e8b57b3e0..b4ad14a64 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -433,3 +433,4 @@
 {"schema":3,"ts":1798334767482,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798334767482}
 {"schema":3,"ts":1798336821293,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798336821293}
 {"schema":3,"ts":1798337486249,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":36,"lastConfirmed":1798337486249}
+{"schema":3,"ts":1798344400192,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798344400192}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 5f9787ed6..7304c92ce 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -123,7 +123,7 @@ function candidateFullIdentity(value) {
         value.requiredScope === "full");
 }
 /** The source report preserves the full obligation before the context copy is written. */
-export function persistCandidateFullReview(input) {
+export function persistCandidateFullReview(input, log) {
     if (!candidateFullIdentity(input))
         throw new CommandError(EXIT.USAGE, "pending full review identity is incomplete");
     for (const pending of pendingCandidateFullReviews(input.cwd, input.status)) {
@@ -158,7 +158,7 @@ export function persistCandidateFullReview(input) {
     };
     writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
     writeCandidateSection(artifact, context.ok ? context.text : "# Selected context\n", "Pending Full Review", obligation);
-    console.error(`[bkit-context] pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`);
+    log?.(`pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`);
 }
 /** Only reports already named by the active run may supply a pending-review handover. */
 export function pendingCandidateFullReviews(cwd, status) {
@@ -174,7 +174,8 @@ export function pendingCandidateFullReviews(cwd, status) {
     const verificationReports = active.steps
         .filter((step) => step.status === "DONE" &&
         (step.step === "build-plan-verify" || step.step === "build-plan-verify-holistic"))
-        .flatMap((step) => step.artifacts);
+        .flatMap((step) => (Array.isArray(step.artifacts) ? step.artifacts : []))
+        .filter((item) => typeof item === "string" && item.length > 0);
     for (const sourceReport of verificationReports) {
         if (seen.has(sourceReport))
             continue;
@@ -448,7 +449,7 @@ function candidateAdditionBacked(input, task, rows) {
     return false;
 }
 /** Fixture-only selection. No production command dispatches a candidate review. */
-export function selectCandidateReview(input) {
+export function selectCandidateReview(input, log) {
     const reasons = [];
     const pendingFull = pendingCandidateFullReviews(input.cwd, input.status);
     if (pendingFull.length)
@@ -685,7 +686,7 @@ export function selectCandidateReview(input) {
             fenced(Buffer.from(payload)),
         ]));
     if (reasons.length)
-        console.error(`[bkit-context] full review required: ${result.reasons.join("; ")}`);
+        log?.(`full review required: ${result.reasons.join("; ")}`);
     return result;
 }
 // ---------------------------------------------------------------------------
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 41732f450..ed82dc076 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,11 +4,11 @@
     "reason": "Restore manager and worker rules lost in the 18 Dec prompt restructure (1304)"
   },
   "prompts": {
-    "ceiling": 86571,
-    "reason": "design update: an unrevised design element that a spike invalidates is always FAIL"
+    "ceiling": 86683,
+    "reason": "Disabled candidate verify contract in prompt and workflow for #1236"
   },
   "workflows": {
-    "ceiling": 58512,
-    "reason": "#1238 task 21 quotes the design spike evidence file (+5 words)"
+    "ceiling": 58603,
+    "reason": "Disabled candidate verify contract in prompt and workflow for #1236"
   }
 }
