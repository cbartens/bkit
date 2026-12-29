diff --git a/.bkit/core/engine/commands/stats.test.ts b/.bkit/core/engine/commands/stats.test.ts
index cfd996ab1..f2103ad90 100644
--- a/.bkit/core/engine/commands/stats.test.ts
+++ b/.bkit/core/engine/commands/stats.test.ts
@@ -191,16 +191,21 @@ describe("bkit stats", () => {
     );
     const md = renderStatsMarkdown(runAnalysis([stats]), "bkit stats", "header");
     const lines = md.split("\n");
-    expect(
-      lines.some((l) => /^### .*host/i.test(l)),
-      md,
-    ).toBe(true);
-    const buildRow = lines.find((l) => l.startsWith("| build |"));
+    const heading = lines.indexOf("### Hosts and models per run");
+    expect(heading, md).toBeGreaterThanOrEqual(0);
+    // The hosts table is the lines from its heading up to the next heading; the row-count
+    // table printed earlier also has a `| build |` line, so the search starts at the heading.
+    const after = lines.slice(heading + 1);
+    const nextHeading = after.findIndex((l) => l.startsWith("#"));
+    expect(nextHeading, md).toBeGreaterThan(0);
+    const section = after.slice(0, nextHeading);
+    expect(section, md).toContain("| Workflow | Run | Host | Model | Effort | Source |");
+    const buildRow = section.find((l) => l.startsWith("| build |"));
     expect(buildRow, md).toBeDefined();
     expect(buildRow).toMatch(
       /^\| build \| [^|]*aaaaaaa[^|]* \| codex \| gpt-6\.1 \| high \| read \|$/,
     );
-    const planRow = lines.find((l) => l.startsWith("| plan |"));
+    const planRow = section.find((l) => l.startsWith("| plan |"));
     expect(planRow, md).toBeDefined();
     expect(planRow).toMatch(
       /^\| plan \| [^|]*bbbbbbb[^|]* \| antigravity \| [^|]* \| [^|]* \| matched \|$/,
