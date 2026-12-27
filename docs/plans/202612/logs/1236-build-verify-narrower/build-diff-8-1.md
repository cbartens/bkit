diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 9a93f7209..623252244 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -52,8 +52,9 @@ import {
 } from "../lib.js";
 import { gitEnv, resolveRepoSlug } from "../../ledgers/telemetry.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
-import { checkedTable } from "../../shared/text.js";
+import { checkedTable, oneLine } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
@@ -552,10 +553,17 @@ export function persistCandidateFullReview(
     obligation,
   );
   log?.(
-    `pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`,
+    `pending full review: run ${input.run} attempt ${input.attempt} ${sanitizeCandidateDiagnostic(input.invocation, input.cwd)}: ${sanitizeCandidateDiagnostic(input.reason, input.cwd)}`,
   );
 }
 
+const MAX_CANDIDATE_DIAGNOSTIC_FIELD = 200;
+
+/** Scrub secrets and local paths, collapse control chars, and cap length for stderr logs. */
+export function sanitizeCandidateDiagnostic(value: string, cwd: string): string {
+  return oneLine(scrubSecrets(value, cwd), MAX_CANDIDATE_DIAGNOSTIC_FIELD);
+}
+
 /** Only reports already named by the active run may supply a pending-review handover. */
 export function pendingCandidateFullReviews(
   cwd: string,
@@ -1423,7 +1431,10 @@ export function selectCandidateReview(
       ]),
     );
   }
-  if (reasons.length) log?.(`full review required: ${result.reasons.join("; ")}`);
+  if (reasons.length)
+    log?.(
+      `full review required: ${sanitizeCandidateDiagnostic(result.reasons.join("; "), input.cwd)}`,
+    );
   return result;
 }
 
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 6a9a10f83..0260936a2 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -2455,6 +2455,434 @@ describe("disabled candidate challenge round 1 findings (group 6)", () => {
   });
 });
 
+function hasControlChars(text: string): boolean {
+  return [...text].some((ch) => {
+    const code = ch.charCodeAt(0);
+    return code < 0x20 || code === 0x7f;
+  });
+}
+
+describe("disabled candidate challenge round 1 findings (group 8)", () => {
+  it("challenge task addition requires an active owner Fix now answer for that exact question and task", () => {
+    const { input, reviewed, current } = candidateFixture();
+    const baseRows = readStatusRows();
+    const challengeRow = {
+      type: "step-done",
+      workflow: "build",
+      step: "build-challenge",
+      status: "DONE",
+      at: "2026-12-14T10:06:00Z",
+      parentSha: current,
+      round: 1,
+      attempt: 1,
+      verdict: "CONCERNS",
+      challengeFindings: [
+        {
+          id: "C1-1",
+          key: findingKey("src/c.ts:1", "HIGH", "Primary repair"),
+          severity: "HIGH",
+          location: "src/c.ts:1",
+          title: "Primary repair",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+        {
+          id: "C1-2",
+          key: findingKey("src/d.ts:1", "MEDIUM", "Rejected repair"),
+          severity: "MEDIUM",
+          location: "src/d.ts:1",
+          title: "Rejected repair",
+          goal: "in",
+          confidence: "likely",
+          confidenceMarked: true,
+        },
+      ],
+    };
+
+    const planWithTasks = (
+      tasks: Array<{
+        n: number;
+        finding: string;
+        file: string;
+        testFile: string;
+        testName: string;
+      }>,
+    ): string => {
+      const groupBlock = [
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Challenge fix",
+        "",
+        ...tasks.flatMap((t) => [
+          `<!-- bkit:task ${t.n} start -->`,
+          `- [ ] **TASK ${t.n}:** Repair ${t.finding}`,
+          `  - **UPDATE:** \`${t.file}\`: Repair ${t.finding}.`,
+          `  - **DONE WHEN:** ${t.finding} is fixed.`,
+          `  - **TEST FIRST:** \`${t.testFile}\` \`${t.testName}\``,
+          `<!-- bkit:task ${t.n} end -->`,
+          "",
+        ]),
+        "<!-- bkit:group 2 end -->",
+      ].join("\n");
+      const matrixRows = tasks
+        .map((t) => `| ${t.testName} | Unit | \`${t.testFile}\` | ${t.n} |`)
+        .join("\n");
+      return (
+        candidatePlan().replace(
+          "<!-- bkit:group 1 end -->",
+          `<!-- bkit:group 1 end -->\n\n${groupBlock}`,
+        ) + `${matrixRows}\n`
+      );
+    };
+
+    // Case 1: Fix task: 4 belongs to Q2 which was answered Stop, while Q1 in the same file was answered Fix now.
+    git("checkout", "-q", "-b", "task25-stop-question", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+        {
+          n: 4,
+          finding: "C1-1",
+          file: "src/d.ts",
+          testFile: "src/d.test.ts",
+          testName: "repairs C1-2 via Stop question",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    write("src/d.ts", "export const d = 1;\n");
+    write(
+      "src/d.test.ts",
+      "import { expect, it } from 'vitest';\nimport { d } from './d';\nit('repairs C1-2 via Stop question', () => expect(d).toBe(1));\n",
+    );
+    const stopDecision = `${LOG_DIR}/build-decision-task25-stop.md`;
+    write(
+      stopDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Primary repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q2 — C1-2 Rejected repair:** fix it?",
+        "A) Fix now — TASK 4 repairs C1-2",
+        "B) Stop — stop",
+        "Recommended: B) Stop — stop",
+        "Fix task: 4",
+        "Default if unanswered: the run waits for you; taken as B when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: stopDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: stopDecision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:30Z",
+        file: stopDecision,
+        q: 2,
+        answer: "Stop — stop",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git(
+      "add",
+      CANDIDATE_PLAN,
+      STATUS,
+      stopDecision,
+      "src/c.ts",
+      "src/c.test.ts",
+      "src/d.ts",
+      "src/d.test.ts",
+    );
+    git("commit", "-q", "-m", "task25 stop-question addition");
+    const revStop = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedStop = selectCandidateReview({ ...input, currentRevision: revStop });
+    expect(selectedStop.scope).toBe("full");
+    expect(selectedStop.reasons.join(" ")).toMatch(/task 4.*challenge decision/i);
+
+    // Case 2: Q1 Fix now is later superseded by a Stop answer for the same (file, q).
+    git("checkout", "-q", "-b", "task25-superseded", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const supersededDecision = `${LOG_DIR}/build-decision-task25-superseded.md`;
+    write(
+      supersededDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Primary repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: supersededDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: supersededDecision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:08:00Z",
+        file: supersededDecision,
+        q: 1,
+        answer: "Stop — stop",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS, supersededDecision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "task25 superseded Fix now");
+    const revSuperseded = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedSuperseded = selectCandidateReview({ ...input, currentRevision: revSuperseded });
+    expect(selectedSuperseded.scope).toBe("full");
+    expect(selectedSuperseded.reasons.join(" ")).toMatch(/task 3.*challenge decision/i);
+
+    // Case 3: non-positive or non-integer q (q: 0) must not back an added task.
+    git("checkout", "-q", "-b", "task25-invalid-q", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const invalidQDecision = `${LOG_DIR}/build-decision-task25-invalid-q.md`;
+    write(
+      invalidQDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q0 — C1-1 Primary repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: invalidQDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: invalidQDecision,
+        q: 0,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS, invalidQDecision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "task25 invalid q");
+    const revInvalidQ = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedInvalidQ = selectCandidateReview({ ...input, currentRevision: revInvalidQ });
+    expect(selectedInvalidQ.scope).toBe("full");
+    expect(selectedInvalidQ.reasons.join(" ")).toMatch(/task 3.*challenge decision/i);
+
+    // Case 4 (positive control): active owner Fix now (assumed: false) on exact Q1 block backs Task 3.
+    git("checkout", "-q", "-b", "task25-valid", current);
+    write(
+      CANDIDATE_PLAN,
+      planWithTasks([
+        {
+          n: 3,
+          finding: "C1-1",
+          file: "src/c.ts",
+          testFile: "src/c.test.ts",
+          testName: "repairs C1-1",
+        },
+      ]),
+    );
+    write("src/c.ts", "export const c = 1;\n");
+    write(
+      "src/c.test.ts",
+      "import { expect, it } from 'vitest';\nimport { c } from './c';\nit('repairs C1-1', () => expect(c).toBe(1));\n",
+    );
+    const validDecision = `${LOG_DIR}/build-decision-task25-valid.md`;
+    write(
+      validDecision,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — C1-1 Primary repair:** fix it?",
+        "A) Fix now — TASK 3 repairs C1-1",
+        "B) Stop — stop",
+        "Recommended: A) Fix now — TASK 3 repairs C1-1",
+        "Fix task: 3",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    writeStatusRows([
+      ...baseRows,
+      challengeRow,
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-14T10:06:30Z",
+        file: validDecision,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        file: validDecision,
+        q: 1,
+        answer: "Fix now — TASK 3 repairs C1-1",
+        by: "owner",
+        assumed: false,
+      },
+    ]);
+    git("add", CANDIDATE_PLAN, STATUS, validDecision, "src/c.ts", "src/c.test.ts");
+    git("commit", "-q", "-m", "task25 valid challenge addition");
+    const revValid = git("rev-parse", "HEAD");
+    expect(bkit("context", "diff", `--base=${reviewed}`, `--artifact=${input.diff}`).status).toBe(
+      0,
+    );
+    const selectedValid = selectCandidateReview({ ...input, currentRevision: revValid });
+    expect(selectedValid.scope).toBe("candidate");
+    expect(selectedValid.fresh.map((item) => item.task)).toEqual([2, 3]);
+  });
+
+  it("pending full review diagnostics scrub secrets and collapse newlines within bounded length", () => {
+    const { input } = candidateFixture();
+    const homeDir = os.homedir();
+    const invocationSecret = "sk-invocationsupersecret123456";
+    const reasonSecret = "ghp_reasonsupersecret1234567890abcd";
+    const dirtyInvocation = `inv-${invocationSecret}\r\n::warning::injected-inv\u001b[31m ${homeDir}/private/inv ${"i".repeat(800)}`;
+    const dirtyReason = `leak ${reasonSecret}\r\n::error::injected-reason\u001b[31m ${homeDir}/private/reason ${"r".repeat(800)}`;
+
+    const persistLogs: string[] = [];
+    candidateContext.persistCandidateFullReview(
+      {
+        ...input,
+        invocation: dirtyInvocation,
+        reason: dirtyReason,
+        requiredScope: "full",
+      },
+      (message) => persistLogs.push(message),
+    );
+
+    expect(persistLogs).toHaveLength(1);
+    const persistLine = persistLogs[0]!;
+    expect(persistLine).not.toMatch(/[\r\n]/);
+    expect(hasControlChars(persistLine)).toBe(false);
+    expect(persistLine).not.toContain(invocationSecret);
+    expect(persistLine).not.toContain(reasonSecret);
+    expect(persistLine).not.toContain(homeDir);
+    expect(persistLine).toContain("<redacted>");
+    expect(persistLine.length).toBeLessThan(600);
+
+    const resumed = bkit("status", "resume", `--file=${STATUS}`, "--workflow=build");
+    expect(resumed.status, resumed.stderr).toBe(0);
+    const resumeStderr = resumed.stderr.trim();
+    expect(resumeStderr).toContain("pending full review");
+    expect(resumeStderr).not.toMatch(/[\r\n]/);
+    expect(hasControlChars(resumeStderr)).toBe(false);
+    expect(resumeStderr).not.toContain(reasonSecret);
+    expect(resumeStderr).not.toContain(homeDir);
+    expect(resumeStderr).toContain("<redacted>");
+    expect(resumeStderr.length).toBeLessThan(600);
+  });
+});
+
 beforeEach(() => {
   cwd = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-review-int-")));
   env = {
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index b79974cf7..99f5d05bc 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -1162,14 +1162,14 @@ export const statusCommand: CommandSpec = {
           const entry = buildStep(step);
           return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
         };
+        const contextModule =
+          workflow === "build" && resumed.active ? await import("./context.js") : null;
         const pendingFull =
-          workflow === "build" && resumed.active
-            ? (await import("./context.js")).pendingCandidateFullReviews(root, file)
-            : [];
+          contextModule !== null ? contextModule.pendingCandidateFullReviews(root, file) : [];
         const pending = pendingFull[0];
         if (pending !== undefined)
           ctx.log(
-            `pending full review${pending.input === null ? " with uncertain provenance" : `: ${pending.input.reason}`} — existing attempt and decision allowance retained`,
+            `pending full review${pending.input === null ? " with uncertain provenance" : `: ${contextModule!.sanitizeCandidateDiagnostic(pending.input.reason, root)}`} — existing attempt and decision allowance retained`,
           );
         const recovery =
           pending !== undefined && open === null
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 94f7b4783..4abaae19b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -442,3 +442,4 @@
 {"schema":3,"ts":1798362798234,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798362798234}
 {"schema":3,"ts":1798363585354,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":21,"lastConfirmed":1798363585354}
 {"schema":3,"ts":1798364702215,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":38,"lastConfirmed":1798364702215}
+{"schema":3,"ts":1798372594269,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":39,"lastConfirmed":1798372594269}
diff --git a/DETAILS.md b/DETAILS.md
index 4d6ee8137..995702b3e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2819 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -357,8 +357,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|640| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|549| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 3da5d1817..491210245 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -34,8 +34,9 @@ import { lastRun, validateCiSelection } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, outboxRel, outboxRoot, } from "../lib.js";
 import { gitEnv, resolveRepoSlug } from "../../ledgers/telemetry.js";
 import { parseJson, readTextFile } from "../../shared/json.js";
-import { checkedTable } from "../../shared/text.js";
+import { checkedTable, oneLine } from "../../shared/text.js";
 import { defaultRange } from "./feature-base.js";
+import { scrubSecrets } from "./scrub-secrets.js";
 export { defaultRange, featureBase } from "./feature-base.js";
 import { buildComment } from "./issues.js";
 import { codeSpan, derivedTestMatrix, nextFence, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
@@ -412,7 +413,12 @@ export function persistCandidateFullReview(input, log) {
     writeCandidateSection(sourceFile, source.text, "Full Review Handover", obligation);
     const context = readTextFile(artifact);
     writeCandidateSection(artifact, context.ok ? context.text : "# Selected context\n", "Pending Full Review", obligation);
-    log?.(`pending full review: run ${input.run} attempt ${input.attempt} ${input.invocation}: ${input.reason}`);
+    log?.(`pending full review: run ${input.run} attempt ${input.attempt} ${sanitizeCandidateDiagnostic(input.invocation, input.cwd)}: ${sanitizeCandidateDiagnostic(input.reason, input.cwd)}`);
+}
+const MAX_CANDIDATE_DIAGNOSTIC_FIELD = 200;
+/** Scrub secrets and local paths, collapse control chars, and cap length for stderr logs. */
+export function sanitizeCandidateDiagnostic(value, cwd) {
+    return oneLine(scrubSecrets(value, cwd), MAX_CANDIDATE_DIAGNOSTIC_FIELD);
 }
 /** Only reports already named by the active run may supply a pending-review handover. */
 export function pendingCandidateFullReviews(cwd, status) {
@@ -1150,7 +1156,7 @@ export function selectCandidateReview(input, log) {
         ]));
     }
     if (reasons.length)
-        log?.(`full review required: ${result.reasons.join("; ")}`);
+        log?.(`full review required: ${sanitizeCandidateDiagnostic(result.reasons.join("; "), input.cwd)}`);
     return result;
 }
 // ---------------------------------------------------------------------------
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 14e4f0abf..2ab5d735e 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -921,12 +921,11 @@ export const statusCommand = {
                     const entry = buildStep(step);
                     return { ...resumed, step, number: entry.number, title: entry.title, ...extra };
                 };
-                const pendingFull = workflow === "build" && resumed.active
-                    ? (await import("./context.js")).pendingCandidateFullReviews(root, file)
-                    : [];
+                const contextModule = workflow === "build" && resumed.active ? await import("./context.js") : null;
+                const pendingFull = contextModule !== null ? contextModule.pendingCandidateFullReviews(root, file) : [];
                 const pending = pendingFull[0];
                 if (pending !== undefined)
-                    ctx.log(`pending full review${pending.input === null ? " with uncertain provenance" : `: ${pending.input.reason}`} — existing attempt and decision allowance retained`);
+                    ctx.log(`pending full review${pending.input === null ? " with uncertain provenance" : `: ${contextModule.sanitizeCandidateDiagnostic(pending.input.reason, root)}`} — existing attempt and decision allowance retained`);
                 const recovery = pending !== undefined && open === null
                     ? {
                         file: pending.artifact,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 76db78bf3..ea1db5366 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -95,11 +95,11 @@ Not scanned; run the rollup with `--reachability`.

<!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
 | `.bkit/core/engine/shared/text.ts` | `Symbol` | 261 | 162 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 238 | 149 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 238 | 149 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 238 | 149 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 239 | 150 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 239 | 150 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 239 | 150 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 239 | 150 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 239 | 150 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2779 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2819 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -135,8 +135,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|639| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|538| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|640| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|549| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|169| n_bkit_core_engine_shared
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>140 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
@@ -308,7 +308,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>104 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>106 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
@@ -385,16 +385,17 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_tips_catalogue -->|30| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_context -->|28| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|27| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_counters -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_summary -->|26| n_bkit_core_engine_commands_workflow_open_decision
-  n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_run_facts -->|24| n_bkit_core_engine_shared_chats
@@ -419,7 +420,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_analysis -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_lib -->|19| n_bkit_core_engine_ledgers_journal
-  n_bkit_core_engine_commands_workflow_context -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
@@ -429,6 +429,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_tests
+  n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_checks_before_index -->|16| n_bkit_core_engine_checks_before_files
@@ -444,6 +446,7 @@ flowchart LR
   n_bkit_core_engine_checks_after_index -->|15| n_bkit_core_engine_checks_after_github
   n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
+  n_bkit_core_engine_commands_workflow_context -->|15| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
@@ -468,6 +471,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_open_decision -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
+  n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
@@ -479,7 +483,6 @@ flowchart LR
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_context -->|12| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
@@ -532,7 +535,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
-  n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
@@ -551,6 +553,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_open_decision -->|8| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_plans -->|8| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
@@ -583,6 +586,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_context -->|7| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
@@ -590,7 +594,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_ledgers_journal
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
-  n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_fids
@@ -626,7 +629,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
@@ -874,9 +876,9 @@ flowchart LR
   linkStyle 95 stroke:#59636e,stroke-width:6px
   linkStyle 96 stroke:#59636e,stroke-width:6px
   linkStyle 97 stroke:#59636e,stroke-width:6px
-  linkStyle 98 stroke:#59636eb3,stroke-width:3px
-  linkStyle 99 stroke:#59636eb3,stroke-width:3px
-  linkStyle 100 stroke:#59636eb3,stroke-width:3px
+  linkStyle 98 stroke:#59636e,stroke-width:6px
+  linkStyle 99 stroke:#59636e,stroke-width:6px
+  linkStyle 100 stroke:#59636e,stroke-width:6px
   linkStyle 101 stroke:#59636eb3,stroke-width:3px
   linkStyle 102 stroke:#59636eb3,stroke-width:3px
   linkStyle 103 stroke:#59636eb3,stroke-width:3px
@@ -972,9 +974,9 @@ flowchart LR
   linkStyle 193 stroke:#59636eb3,stroke-width:3px
   linkStyle 194 stroke:#59636eb3,stroke-width:3px
   linkStyle 195 stroke:#59636eb3,stroke-width:3px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
-  linkStyle 198 stroke:#59636e80,stroke-width:2px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
+  linkStyle 198 stroke:#59636eb3,stroke-width:3px
   linkStyle 199 stroke:#59636e80,stroke-width:2px
   linkStyle 200 stroke:#59636e80,stroke-width:2px
   linkStyle 201 stroke:#59636e80,stroke-width:2px
@@ -1068,6 +1070,8 @@ flowchart LR
   linkStyle 289 stroke:#59636e80,stroke-width:2px
   linkStyle 290 stroke:#59636e80,stroke-width:2px
   linkStyle 291 stroke:#59636e80,stroke-width:2px
+  linkStyle 292 stroke:#59636e80,stroke-width:2px
+  linkStyle 293 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
