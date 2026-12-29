diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index 4ffef93f9..08726366e 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -2357,7 +2357,7 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
     };
     expect(parsedAuto).toMatchObject({
       phase: "debug",
-      mode: "CI_PR",
+      mode: "CI",
       prNumber: PR_NUMBER,
       branch: BRANCH,
       headSha,
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 176835cba..ec0c0034e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1740,6 +1740,12 @@ describe("unattended workflow waiting", () => {
           },
         },
         { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+        {
+          type: "question-handover",
+          workflow: "build",
+          at: waitAt(3),
+          handover: `${REL}/build-handover.md`,
+        },
         decisionWaitAnswer({ q: 1, answer: "Try again", by: "owner", assumed: false }),
       ]),
     );
@@ -1818,6 +1824,12 @@ describe("unattended workflow waiting", () => {
           step: 3,
         },
         { type: "owner-pause", workflow: "build", at: waitAt(4), reason: "decision" },
+        {
+          type: "question-handover",
+          workflow: "build",
+          at: waitAt(4),
+          handover: `${REL}/build-handover.md`,
+        },
         decisionWaitAnswer({ q: 2, answer: "Fix now", by: "owner", assumed: false, at: waitAt(5) }),
       ]),
     );
