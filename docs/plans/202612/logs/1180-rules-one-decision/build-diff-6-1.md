diff --git a/.bkit/core/engine/audits/repo/agent-wording.test.ts b/.bkit/core/engine/audits/repo/agent-wording.test.ts
index 51d111fb9..e71e5f175 100644
--- a/.bkit/core/engine/audits/repo/agent-wording.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-wording.test.ts
@@ -406,6 +406,10 @@ describe("debug readers and the ledger corrector respect owner decisions", () =>
       ),
       "no status, summary or locator correction rewrites an owner row",
     ).toBe(true);
+    expect(
+      lines.some((l) => both(l, /--agent=bkit-utility-update-decisions/, /\bAdd\b/)),
+      "the corrector's invocation names its agent, so its rows are stamped decided.by agent",
+    ).toBe(true);
   });
 
   it("debug diagnosis reads decisions and remediation names decision provenance", () => {
