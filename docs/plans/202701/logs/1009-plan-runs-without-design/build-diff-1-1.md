diff --git a/.bkit/cli.md b/.bkit/cli.md
index 27c9fdd2d..bdfe18c4a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -203,7 +203,7 @@ Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1
 | `parse` | by hand | `--prompt-file` `--marker` `--branch` `--tracker` | --prompt-file: the issue and the FID a session prompt names. --marker / --branch: recover FID and issue id, the PR-body marker first, then a feat/{FID} branch (any slug; its issue id counts only when .bkit/issues.jsonl has a feature row for it, else the run is issue-less). |
 | `resolve` | workflow | **`--prompt-file`** `--issue` `--title-file` **`--workflow`** `--tracker` | The run's FID, first hit wins: a FID the prompt names, the feat/{FID} branch, a FID logged for the issue on dev, a mint from the title (or prompt), a free -b, -c, ... suffix when a finished run used the mint; then the format check (exit 0 resolved, exit 1 fails the check). |
 | `plans` | by hand | **`--fid`** **`--month`** | A feature's plan in a month bucket: docs/plans/{YYYYMM}/{FID}-plan.md, or none. |
-| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name (exit 0 a parent, exit 1 none). |
+| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none). |
 | `find` | by hand | **`--issue`** | The feature already logged for an issue: exit 0 one, exit 1 none, exit 4 several. |
 
 ### `guard`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 8bdb37950..143aab008 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -203,7 +203,7 @@ Feature-id format per tracker; the issue, FID, plan files and plan inputs Step 1
 | `parse` | by hand | `--prompt-file` `--marker` `--branch` `--tracker` | --prompt-file: the issue and the FID a session prompt names. --marker / --branch: recover FID and issue id, the PR-body marker first, then a feat/{FID} branch (any slug; its issue id counts only when .bkit/issues.jsonl has a feature row for it, else the run is issue-less). |
 | `resolve` | workflow | **`--prompt-file`** `--issue` `--title-file` **`--workflow`** `--tracker` | The run's FID, first hit wins: a FID the prompt names, the feat/{FID} branch, a FID logged for the issue on dev, a mint from the title (or prompt), a free -b, -c, ... suffix when a finished run used the mint; then the format check (exit 0 resolved, exit 1 fails the check). |
 | `plans` | by hand | **`--fid`** **`--month`** | A feature's plan in a month bucket: docs/plans/{YYYYMM}/{FID}-plan.md, or none. |
-| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name (exit 0 a parent, exit 1 none). |
+| `design` | by hand | **`--fid`** `--month` `--description-file` `--prompt-file` | The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none). |
 | `find` | by hand | **`--issue`** | The feature already logged for an issue: exit 0 one, exit 1 none, exit 4 several. |
 
 ### `guard`
diff --git a/.bkit/core/engine/commands/workflow/fids.test.ts b/.bkit/core/engine/commands/workflow/fids.test.ts
index 719f22ba6..66339a2dc 100644
--- a/.bkit/core/engine/commands/workflow/fids.test.ts
+++ b/.bkit/core/engine/commands/workflow/fids.test.ts
@@ -783,6 +783,142 @@ describe("bkit fids design", () => {
     });
     expect((await run(plans(), ["design", "--fid=50-sync"])).code).toBe(1);
   });
+
+  it("fids design returns its own design from origin/dev when local dev is behind", async () => {
+    const own = "docs/plans/202609/50-sync-design.md";
+    const { d } = behindRepo({ [own]: "# own\n" });
+    expect(fs.existsSync(path.join(d, "docs", "plans"))).toBe(false);
+    expect(await run(d, ["design", "--fid=50-sync", "--month=202610"])).toMatchObject({
+      code: 0,
+      json: {
+        fid: "50-sync",
+        month: "202609",
+        path: own,
+        promoted: true,
+        parentFid: "50-sync",
+        parentMonth: "202609",
+        parentPath: own,
+        parentPromoted: true,
+        parentSource: "fid",
+      },
+    });
+
+    // `--month` first, else the newest folder; a local `dev` split from `origin/dev`.
+    const months = behindRepo(
+      {
+        "docs/plans/202607/50-sync-design.md": "# a\n",
+        "docs/plans/202608/50-sync-design.md": "# b\n",
+        "docs/plans/202609/50-sync-design.md": "# c\n",
+      },
+      { "docs/plans/202610/51-other-design.md": "# other\n" },
+    ).d;
+    const month = async (...argv: string[]) =>
+      (await run(months, ["design", "--fid=50-sync", ...argv])).json.month;
+    expect(await month("--month=202607")).toBe("202607");
+    expect(await month("--month=202610")).toBe("202609");
+    expect(await month()).toBe("202609");
+
+    // The copy on disk wins over a newer one on the ref.
+    const disk = behindRepo(
+      { "docs/plans/202609/50-sync-design.md": "# ref\n" },
+      { "docs/plans/202607/50-sync-design.md": "# disk\n" },
+    ).d;
+    expect(await run(disk, ["design", "--fid=50-sync", "--month=202609"])).toMatchObject({
+      code: 0,
+      json: { month: "202607", path: "docs/plans/202607/50-sync-design.md" },
+    });
+
+    const logs = "docs/plans/202609/logs/50-sync";
+    const drafts = {
+      [`${logs}/design-v2-reviewed.md`]: "# 2\n",
+      [`${logs}/design-v3-organised.md`]: "# 3\n",
+      [`${logs}/design-v4-split.md`]: "# 4\n",
+    };
+    expect(await run(behindRepo(drafts).d, ["design", "--fid=50-sync"])).toMatchObject({
+      code: 0,
+      json: {
+        month: "202609",
+        path: `${logs}/design-v3-organised.md`,
+        promoted: false,
+        parentPath: `${logs}/design-v3-organised.md`,
+        parentPromoted: false,
+      },
+    });
+    const both = behindRepo({ ...drafts, "docs/plans/202608/50-sync-design.md": "# p\n" }).d;
+    expect(await run(both, ["design", "--fid=50-sync", "--month=202609"])).toMatchObject({
+      code: 0,
+      json: { path: "docs/plans/202608/50-sync-design.md", promoted: true },
+    });
+  });
+
+  it("fids design returns a linked design and a named audit path from origin/dev", async () => {
+    const design = "docs/plans/202609/40-parent-design.md";
+    const audit = "docs/audits/202609/a.md";
+    const { d } = behindRepo({ [design]: "# d\n", [audit]: "# a\n" });
+    expect(fs.existsSync(path.join(d, "docs"))).toBe(false);
+    const description = promptFile(
+      d,
+      `**Parent design:** [40-parent-design.md](https://github.com/o/r/blob/dev/${design})\n**Audit reports:** ${audit}\n`,
+      "description.md",
+    );
+    expect(
+      await run(d, [
+        "design",
+        "--fid=50-sync",
+        "--month=202610",
+        `--description-file=${description}`,
+      ]),
+    ).toMatchObject({
+      code: 0,
+      json: {
+        fid: null,
+        parentFid: "40-parent",
+        parentMonth: "202609",
+        parentPath: design,
+        parentPromoted: true,
+        parentSource: "link",
+        auditPaths: [audit],
+      },
+    });
+
+    const prompt = promptFile(d, `see ${audit}`);
+    expect(await run(d, ["design", "--fid=50-sync", `--prompt-file=${prompt}`])).toMatchObject({
+      code: 1,
+      json: { parentFid: null, parentSource: null, auditPaths: [audit] },
+    });
+  });
+
+  it("fids design keeps exit 1 and exit 7 when the file is nowhere, and reads dev without origin/dev", async () => {
+    const own = "docs/plans/202609/50-sync-design.md";
+    const { d, g } = gitRepo("github");
+    g("checkout", "-q", "-b", "work");
+    g("checkout", "-q", "dev");
+    commitFiles(d, g, { [own]: "# own\n", "docs/audits/202609/dir.md/inner.md": "x\n" });
+    g("checkout", "-q", "work");
+    expect(fs.existsSync(path.join(d, "docs"))).toBe(false);
+
+    expect(await run(d, ["design", "--fid=50-sync", "--month=202610"])).toMatchObject({
+      code: 0,
+      json: { month: "202609", path: own, promoted: true, parentSource: "fid" },
+    });
+    expect(await run(d, ["design", "--fid=51-none"])).toMatchObject({
+      code: 1,
+      json: { fid: null, path: null, parentPath: null, parentSource: null },
+    });
+    const named = async (text: string) =>
+      (await run(d, ["design", "--fid=51-none", `--prompt-file=${promptFile(d, text)}`])).code;
+    expect(await named("**Parent design:** [x](docs/plans/202609/41-gone-design.md)")).toBe(7);
+    expect(await named("see docs/audits/202609/dir.md")).toBe(7);
+
+    // With an `origin/dev`, a design only local `dev` holds is not read.
+    const other = behindRepo({ "b.txt": "moved\n" });
+    other.g("checkout", "-q", "-b", "work");
+    other.g("checkout", "-q", "dev");
+    commitFiles(other.d, other.g, { [own]: "# own\n" });
+    other.g("checkout", "-q", "work");
+    expect(fs.existsSync(path.join(other.d, own))).toBe(false);
+    expect((await run(other.d, ["design", "--fid=50-sync"])).code).toBe(1);
+  });
 });
 
 /** A git repo on `branch` with bkit.tracker.default = `tracker`, one commit, and `files` written. */
@@ -800,6 +936,28 @@ function gitRepo(tracker: string, branch = "dev", files: Record<string, string>
   return { d, g };
 }
 
+/** Writes `files` and commits them on the checked-out branch. */
+function commitFiles(d: string, g: ReturnType<typeof gitRepo>["g"], files: Record<string, string>) {
+  for (const [rel, body] of Object.entries(files)) {
+    fs.mkdirSync(path.dirname(path.join(d, rel)), { recursive: true });
+    fs.writeFileSync(path.join(d, rel), body);
+  }
+  g("add", "-A");
+  g("commit", "-q", "-m", "more");
+}
+
+/** A `gitRepo` on `dev` whose `origin/dev` holds `onRef`; `local` is then committed on `dev` only. */
+function behindRepo(onRef: Record<string, string>, local?: Record<string, string>) {
+  const { d, g } = gitRepo("github");
+  g("checkout", "-q", "-b", "ahead");
+  commitFiles(d, g, onRef);
+  g("update-ref", "refs/remotes/origin/dev", "HEAD");
+  g("checkout", "-q", "dev");
+  g("branch", "-q", "-D", "ahead");
+  if (local !== undefined) commitFiles(d, g, local);
+  return { d, g };
+}
+
 /** Writes the prompt (and any extra files) into the repo's tmp/ and returns its path. */
 function promptFile(d: string, text: string, name = "prompt.md") {
   const file = path.join(d, "tmp", name);
diff --git a/.bkit/core/engine/commands/workflow/fids.ts b/.bkit/core/engine/commands/workflow/fids.ts
index 32ea2ea6d..2ce6cdc15 100644
--- a/.bkit/core/engine/commands/workflow/fids.ts
+++ b/.bkit/core/engine/commands/workflow/fids.ts
@@ -40,7 +40,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { originOwnerRepo } from "./repo.js";
 import { lastRun } from "../../ledgers/status.js";
 import { monthBuckets, readRunsLenient } from "./locks.js";
-import { highestVersion } from "./plan-versions.js";
+import { highestName } from "./plan-versions.js";
 import { WORKFLOW_FLAG, str } from "./status.js";
 
 export type FidTracker = IssueTracker | "any";
@@ -246,10 +246,14 @@ function loggedNames(roots: string[]): Set<string> {
   return names;
 }
 
+/** The ref the Git lookups read: `origin/dev`, else local `dev`. */
+function devRef(cwd: string): string {
+  return git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
+}
+
 /** Features logged for an issue on `origin/dev` (else local `dev`), read from git, not the working tree. */
 export function loggedOnDev(cwd: string, issue: string): string[] {
-  const ref = git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
-  const out = git(cwd, ["ls-tree", "-r", "-d", "--name-only", ref, "--", "docs/plans"]);
+  const out = git(cwd, ["ls-tree", "-r", "-d", "--name-only", devRef(cwd), "--", "docs/plans"]);
   if (!out) return [];
   const key = `${issue.replace(/^#/, "").toLowerCase()}-`;
   const found = new Set<string>();
@@ -510,21 +514,22 @@ export function auditPaths(...texts: string[]): string[] {
   return [...seen];
 }
 
-/**
- * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
- * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
- * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
- * then the newest bucket holding one. null when none exists.
- */
-export function designDoc(
-  root: string,
+/** The two reads the design pick makes: repo-relative paths, on disk or on a ref. */
+interface PlanTree {
+  isFile(rel: string): boolean;
+  /** The names directly in `dir`; [] when it is not a folder. */
+  names(dir: string): string[];
+}
+
+type Design = { month: string; path: string; promoted: boolean };
+
+function pickDesign(
+  tree: PlanTree,
   fid: string,
-  month?: string,
-): { month: string; path: string; promoted: boolean } | null {
-  const plans = path.join(root, "docs", "plans");
-  if (!fs.existsSync(plans)) return null;
-  const months = fs
-    .readdirSync(plans)
+  month: string | undefined,
+  buckets: string[],
+): Design | null {
+  const months = buckets
     .filter((m) => /^[0-9]{6}$/.test(m))
     .sort()
     .reverse();
@@ -532,23 +537,60 @@ export function designDoc(
     month !== undefined && months.includes(month)
       ? [month, ...months.filter((m) => m !== month)]
       : months;
-  const promoted = order.find((m) =>
-    fs.statSync(path.join(plans, m, `${fid}-design.md`), { throwIfNoEntry: false })?.isFile(),
-  );
+  const promoted = order.find((m) => tree.isFile(`docs/plans/${m}/${fid}-design.md`));
   if (promoted !== undefined) {
     return { month: promoted, path: `docs/plans/${promoted}/${fid}-design.md`, promoted: true };
   }
   for (const m of order) {
-    const logDir = path.join(plans, m, "logs", fid);
-    if (!fs.statSync(logDir, { throwIfNoEntry: false })?.isDirectory()) continue;
-    const draft = highestVersion(logDir, "design");
+    const logDir = `docs/plans/${m}/logs/${fid}`;
+    const draft = highestName(tree.names(logDir), "design");
     if (draft !== null) {
-      return { month: m, path: `docs/plans/${m}/logs/${fid}/${draft.file}`, promoted: false };
+      return { month: m, path: `${logDir}/${draft.file}`, promoted: false };
     }
   }
   return null;
 }
 
+function isFileAt(root: string, rel: string): boolean {
+  return fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile() ?? false;
+}
+
+function designOnDisk(root: string, fid: string, month: string | undefined): Design | null {
+  const plans = path.join(root, "docs", "plans");
+  if (!fs.existsSync(plans)) return null;
+  const tree: PlanTree = {
+    isFile: (rel) => isFileAt(root, rel),
+    names: (dir) => {
+      const abs = path.join(root, dir);
+      return fs.statSync(abs, { throwIfNoEntry: false })?.isDirectory() ? fs.readdirSync(abs) : [];
+    },
+  };
+  return pickDesign(tree, fid, month, fs.readdirSync(plans));
+}
+
+function designOnDev(root: string, fid: string, month: string | undefined): Design | null {
+  const out = git(root, ["ls-tree", "-r", "--name-only", devRef(root), "--", "docs/plans"]);
+  if (!out) return null;
+  const files = out.split("\n");
+  const tree: PlanTree = {
+    isFile: (rel) => files.includes(rel),
+    names: (dir) =>
+      files.filter((f) => path.posix.dirname(f) === dir).map((f) => path.posix.basename(f)),
+  };
+  return pickDesign(tree, fid, month, [...new Set(files.map((f) => f.split("/")[2]!))]);
+}
+
+/**
+ * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
+ * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
+ * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
+ * then the newest bucket holding one. Reads the disk, and `origin/dev` (else `dev`) when the
+ * disk holds no design. null when neither does.
+ */
+export function designDoc(root: string, fid: string, month?: string): Design | null {
+  return designOnDisk(root, fid, month) ?? designOnDev(root, fid, month);
+}
+
 /** `package.json` `bkit` config at the main checkout (cwd outside git). */
 function mainConfig(cwd: string) {
   const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
@@ -805,7 +847,8 @@ export function resolveWorkflowFid(o: {
 /**
  * The plan's parent design (the one `texts` link, else the feature's own), and the audit
  * reports and workstreams that `texts` name (description, then prompt). A linked design or
- * named audit that is not a file exits EXIT_NO_FILE.
+ * named audit that is a file neither on disk nor on `origin/dev` (else `dev`) exits
+ * EXIT_NO_FILE.
  */
 export function resolvePlanInputs(
   root: string,
@@ -828,7 +871,7 @@ export function resolvePlanInputs(
       : null;
   const audits = auditPaths(...texts);
   for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
-    if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
+    if (!isFileAt(root, rel) && git(root, ["cat-file", "-t", `${devRef(root)}:${rel}`]) !== "blob")
       throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
   }
   return { own, parent, auditPaths: audits, workstreams: workstreamIds(...texts) };
@@ -1084,7 +1127,7 @@ export const fidsCommand: CommandSpec = {
     },
     design: {
       summary:
-        "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name (exit 0 a parent, exit 1 none).",
+        "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none).",
       use: "by-hand",
       flags: [
         { name: "fid", type: "string", required: true, help: "feature id" },
@@ -1122,7 +1165,7 @@ export const fidsCommand: CommandSpec = {
       },
       exitCodes: {
         [EXIT_NO_FILE]:
-          "a --description-file / --prompt-file is missing, or a linked design or named audit path is not a file",
+          "a --description-file / --prompt-file is missing, or a linked design or named audit path is a file neither on disk nor on origin/dev (else dev)",
       },
       run: (ctx) => {
         const fid = String(ctx.flags.fid);
diff --git a/.bkit/core/engine/commands/workflow/plan-versions.ts b/.bkit/core/engine/commands/workflow/plan-versions.ts
index d5c9336be..8a17fa402 100644
--- a/.bkit/core/engine/commands/workflow/plan-versions.ts
+++ b/.bkit/core/engine/commands/workflow/plan-versions.ts
@@ -9,9 +9,14 @@ import * as fs from "node:fs";
  */
 export function highestVersion(dir: string, workflow: string): { file: string; n: number } | null {
   if (!fs.existsSync(dir)) return null;
+  return highestName(fs.readdirSync(dir), workflow);
+}
+
+/** The same pick over file names, wherever they were listed from. */
+export function highestName(names: string[], workflow: string): { file: string; n: number } | null {
   const re = new RegExp(`^${workflow}-v([0-9]+)-(.+)\\.md$`);
   let best: { file: string; n: number } | null = null;
-  for (const f of fs.readdirSync(dir).sort()) {
+  for (const f of [...names].sort()) {
     const m = re.exec(f);
     if (!m || /^[0-9]+$/.test(m[2]!) || m[2] === "split") continue;
     const n = Number(m[1]);
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 8df0c71ef..3c2acab3a 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8668,6 +8668,44 @@ describe("bkit workflows start from the session prompt: design, plan and build",
     expect(refused.json.message).toBeTruthy();
   });
 
+  it("workflows start for plan takes the design from origin/dev when local dev is behind", async () => {
+    const t = startRepo();
+    const design = `docs/plans/202607/${CSV_FID}-design.md`;
+    t.advanceDev({ [design]: "# Design\n" });
+    expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
+
+    const go = await t.session("plan", "/bkit-plan #101").start();
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      fid: CSV_FID,
+      parentFid: CSV_FID,
+      parentMonth: "202607",
+      parentPath: design,
+      parentPromoted: true,
+    });
+    expect(fs.readFileSync(path.join(go.json.worktreePath, design), "utf-8")).toBe("# Design\n");
+    expect(fs.existsSync(path.join(t.cwd, design))).toBe(false);
+  });
+
+  it("workflows start for plan prints one line only when no design was found", async () => {
+    const line = "[bkit-plan] no parent design found: this plan is written without one";
+
+    const without = await startRepo().session("plan", "/bkit-plan #101").start();
+    expect(without.code, without.err).toBe(0);
+    expect(without.json).toMatchObject({ route: "go", parentFid: "" });
+    expect((without.json.advisories as string[]).filter((a) => a === line)).toEqual([line]);
+
+    const found = startRepo({
+      files: { [`docs/plans/202607/${CSV_FID}-design.md`]: "# Design\n" },
+    });
+    const withDesign = await found.session("plan", "/bkit-plan #101").start();
+    expect(withDesign.code, withDesign.err).toBe(0);
+    expect(withDesign.json).toMatchObject({ route: "go", parentFid: CSV_FID });
+    expect(withDesign.json.advisories.join("\n")).not.toContain("no parent design found");
+  });
+
   it("workflows start routes build across go ask and stop and exits 14 on open blockers", async () => {
     const t = startRepo();
     t.advanceDev({ "b.txt": "moved\n" });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 2918ce4e6..f7d91baf1 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1266,6 +1266,8 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       auditPaths: inputs.auditPaths,
       workstreams: inputs.workstreams,
     });
+    if (inputs.parent === null)
+      advise("[bkit-plan] no parent design found: this plan is written without one");
   }
 
   let budget = "";
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index eb69f1820..d0c4a0667 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -132,3 +132,6 @@
 {"schema":3,"ts":1798878580632,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":141,"lastConfirmed":1798878580632}
 {"schema":3,"ts":1798878792835,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":142,"lastConfirmed":1798878792835}
 {"schema":3,"ts":1798879827581,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":143,"lastConfirmed":1798879827581}
+{"schema":3,"ts":1798880553400,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":144,"lastConfirmed":1798880553400}
+{"schema":3,"ts":1798880609706,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":145,"lastConfirmed":1798880609706}
+{"schema":3,"ts":1798881463080,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":146,"lastConfirmed":1798881463080}
diff --git a/.bkit/version b/.bkit/version
index c4b86ca82..8d6917ff8 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "b2894efe34c2e7f86a6d17260d25b5f2fbbf7dc46ffdf33d4768fa29803e43cd",
+    ".bkit/cli.md": "55846350f9ab8b91f726aa3042955f6091acac84bd542b0ec51f9bfe62a2f3f3",
     ".claude/agents/bkit-build-plan-tests.md": "86a909cf3f26cd8284fb8b66ea43f4321dbba31bcea387ec5ede007abec335c0",
     ".cursor/agents/bkit-build-plan-tests.md": "2a4fe0424acd0532e4162d2ec5be96d598ed0f88b5772c7f65c250be37ad0d08",
     ".opencode/agents/bkit-build-plan-tests.md": "23f35bf12b346df47eb91627a329f31c47b067f8553d608d6adf0cb5a640e50c",
diff --git a/DETAILS.md b/DETAILS.md
index 2799b0423..62d6ff167 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3279 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/fids.js b/dist/commands/workflow/fids.js
index f57b99ef2..1b692200b 100644
--- a/dist/commands/workflow/fids.js
+++ b/dist/commands/workflow/fids.js
@@ -29,7 +29,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { originOwnerRepo } from "./repo.js";
 import { lastRun } from "../../ledgers/status.js";
 import { monthBuckets, readRunsLenient } from "./locks.js";
-import { highestVersion } from "./plan-versions.js";
+import { highestName } from "./plan-versions.js";
 import { WORKFLOW_FLAG, str } from "./status.js";
 export const FID_PATTERNS = {
     github: /^[0-9]+-[a-z0-9-]+$/,
@@ -215,10 +215,13 @@ function loggedNames(roots) {
     }
     return names;
 }
+/** The ref the Git lookups read: `origin/dev`, else local `dev`. */
+function devRef(cwd) {
+    return git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
+}
 /** Features logged for an issue on `origin/dev` (else local `dev`), read from git, not the working tree. */
 export function loggedOnDev(cwd, issue) {
-    const ref = git(cwd, ["rev-parse", "--verify", "-q", "origin/dev"]) ? "origin/dev" : "dev";
-    const out = git(cwd, ["ls-tree", "-r", "-d", "--name-only", ref, "--", "docs/plans"]);
+    const out = git(cwd, ["ls-tree", "-r", "-d", "--name-only", devRef(cwd), "--", "docs/plans"]);
     if (!out)
         return [];
     const key = `${issue.replace(/^#/, "").toLowerCase()}-`;
@@ -425,39 +428,64 @@ export function auditPaths(...texts) {
     }
     return [...seen];
 }
-/**
- * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
- * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
- * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
- * then the newest bucket holding one. null when none exists.
- */
-export function designDoc(root, fid, month) {
-    const plans = path.join(root, "docs", "plans");
-    if (!fs.existsSync(plans))
-        return null;
-    const months = fs
-        .readdirSync(plans)
+function pickDesign(tree, fid, month, buckets) {
+    const months = buckets
         .filter((m) => /^[0-9]{6}$/.test(m))
         .sort()
         .reverse();
     const order = month !== undefined && months.includes(month)
         ? [month, ...months.filter((m) => m !== month)]
         : months;
-    const promoted = order.find((m) => fs.statSync(path.join(plans, m, `${fid}-design.md`), { throwIfNoEntry: false })?.isFile());
+    const promoted = order.find((m) => tree.isFile(`docs/plans/${m}/${fid}-design.md`));
     if (promoted !== undefined) {
         return { month: promoted, path: `docs/plans/${promoted}/${fid}-design.md`, promoted: true };
     }
     for (const m of order) {
-        const logDir = path.join(plans, m, "logs", fid);
-        if (!fs.statSync(logDir, { throwIfNoEntry: false })?.isDirectory())
-            continue;
-        const draft = highestVersion(logDir, "design");
+        const logDir = `docs/plans/${m}/logs/${fid}`;
+        const draft = highestName(tree.names(logDir), "design");
         if (draft !== null) {
-            return { month: m, path: `docs/plans/${m}/logs/${fid}/${draft.file}`, promoted: false };
+            return { month: m, path: `${logDir}/${draft.file}`, promoted: false };
         }
     }
     return null;
 }
+function isFileAt(root, rel) {
+    return fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile() ?? false;
+}
+function designOnDisk(root, fid, month) {
+    const plans = path.join(root, "docs", "plans");
+    if (!fs.existsSync(plans))
+        return null;
+    const tree = {
+        isFile: (rel) => isFileAt(root, rel),
+        names: (dir) => {
+            const abs = path.join(root, dir);
+            return fs.statSync(abs, { throwIfNoEntry: false })?.isDirectory() ? fs.readdirSync(abs) : [];
+        },
+    };
+    return pickDesign(tree, fid, month, fs.readdirSync(plans));
+}
+function designOnDev(root, fid, month) {
+    const out = git(root, ["ls-tree", "-r", "--name-only", devRef(root), "--", "docs/plans"]);
+    if (!out)
+        return null;
+    const files = out.split("\n");
+    const tree = {
+        isFile: (rel) => files.includes(rel),
+        names: (dir) => files.filter((f) => path.posix.dirname(f) === dir).map((f) => path.posix.basename(f)),
+    };
+    return pickDesign(tree, fid, month, [...new Set(files.map((f) => f.split("/")[2]))]);
+}
+/**
+ * The design doc for a feature: canonical `docs/plans/{YYYYMM}/{fid}-design.md` first
+ * (`promoted: true`), else the highest `design-v{N}-{name}.md` draft under
+ * `docs/plans/{YYYYMM}/logs/{fid}/` (`promoted: false`). Checks the `month` bucket first,
+ * then the newest bucket holding one. Reads the disk, and `origin/dev` (else `dev`) when the
+ * disk holds no design. null when neither does.
+ */
+export function designDoc(root, fid, month) {
+    return designOnDisk(root, fid, month) ?? designOnDev(root, fid, month);
+}
 /** `package.json` `bkit` config at the main checkout (cwd outside git). */
 function mainConfig(cwd) {
     const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
@@ -677,7 +705,8 @@ export function resolveWorkflowFid(o) {
 /**
  * The plan's parent design (the one `texts` link, else the feature's own), and the audit
  * reports and workstreams that `texts` name (description, then prompt). A linked design or
- * named audit that is not a file exits EXIT_NO_FILE.
+ * named audit that is a file neither on disk nor on `origin/dev` (else `dev`) exits
+ * EXIT_NO_FILE.
  */
 export function resolvePlanInputs(root, fid, month, texts) {
     const own = designDoc(root, fid, month);
@@ -695,7 +724,7 @@ export function resolvePlanInputs(root, fid, month, texts) {
             : null;
     const audits = auditPaths(...texts);
     for (const rel of [...(link && parent ? [parent.path] : []), ...audits]) {
-        if (!fs.statSync(path.join(root, rel), { throwIfNoEntry: false })?.isFile())
+        if (!isFileAt(root, rel) && git(root, ["cat-file", "-t", `${devRef(root)}:${rel}`]) !== "blob")
             throw new CommandError(EXIT_NO_FILE, `${rel} is named but is not a file`);
     }
     return { own, parent, auditPaths: audits, workstreams: workstreamIds(...texts) };
@@ -925,7 +954,7 @@ export const fidsCommand = {
             },
         },
         design: {
-            summary: "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name (exit 0 a parent, exit 1 none).",
+            summary: "The plan's parent design: the **Parent design:** link in the description or prompt, else the feature's own docs/plans/{YYYYMM}/{FID}-design.md or highest design-v{N}-*.md log draft; plus the audit reports and the **Workstreams:** ids they name; a file not on disk is read from origin/dev, else dev (exit 0 a parent, exit 1 none).",
             use: "by-hand",
             flags: [
                 { name: "fid", type: "string", required: true, help: "feature id" },
@@ -959,7 +988,7 @@ export const fidsCommand = {
                 workstreams: "the WS-{N} ids the first **Workstreams:** line (description, then prompt) names: the plan covers only those; [] = the whole design",
             },
             exitCodes: {
-                [EXIT_NO_FILE]: "a --description-file / --prompt-file is missing, or a linked design or named audit path is not a file",
+                [EXIT_NO_FILE]: "a --description-file / --prompt-file is missing, or a linked design or named audit path is a file neither on disk nor on origin/dev (else dev)",
             },
             run: (ctx) => {
                 const fid = String(ctx.flags.fid);
diff --git a/dist/commands/workflow/plan-versions.js b/dist/commands/workflow/plan-versions.js
index 54541f46e..c9c6fd96f 100644
--- a/dist/commands/workflow/plan-versions.js
+++ b/dist/commands/workflow/plan-versions.js
@@ -8,9 +8,13 @@ import * as fs from "node:fs";
 export function highestVersion(dir, workflow) {
     if (!fs.existsSync(dir))
         return null;
+    return highestName(fs.readdirSync(dir), workflow);
+}
+/** The same pick over file names, wherever they were listed from. */
+export function highestName(names, workflow) {
     const re = new RegExp(`^${workflow}-v([0-9]+)-(.+)\\.md$`);
     let best = null;
-    for (const f of fs.readdirSync(dir).sort()) {
+    for (const f of [...names].sort()) {
         const m = re.exec(f);
         if (!m || /^[0-9]+$/.test(m[2]) || m[2] === "split")
             continue;
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 6ac79db97..7b15dd68d 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -873,6 +873,8 @@ async function startFromPrompt(run) {
             auditPaths: inputs.auditPaths,
             workstreams: inputs.workstreams,
         });
+        if (inputs.parent === null)
+            advise("[bkit-plan] no parent design found: this plan is written without one");
     }
     let budget = "";
     if (workflow === "debug") {
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7b1c60a7a..7fbb9ae00 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3269 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3279 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -299,7 +299,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_counters["counters<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>78 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_fids["fids<br/>72 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_fids["fids<br/>81 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>60 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_junit["junit<br/>49 symbols · 1 files"]
@@ -441,6 +441,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|22| n_bkit_core_engine_install_write
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
+  n_bkit_core_engine_commands_workflow_fids -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
@@ -455,7 +456,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_fids -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|18| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
