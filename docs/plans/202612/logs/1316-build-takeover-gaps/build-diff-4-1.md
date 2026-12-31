diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 085755ada..c7d6e6d5a 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -2076,6 +2076,27 @@ describe("whoMayAnswer", () => {
     }
   });
 
+  it("whoMayAnswer keeps a test-wrong hard blocker owner-only when its text mentions a protected file", () => {
+    const d = whoPause({
+      question: "VERIFY_GAPS",
+      from: "verify",
+      items: [
+        [
+          "**Q2 — Task 4 [src/b.ts:10]:** test-wrong on a protected file test.",
+          "A) Accept — what it does",
+          "B) Fix now — what it does",
+          "Recommended: none — test-wrong on protected file coverage",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      ],
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item(2), "Fix now")).toEqual({
+      by: "owner",
+      point: "workflow:build.hard-blocker-accept",
+    });
+  });
+
   it("whoMayAnswer keeps Sensitive files-titled Fixable: false or Fix code not gates items and bold Fixable: false overflow items owner-only", () => {
     const carriedOut = {
       words: "Split is right",
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 2fd91ddaf..0e6268c25 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1550,7 +1550,7 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp(
 );
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
 const OTHER_HARD_BLOCKER =
-  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
+  /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|test-wrong|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
 
 /** Closed cause enum for why an `UNPROVEN` item cannot be closed under `workflow:build.test-proof-equivalent`. */
 export type TestProofRefusalCause =
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index c7c3f07b9..d9ad4020a 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1319,7 +1319,7 @@ export const OWNER_ONLY_PROTECTED_PATH = new RegExp([
     String.raw `branch-protection[\w-]*\.(?:json|ya?ml|sh|[cm]?[jt]s)\b`,
 ].join("|"), "i");
 const SENSITIVE_FILE_REF = /\bSensitive files?\b|\bsensitive-file\b|\bprotected files?\b/i;
-const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
+const OTHER_HARD_BLOCKER = /\b(?:forbids it|No downgrades|Fix code not gates|test exception|no-test-first|test-first-malformed|test-first-unread|exception-refused|test-loosened|test-wrong|architectural\s+(?:decision|finding|redesign|blocker|hard blocker))\b|\bFixable(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?false\b|\bClass(?:\*\*|`)?:(?:\*\*|`)?\s*(?:\*\*|`)?architectural\b/i;
 /**
  * Pure metadata check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
  * `test-proof` row, without reading the live test file on disk. Fails closed on any metadata gap.
