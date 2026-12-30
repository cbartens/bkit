diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index ef21d2b01..a837eb823 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -21,6 +21,7 @@ import {
   type ClampRecord,
 } from "./context";
 import { parseContextFetchStart } from "../../checks/before/context-fetch";
+import { gitEnv } from "../../ledgers/telemetry";
 
 const FOOTER_2 = "> Dropped content was NOT read. Its absence is not evidence.";
 
@@ -1048,6 +1049,92 @@ describe("bkit context ledger-scan (#427 T3)", () => {
     expect(out.split("\n").filter(Boolean).sort()).toEqual([good, badTime].sort());
     for (const line of [2, 3, 4]) expect(err).toMatch(new RegExp(`(?:line |:)${line}\\b`));
   });
+
+  /** A repo whose origin is `o/r`, set to one tracker, so a tracker URL can be told apart. */
+  async function trackerScan(
+    tracker: Record<string, unknown>,
+    fid: string,
+    srcLines: string[],
+  ): Promise<string> {
+    const dir = fs.mkdtempSync(path.join(tmpDir, "ledger-tracker-"));
+    for (const args of [
+      ["init", "-q"],
+      ["remote", "add", "origin", "https://github.com/o/r.git"],
+    ]) {
+      expect(spawnSync("git", args, { cwd: dir, env: gitEnv() }).status).toBe(0);
+    }
+    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ bkit: { tracker } }));
+    fs.writeFileSync(path.join(dir, "src.jsonl"), `${srcLines.join("\n")}\n`);
+    fs.writeFileSync(path.join(dir, "plan.md"), PLAN);
+    const r = await run(
+      [
+        "ledger-scan",
+        `--terms=${RUN_WORDS}`,
+        "--source=src.jsonl",
+        "--artifact=related.md",
+        "--plan=plan.md",
+        `--fid=${fid}`,
+        "--log=clamp.jsonl",
+      ],
+      dir,
+    );
+    expect(r.code).toBe(0);
+    return read(path.join(dir, "related.md"));
+  }
+
+  it("ledger-scan --plan lists the open rows that name the issue as ISSUE-N or by its tracker URL", async () => {
+    const github = await trackerScan({ default: "github" }, FID, [
+      deferral("named-as-issue-n", 1, { references: ["ISSUE-1156"] }),
+      deferral("named-by-github-url", 2, { references: ["https://github.com/o/r/issues/1156"] }),
+      deferral("longer-issue-n", 3, { references: ["ISSUE-11560"] }),
+      deferral("longer-url-number", 4, { references: ["https://github.com/o/r/issues/11560"] }),
+      deferral("other-repo-url", 5, {
+        references: ["https://github.com/other/repo/issues/1156"],
+      }),
+    ]);
+    expect(linesWith(github, "named-as-issue-n")).toHaveLength(1);
+    expect(linesWith(github, "named-by-github-url")).toHaveLength(1);
+    for (const key of ["longer-issue-n", "longer-url-number", "other-repo-url"]) {
+      expect(github).not.toContain(key);
+    }
+
+    const linear = await trackerScan(
+      { default: "linear", linear: { team: "ENG" } },
+      "eng-123-slug",
+      [
+        deferral("named-by-linear-url", 1, {
+          references: ["https://linear.app/acme/issue/ENG-123/title"],
+        }),
+        deferral("longer-linear-url", 2, {
+          references: ["https://linear.app/acme/issue/ENG-1234/title"],
+        }),
+      ],
+    );
+    expect(linesWith(linear, "named-by-linear-url")).toHaveLength(1);
+    expect(linear).not.toContain("longer-linear-url");
+  });
+
+  it("ledger-scan --plan lists a row that names a symbol or heading of a changed file after a #", async () => {
+    const { out, json } = await planScan([
+      deferral("names-heading", 1, { references: [`${CHANGED}#Step 4`] }),
+      deferral("names-symbol", 2, {
+        remediation: "Fix `src/engine/new-search.ts#searchRows` too.",
+      }),
+      deferral("names-folder-above", 100, { references: [".bkit/core/workflows/"] }),
+      deferral("names-read-file-heading", 101, { references: ["docs/security.md#Input"] }),
+    ]);
+    const at = (key: string) => {
+      const found = linesWith(out, key);
+      expect(found, `${key} is listed once`).toHaveLength(1);
+      return out.indexOf(found[0]!);
+    };
+    // Named as the exact file, so both come before the newer row that names only a folder.
+    expect(Math.max(at("names-heading"), at("names-symbol"))).toBeLessThan(
+      at("names-folder-above"),
+    );
+    expect(out).not.toContain("names-read-file-heading");
+    expect(json).toMatchObject({ named: 3 });
+  });
 });
 
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 3f3293cd5..360c8da4a 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -3209,7 +3209,7 @@ export const contextCommand: CommandSpec = {
             ? []
             : rowsNamingPlan(
                 queryLedger(source).rows.map((row): Record<string, unknown> => ({ ...row })),
-                plan,
+                { ...plan, cwd: ctx.cwd },
               );
         const artifact = String(ctx.flags.artifact);
         const out = path.resolve(ctx.cwd, artifact);
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 27a864e2d..92c9674b6 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -552,7 +552,7 @@ export function readIssueTracker(cwd: string): IssueTracker {
  * remote, not gh, so a prompt parse makes no network call); linear `bkit.tracker.linear.team`; jira
  * `bkit.tracker.jira.project` and `bkit.tracker.jira.site`. Each is null when unset.
  */
-function issueScope(cwd: string, tracker: IssueTracker): IssueScope {
+export function issueScope(cwd: string, tracker: IssueTracker): IssueScope {
   if (tracker === "github") return { key: null, ownerRepo: originOwnerRepo(cwd), site: null };
   if (tracker !== "linear" && tracker !== "jira") return { key: null };
   const cfg = mainConfig(cwd);
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index cc056b591..8e581a532 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -87,7 +87,7 @@ import {
   ledgerKeys,
   parseAuditReport,
 } from "./audit-report.js";
-import { FID_PATTERNS, issueIdOf } from "./fids.js";
+import { FID_PATTERNS, issueIdOf, issueRefs, issueScope, readIssueTracker } from "./fids.js";
 import { readStatusRows, str } from "./status.js";
 import {
   NO_MARKERS_REASON,
@@ -2960,21 +2960,27 @@ const OPEN_STATUSES: ReadonlySet<string> = new Set(["OPEN", "TRIAGED", "ACTIVE"]
 
 /**
  * The open rows that name the feature or its issue in `key` or `references`, or name in
- * `references` or `remediation` one of `files` or a folder above one. Issue rows come first,
- * then exact files, then folders from nearest to farthest, newest first within each.
+ * `references` or `remediation` one of `files` or a folder above one. A reference also names
+ * the issue as `ISSUE-N` or by its URL in the tracker configured at `cwd`. Issue rows come
+ * first, then exact files, then folders from nearest to farthest, newest first within each.
  */
 export function rowsNamingPlan(
   rows: Array<Record<string, unknown>>,
-  { fid, files }: { fid: string; files: string[] },
+  { fid, files, cwd }: { fid: string; files: string[]; cwd: string },
 ): Array<Record<string, unknown>> {
   const feature = fid.toLowerCase();
   const issue = (issueIdOf(fid, "any") ?? "").toLowerCase();
   const changed = files.map((f) => path.posix.normalize(f));
+  const tracker = readIssueTracker(cwd);
+  const scope = issueScope(cwd, tracker);
+  const namesIssue = (ref: string) =>
+    issueRefs(ref, tracker, scope).explicit.some((h) => h.value.toLowerCase() === issue);
   /** 0 for the issue, 1 for a changed file, 1 + n for a folder n levels above one. */
   const rank = (row: Record<string, unknown>): number => {
     const refs = [typeof row["key"] === "string" ? row["key"] : "", ...rowRefs(row)];
     if (refs.some((r) => r !== "" && namesFeature(r.toLowerCase(), feature, issue))) return 0;
-    const named = namedPaths(row).map((p) => p.replace(/\/+$/, ""));
+    if (rowRefs(row).some(namesIssue)) return 0;
+    const named = namedPaths(row, (t) => t.replace(/#.*$/, "")).map((p) => p.replace(/\/+$/, ""));
     return Math.min(
       ...changed.flatMap((f) =>
         named
@@ -3007,8 +3013,14 @@ function pathToken(token: string): string | null {
   return path.posix.normalize(t);
 }
 
-/** The repo paths a row names: backticked spans and bare words of its `remediation`, plus its `references`. */
-function namedPaths(row: Record<string, unknown>): string[] {
+/**
+ * The repo paths a row names: backticked spans and bare words of its `remediation`, plus its
+ * `references`. `cut` trims each token before it is read as a path.
+ */
+function namedPaths(
+  row: Record<string, unknown>,
+  cut: (token: string) => string = (token) => token,
+): string[] {
   const texts = [
     ...(typeof row["remediation"] === "string" ? [row["remediation"]] : []),
     ...rowRefs(row),
@@ -3019,7 +3031,9 @@ function namedPaths(row: Record<string, unknown>): string[] {
   ]);
   return [
     ...new Set(
-      tokens.map(pathToken).filter((p): p is string => p !== null && p !== "." && p !== ".."),
+      tokens
+        .map((t) => pathToken(cut(t)))
+        .filter((p): p is string => p !== null && p !== "." && p !== ".."),
     ),
   ];
 }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0124d6338..79b8f5fb0 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -19,3 +19,5 @@
 {"schema":3,"ts":1798606129337,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":17,"lastConfirmed":1798606129337}
 {"schema":3,"ts":1798606546815,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":18,"lastConfirmed":1798606546815}
 {"schema":3,"ts":1798606858665,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":19,"lastConfirmed":1798606858665}
+{"schema":3,"ts":1798606986280,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":20,"lastConfirmed":1798606986280}
+{"schema":3,"ts":1798607658367,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":21,"lastConfirmed":1798607658367}
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 84918daee..407565ac3 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -2626,7 +2626,7 @@ export const contextCommand = {
                     ctx.log(`${sourceFlag}: line ${d.line}: ${d.reason}`);
                 const naming = plan === undefined
                     ? []
-                    : rowsNamingPlan(queryLedger(source).rows.map((row) => ({ ...row })), plan);
+                    : rowsNamingPlan(queryLedger(source).rows.map((row) => ({ ...row })), { ...plan, cwd: ctx.cwd });
                 const artifact = String(ctx.flags.artifact);
                 const out = path.resolve(ctx.cwd, artifact);
                 fs.mkdirSync(path.dirname(out), { recursive: true });
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index 4652fa5b5..63727ebcd 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -466,7 +466,7 @@ export function readIssueTracker(cwd) {
  * remote, not gh, so a prompt parse makes no network call); linear `bkit.tracker.linear.team`; jira
  * `bkit.tracker.jira.project` and `bkit.tracker.jira.site`. Each is null when unset.
  */
-function issueScope(cwd, tracker) {
+export function issueScope(cwd, tracker) {
     if (tracker === "github")
         return { key: null, ownerRepo: originOwnerRepo(cwd), site: null };
     if (tracker !== "linear" && tracker !== "jira")
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index fba25df1d..ee346b30c 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -22,7 +22,7 @@ import { CORRECTION_REJECTED_ROW, CORRECTION_SUCCEEDED_ROW, DECISION_LEDGER_APPE
 import { CommandError, CorrectionExhausted, EXIT, INVOCATION_FLAG, invocationDir, isIgnoredPath, isSharedBranch, NoWriteRejection, parseJson, UncertainEffect, wholeNumber, } from "../lib.js";
 import { CORRECTION_LIMIT, spendCorrection } from "./counters.js";
 import { auditLedgerRows, auditTotals, checkPriorKeys, ledgerKeys, parseAuditReport, } from "./audit-report.js";
-import { FID_PATTERNS, issueIdOf } from "./fids.js";
+import { FID_PATTERNS, issueIdOf, issueRefs, issueScope, readIssueTracker } from "./fids.js";
 import { readStatusRows, str } from "./status.js";
 import { NO_MARKERS_REASON, outOfScope, parsePlanBlocks, rawSpans, reuseInventory, } from "./plan-blocks.js";
 /** Root is not a directory or repo, git is too old, or a ref does not resolve. */
@@ -2402,19 +2402,25 @@ export function featureDeferrals(rows, fid) {
 const OPEN_STATUSES = new Set(["OPEN", "TRIAGED", "ACTIVE"]);
 /**
  * The open rows that name the feature or its issue in `key` or `references`, or name in
- * `references` or `remediation` one of `files` or a folder above one. Issue rows come first,
- * then exact files, then folders from nearest to farthest, newest first within each.
+ * `references` or `remediation` one of `files` or a folder above one. A reference also names
+ * the issue as `ISSUE-N` or by its URL in the tracker configured at `cwd`. Issue rows come
+ * first, then exact files, then folders from nearest to farthest, newest first within each.
  */
-export function rowsNamingPlan(rows, { fid, files }) {
+export function rowsNamingPlan(rows, { fid, files, cwd }) {
     const feature = fid.toLowerCase();
     const issue = (issueIdOf(fid, "any") ?? "").toLowerCase();
     const changed = files.map((f) => path.posix.normalize(f));
+    const tracker = readIssueTracker(cwd);
+    const scope = issueScope(cwd, tracker);
+    const namesIssue = (ref) => issueRefs(ref, tracker, scope).explicit.some((h) => h.value.toLowerCase() === issue);
     /** 0 for the issue, 1 for a changed file, 1 + n for a folder n levels above one. */
     const rank = (row) => {
         const refs = [typeof row["key"] === "string" ? row["key"] : "", ...rowRefs(row)];
         if (refs.some((r) => r !== "" && namesFeature(r.toLowerCase(), feature, issue)))
             return 0;
-        const named = namedPaths(row).map((p) => p.replace(/\/+$/, ""));
+        if (rowRefs(row).some(namesIssue))
+            return 0;
+        const named = namedPaths(row, (t) => t.replace(/#.*$/, "")).map((p) => p.replace(/\/+$/, ""));
         return Math.min(...changed.flatMap((f) => named
             .filter((p) => within(f, p))
             .map((p) => 1 + Math.max(0, f.split("/").length - p.split("/").length))));
@@ -2442,8 +2448,11 @@ function pathToken(token) {
         return null;
     return path.posix.normalize(t);
 }
-/** The repo paths a row names: backticked spans and bare words of its `remediation`, plus its `references`. */
-function namedPaths(row) {
+/**
+ * The repo paths a row names: backticked spans and bare words of its `remediation`, plus its
+ * `references`. `cut` trims each token before it is read as a path.
+ */
+function namedPaths(row, cut = (token) => token) {
     const texts = [
         ...(typeof row["remediation"] === "string" ? [row["remediation"]] : []),
         ...rowRefs(row),
@@ -2453,7 +2462,9 @@ function namedPaths(row) {
         ...t.replace(/`[^`]*`/g, " ").split(/[\s,()[\]]+/),
     ]);
     return [
-        ...new Set(tokens.map(pathToken).filter((p) => p !== null && p !== "." && p !== "..")),
+        ...new Set(tokens
+            .map((t) => pathToken(cut(t)))
+            .filter((p) => p !== null && p !== "." && p !== "..")),
     ];
 }
 /** True when one of `paths` is a file in `root`. */
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index e10a2371a..2a07d8e33 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1089,3 +1089,5 @@
 {"schema":3,"ts":1798597404851,"firstTs":1798597404851,"updates":1,"kind":"deferral","key":"1401-wake-manager-on-worker-stall","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["#1401","#1401 § Out of Scope","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md § Out of Scope","#1355"],"type":"issue","category":"agentic","severity":"MEDIUM","reason":"scope-declared","summary":"Waking the manager when a worker stalls is out of scope of #1401.","description":"#1401 changes how helpers inside a workflow are timed and restarted. The manager's own watch over workers is unchanged.","remediation":"Build the wake-up under #1355.","status":"OPEN"}
 {"schema":3,"ts":1798598328338,"firstTs":1798598328338,"updates":1,"kind":"deferral","key":"1401-ship-provider-stop-bullet","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1401","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md § Out of Scope",".bkit/core/workflows/bkit-ship.md"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"The ship workflow does not get the Provider stop bullet that #1401 adds to build, debug, design and plan.","description":"The issue names only build, debug, design and plan. After #1401, a helper that the model provider stops during ship still has no written route.","remediation":"Add the same Provider stop bullet to bkit-ship.md and to the carriers of the clause workflow-provider-stop.","status":"OPEN"}
 {"schema":3,"ts":1798598328343,"firstTs":1798598328343,"updates":1,"kind":"deferral","key":"1401-turn-limit-hosts-without-maxturns","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1401","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md § Out of Scope",".bkit/core/.bkit/providers.md"],"type":"feature","category":"agentic","severity":"LOW","reason":"own-cycle","summary":"Helpers have no turn limit on the hosts that ignore maxTurns.","description":"Only Claude reads maxTurns. After #1401 the helper timer follows activity, so on the other hosts a helper that edits in circles is stopped by neither the timer nor a turn limit. It is plan-sized: each host needs its own design for how to count turns and stop a helper.","remediation":"Design a turn limit per host, native features first, and plan it on its own.","status":"OPEN"}
+{"schema":3,"ts":1798606862831,"firstTs":1798606862831,"updates":1,"kind":"deferral","key":"793-search-ledger-rows-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-2972-b40df878","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["793-search-ledger-rows"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A task that changes a folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/ledgers.ts:2972: A task that changes a folder written with a trailing slash, such as `dist/`, misses the rows that name files inside it. Done when: `rowsNamingPlan` cuts a trailing `/` from the plan's files as it does from the row's paths, and `dist/` is rebuilt","source":".bkit/core/engine/commands/workflow/ledgers.ts:2972","status":"OPEN"}
+{"schema":3,"ts":1798606862835,"firstTs":1798606862835,"updates":1,"kind":"deferral","key":"793-search-ledger-rows-challenge-low-bkit-core-engine-ledgers-telemetry-ts-2736-04cd9369","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["793-search-ledger-rows"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a ledger with two or more rows that have no `kind`, a word search drops the matching rows and returns an unrelated one","description":"LOW build challenge finding at .bkit/core/engine/ledgers/telemetry.ts:2736: In a ledger with two or more rows that have no `kind`, a word search drops the matching rows and returns an unrelated one. Done when: with `terms`, `queryLedger` returns every matching row that has no identity of its own, and never a row whose versions hold none of the words; its result without `terms` is unchanged; and `dist/` is rebuilt","source":".bkit/core/engine/ledgers/telemetry.ts:2736","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 85ac84e3f..4766bc9a5 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -565,3 +565,4 @@
 {"schema":3,"ts":1798586741691,"firstTs":1798550778840,"updates":2,"kind":"failure","key":"harvest-run-with-two-logs-stored-on-every-scan","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/harvest.md","scripts/harvest/bkit-harvest.mjs","#1411"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A workflow run with two differing log copies is stored again on every harvest, and the report can show the older copy","description":"scanRuns (scripts/harvest/bkit-harvest.mjs:1771) compares each log copy with the newest stored row only, so two differing copies take turns. Five runs do this on 2026-12-29: 11 of 1,043 run rows are repeats and one run is stored 10 times.","remediation":"Compare with every stored version of the run, and prefer the copy with the most log rows."}
 {"schema":3,"ts":1798586741692,"firstTs":1798550906993,"updates":2,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts","#1403"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798589620794,"firstTs":1798550778814,"updates":3,"kind":"failure","key":"agent-decision-recorded-as-owner","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/ledgers/telemetry.ts","#1417"],"category":"correctness","severity":"MEDIUM","status":"TRIAGED","summary":"A decision row that an orchestrator appends through a manual utility invocation is stored with `decided.by: owner`, and an agent then has no command to correct it","description":".bkit/core/engine/ledgers/telemetry.ts:936 (decidedByWriter) returns owner for any row that names no subagent, and :2022 enforces it. An orchestrator's own wording is therefore stored as the owner's decision, and the engine then refuses to let the agent correct it.","remediation":"Default to agent in decidedByWriter (.bkit/core/engine/ledgers/telemetry.ts), and record owner only when the owner's words are supplied."}
+{"schema":3,"ts":1798606871774,"firstTs":1798606871774,"updates":1,"kind":"failure","key":"observability-documentation-warnings-stale","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["793-search-ledger-rows","docs/observability.md",".bkit/core/engine/commands/workflow/summary.ts"],"category":"docs","severity":"LOW","status":"OPEN","summary":"docs/observability.md says bkit workflows summary merges documentation-gap records from step artifacts, but the code only lists unfilled project documents","description":"docs/observability.md:354 describes `bkit workflows summary` reading jsonl documentation-gap records from the run's step artifacts and merging them under `## Documentation Warnings`. summary.ts:1306-1316 prints that section only from `unfilledDocs`, one line per unfilled project document. The text was stale before this branch.","remediation":"Rewrite that paragraph of docs/observability.md to describe the unfilled project documents the section lists."}
