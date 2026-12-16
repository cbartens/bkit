diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 36f2a0134..c77ad6992 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -8,7 +8,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import type { Step } from "../../ledgers/status";
-import { loopProgress, loopTrend } from "./counters";
+import { formatEscalateOwnerQuestion, loopProgress, loopTrend } from "./counters";
 import { ASK_POINTS } from "../../shared/settings";
 
 const dirs: string[] = [];
@@ -2060,4 +2060,267 @@ describe("bkit counters escalate and escalate grant", () => {
     expect(grantedPlan.code).toBe(0);
     expect(grantedPlan.json).toMatchObject({ granted: true, max: 2, grants: 1 });
   });
+
+  it("counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const grantEscalate = (file: string, value: number) =>
+      run(
+        [
+          "counters",
+          "grant",
+          "--name=ESCALATE",
+          `--value=${value}`,
+          `--file=${file}`,
+          "--workflow=build",
+          "--point=build.escalate",
+        ],
+        cwd,
+      );
+
+    // 1) A non-escalate decision pause + owner answer after an earlier escalate grant must be refused.
+    const postGrantFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      {
+        type: "allowance-granted",
+        workflow: "build",
+        at: "2026-12-08T10:03:00Z",
+        point: "build.escalate",
+        value: 1,
+      },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason: "decision" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:05:00Z",
+        by: "owner",
+        answer: "A",
+      },
+    ]);
+    const postGrant = await grantEscalate(postGrantFile, 2);
+    expect(postGrant.code).toBe(1);
+    expect(postGrant.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    // 2) An intervening non-escalate decision pause between an unanswered escalate pause and the owner answer must be refused.
+    const interveningFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "decision" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:03:00Z",
+        by: "owner",
+        answer: "A",
+      },
+    ]);
+    const intervening = await grantEscalate(interveningFile, 1);
+    expect(intervening.code).toBe(1);
+    expect(intervening.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    // 3) Under merge=union, an older owner-answer placed after a newer escalate owner-pause in file order must be refused.
+    const outOfOrderFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:05:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+    ]);
+    const outOfOrder = await grantEscalate(outOfOrderFile, 1);
+    expect(outOfOrder.code).toBe(1);
+    expect(outOfOrder.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+  });
+
+  it("counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 3 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      {
+        ...managerFix("build", "2026-12-08T10:01:00Z", "placeholder"),
+        episode: 2,
+        commit: 1234567,
+      },
+    ]);
+    const added = await run(
+      [
+        "status",
+        "row",
+        `--file=${file}`,
+        "--workflow=build",
+        "--type=directed-fix",
+        "--field=by=manager",
+        "--field=words=unstick worker",
+        "--field=episode=1",
+        "--field=step=build-plan-verify",
+        "--field=attempt=2",
+        "--field=why=test fix",
+        "--field=commit=7654321",
+        '--field=files=["src/a.ts"]',
+        "--field=fix=fixed issue",
+        "--field=resume=build-plan-verify attempt 3",
+        "--field=effortBefore=medium",
+        "--field=effortAfter=high",
+        "--field=modelBefore=claude-sonnet-5-5",
+        "--field=modelAfter=claude-sonnet-5-5",
+        "--field=redTest=src/a.test.ts",
+      ],
+      cwd,
+    );
+    expect(added.code).toBe(0);
+
+    const r = await escalate(file, "build", cwd);
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      allowed: true,
+      used: 2,
+      max: 3,
+      remaining: 1,
+    });
+  });
+
+  it("counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const grantEscalate = (file: string, value: number) =>
+      run(
+        [
+          "counters",
+          "grant",
+          "--name=ESCALATE",
+          `--value=${value}`,
+          `--file=${file}`,
+          "--workflow=build",
+          "--point=build.escalate",
+        ],
+        cwd,
+      );
+
+    // Every routine non-escalate pause reason after a prior escalate grant must be refused.
+    for (const reason of ["decision", "loop", "grill", "draft", "assumed", "merge"]) {
+      const postGrantFile = log([
+        started("build", "2026-12-08T10:00:00Z"),
+        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+        {
+          type: "owner-answer",
+          workflow: "build",
+          at: "2026-12-08T10:02:00Z",
+          by: "owner",
+          answer: "Grant",
+        },
+        {
+          type: "allowance-granted",
+          workflow: "build",
+          at: "2026-12-08T10:03:00Z",
+          point: "build.escalate",
+          value: 1,
+        },
+        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason },
+        { type: "owner-answer", workflow: "build", at: "2026-12-08T10:05:00Z", answer: "A" },
+      ]);
+      const refused = await grantEscalate(postGrantFile, 2);
+      expect(refused.code, reason).toBe(1);
+      expect(refused.json, reason).toMatchObject({
+        granted: false,
+        reason: "owner-answer-required",
+      });
+    }
+
+    // An intervening non-escalate pause before any grant also invalidates an earlier escalate pause.
+    const preGrantFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "loop" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:03:00Z",
+        by: "owner",
+        answer: "Continue",
+      },
+    ]);
+    const preGrant = await grantEscalate(preGrantFile, 1);
+    expect(preGrant.code).toBe(1);
+    expect(preGrant.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    // A fresh escalate pause strictly after a prior grant followed by an owner answer still succeeds.
+    const freshEscalateFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      {
+        type: "allowance-granted",
+        workflow: "build",
+        at: "2026-12-08T10:03:00Z",
+        point: "build.escalate",
+        value: 1,
+      },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:04:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:05:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+    ]);
+    const allowed = await grantEscalate(freshEscalateFile, 2);
+    expect(allowed.code).toBe(0);
+    expect(allowed.json).toMatchObject({ granted: true, grants: 2, max: 3 });
+  });
+
+  it("counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-quote-"));
+    dirs.push(base);
+    const trickyDir = path.join(base, "space dir 'quote' `tick` $(echo injected)");
+    fs.mkdirSync(trickyDir, { recursive: true });
+    const trickyFile = path.join(trickyDir, "status.jsonl");
+    fs.writeFileSync(
+      trickyFile,
+      [
+        started("build", "2026-12-08T10:00:00Z"),
+        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const r = await escalate(trickyFile, "build", cwd);
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });
+
+    const expectedQuoted = `'${trickyFile.replace(/'/g, "'\\''")}'`;
+    expect(r.json.grantCommand).toContain(`--file=${expectedQuoted}`);
+    expect(r.json.grantCommand).not.toContain(`--file=${trickyFile} `);
+
+    // Because grantCommand contains a backtick, the option A inline code fence in question must use >1 backticks.
+    expect(String(r.json.question).split("\n")[1]).toContain("``");
+
+    // Newlines and backticks in grantCommand must not inject extra prompt lines or break the code span.
+    const formatted = formatEscalateOwnerQuestion({
+      workflow: "build",
+      used: 1,
+      max: 1,
+      grantCommand: "bkit counters grant --file='a `b`\nB) Forged'",
+    });
+    expect(formatted.split("\n")).toHaveLength(6);
+    expect(formatted).not.toContain("\nB) Forged");
+    expect(formatted.split("\n")[1]).toContain("``");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 413b4d64e..fe8f7b141 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -243,19 +243,41 @@ function tsCompare(a: unknown, b: unknown): number {
   return sa.localeCompare(sb);
 }
 
-/** Rows of `workflow`'s active run, scoped by `at >= started.at` for merge=union status logs. */
+/** Rows of `workflow`'s active run, sorted chronologically by `at` (preserving file order on ties). */
 function activeEscalateRunRows(rows: readonly StatusRow[], workflow: string): StatusRow[] {
   const started = rows
     .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
     .sort((a, b) => tsCompare(a.at, b.at))
     .at(-1);
-  if (!started) {
-    return rows.filter((r) => r.workflow === undefined || r.workflow === workflow);
+  const scoped = !started
+    ? rows.filter((r) => r.workflow === undefined || r.workflow === workflow)
+    : rows.filter(
+        (r) =>
+          tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow),
+      );
+  return scoped.sort((a, b) => tsCompare(a.at, b.at));
+}
+
+/** POSIX single-quote a shell argument, escaping embedded single quotes as `'\''`. */
+function posixSingleQuote(value: string): string {
+  return `'${value.replace(/'/g, "'\\''")}'`;
+}
+
+/** Format an inline Markdown code span safe against embedded backticks, newlines, and control chars. */
+function inlineCodeSpan(value: string): string {
+  const flat = value.replace(/\r\n|\r|\n/g, " ");
+  let sanitized = "";
+  for (let i = 0; i < flat.length; i += 1) {
+    const code = flat.charCodeAt(i);
+    if (code >= 0x20 && code !== 0x7f) sanitized += flat[i];
   }
-  return rows.filter(
-    (r) =>
-      tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow),
-  );
+  let maxRun = 0;
+  for (const match of sanitized.matchAll(/`+/g)) {
+    if (match[0].length > maxRun) maxRun = match[0].length;
+  }
+  const fence = "`".repeat(maxRun + 1);
+  const pad = sanitized.startsWith("`") || sanitized.endsWith("`") ? " " : "";
+  return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
 
 /** Format the owner question when the manager unstick cap is reached and `ask` is true. */
@@ -267,7 +289,7 @@ export function formatEscalateOwnerQuestion(o: {
 }): string {
   return [
     `Manager unstick cap reached for ${o.workflow} (${o.used}/${o.max} distinct manager episodes used).`,
-    `A) Grant another unstick allowance — run \`${o.grantCommand}\` and hand control back to the manager.`,
+    `A) Grant another unstick allowance — run ${inlineCodeSpan(o.grantCommand)} and hand control back to the manager.`,
     `B) Stop — enter the Failure Path and close this run as failed.`,
     `Recommended: A) Grant another unstick allowance — lets the manager unstick the worker once more without tearing down the run.`,
     `Default if unanswered: wait for your reply.`,
@@ -308,7 +330,10 @@ export function checkEscalateCap(o: {
     (r) =>
       r.type === "directed-fix" &&
       r.by === "manager" &&
-      (typeof r.episode !== "string" || r.episode.trim() === ""),
+      !(
+        (typeof r.episode === "string" && r.episode.trim() !== "") ||
+        (typeof r.episode === "number" && Number.isFinite(r.episode))
+      ),
   );
   if (missingEpisode !== undefined) {
     throw new CommandError(
@@ -346,7 +371,7 @@ export function checkEscalateCap(o: {
       ? "ask-owner"
       : "fail";
   if (route === "ask-owner") {
-    const grantCommand = `bkit counters grant --name=ESCALATE --file=${o.file} --workflow=${o.workflow} --point=${point} --value=${used}`;
+    const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(o.file)} --workflow=${o.workflow} --point=${point} --value=${used}`;
     return {
       allowed,
       route,
@@ -376,16 +401,12 @@ export function checkEscalateCap(o: {
 
 /**
  * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
- * strictly after that pause and strictly after any prior `allowance-granted` row for `point`.
+ * strictly after that pause and strictly after any prior `allowance-granted` row for `point`,
+ * with no intervening non-escalate `owner-pause` for `workflow`.
  */
 function continuedByOwnerEscalate(file: string, workflow: string, point: EscalatePoint): boolean {
   const rows = readStatusRows(file);
   const run = activeEscalateRunRows(rows, workflow);
-  const lastPause = lastIndex(
-    run,
-    (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate",
-  );
-  if (lastPause < 0) return false;
   const lastGrant = lastIndex(
     run,
     (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
@@ -397,7 +418,17 @@ function continuedByOwnerEscalate(file: string, workflow: string, point: Escalat
       r.workflow === workflow &&
       (r.by === undefined || r.by === "owner"),
   );
-  return lastOwnerAnswer > lastPause && lastOwnerAnswer > lastGrant;
+  if (lastOwnerAnswer <= lastGrant) return false;
+  const lastEscalatePause = lastIndex(
+    run,
+    (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate",
+  );
+  if (lastEscalatePause <= lastGrant || lastOwnerAnswer <= lastEscalatePause) return false;
+  const precedingPause = lastIndex(
+    run.slice(0, lastOwnerAnswer),
+    (r) => r.type === "owner-pause" && r.workflow === workflow,
+  );
+  return precedingPause > lastGrant && run[precedingPause]?.reason === "escalate";
 }
 
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index aede71e94..f9f006988 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -156,6 +156,8 @@ export const readRunsAt = (file: string, ref: string): WorkflowRun[] =>
 /** `--file`, resolved against the command's working directory. */
 export const statusFile = (ctx: RunContext) => path.resolve(ctx.cwd, String(ctx.flags.file));
 
+const STRING_EXTRA_FIELDS = new Set(["episode", "commit"]);
+
 /** `--field key=value`: value parsed as JSON when it parses, else kept as a string. */
 export function extraField(spec: string): [string, unknown] {
   const eq = spec.indexOf("=");
@@ -164,6 +166,11 @@ export function extraField(spec: string): [string, unknown] {
   const raw = spec.slice(eq + 1);
   if (!/^[a-z][a-zA-Z0-9_]*$/.test(key))
     throw new CommandError(EXIT.USAGE, `--field key ${key} is not camelCase or snake_case`);
+  if (STRING_EXTRA_FIELDS.has(key)) {
+    const parsed = parseJson(raw);
+    if (parsed.ok && typeof parsed.value === "number") return [key, raw];
+    return [key, parsed.ok ? parsed.value : raw];
+  }
   return [key, parseJsonOrString(raw)];
 }
 
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 829e5ca54..8da8df4db 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -778,7 +778,7 @@ export function buildSummary(input: SummaryInput): Summary {
   const statusRows = input.rows.filter((r): r is StatusRow => typeof r.type === "string");
   const unsticks = managerUnstickEpisodes(statusRows);
   if (unsticks.length > 0) {
-    const commitRows = unsticks.reduce((sum, ep) => sum + ep.commits.length, 0);
+    const commitRows = unsticks.reduce((sum, ep) => sum + ep.rows, 0);
     const cell = (v: string) => oneLine(v).replace(/\|/g, "\\|") || "-";
     const pair = (before: string, after: string) =>
       before || after ? `${cell(before)} → ${cell(after)}` : "-";
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index ec7b2759c..bba9e169a 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1754,7 +1754,7 @@ export function closeWorkflow(
   };
   const unsticksList = unstickEpisodes.map((ep) => ({
     episode: plainUnstickText(ep.episode, "unknown"),
-    commits: Math.max(1, ep.commits.length),
+    commits: Math.max(1, ep.rows),
     effortBefore: plainUnstickText(ep.effortBefore, "unknown"),
     effortAfter: plainUnstickText(ep.effortAfter, "unknown"),
     modelBefore: plainUnstickText(ep.modelBefore, "unknown"),
@@ -1764,7 +1764,7 @@ export function closeWorkflow(
     unsticksList.length > 0
       ? {
           episodes: unsticksList.length,
-          rows: unsticksList.reduce((sum, ep) => sum + ep.commits, 0),
+          rows: unstickEpisodes.reduce((sum, ep) => sum + ep.rows, 0),
           list: unsticksList,
         }
       : undefined;
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index 24a65325e..681221def 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -1135,4 +1135,48 @@ describe("directed status rows", () => {
       modelAfter: "claude-opus-5-5",
     });
   });
+
+  it("managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts", () => {
+    const rows = [
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:01:00Z",
+        ...validManagerFix,
+        episode: 1,
+        commit: 1234567,
+      },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        ...validManagerFix,
+        episode: 1,
+        commit: "",
+      },
+    ];
+    const episodes = managerUnstickEpisodes(rows, { strict: true });
+    expect(episodes).toHaveLength(1);
+    expect(episodes[0]).toMatchObject({
+      episode: "1",
+      commits: ["1234567"],
+      rows: 2,
+    });
+
+    // Non-finite numeric episode values must still be rejected in strict mode.
+    expect(() =>
+      managerUnstickEpisodes(
+        [
+          {
+            type: "directed-fix",
+            workflow: "build",
+            at: "2026-12-08T10:03:00Z",
+            ...validManagerFix,
+            episode: Number.NaN,
+          },
+        ],
+        { strict: true },
+      ),
+    ).toThrow(/episode/i);
+  });
 });
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 24b4013b4..635d1824a 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -521,6 +521,7 @@ export type StatusRow = { type: string } & Record<string, unknown>;
 /** One distinct manager unstick episode aggregated from `directed-fix` (`by: "manager"`) rows. */
 export interface UnstickEpisode {
   episode: string;
+  rows: number;
   commits: string[];
   step: string;
   why: string;
@@ -534,6 +535,12 @@ export interface UnstickEpisode {
 
 const trimmedString = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
 
+const stringOrFiniteNumber = (v: unknown): string => {
+  if (typeof v === "string") return v.trim();
+  if (typeof v === "number" && Number.isFinite(v)) return String(v);
+  return "";
+};
+
 const rowFiles = (v: unknown): string[] => {
   if (Array.isArray(v)) {
     return v.map(trimmedString).filter((s) => s !== "");
@@ -555,14 +562,14 @@ export function managerUnstickEpisodes(
   const byEpisode = new Map<string, UnstickEpisode>();
   for (const row of rows) {
     if (row.type !== "directed-fix" || row.by !== "manager") continue;
-    const episode = trimmedString(row.episode);
+    const episode = stringOrFiniteNumber(row.episode);
     if (episode === "") {
       if (opts?.strict) {
         throw new Error('directed-fix row (by=manager) is missing required non-empty "episode"');
       }
       continue;
     }
-    const commit = trimmedString(row.commit);
+    const commit = stringOrFiniteNumber(row.commit);
     const files = rowFiles(row.files);
     const effortBefore = trimmedString(row.effortBefore);
     const effortAfter = trimmedString(row.effortAfter);
@@ -573,6 +580,7 @@ export function managerUnstickEpisodes(
     if (!existing) {
       byEpisode.set(episode, {
         episode,
+        rows: 1,
         commits: commit !== "" ? [commit] : [],
         step: trimmedString(row.step),
         why: trimmedString(row.why),
@@ -584,6 +592,7 @@ export function managerUnstickEpisodes(
         redTest,
       });
     } else {
+      existing.rows += 1;
       if (commit !== "") existing.commits.push(commit);
       for (const f of files) {
         if (!existing.files.includes(f)) existing.files.push(f);
@@ -647,6 +656,7 @@ type DirectedRowType = keyof typeof DIRECTED_ROW_TYPES.types;
 const isMissingField = (v: unknown): boolean =>
   v === undefined ||
   v === null ||
+  (typeof v === "number" && !Number.isFinite(v)) ||
   (typeof v === "string" && v.trim() === "") ||
   (Array.isArray(v) && v.length === 0);
 
@@ -687,6 +697,20 @@ export function directedRowProblems(type: string, fields: Record<string, unknown
         );
       }
     }
+    const episode = fields["episode"];
+    if (!isMissingField(episode) && stringOrFiniteNumber(episode) === "") {
+      problems.push(
+        `invalid "episode" value ${JSON.stringify(episode)} for ${type} (expected non-empty string or finite number)`,
+      );
+    }
+    if (type === "directed-fix") {
+      const commit = fields["commit"];
+      if (!isMissingField(commit) && stringOrFiniteNumber(commit) === "") {
+        problems.push(
+          `invalid "commit" value ${JSON.stringify(commit)} for ${type} (expected non-empty string or finite number)`,
+        );
+      }
+    }
     return problems;
   }
 
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index e32fdc0e3..6b204edde 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -144,22 +144,44 @@ function tsCompare(a, b) {
         return ma - mb;
     return sa.localeCompare(sb);
 }
-/** Rows of `workflow`'s active run, scoped by `at >= started.at` for merge=union status logs. */
+/** Rows of `workflow`'s active run, sorted chronologically by `at` (preserving file order on ties). */
 function activeEscalateRunRows(rows, workflow) {
     const started = rows
         .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
         .sort((a, b) => tsCompare(a.at, b.at))
         .at(-1);
-    if (!started) {
-        return rows.filter((r) => r.workflow === undefined || r.workflow === workflow);
+    const scoped = !started
+        ? rows.filter((r) => r.workflow === undefined || r.workflow === workflow)
+        : rows.filter((r) => tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow));
+    return scoped.sort((a, b) => tsCompare(a.at, b.at));
+}
+/** POSIX single-quote a shell argument, escaping embedded single quotes as `'\''`. */
+function posixSingleQuote(value) {
+    return `'${value.replace(/'/g, "'\\''")}'`;
+}
+/** Format an inline Markdown code span safe against embedded backticks, newlines, and control chars. */
+function inlineCodeSpan(value) {
+    const flat = value.replace(/\r\n|\r|\n/g, " ");
+    let sanitized = "";
+    for (let i = 0; i < flat.length; i += 1) {
+        const code = flat.charCodeAt(i);
+        if (code >= 0x20 && code !== 0x7f)
+            sanitized += flat[i];
+    }
+    let maxRun = 0;
+    for (const match of sanitized.matchAll(/`+/g)) {
+        if (match[0].length > maxRun)
+            maxRun = match[0].length;
     }
-    return rows.filter((r) => tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow));
+    const fence = "`".repeat(maxRun + 1);
+    const pad = sanitized.startsWith("`") || sanitized.endsWith("`") ? " " : "";
+    return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
 /** Format the owner question when the manager unstick cap is reached and `ask` is true. */
 export function formatEscalateOwnerQuestion(o) {
     return [
         `Manager unstick cap reached for ${o.workflow} (${o.used}/${o.max} distinct manager episodes used).`,
-        `A) Grant another unstick allowance — run \`${o.grantCommand}\` and hand control back to the manager.`,
+        `A) Grant another unstick allowance — run ${inlineCodeSpan(o.grantCommand)} and hand control back to the manager.`,
         `B) Stop — enter the Failure Path and close this run as failed.`,
         `Recommended: A) Grant another unstick allowance — lets the manager unstick the worker once more without tearing down the run.`,
         `Default if unanswered: wait for your reply.`,
@@ -179,7 +201,8 @@ export function checkEscalateCap(o) {
     const activeRows = activeEscalateRunRows(rows, o.workflow);
     const missingEpisode = activeRows.find((r) => r.type === "directed-fix" &&
         r.by === "manager" &&
-        (typeof r.episode !== "string" || r.episode.trim() === ""));
+        !((typeof r.episode === "string" && r.episode.trim() !== "") ||
+            (typeof r.episode === "number" && Number.isFinite(r.episode))));
     if (missingEpisode !== undefined) {
         throw new CommandError(EXIT_NO_STATUS, 'directed-fix row (by=manager) is missing required non-empty "episode"');
     }
@@ -212,7 +235,7 @@ export function checkEscalateCap(o) {
             ? "ask-owner"
             : "fail";
     if (route === "ask-owner") {
-        const grantCommand = `bkit counters grant --name=ESCALATE --file=${o.file} --workflow=${o.workflow} --point=${point} --value=${used}`;
+        const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(o.file)} --workflow=${o.workflow} --point=${point} --value=${used}`;
         return {
             allowed,
             route,
@@ -241,19 +264,23 @@ export function checkEscalateCap(o) {
 }
 /**
  * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
- * strictly after that pause and strictly after any prior `allowance-granted` row for `point`.
+ * strictly after that pause and strictly after any prior `allowance-granted` row for `point`,
+ * with no intervening non-escalate `owner-pause` for `workflow`.
  */
 function continuedByOwnerEscalate(file, workflow, point) {
     const rows = readStatusRows(file);
     const run = activeEscalateRunRows(rows, workflow);
-    const lastPause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate");
-    if (lastPause < 0)
-        return false;
     const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
     const lastOwnerAnswer = lastIndex(run, (r) => r.type === "owner-answer" &&
         r.workflow === workflow &&
         (r.by === undefined || r.by === "owner"));
-    return lastOwnerAnswer > lastPause && lastOwnerAnswer > lastGrant;
+    if (lastOwnerAnswer <= lastGrant)
+        return false;
+    const lastEscalatePause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate");
+    if (lastEscalatePause <= lastGrant || lastOwnerAnswer <= lastEscalatePause)
+        return false;
+    const precedingPause = lastIndex(run.slice(0, lastOwnerAnswer), (r) => r.type === "owner-pause" && r.workflow === workflow);
+    return precedingPause > lastGrant && run[precedingPause]?.reason === "escalate";
 }
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
 function typedRowCount(file, workflow, type) {
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index 95060e5d0..0228e790a 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -95,6 +95,7 @@ export const readRuns = (file) => fold(readStatusEvents(file));
 export const readRunsAt = (file, ref) => fold(readStatusRowsAt(file, ref));
 /** `--file`, resolved against the command's working directory. */
 export const statusFile = (ctx) => path.resolve(ctx.cwd, String(ctx.flags.file));
+const STRING_EXTRA_FIELDS = new Set(["episode", "commit"]);
 /** `--field key=value`: value parsed as JSON when it parses, else kept as a string. */
 export function extraField(spec) {
     const eq = spec.indexOf("=");
@@ -104,6 +105,12 @@ export function extraField(spec) {
     const raw = spec.slice(eq + 1);
     if (!/^[a-z][a-zA-Z0-9_]*$/.test(key))
         throw new CommandError(EXIT.USAGE, `--field key ${key} is not camelCase or snake_case`);
+    if (STRING_EXTRA_FIELDS.has(key)) {
+        const parsed = parseJson(raw);
+        if (parsed.ok && typeof parsed.value === "number")
+            return [key, raw];
+        return [key, parsed.ok ? parsed.value : raw];
+    }
     return [key, parseJsonOrString(raw)];
 }
 /** Not JSON: a plain-text value, kept as written. */
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index f9f4cad9d..498952ddc 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -613,7 +613,7 @@ export function buildSummary(input) {
     const statusRows = input.rows.filter((r) => typeof r.type === "string");
     const unsticks = managerUnstickEpisodes(statusRows);
     if (unsticks.length > 0) {
-        const commitRows = unsticks.reduce((sum, ep) => sum + ep.commits.length, 0);
+        const commitRows = unsticks.reduce((sum, ep) => sum + ep.rows, 0);
         const cell = (v) => oneLine(v).replace(/\|/g, "\\|") || "-";
         const pair = (before, after) => before || after ? `${cell(before)} → ${cell(after)}` : "-";
         out.push("", "## Manager Unsticks", "", `Episodes: ${unsticks.length} (${commitRows} commit ${commitRows === 1 ? "row" : "rows"}).`, "", "| Episode | Step | Effort | Model | Commits | Files | Why |", "| --- | --- | --- | --- | --- | --- | --- |");
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 1a500b52b..6af349aaf 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1387,7 +1387,7 @@ export function closeWorkflow(cwd, o, log) {
     };
     const unsticksList = unstickEpisodes.map((ep) => ({
         episode: plainUnstickText(ep.episode, "unknown"),
-        commits: Math.max(1, ep.commits.length),
+        commits: Math.max(1, ep.rows),
         effortBefore: plainUnstickText(ep.effortBefore, "unknown"),
         effortAfter: plainUnstickText(ep.effortAfter, "unknown"),
         modelBefore: plainUnstickText(ep.modelBefore, "unknown"),
@@ -1396,7 +1396,7 @@ export function closeWorkflow(cwd, o, log) {
     const unsticks = unsticksList.length > 0
         ? {
             episodes: unsticksList.length,
-            rows: unsticksList.reduce((sum, ep) => sum + ep.commits, 0),
+            rows: unstickEpisodes.reduce((sum, ep) => sum + ep.rows, 0),
             list: unsticksList,
         }
         : undefined;
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 2adb985ee..2719d7a85 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -384,6 +384,13 @@ export function fold(events) {
     return runs;
 }
 const trimmedString = (v) => (typeof v === "string" ? v.trim() : "");
+const stringOrFiniteNumber = (v) => {
+    if (typeof v === "string")
+        return v.trim();
+    if (typeof v === "number" && Number.isFinite(v))
+        return String(v);
+    return "";
+};
 const rowFiles = (v) => {
     if (Array.isArray(v)) {
         return v.map(trimmedString).filter((s) => s !== "");
@@ -402,14 +409,14 @@ export function managerUnstickEpisodes(rows, opts) {
     for (const row of rows) {
         if (row.type !== "directed-fix" || row.by !== "manager")
             continue;
-        const episode = trimmedString(row.episode);
+        const episode = stringOrFiniteNumber(row.episode);
         if (episode === "") {
             if (opts?.strict) {
                 throw new Error('directed-fix row (by=manager) is missing required non-empty "episode"');
             }
             continue;
         }
-        const commit = trimmedString(row.commit);
+        const commit = stringOrFiniteNumber(row.commit);
         const files = rowFiles(row.files);
         const effortBefore = trimmedString(row.effortBefore);
         const effortAfter = trimmedString(row.effortAfter);
@@ -420,6 +427,7 @@ export function managerUnstickEpisodes(rows, opts) {
         if (!existing) {
             byEpisode.set(episode, {
                 episode,
+                rows: 1,
                 commits: commit !== "" ? [commit] : [],
                 step: trimmedString(row.step),
                 why: trimmedString(row.why),
@@ -432,6 +440,7 @@ export function managerUnstickEpisodes(rows, opts) {
             });
         }
         else {
+            existing.rows += 1;
             if (commit !== "")
                 existing.commits.push(commit);
             for (const f of files) {
@@ -494,6 +503,7 @@ export const DIRECTED_ROW_TYPES = {
 };
 const isMissingField = (v) => v === undefined ||
     v === null ||
+    (typeof v === "number" && !Number.isFinite(v)) ||
     (typeof v === "string" && v.trim() === "") ||
     (Array.isArray(v) && v.length === 0);
 const isAllowedValue = (v, allowed) => typeof v === "string" && allowed.includes(v);
@@ -528,6 +538,16 @@ export function directedRowProblems(type, fields) {
                 problems.push(`invalid "via" value ${JSON.stringify(via)} (expected ${DIRECTED_ROW_TYPES.via.join(" | ")})`);
             }
         }
+        const episode = fields["episode"];
+        if (!isMissingField(episode) && stringOrFiniteNumber(episode) === "") {
+            problems.push(`invalid "episode" value ${JSON.stringify(episode)} for ${type} (expected non-empty string or finite number)`);
+        }
+        if (type === "directed-fix") {
+            const commit = fields["commit"];
+            if (!isMissingField(commit) && stringOrFiniteNumber(commit) === "") {
+                problems.push(`invalid "commit" value ${JSON.stringify(commit)} for ${type} (expected non-empty string or finite number)`);
+            }
+        }
         return problems;
     }
     if (type === "owner-pause")
