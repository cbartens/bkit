diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index a34d62915..3162d4971 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -664,6 +664,34 @@ describe("bkit-text-ceiling lower on the staged text", () => {
     expect(r.status).toBe(1);
     expect(r.out).toContain("still unmerged");
     expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
+
+    // Also refuse when both a prompt file and the ceiling record are in conflict.
+    const fx2 = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
+    const git2 = gitIn(fx2);
+    expect(git2("init", "-q", "-b", "main").status).toBe(0);
+    expect(git2("add", "-A").status).toBe(0);
+    expect(git2("commit", "-q", "-m", "baseline").status).toBe(0);
+    expect(git2("branch", "b").status).toBe(0);
+    fs.writeFileSync(promptFile(fx2, "p1.md"), "alpha beta\n");
+    fs.writeFileSync(
+      fx2.record,
+      `${JSON.stringify({ workflows: { ceiling: 10, reason: "main" }, prompts: { ceiling: 30, reason: "main" } }, null, 2)}\n`,
+    );
+    expect(git2("commit", "-q", "-am", "main side").status).toBe(0);
+    expect(git2("checkout", "-q", "b").status).toBe(0);
+    fs.writeFileSync(promptFile(fx2, "p1.md"), "gamma delta\n");
+    fs.writeFileSync(
+      fx2.record,
+      `${JSON.stringify({ workflows: { ceiling: 10, reason: "b" }, prompts: { ceiling: 30, reason: "b" } }, null, 2)}\n`,
+    );
+    expect(git2("commit", "-q", "-am", "b side").status).toBe(0);
+    expect(git2("checkout", "-q", "main").status).toBe(0);
+    expect(git2("merge", "-q", "--no-edit", "b").status).not.toBe(0);
+    const before2 = fs.readFileSync(fx2.record);
+    const r2 = run(["lower", "--worktree"], fx2);
+    expect(r2.status).toBe(1);
+    expect(r2.out).toContain("still unmerged");
+    expect(fs.readFileSync(fx2.record).equals(before2)).toBe(true);
   });
 });
 
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 29e92e4ef..bc230c5e8 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -2112,6 +2112,55 @@ describe("bkit context brief", () => {
     expect(docs).not.toContain("src/t5.ts");
   });
 
+  it("briefText budgets Documentation Updates within BRIEF_WORK_WARN_BYTES without starving Reuse Inventory", async () => {
+    const { dir, plan, logs } = setupWithSections("docs-budget", smallArch);
+    const oversizedRows = Array.from(
+      { length: 20 },
+      (_, i) => `| \`docs/doc-${i}.md\` | Task 3: ${"d".repeat(500)} |`,
+    );
+    const docsSection = [
+      "## Documentation Updates",
+      "",
+      "<!-- prettier-ignore -->",
+      "| Doc | Change required |",
+      "| --- | --- |",
+      ...oversizedRows,
+      "",
+      "## Agent Execution Runbook",
+    ].join("\n");
+    fs.writeFileSync(
+      plan,
+      fs.readFileSync(plan, "utf-8").replace("## Agent Execution Runbook", docsSection),
+    );
+    const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(r.code).toBe(0);
+    expect(r.json.workBytes).toBeLessThanOrEqual(8192);
+    const work = read(r.json.artifact).split("## The work")[1]!;
+    expect(work).toContain("| set status | `src/t3.ts` |");
+    expect(work).toContain("| log change | `./src/t5.ts` |");
+    expect(work).not.toContain("docs/doc-19.md");
+    expect(work).toContain("§ Documentation Updates");
+    expect(work).toContain(plan);
+    expect(r.err).toBe("");
+  });
+
+  it("briefText matches trailing tasks in Oxford-comma Documentation Updates lists", async () => {
+    const { dir, plan, logs } = setupWithDocs("docs-oxford", [
+      "| `docs/oxford-and.md` | Tasks 1, 2, and 3: trailing open task after Oxford comma. |",
+      "| `docs/oxford-amp.md` | Tasks 1, 2, & 3: trailing open task after comma ampersand. |",
+      "| `docs/oxford-range.md` | Tasks 1–2, and 5: trailing open task after range and Oxford comma. |",
+      "| `docs/oxford-closed.md` | Tasks 1, 2, and 4: only closed or earlier-group tasks. |",
+    ]);
+    const r = await run(["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`], dir);
+    expect(r.code).toBe(0);
+    const work = read(r.json.artifact).split("## The work")[1]!;
+    const docs = work.split("### Documentation Updates")[1]!.split("\n###")[0]!;
+    expect(docs).toContain("docs/oxford-and.md");
+    expect(docs).toContain("docs/oxford-amp.md");
+    expect(docs).toContain("docs/oxford-range.md");
+    expect(docs).not.toContain("docs/oxford-closed.md");
+  });
+
   /** The sections plan with TEST FIRST tests on tasks 3 and 5 and a Derived Test Matrix. */
   function setupWithTests(name: string) {
     const s = setupWithSections(name, smallArch);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 0d0d74a70..082db0390 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1106,6 +1106,7 @@ function loggedDone(dir: string): Set<number> {
 /** The plan sections whose entries a brief copies for the group's files. */
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
+const DOCUMENTATION_SECTION = "Documentation Updates";
 const BREAKING_SECTION = "Breaking Changes & Naming Review";
 const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
 
@@ -1344,8 +1345,7 @@ export function briefText(o: BriefInput): { text: string; workBytes: number } {
       work.push("");
     }
   } else {
-    work.push(...documentationRows(o.plan, open));
-    work.push(...planEntries(lines, open, work, o.planFile));
+    work.push(...planEntries(o.plan, lines, open, work, o.planFile));
   }
   out.push(...work);
 
@@ -1374,9 +1374,12 @@ function matrixRows(plan: string, open: PlanTaskBlock[]): string[] {
  * or, for rows naming no task, whose cells name a file an open task lists, under the table's
  * header. No table or no match → none.
  */
-function documentationRows(plan: string, open: PlanTaskBlock[]): string[] {
+function documentationRows(
+  plan: string,
+  open: PlanTaskBlock[],
+): { head: string[]; rows: string[] } {
   const table = documentationUpdates(plan);
-  if (table === null) return [];
+  if (table === null) return { head: [], rows: [] };
   const numbers = new Set(open.map((t) => t.task));
   const files = new Set(
     open.flatMap((t) =>
@@ -1384,30 +1387,34 @@ function documentationRows(plan: string, open: PlanTaskBlock[]): string[] {
     ),
   );
   const names = (line: string) =>
-    [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,|and|&|[–-])\s*\d+)*)/gi)].flatMap((m) =>
-      [...m[1]!.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
-        const from = Number(n[1]);
-        const to = n[2] === undefined ? from : Number(n[2]);
-        return Array.from({ length: Math.max(0, Math.min(to - from, 99)) + 1 }, (_, i) => from + i);
-      }),
+    [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,\s*(?:and|&)|,|and|&|[–-])\s*\d+)*)/gi)].flatMap(
+      (m) =>
+        [...m[1]!.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
+          const from = Number(n[1]);
+          const to = n[2] === undefined ? from : Number(n[2]);
+          return Array.from(
+            { length: Math.max(0, Math.min(to - from, 99)) + 1 },
+            (_, i) => from + i,
+          );
+        }),
     );
-  const rows = table.rows.filter((r) => {
-    const named = names(r.line);
-    if (named.length > 0) return named.some((n) => numbers.has(n));
-    return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
-  });
-  return rows.length === 0
-    ? []
-    : ["### Documentation Updates", "", ...table.head, ...rows.map((r) => r.line), ""];
+  const rows = table.rows
+    .filter((r) => {
+      const named = names(r.line);
+      if (named.length > 0) return named.some((n) => numbers.has(n));
+      return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
+    })
+    .map((r) => r.line);
+  return { head: table.head, rows };
 }
 
 /**
- * The Reuse Inventory rows, then the Architecture entries, for the files on the open
- * tasks' CREATE / UPDATE / DELETE lines, each in plan order while the work section stays
- * within BRIEF_WORK_WARN_BYTES; the rest are counted in a closing line naming where to
- * read them.
+ * The Reuse Inventory rows, Architecture entries, and Documentation Updates rows for the
+ * open tasks, each in plan order while the work section stays within BRIEF_WORK_WARN_BYTES;
+ * the rest are counted in a closing line naming where to read them.
  */
 function planEntries(
+  plan: string,
   lines: string[],
   open: PlanTaskBlock[],
   work: string[],
@@ -1418,39 +1425,55 @@ function planEntries(
       [...t.create, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file)),
     ),
   );
+  const docs = documentationRows(plan, open);
   const inventory = inventoryRows(lines, files);
   const arch = architectureEntries(lines, files);
+  const keptDocs: string[] = [];
   const keptRows: string[] = [];
   const keptArch: string[] = [];
-  const render = (rowsLeft: number, archLeft: number) => {
+  const render = (rowsLeft: number, archLeft: number, docsLeft: number) => {
     const part: string[] = [];
+    if (keptDocs.length > 0)
+      part.push("### Documentation Updates", "", ...docs.head, ...keptDocs, "");
     if (keptRows.length > 0)
       part.push("### Reuse Inventory rows", "", ...inventory.head, ...keptRows, "");
     if (keptArch.length > 0)
       part.push("### Architecture entries", "", ...keptArch.flatMap((e) => [e, ""]));
-    if (rowsLeft + archLeft > 0)
+    if (docsLeft > 0)
+      part.push(
+        `Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft}; Documentation Updates rows left out: ${docsLeft} — read them in ${planFile} § ${INVENTORY_SECTION}, § ${ARCHITECTURE_SECTION} and § ${DOCUMENTATION_SECTION}.`,
+        "",
+      );
+    else if (rowsLeft + archLeft > 0)
       part.push(
         `Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft} — read them in ${planFile} § ${INVENTORY_SECTION} and § ${ARCHITECTURE_SECTION}.`,
         "",
       );
     return part;
   };
-  const fits = (rowsLeft: number, archLeft: number) =>
-    Buffer.byteLength([...work, ...render(rowsLeft, archLeft)].join("\n")) <= BRIEF_WORK_WARN_BYTES;
+  const fits = (rowsLeft: number, archLeft: number, docsLeft: number) =>
+    Buffer.byteLength([...work, ...render(rowsLeft, archLeft, docsLeft)].join("\n")) <=
+    BRIEF_WORK_WARN_BYTES;
   // The counts passed to `fits` are those not yet kept, an upper bound on the final ones.
   let rowsLeft = inventory.rows.length;
   let archLeft = arch.length;
+  let docsLeft = docs.rows.length;
   for (const row of inventory.rows) {
     keptRows.push(row);
-    if (fits(rowsLeft - 1, archLeft)) rowsLeft--;
+    if (fits(rowsLeft - 1, archLeft, docsLeft)) rowsLeft--;
     else keptRows.pop();
   }
   for (const entry of arch) {
     keptArch.push(entry);
-    if (fits(rowsLeft, archLeft - 1)) archLeft--;
+    if (fits(rowsLeft, archLeft - 1, docsLeft)) archLeft--;
     else keptArch.pop();
   }
-  return render(rowsLeft, archLeft);
+  for (const row of docs.rows) {
+    keptDocs.push(row);
+    if (fits(rowsLeft, archLeft, docsLeft - 1)) docsLeft--;
+    else keptDocs.pop();
+  }
+  return render(rowsLeft, archLeft, docsLeft);
 }
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c38191a0d..473f57e3b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -438,3 +438,4 @@
 {"schema":3,"ts":1798354102988,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798354102988}
 {"schema":3,"ts":1798354895555,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798354895555}
 {"schema":3,"ts":1798360720600,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798360720600}
+{"schema":3,"ts":1798369390932,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798369390932}
diff --git a/.bkit/templates/scripts/graphify/bkit-graphify.sh b/.bkit/templates/scripts/graphify/bkit-graphify.sh
index 22ae141b1..e00fbac2c 100755
--- a/.bkit/templates/scripts/graphify/bkit-graphify.sh
+++ b/.bkit/templates/scripts/graphify/bkit-graphify.sh
@@ -466,7 +466,8 @@ case "${1:-build}" in
     esac
     if [ "$mode" = worktree ]; then
       scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
-      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree'); rc=$?
+      rc=0
+      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree') || rc=$?
       rm -f "$scratch_index"
       [ "$rc" -eq 0 ] && [ -n "$staged" ] || { echo "[graph] could not snapshot the working tree" >&2; exit 1; }
     else
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index fb3c3a855..9ea25feee 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -892,6 +892,7 @@ function loggedDone(dir) {
 /** The plan sections whose entries a brief copies for the group's files. */
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
+const DOCUMENTATION_SECTION = "Documentation Updates";
 const BREAKING_SECTION = "Breaking Changes & Naming Review";
 const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
 /**
@@ -1098,8 +1099,7 @@ export function briefText(o) {
         }
     }
     else {
-        work.push(...documentationRows(o.plan, open));
-        work.push(...planEntries(lines, open, work, o.planFile));
+        work.push(...planEntries(o.plan, lines, open, work, o.planFile));
     }
     out.push(...work);
     if (o.note !== undefined)
@@ -1128,65 +1128,79 @@ function matrixRows(plan, open) {
 function documentationRows(plan, open) {
     const table = documentationUpdates(plan);
     if (table === null)
-        return [];
+        return { head: [], rows: [] };
     const numbers = new Set(open.map((t) => t.task));
     const files = new Set(open.flatMap((t) => [...t.create, ...t.read, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file))));
-    const names = (line) => [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,|and|&|[–-])\s*\d+)*)/gi)].flatMap((m) => [...m[1].matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
+    const names = (line) => [...line.matchAll(/\bTasks?\s+(\d+(?:\s*(?:,\s*(?:and|&)|,|and|&|[–-])\s*\d+)*)/gi)].flatMap((m) => [...m[1].matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap((n) => {
         const from = Number(n[1]);
         const to = n[2] === undefined ? from : Number(n[2]);
         return Array.from({ length: Math.max(0, Math.min(to - from, 99)) + 1 }, (_, i) => from + i);
     }));
-    const rows = table.rows.filter((r) => {
+    const rows = table.rows
+        .filter((r) => {
         const named = names(r.line);
         if (named.length > 0)
             return named.some((n) => numbers.has(n));
         return r.cells.some((c) => rawSpans(c).some((f) => files.has(path.posix.normalize(f))));
-    });
-    return rows.length === 0
-        ? []
-        : ["### Documentation Updates", "", ...table.head, ...rows.map((r) => r.line), ""];
+    })
+        .map((r) => r.line);
+    return { head: table.head, rows };
 }
 /**
- * The Reuse Inventory rows, then the Architecture entries, for the files on the open
- * tasks' CREATE / UPDATE / DELETE lines, each in plan order while the work section stays
- * within BRIEF_WORK_WARN_BYTES; the rest are counted in a closing line naming where to
- * read them.
+ * The Reuse Inventory rows, Architecture entries, and Documentation Updates rows for the
+ * open tasks, each in plan order while the work section stays within BRIEF_WORK_WARN_BYTES;
+ * the rest are counted in a closing line naming where to read them.
  */
-function planEntries(lines, open, work, planFile) {
+function planEntries(plan, lines, open, work, planFile) {
     const files = new Set(open.flatMap((t) => [...t.create, ...t.update, ...t.delete].map((r) => path.posix.normalize(r.file))));
+    const docs = documentationRows(plan, open);
     const inventory = inventoryRows(lines, files);
     const arch = architectureEntries(lines, files);
+    const keptDocs = [];
     const keptRows = [];
     const keptArch = [];
-    const render = (rowsLeft, archLeft) => {
+    const render = (rowsLeft, archLeft, docsLeft) => {
         const part = [];
+        if (keptDocs.length > 0)
+            part.push("### Documentation Updates", "", ...docs.head, ...keptDocs, "");
         if (keptRows.length > 0)
             part.push("### Reuse Inventory rows", "", ...inventory.head, ...keptRows, "");
         if (keptArch.length > 0)
             part.push("### Architecture entries", "", ...keptArch.flatMap((e) => [e, ""]));
-        if (rowsLeft + archLeft > 0)
+        if (docsLeft > 0)
+            part.push(`Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft}; Documentation Updates rows left out: ${docsLeft} — read them in ${planFile} § ${INVENTORY_SECTION}, § ${ARCHITECTURE_SECTION} and § ${DOCUMENTATION_SECTION}.`, "");
+        else if (rowsLeft + archLeft > 0)
             part.push(`Reuse Inventory rows left out: ${rowsLeft}; Architecture entries left out: ${archLeft} — read them in ${planFile} § ${INVENTORY_SECTION} and § ${ARCHITECTURE_SECTION}.`, "");
         return part;
     };
-    const fits = (rowsLeft, archLeft) => Buffer.byteLength([...work, ...render(rowsLeft, archLeft)].join("\n")) <= BRIEF_WORK_WARN_BYTES;
+    const fits = (rowsLeft, archLeft, docsLeft) => Buffer.byteLength([...work, ...render(rowsLeft, archLeft, docsLeft)].join("\n")) <=
+        BRIEF_WORK_WARN_BYTES;
     // The counts passed to `fits` are those not yet kept, an upper bound on the final ones.
     let rowsLeft = inventory.rows.length;
     let archLeft = arch.length;
+    let docsLeft = docs.rows.length;
     for (const row of inventory.rows) {
         keptRows.push(row);
-        if (fits(rowsLeft - 1, archLeft))
+        if (fits(rowsLeft - 1, archLeft, docsLeft))
             rowsLeft--;
         else
             keptRows.pop();
     }
     for (const entry of arch) {
         keptArch.push(entry);
-        if (fits(rowsLeft, archLeft - 1))
+        if (fits(rowsLeft, archLeft - 1, docsLeft))
             archLeft--;
         else
             keptArch.pop();
     }
-    return render(rowsLeft, archLeft);
+    for (const row of docs.rows) {
+        keptDocs.push(row);
+        if (fits(rowsLeft, archLeft, docsLeft - 1))
+            docsLeft--;
+        else
+            keptDocs.pop();
+    }
+    return render(rowsLeft, archLeft, docsLeft);
 }
 // ---------------------------------------------------------------------------
 // Command
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index ad889f9c0..571f04d88 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -88,10 +88,18 @@ const AGENT_SOURCE_PREFIXES = [
   ".bkit/core/.bkit/",
   ".bkit/core/docs/",
   ".bkit/core/hooks/",
+  ".bkit/core/.claude/",
+  ".bkit/core/.codex/",
+  ".bkit/core/.cursor/",
+  ".bkit/core/.opencode/",
   ".bkit/shared/",
   ".bkit/templates/",
 ];
-const AGENT_SOURCE_FILES = new Set([".bkit/instructions.md", ".bkit/authoring.md"]);
+const AGENT_SOURCE_FILES = new Set([
+  ".bkit/instructions.md",
+  ".bkit/authoring.md",
+  ".bkit/core/AGENTS.md",
+]);
 const MIRROR_PREFIXES = [".claude/", ".cursor/", ".opencode/", ".codex/", ".agents/"];
 const RECORD_TREES = ["docs/plans/", "docs/audits/"];
 /** Extensions and dotfile names prettier formats; any other changed file would only be skipped by --ignore-unknown. */
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index 28237e313..bce8a63ef 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -193,6 +193,20 @@ test("planChanged limits tableFiles to format:tables:check roots and omits host
   assert.deepEqual(planChanged(["docs/testing.md"], noTablesRepo).tableFiles, []);
 });
 
+test("planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md", () => {
+  for (const input of [
+    ".bkit/core/.claude/hooks/bkit-guardrails.cjs",
+    ".bkit/core/.codex/hooks/bkit-guardrails.cjs",
+    ".bkit/core/.cursor/hooks/bkit-guardrails.cjs",
+    ".bkit/core/.opencode/plugin/bkit-guardrails.js",
+    ".bkit/core/AGENTS.md",
+  ]) {
+    const plan = planChanged([input], root);
+    assert.equal(plan.instructions, true, `${input}: expected instructions=true`);
+    assert.equal(plan.bkitCheck, true, `${input}: expected bkitCheck=true`);
+  }
+});
+
 /**
  * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
  * .gitignore'd paths, so a probe there would never reach the format check.
diff --git a/scripts/graphify/bkit-graphify.sh b/scripts/graphify/bkit-graphify.sh
index 4edf330e0..9aa9ade50 100755
--- a/scripts/graphify/bkit-graphify.sh
+++ b/scripts/graphify/bkit-graphify.sh
@@ -467,7 +467,8 @@ case "${1:-build}" in
     esac
     if [ "$mode" = worktree ]; then
       scratch_index=$(mktemp -u "${TMPDIR:-/tmp}/graph-index-XXXXXX")
-      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree'); rc=$?
+      rc=0
+      staged=$(GIT_INDEX_FILE="$scratch_index" bash -c 'git read-tree HEAD && git add -A && git write-tree') || rc=$?
       rm -f "$scratch_index"
       [ "$rc" -eq 0 ] && [ -n "$staged" ] || { echo "[graph] could not snapshot the working tree" >&2; exit 1; }
     else
diff --git a/tests/shell/bkit-graphify-refresh.bats b/tests/shell/bkit-graphify-refresh.bats
index dfd8b3610..279826506 100644
--- a/tests/shell/bkit-graphify-refresh.bats
+++ b/tests/shell/bkit-graphify-refresh.bats
@@ -140,3 +140,18 @@ STANDIN
   [ "$status" -ne 0 ]
   [ "$(details_diagram)" = "staged" ]
 }
+
+@test "refresh --worktree cleans up its scratch index and prints its error when snapshotting fails" {
+  local snap_tmp="$WORK/snap-tmp"
+  mkdir -p "$snap_tmp"
+  echo unreadable > unreadable.txt
+  chmod 000 unreadable.txt
+  local rc=0
+  TMPDIR="$snap_tmp" bash "$GRAPHIFY" refresh --worktree >"$WORK/stdout.txt" 2>"$WORK/stderr.txt" || rc=$?
+  chmod 644 unreadable.txt
+  [ "$rc" -ne 0 ]
+  grep -q 'could not snapshot the working tree' "$WORK/stderr.txt"
+  local remaining
+  remaining=$(find "$snap_tmp" -maxdepth 1 -name 'graph-index-*')
+  [ -z "$remaining" ]
+}
