diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index a837eb823..89cd0f618 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1135,6 +1135,39 @@ describe("bkit context ledger-scan (#427 T3)", () => {
     expect(out).not.toContain("names-read-file-heading");
     expect(json).toMatchObject({ named: 3 });
   });
+
+  it("ledger-scan --plan reads an issue link with text after the number", async () => {
+    const url = "https://github.com/o/r/issues";
+    const out = await trackerScan({ default: "github" }, FID, [
+      deferral("link-to-comment", 1, { references: [`${url}/1156#issuecomment-1`] }),
+      deferral("link-with-slash", 2, { references: [`${url}/1156/`] }),
+      deferral("link-to-longer-number", 3, { references: [`${url}/11560`] }),
+    ]);
+    expect(linesWith(out, "link-to-comment")).toHaveLength(1);
+    expect(linesWith(out, "link-with-slash")).toHaveLength(1);
+    expect(out).not.toContain("link-to-longer-number");
+  });
+
+  it("ledger-scan --plan lists a word match that names the issue when the 50 KB cut drops it", async () => {
+    // The oldest of 31 equal word matches ranks last: inside the 40 kept, past the 50 KB cut.
+    const { out, json } = await planScan(
+      [
+        deferral("cut-issue-row", 1, { summary: "clamp artifact", references: ["#1156"] }),
+        ...Array.from({ length: 30 }, (_, i) =>
+          deferral(`match-${i}`, 100 + i, {
+            summary: "clamp artifact",
+            description: "x".repeat(2000),
+          }),
+        ),
+      ],
+      "clamp artifact",
+    );
+    const notice = out.indexOf("TRUNCATED");
+    expect(notice).toBeGreaterThan(-1);
+    expect(linesWith(out, "cut-issue-row")).toHaveLength(1);
+    expect(out.indexOf("cut-issue-row")).toBeGreaterThan(notice);
+    expect(json).toMatchObject({ total: 31, named: 1 });
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/ledgers.test.ts b/.bkit/core/engine/commands/workflow/ledgers.test.ts
index bdc102526..9cd5128ee 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.test.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.test.ts
@@ -3526,6 +3526,25 @@ describe("bkit ledgers query --terms", () => {
     expect(other.json).toBeUndefined();
   });
 
+  it("query --terms counts the rows of earlier pages in the notice of a later page", async () => {
+    const r = decisions();
+    const page = (...flags: string[]) => q(r, "--terms=zebra walrus", "--limit=20", ...flags);
+    const first = await page();
+    expect(first.code, first.err).toBe(0);
+    expect(first.json.notice).toContain("kept 20 of 48 matching lines");
+
+    const second = await page(`--cursor=${first.json.nextCursor}`);
+    expect(second.code, second.err).toBe(0);
+    expect(second.json.rows).toHaveLength(20);
+    expect(second.json.notice).toContain("kept 40 of 48 matching lines");
+
+    const last = await page(`--cursor=${second.json.nextCursor}`);
+    expect(last.code, last.err).toBe(0);
+    expect(last.json.rows).toHaveLength(8);
+    expect(last.json.nextCursor).toBeNull();
+    expect(last.json).not.toHaveProperty("notice");
+  });
+
   it("query --terms without a word says it needs one", async () => {
     const r = decisions();
     const res = await q(r, "--terms=   ");
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 8e581a532..113f4d6e7 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2568,7 +2568,7 @@ function query(ctx: RunContext): number {
     snapshot,
     total: result.rows.length,
     ...(terms !== undefined && next !== null
-      ? { notice: cutNotice(whole.length, result.rows.length) }
+      ? { notice: cutNotice(offset + whole.length, result.rows.length) }
       : {}),
     diagnostics: result.diagnostics,
     coverage: {
diff --git a/.bkit/core/engine/ledgers/telemetry.test.ts b/.bkit/core/engine/ledgers/telemetry.test.ts
index 263b4b5ff..a2ff9d452 100644
--- a/.bkit/core/engine/ledgers/telemetry.test.ts
+++ b/.bkit/core/engine/ledgers/telemetry.test.ts
@@ -3316,6 +3316,16 @@ describe("queryLedger — word search over current rows", () => {
     expect(found.rows[0]).toMatchObject({ key: "renamed", ts: 3000, summary: "a later wording" });
   });
 
+  it("ranks a key by its best version, not its current one", () => {
+    const raw = [
+      line("strong-once", 1000, "zebra walrus otter"),
+      line("strong-once", 2000, "zebra walrus"),
+      line("middling", 3000, "walrus otter"),
+    ].join("\n");
+
+    expect(keysOf(raw, { terms: "zebra walrus otter" })).toEqual(["strong-once", "middling"]);
+  });
+
   it("judges status on the current row of a matched key", () => {
     const raw = [
       line("retired", 1000, "zebra walrus", "ACTIVE"),
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 6de69f436..72afcc92c 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -23,3 +23,5 @@
 {"schema":3,"ts":1798607658367,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":21,"lastConfirmed":1798607658367}
 {"schema":3,"ts":1798607826310,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":22,"lastConfirmed":1798607826310}
 {"schema":3,"ts":1798608283652,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":23,"lastConfirmed":1798608283652}
+{"schema":3,"ts":1798608445677,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":24,"lastConfirmed":1798608445677}
+{"schema":3,"ts":1798609207412,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":25,"lastConfirmed":1798609207412}
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index ee346b30c..eca0e69ba 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -2086,7 +2086,7 @@ function query(ctx) {
         snapshot,
         total: result.rows.length,
         ...(terms !== undefined && next !== null
-            ? { notice: cutNotice(whole.length, result.rows.length) }
+            ? { notice: cutNotice(offset + whole.length, result.rows.length) }
             : {}),
         diagnostics: result.diagnostics,
         coverage: {
