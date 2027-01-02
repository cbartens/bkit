diff --git a/.bkit/cli.md b/.bkit/cli.md
index bdfe18c4a..d43ab564c 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -203,7 +203,7 @@ Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1
 | `parse` | by hand | `--prompt-file` `--marker` `--branch` `--tracker` | --prompt-file: the issue and the FID a session prompt names. --marker / --branch: recover FID and issue id, the PR-body marker first, then a feat/{FID} branch (any slug; its issue id counts only when .bkit/issues.jsonl has a feature row for it, else the run is issue-less). |
 | `resolve` | workflow | **`--prompt-file`** `--issue` `--title-file` **`--workflow`** `--tracker` | The run's FID, first hit wins: a FID the prompt names, the feat/{FID} branch, a FID logged for the issue on dev, a mint from the title (or prompt), a free -b, -c, ... suffix when a finished run used the mint; then the format check (exit 0 resolved, exit 1 fails the check). |
 | `plans` | by hand | **`--fid`** **`--month`** | A feature's plan in a month bucket: docs/plans/{YYYYMM}/{FID}-plan.md, or none. |
-| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none). |
+| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md, else its highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev, and a finished design there comes before a draft on disk (exit 0 a parent, exit 1 none). |
 | `find` | by hand | **`--issue`** | The feature already logged for an issue: exit 0 one, exit 1 none, exit 4 several. |
 
 ### `guard`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 143aab008..910f2b705 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -203,7 +203,7 @@ Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1
 | `parse` | by hand | `--prompt-file` `--marker` `--branch` `--tracker` | --prompt-file: the issue and the FID a session prompt names. --marker / --branch: recover FID and issue id, the PR-body marker first, then a feat/{FID} branch (any slug; its issue id counts only when .bkit/issues.jsonl has a feature row for it, else the run is issue-less). |
 | `resolve` | workflow | **`--prompt-file`** `--issue` `--title-file` **`--workflow`** `--tracker` | The run's FID, first hit wins: a FID the prompt names, the feat/{FID} branch, a FID logged for the issue on dev, a mint from the title (or prompt), a free -b, -c, ... suffix when a finished run used the mint; then the format check (exit 0 resolved, exit 1 fails the check). |
 | `plans` | by hand | **`--fid`** **`--month`** | A feature's plan in a month bucket: docs/plans/{YYYYMM}/{FID}-plan.md, or none. |
-| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none). |
+| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md, else its highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev, and a finished design there comes before a draft on disk (exit 0 a parent, exit 1 none). |
 | `find` | by hand | **`--issue`** | The feature already logged for an issue: exit 0 one, exit 1 none, exit 4 several. |
 
 ### `guard`
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d0df3afbc..f716a9a5e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -178,7 +178,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Unknown `context-fetch` context is never run:** `fetch` / `run-block` report `not-run` with the bad `context=` named. Running it would make a paid API call in the `web` case and write its output under an empty prefix — a path the `context-*` glob cannot match, dropping the artifact from `artifacts` and from `FETCH_VERDICT`. The narration and the behaviour agree.
 - **`bkit context finalise` re-reads the configured contexts:** `contextsConfigured` comes from the context file at finalise time, never from a value an earlier block printed — an inherited value records `[]` whenever it is lost between blocks, which is telemetry claiming no contexts were configured on a run that fetched them, and a tracker comment marking all five `NOT CONFIGURED`.
 - **One `context-fetch` context list and one marker parser:** `CONTEXT_FETCH_CONTEXTS` and `parseContextFetchStart` in `.bkit/core/engine/checks/before/context-fetch.ts`; the `bkit context` runner and the `bkit check` advisories both read them. The consumer table in `.agents/context.md` must list the same contexts — `.bkit/core/engine/audits/templates/context-fetch-contexts.test.ts` asserts it.
-- **Header `Placeholders:` line is generic on purpose:** workflow headers list only universally-required examples (`{FID}`, `{YYYYMM}`, plus plan's `{PARENT_FID}` / `{PARENT_YYYYMM}`); the rest of the placeholder inventory is asserted at the step that mints / derives each value. Per-placeholder detail: `{OWNER}` and `{REPO}` derived from `{OWNER_REPO}` at Step 1; `{WORKTREE_PATH}` = the absolute `worktreePath` that `workflows start` prints — `.worktrees/{FID}` in mint mode (`RUNTIME_WORKTREES=true`) and `$REPO_ROOT` in adopt mode (`RUNTIME_WORKTREES=false`), except that a session already on the branch works in its own checkout, and mint mode uses a registered worktree that already holds the branch — required for subagent `Context` cwd; `{YYYYMM}` = canonical month bucket for the FID, held from `workflows start`'s `month`: the feature's existing bucket, else this UTC month — set once at the feature's first start; a feature with logs in two buckets is refused (exit 7). Plan derives `{PARENT_YYYYMM}` from `{PARENT_FID}`'s bucket. Tracker-wired placeholders (`{ISSUE_ID}` / `{STATE}` / `{LABELS}`) asserted inline in each per-tracker `**Tracker:**` row — empty under `none`; `{ISSUE_ID}` may also be empty under a wired tracker (issue-less run), and the `Placeholders:` rule says so, so an empty `{ISSUE_ID}` never routes to **Failure Path**.
+- **Header `Placeholders:` line is generic on purpose:** workflow headers list only universally-required examples (`{FID}`, `{YYYYMM}`, plus plan's `{PARENT_FID}` / `{PARENT_YYYYMM}`); the rest of the placeholder inventory is asserted at the step that mints / derives each value. Per-placeholder detail: `{OWNER}` and `{REPO}` derived from `{OWNER_REPO}` at Step 1; `{WORKTREE_PATH}` = the absolute `worktreePath` that `workflows start` prints — `.worktrees/{FID}` in mint mode (`RUNTIME_WORKTREES=true`) and `$REPO_ROOT` in adopt mode (`RUNTIME_WORKTREES=false`), except that a session already on the branch works in its own checkout, and mint mode uses a registered worktree that already holds the branch — required for subagent `Context` cwd; `{YYYYMM}` = canonical month bucket for the FID, held from `workflows start`'s `month`: the feature's existing bucket, on disk or else on `origin/dev` (else `dev`), else this UTC month — set once at the feature's first start; a feature with logs in two buckets is refused (exit 7). Plan derives `{PARENT_YYYYMM}` from `{PARENT_FID}`'s bucket. Tracker-wired placeholders (`{ISSUE_ID}` / `{STATE}` / `{LABELS}`) asserted inline in each per-tracker `**Tracker:**` row — empty under `none`; `{ISSUE_ID}` may also be empty under a wired tracker (issue-less run), and the `Placeholders:` rule says so, so an empty `{ISSUE_ID}` never routes to **Failure Path**.
 - **Tracker context filtering (`###### bkit:generated` / `###### bkit:ignore-earlier`):** every comment-post template stamps `###### bkit:generated {hash}` as its first body line (`{hash}` = first 12 hex of the sha256 of the rest of the body); `###### bkit:ignore-earlier` is human-placed in a body or comment. Both are h6 headings. Detection of both is whole-line and the heading form only — markdown `######` or Jira's HTML `<h6>`. An inline prose mention of a token is never a marker. Both apply at the point of use, never at the fetch — fetch sites return `COMMENTS` raw; the artifact step writes description + comments to files and `bkit issues text --description-file= --comments-file=` joins them into a named variable (`ISSUE_TEXT`; `RELATED_ISSUE_TEXT` per sweep hit), drops marker-carrying comments, then drops everything above the last cut marker. Point-of-use placement lets both steps share one sentence, keeps the fetch sites from drifting apart, and makes the artifact read the named variable and never the raw fields, so the cut cannot be bypassed downstream. Sweep = issue path with a `RELATED_` prefix (`RELATED_DESCRIPTION` / `RELATED_COMMENTS` / `RELATED_ISSUE_TEXT`); keep identical so a change to one is mechanical in the other. Sweep filter + cut must run per hit and accumulator `RELATED_ISSUES` must never be filtered or cut — a marker belongs to its own issue; cutting the concatenation deletes every issue above it. Detection is marker-only: a template-heading-shape fallback needs lockstep maintenance with every template heading and eats human comments sharing a heading; a dedicated h6 whose text is the token is marker-only detection, not a shape fallback. On GitHub, body and comment text via `mcp__github__issue_read` (`get` / `get_comments`); CLI `gh api` is backup only. Ordering: explicit `sort oldest to newest`, same wording per tracker, on every path into `COMMENTS` — including the AGENTS.md skip branch, which bypasses the fetch and arrives newest-first (`AGENTS.md` § Route Step 1). Sort not reverse: correct whatever the call returned (GitHub `/issues/{n}/comments` oldest-first, Linear `list_comments` `orderBy: "createdAt desc"`, Jira `listJiraIssueComments` oldest-first). Failure is silent — a newest-first stream inverts the cut into keep-superseded / drop-current and still looks trimmed. Not collapsible to a shared `true` block despite identical sort and filter wording: tool names, params and field names differ. **Emitting a cut marker line is prohibited** (`.agents/rules.md` § Tracker context cut): a whole-line `###### bkit:ignore-earlier` in anything the orchestrator posts or writes arms the next run's cut on bkit's own output, deleting the human context above it. Inline mentions of the token are inert. The generated filter is no backstop here: it drops comments only, never an issue body (which the design blocked-by encode rewrites), and never a sweep hit inside `RELATED_ISSUES`. Guards: `commands/workflow/issues.test.ts` (generated drop before cut, last-marker cut, inline mention inert, oldest-first sort); `.bkit/core/engine/audits/workflows/generated-marker.test.ts` fails on any whole-line cut marker in a workflow, this spec, or `.bkit/core/prompts/*.md`.
 
 **Per-tracker operational notes** (rationale kept here, not in the workflow files per `.bkit/authoring.md` § Prompts and Workflows):
diff --git a/.bkit/core/engine/commands/workflow/fids.test.ts b/.bkit/core/engine/commands/workflow/fids.test.ts
index 66339a2dc..83c9162ca 100644
--- a/.bkit/core/engine/commands/workflow/fids.test.ts
+++ b/.bkit/core/engine/commands/workflow/fids.test.ts
@@ -919,6 +919,41 @@ describe("bkit fids design", () => {
     expect(fs.existsSync(path.join(other.d, own))).toBe(false);
     expect((await run(other.d, ["design", "--fid=50-sync"])).code).toBe(1);
   });
+
+  it("fids design takes a finished design on origin/dev before a draft on disk", async () => {
+    const finished = "docs/plans/202607/50-sync-design.md";
+    const draft = "docs/plans/202607/logs/50-sync/design-v2-reviewed.md";
+    const { d } = behindRepo({ [finished]: "# ref\n" }, { [draft]: "# disk draft\n" });
+    for (const argv of [[], ["--month=202607"]]) {
+      expect(await run(d, ["design", "--fid=50-sync", ...argv])).toMatchObject({
+        code: 0,
+        json: {
+          month: "202607",
+          path: finished,
+          promoted: true,
+          parentPath: finished,
+          parentPromoted: true,
+          parentSource: "fid",
+        },
+      });
+    }
+
+    // A finished design on disk wins over one on the ref.
+    const local = "docs/plans/202606/50-sync-design.md";
+    const disk = behindRepo({ [finished]: "# ref\n" }, { [local]: "# disk\n" }).d;
+    expect(await run(disk, ["design", "--fid=50-sync", "--month=202607"])).toMatchObject({
+      code: 0,
+      json: { month: "202606", path: local, promoted: true },
+    });
+
+    // A draft on disk wins over a draft on the ref, even a newer one in the `--month` folder.
+    const localDraft = "docs/plans/202606/logs/50-sync/design-v1-draft.md";
+    const drafts = behindRepo({ [draft]: "# ref draft\n" }, { [localDraft]: "# disk draft\n" }).d;
+    expect(await run(drafts, ["design", "--fid=50-sync", "--month=202607"])).toMatchObject({
+      code: 0,
+      json: { month: "202606", path: localDraft, promoted: false },
+    });
+  });
 });
 
 /** A git repo on `branch` with bkit.tracker.default = `tracker`, one commit, and `files` written. */
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 2ce6cdc15..769ccfe4a 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -247,7 +247,7 @@ function loggedNames(roots: string[]): Set<string> {
 }
 
 /** The ref the Git lookups read: `origin/dev`, else local `dev`. */
-function devRef(cwd: string): string {
+export function devRef(cwd: string): string {
   return git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
 }
 
@@ -528,6 +528,7 @@ function pickDesign(
   fid: string,
   month: string | undefined,
   buckets: string[],
+  promoted: boolean,
 ): Design | null {
   const months = buckets
     .filter((m) => /^[0-9]{6}$/.test(m))
@@ -537,15 +538,14 @@ function pickDesign(
     month !== undefined && months.includes(month)
       ? [month, ...months.filter((m) => m !== month)]
       : months;
-  const promoted = order.find((m) => tree.isFile(`docs/plans/${m}/${fid}-design.md`));
-  if (promoted !== undefined) {
-    return { month: promoted, path: `docs/plans/${promoted}/${fid}-design.md`, promoted: true };
-  }
   for (const m of order) {
-    const logDir = `docs/plans/${m}/logs/${fid}`;
-    const draft = highestName(tree.names(logDir), "design");
-    if (draft !== null) {
-      return { month: m, path: `${logDir}/${draft.file}`, promoted: false };
+    if (promoted) {
+      const file = `docs/plans/${m}/${fid}-design.md`;
+      if (tree.isFile(file)) return { month: m, path: file, promoted };
+    } else {
+      const logDir = `docs/plans/${m}/logs/${fid}`;
+      const draft = highestName(tree.names(logDir), "design");
+      if (draft !== null) return { month: m, path: `${logDir}/${draft.file}`, promoted };
     }
   }
   return null;
@@ -555,7 +555,12 @@ function isFileAt(root: string, rel: string): boolean {
   return fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile() ?? false;
 }
 
-function designOnDisk(root: string, fid: string, month: string | undefined): Design | null {
+function designOnDisk(
+  root: string,
+  fid: string,
+  month: string | undefined,
+  promoted: boolean,
+): Design | null {
   const plans = path.join(root, "docs", "plans");
   if (!fs.existsSync(plans)) return null;
   const tree: PlanTree = {
@@ -565,10 +570,15 @@ function designOnDisk(root: string, fid: string, month: string | undefined): Des
       return fs.statSync(abs, { throwIfNoEntry: false })?.isDirectory() ? fs.readdirSync(abs) : [];
     },
   };
-  return pickDesign(tree, fid, month, fs.readdirSync(plans));
+  return pickDesign(tree, fid, month, fs.readdirSync(plans), promoted);
 }
 
-function designOnDev(root: string, fid: string, month: string | undefined): Design | null {
+function designOnDev(
+  root: string,
+  fid: string,
+  month: string | undefined,
+  promoted: boolean,
+): Design | null {
   const out = git(root, ["ls-tree", "-r", "--name-only", devRef(root), "--", "docs/plans"]);
   if (!out) return null;
   const files = out.split("\n");
@@ -577,18 +587,24 @@ function designOnDev(root: string, fid: string, month: string | undefined): Desi
     names: (dir) =>
       files.filter((f) => path.posix.dirname(f) === dir).map((f) => path.posix.basename(f)),
   };
-  return pickDesign(tree, fid, month, [...new Set(files.map((f) => f.split("/")[2]!))]);
+  const months = [...new Set(files.map((f) => f.split("/")[2]!))];
+  return pickDesign(tree, fid, month, months, promoted);
 }
 
 /**
- * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
- * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
- * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
- * then the newest bucket holding one. Reads the disk, and `origin/dev` (else `dev`) when the
- * disk holds no design. null when neither does.
+ * The design doc for a feature: the canonical `docs/plans/{YYYYMM}/{fid}-design.md`
+ * (`promoted: true`) on disk, then on `origin/dev` (else `dev`); only then the highest
+ * `design-v{N}-{name}.md` draft under `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`), on
+ * disk first. Each look checks the `month` bucket first, then the newest bucket holding one.
+ * null when none of them holds one.
  */
 export function designDoc(root: string, fid: string, month?: string): Design | null {
-  return designOnDisk(root, fid, month) ?? designOnDev(root, fid, month);
+  return (
+    designOnDisk(root, fid, month, true) ??
+    designOnDev(root, fid, month, true) ??
+    designOnDisk(root, fid, month, false) ??
+    designOnDev(root, fid, month, false)
+  );
 }
 
 /** `package.json` `bkit` config at the main checkout (cwd outside git). */
@@ -1127,7 +1143,7 @@ export const fidsCommand: CommandSpec = {
     },
     design: {
       summary:
-        "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none).",
+        "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md, else its highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev, and a finished design there comes before a draft on disk (exit 0 a parent, exit 1 none).",
       use: "by-hand",
       flags: [
         { name: "fid", type: "string", required: true, help: "feature id" },
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 3c2acab3a..787126343 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8671,7 +8671,13 @@ describe("bkit workflows start from the session prompt: design, plan and build",
   it("workflows start for plan takes the design from origin/dev when local dev is behind", async () => {
     const t = startRepo();
     const design = `docs/plans/202607/${CSV_FID}-design.md`;
-    t.advanceDev({ [design]: "# Design\n" });
+    const designRow = (type: string) =>
+      `${JSON.stringify({ type, workflow: "design", at: "2026-07-01T00:00:00Z" })}\n`;
+    t.advanceDev({
+      [design]: "# Design\n",
+      [`docs/plans/202607/logs/${CSV_FID}/status.jsonl`]:
+        designRow("workflow-started") + designRow("workflow-completed"),
+    });
     expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
 
     const go = await t.session("plan", "/bkit-plan #101").start();
@@ -8680,6 +8686,7 @@ describe("bkit workflows start from the session prompt: design, plan and build",
     expect(go.json).toMatchObject({
       route: "go",
       fid: CSV_FID,
+      month: "202607",
       parentFid: CSV_FID,
       parentMonth: "202607",
       parentPath: design,
@@ -8687,6 +8694,14 @@ describe("bkit workflows start from the session prompt: design, plan and build",
     });
     expect(fs.readFileSync(path.join(go.json.worktreePath, design), "utf-8")).toBe("# Design\n");
     expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
+
+    // The first run ends, local `dev` catches up, and the plan is started again.
+    for (const lock of t.locks()) fs.rmSync(lock);
+    git(t.cwd, "merge", "-q", "--ff-only", "origin/dev");
+    expect(fs.existsSync(path.join(t.cwd, design))).toBe(true);
+    const again = await t.session("plan", "/bkit-plan #101").start();
+    expect(again.code, again.err).toBe(0);
+    expect(again.json).toMatchObject({ route: "go", fid: CSV_FID, month: "202607" });
   });
 
   it("workflows start for plan prints one line only when no design was found", async () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index f7d91baf1..e59501fc0 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -162,6 +162,7 @@ import {
 import {
   explicitRefSpans,
   fidProblem,
+  devRef,
   issueIdOf,
   logged,
   namedFid,
@@ -1227,7 +1228,10 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     });
     return askBranch(`the checkout is on ${branch}, the branch of another issue${none}`, own);
   }
-  const month = resolveMonth(root, fid, undefined);
+  const month =
+    (monthBuckets(root, fid).length === 0
+      ? monthBucketsFromRef(root, devRef(root), fid)[0]
+      : undefined) ?? resolveMonth(root, fid, undefined);
   const noIssueWarning =
     tracker !== "none" && issue === ""
       ? `Warning: no issue named — running issue-less as ${fid}; no tracker reads, labels or comments. Name ${fid} in the next prompt to continue this run.`
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 08970de4b..ae9043db3 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -138,3 +138,5 @@
 {"schema":3,"ts":1798882225841,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":147,"lastConfirmed":1798882225841}
 {"schema":3,"ts":1798882613539,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":148,"lastConfirmed":1798882613539}
 {"schema":3,"ts":1798883829855,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":149,"lastConfirmed":1798883829855}
+{"schema":3,"ts":1798892100313,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":150,"lastConfirmed":1798892100313}
+{"schema":3,"ts":1798893413089,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":151,"lastConfirmed":1798893413089}
diff --git a/.bkit/version b/.bkit/version
index 8d6917ff8..5a4aedf4b 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "09533a8fbc0a3032be81158c0653ff6e16d998d32f72dfbbc9d92904cd2f39d6",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "30f2b6fdbe6ae07136c82905015a4b90f0beb97b21a40edd319ba44acec02e7b",
-    ".bkit/workflows.md": "5c6b605bb7442bbbdc977bc3943acca6e35e5e4fadeaf57f47a3bed205b0197e",
+    ".bkit/workflows.md": "15c3611363d83bd2c34bdf15dd005b1ede253724513c5d1e7f9ca6e926004424",
     ".bkit/README.md": "0a0a6295d9c2b224736f5f5a623865b98317fc99294c72dc5beb4614243b5d45",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "55846350f9ab8b91f726aa3042955f6091acac84bd542b0ec51f9bfe62a2f3f3",
+    ".bkit/cli.md": "8a2636d057f95090409422b0ae9e6a65b675af21fc5b39158f7d14d3f78bed66",
     ".claude/agents/bkit-build-plan-tests.md": "86a909cf3f26cd8284fb8b66ea43f4321dbba31bcea387ec5ede007abec335c0",
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 6ae82d41c..b9216eb76 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -178,7 +178,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Unknown `context-fetch` context is never run:** `fetch` / `run-block` report `not-run` with the bad `context=` named. Running it would make a paid API call in the `web` case and write its output under an empty prefix — a path the `context-*` glob cannot match, dropping the artifact from `artifacts` and from `FETCH_VERDICT`. The narration and the behaviour agree.
 - **`bkit context finalise` re-reads the configured contexts:** `contextsConfigured` comes from the context file at finalise time, never from a value an earlier block printed — an inherited value records `[]` whenever it is lost between blocks, which is telemetry claiming no contexts were configured on a run that fetched them, and a tracker comment marking all five `NOT CONFIGURED`.
 - **One `context-fetch` context list and one marker parser:** `CONTEXT_FETCH_CONTEXTS` and `parseContextFetchStart` in `.bkit/core/engine/checks/before/context-fetch.ts`; the `bkit context` runner and the `bkit check` advisories both read them. The consumer table in `.agents/context.md` must list the same contexts — `.bkit/core/engine/audits/templates/context-fetch-contexts.test.ts` asserts it.
-- **Header `Placeholders:` line is generic on purpose:** workflow headers list only universally-required examples (`{FID}`, `{YYYYMM}`, plus plan's `{PARENT_FID}` / `{PARENT_YYYYMM}`); the rest of the placeholder inventory is asserted at the step that mints / derives each value. Per-placeholder detail: `{OWNER}` and `{REPO}` derived from `{OWNER_REPO}` at Step 1; `{WORKTREE_PATH}` = the absolute `worktreePath` that `workflows start` prints — `.worktrees/{FID}` in mint mode (`RUNTIME_WORKTREES=true`) and `$REPO_ROOT` in adopt mode (`RUNTIME_WORKTREES=false`), except that a session already on the branch works in its own checkout, and mint mode uses a registered worktree that already holds the branch — required for subagent `Context` cwd; `{YYYYMM}` = canonical month bucket for the FID, held from `workflows start`'s `month`: the feature's existing bucket, else this UTC month — set once at the feature's first start; a feature with logs in two buckets is refused (exit 7). Plan derives `{PARENT_YYYYMM}` from `{PARENT_FID}`'s bucket. Tracker-wired placeholders (`{ISSUE_ID}` / `{STATE}` / `{LABELS}`) asserted inline in each per-tracker `**Tracker:**` row — empty under `none`; `{ISSUE_ID}` may also be empty under a wired tracker (issue-less run), and the `Placeholders:` rule says so, so an empty `{ISSUE_ID}` never routes to **Failure Path**.
+- **Header `Placeholders:` line is generic on purpose:** workflow headers list only universally-required examples (`{FID}`, `{YYYYMM}`, plus plan's `{PARENT_FID}` / `{PARENT_YYYYMM}`); the rest of the placeholder inventory is asserted at the step that mints / derives each value. Per-placeholder detail: `{OWNER}` and `{REPO}` derived from `{OWNER_REPO}` at Step 1; `{WORKTREE_PATH}` = the absolute `worktreePath` that `workflows start` prints — `.worktrees/{FID}` in mint mode (`RUNTIME_WORKTREES=true`) and `$REPO_ROOT` in adopt mode (`RUNTIME_WORKTREES=false`), except that a session already on the branch works in its own checkout, and mint mode uses a registered worktree that already holds the branch — required for subagent `Context` cwd; `{YYYYMM}` = canonical month bucket for the FID, held from `workflows start`'s `month`: the feature's existing bucket, on disk or else on `origin/dev` (else `dev`), else this UTC month — set once at the feature's first start; a feature with logs in two buckets is refused (exit 7). Plan derives `{PARENT_YYYYMM}` from `{PARENT_FID}`'s bucket. Tracker-wired placeholders (`{ISSUE_ID}` / `{STATE}` / `{LABELS}`) asserted inline in each per-tracker `**Tracker:**` row — empty under `none`; `{ISSUE_ID}` may also be empty under a wired tracker (issue-less run), and the `Placeholders:` rule says so, so an empty `{ISSUE_ID}` never routes to **Failure Path**.
 - **Tracker context filtering (`###### bkit:generated` / `###### bkit:ignore-earlier`):** every comment-post template stamps `###### bkit:generated {hash}` as its first body line (`{hash}` = first 12 hex of the sha256 of the rest of the body); `###### bkit:ignore-earlier` is human-placed in a body or comment. Both are h6 headings. Detection of both is whole-line and the heading form only — markdown `######` or Jira's HTML `<h6>`. An inline prose mention of a token is never a marker. Both apply at the point of use, never at the fetch — fetch sites return `COMMENTS` raw; the artifact step writes description + comments to files and `bkit issues text --description-file= --comments-file=` joins them into a named variable (`ISSUE_TEXT`; `RELATED_ISSUE_TEXT` per sweep hit), drops marker-carrying comments, then drops everything above the last cut marker. Point-of-use placement lets both steps share one sentence, keeps the fetch sites from drifting apart, and makes the artifact read the named variable and never the raw fields, so the cut cannot be bypassed downstream. Sweep = issue path with a `RELATED_` prefix (`RELATED_DESCRIPTION` / `RELATED_COMMENTS` / `RELATED_ISSUE_TEXT`); keep identical so a change to one is mechanical in the other. Sweep filter + cut must run per hit and accumulator `RELATED_ISSUES` must never be filtered or cut — a marker belongs to its own issue; cutting the concatenation deletes every issue above it. Detection is marker-only: a template-heading-shape fallback needs lockstep maintenance with every template heading and eats human comments sharing a heading; a dedicated h6 whose text is the token is marker-only detection, not a shape fallback. On GitHub, body and comment text via `mcp__github__issue_read` (`get` / `get_comments`); CLI `gh api` is backup only. Ordering: explicit `sort oldest to newest`, same wording per tracker, on every path into `COMMENTS` — including the AGENTS.md skip branch, which bypasses the fetch and arrives newest-first (`AGENTS.md` § Route Step 1). Sort not reverse: correct whatever the call returned (GitHub `/issues/{n}/comments` oldest-first, Linear `list_comments` `orderBy: "createdAt desc"`, Jira `listJiraIssueComments` oldest-first). Failure is silent — a newest-first stream inverts the cut into keep-superseded / drop-current and still looks trimmed. Not collapsible to a shared `true` block despite identical sort and filter wording: tool names, params and field names differ. **Emitting a cut marker line is prohibited** (`.agents/rules.md` § Tracker context cut): a whole-line `###### bkit:ignore-earlier` in anything the orchestrator posts or writes arms the next run's cut on bkit's own output, deleting the human context above it. Inline mentions of the token are inert. The generated filter is no backstop here: it drops comments only, never an issue body (which the design blocked-by encode rewrites), and never a sweep hit inside `RELATED_ISSUES`. Guards: `commands/workflow/issues.test.ts` (generated drop before cut, last-marker cut, inline mention inert, oldest-first sort); `.bkit/core/engine/audits/workflows/generated-marker.test.ts` fails on any whole-line cut marker in a workflow, this spec, or `.bkit/core/prompts/*.md`.
 
 **Per-tracker operational notes** (rationale kept here, not in the workflow files per `.bkit/authoring.md` § Prompts and Workflows):
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index 1b692200b..559fd64a4 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -216,7 +216,7 @@ function loggedNames(roots) {
     return names;
 }
 /** The ref the Git lookups read: `origin/dev`, else local `dev`. */
-function devRef(cwd) {
+export function devRef(cwd) {
     return git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
 }
 /** Features logged for an issue on `origin/dev` (else local `dev`), read from git, not the working tree. */
@@ -428,7 +428,7 @@ export function auditPaths(...texts) {
     }
     return [...seen];
 }
-function pickDesign(tree, fid, month, buckets) {
+function pickDesign(tree, fid, month, buckets, promoted) {
     const months = buckets
         .filter((m) => /^[0-9]{6}$/.test(m))
         .sort()
@@ -436,15 +436,17 @@ function pickDesign(tree, fid, month, buckets) {
     const order = month !== undefined && months.includes(month)
         ? [month, ...months.filter((m) => m !== month)]
         : months;
-    const promoted = order.find((m) => tree.isFile(`docs/plans/${m}/${fid}-design.md`));
-    if (promoted !== undefined) {
-        return { month: promoted, path: `docs/plans/${promoted}/${fid}-design.md`, promoted: true };
-    }
     for (const m of order) {
-        const logDir = `docs/plans/${m}/logs/${fid}`;
-        const draft = highestName(tree.names(logDir), "design");
-        if (draft !== null) {
-            return { month: m, path: `${logDir}/${draft.file}`, promoted: false };
+        if (promoted) {
+            const file = `docs/plans/${m}/${fid}-design.md`;
+            if (tree.isFile(file))
+                return { month: m, path: file, promoted };
+        }
+        else {
+            const logDir = `docs/plans/${m}/logs/${fid}`;
+            const draft = highestName(tree.names(logDir), "design");
+            if (draft !== null)
+                return { month: m, path: `${logDir}/${draft.file}`, promoted };
         }
     }
     return null;
@@ -452,7 +454,7 @@ function pickDesign(tree, fid, month, buckets) {
 function isFileAt(root, rel) {
     return fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile() ?? false;
 }
-function designOnDisk(root, fid, month) {
+function designOnDisk(root, fid, month, promoted) {
     const plans = path.join(root, "docs", "plans");
     if (!fs.existsSync(plans))
         return null;
@@ -463,9 +465,9 @@ function designOnDisk(root, fid, month) {
             return fs.statSync(abs, { throwIfNoEntry: false })?.isDirectory() ? fs.readdirSync(abs) : [];
         },
     };
-    return pickDesign(tree, fid, month, fs.readdirSync(plans));
+    return pickDesign(tree, fid, month, fs.readdirSync(plans), promoted);
 }
-function designOnDev(root, fid, month) {
+function designOnDev(root, fid, month, promoted) {
     const out = git(root, ["ls-tree", "-r", "--name-only", devRef(root), "--", "docs/plans"]);
     if (!out)
         return null;
@@ -474,17 +476,21 @@ function designOnDev(root, fid, month) {
         isFile: (rel) => files.includes(rel),
         names: (dir) => files.filter((f) => path.posix.dirname(f) === dir).map((f) => path.posix.basename(f)),
     };
-    return pickDesign(tree, fid, month, [...new Set(files.map((f) => f.split("/")[2]))]);
+    const months = [...new Set(files.map((f) => f.split("/")[2]))];
+    return pickDesign(tree, fid, month, months, promoted);
 }
 /**
- * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
- * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
- * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
- * then the newest bucket holding one. Reads the disk, and `origin/dev` (else `dev`) when the
- * disk holds no design. null when neither does.
+ * The design doc for a feature: the canonical `docs/plans/{YYYYMM}/{fid}-design.md`
+ * (`promoted: true`) on disk, then on `origin/dev` (else `dev`); only then the highest
+ * `design-v{N}-{name}.md` draft under `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`), on
+ * disk first. Each look checks the `month` bucket first, then the newest bucket holding one.
+ * null when none of them holds one.
  */
 export function designDoc(root, fid, month) {
-    return designOnDisk(root, fid, month) ?? designOnDev(root, fid, month);
+    return (designOnDisk(root, fid, month, true) ??
+        designOnDev(root, fid, month, true) ??
+        designOnDisk(root, fid, month, false) ??
+        designOnDev(root, fid, month, false));
 }
 /** `package.json` `bkit` config at the main checkout (cwd outside git). */
 function mainConfig(cwd) {
@@ -954,7 +960,7 @@ export const fidsCommand = {
             },
         },
         design: {
-            summary: "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none).",
+            summary: "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md, else its highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev, and a finished design there comes before a draft on disk (exit 0 a parent, exit 1 none).",
             use: "by-hand",
             flags: [
                 { name: "fid", type: "string", required: true, help: "feature id" },
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 7b15dd68d..0412072ba 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -46,7 +46,7 @@ import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, fetchIssueForSession, issu
 import { scrubSecrets } from "./scrub-secrets.js";
 export { scrubSecrets };
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, commitDirtyCoreLedgers, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
-import { explicitRefSpans, fidProblem, issueIdOf, logged, namedFid, parsePromptIssues, readIssueTracker, recoverBranchFid, resolvePlanInputs, resolveWorkflowFid, } from "./fids.js";
+import { explicitRefSpans, fidProblem, devRef, issueIdOf, logged, namedFid, parsePromptIssues, readIssueTracker, recoverBranchFid, resolvePlanInputs, resolveWorkflowFid, } from "./fids.js";
 import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
@@ -836,7 +836,9 @@ async function startFromPrompt(run) {
         });
         return askBranch(`the checkout is on ${branch}, the branch of another issue${none}`, own);
     }
-    const month = resolveMonth(root, fid, undefined);
+    const month = (monthBuckets(root, fid).length === 0
+        ? monthBucketsFromRef(root, devRef(root), fid)[0]
+        : undefined) ?? resolveMonth(root, fid, undefined);
     const noIssueWarning = tracker !== "none" && issue === ""
         ? `Warning: no issue named — running issue-less as ${fid}; no tracker reads, labels or comments. Name ${fid} in the next prompt to continue this run.`
         : null;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7fbb9ae00..f0718f473 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -402,8 +402,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_counters -->|41| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|39| n_bkit_core_engine_commands_workflow_ledgers
+  n_bkit_core_engine_commands_workflow_workflows -->|39| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|38| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_context -->|36| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|35| n_bkit_core_engine_commands_workflow_review_findings
@@ -412,11 +412,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|33| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_decisions -->|33| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_checks_tips_catalogue -->|32| n_bkit_core_engine_checks_tips_detect
+  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_workflow_context -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|31| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
