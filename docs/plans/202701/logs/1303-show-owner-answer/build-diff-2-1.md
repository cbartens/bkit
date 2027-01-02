diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index d048a1d5b..bd8b17e7b 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -11136,6 +11136,46 @@ describe("bkit decisions counts in a bound managed run", () => {
     }
   });
 
+  it("a pause escapes shell characters in the bkit path and the file path of both commands", async () => {
+    const inDoubleQuotes = (p: string) => p.replace(/[\\"$`]/g, "\\$&");
+    // A path with a space needs no escape, so it prints unchanged.
+    for (const name of ['a$(echo PWN)"q"', "a`echo BT`\\b", "a b"]) {
+      const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-esc-"));
+      dirs.push(base);
+      const root = path.join(base, name);
+      const logs = path.join(root, "docs/plans/202610/logs/7-x");
+      fs.mkdirSync(logs, { recursive: true });
+      spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
+      const pinned = path.join(root, "node_modules/.bin/bkit");
+      fs.mkdirSync(path.dirname(pinned), { recursive: true });
+      fs.writeFileSync(pinned, '#!/bin/sh\nprintf \'%s\\n\' "$0" "$@"\n', { mode: 0o755 });
+      bindManagedRun(root);
+      const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
+      seedStatus(logs);
+      const r = await run(["decisions", "counts", `--decision=${out}`], root);
+      expect(r.code, r.err).toBe(0);
+      const show = r.json.show as string[];
+      const bkit = path.join(fs.realpathSync(root), "node_modules/.bin/bkit");
+      for (const [heading, by] of [
+        ["Manager command:", "manager"],
+        ["Owner command:", "owner"],
+      ] as const) {
+        const line = show[show.indexOf(heading) + 1]!;
+        const start = `"${inDoubleQuotes(bkit)}" decisions apply --by=${by} --file="${inDoubleQuotes(out)}" --answer=Q{n}={letter}`;
+        expect(line.slice(0, start.length), name).toBe(start);
+        const ran = spawnSync("/bin/sh", ["-c", line], { cwd: root, encoding: "utf-8" });
+        expect(ran.status, ran.stderr).toBe(0);
+        expect(ran.stdout.split("\n").slice(0, 5), name).toEqual([
+          bkit,
+          "decisions",
+          "apply",
+          `--by=${by}`,
+          `--file=${out}`,
+        ]);
+      }
+    }
+  });
+
   it("check shows the same who-may-answer lines on resume", async () => {
     const { root, logs } = checkout();
     bindManagedRun(root);
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index bf6442960..e8e79170a 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -115,7 +115,7 @@ import {
   type UnprovenProofResult,
 } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { resolveBkitBinary } from "./repo.js";
+import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import {
@@ -667,14 +667,15 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
     }
   }
   const questions = lines;
-  const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
+  const bkit = escapeDoubleQuoted(resolveBkitBinary(mainCheckoutRoot(dir) ?? top));
+  const target = escapeDoubleQuoted(file);
   const commands = [
     "",
     "Manager command:",
-    `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
+    `"${bkit}" decisions apply --by=manager --file="${target}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
     `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
     "Owner command:",
-    `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`,
+    `"${bkit}" decisions apply --by=owner --file="${target}" --answer=Q{n}={letter}`,
   ];
   return { questions, commands };
 }
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 02b284e75..3f13ef9f9 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -8,6 +8,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 import { actionHash } from "../../ledgers/status";
 import { EXIT, runCommand } from "../lib";
 import { sensitiveFileChanges } from "./context";
+import { decisionsCommand } from "./decisions";
 import {
   extractPlanSummary,
   parsePlans,
@@ -666,6 +667,241 @@ describe("plan review summary and unreviewed listing", () => {
     expect(summary.comment).not.toContain(decisionFile);
   });
 
+  const CI_CHANGE = "- `.github/workflows/ci.yml` — add unit shard";
+  const HOOK_CHANGE = "- `.husky/pre-push` — enforce gate order";
+
+  const sensitivePlan = (changes: string[], ticked = false) =>
+    [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      ...changes,
+      "",
+      "### Human Confirmation",
+      `- [${ticked ? "x" : " "}] **Breaking Changes confirmed**`,
+      "",
+    ].join("\n");
+
+  const planRelOf = (fid: string) => `docs/plans/202612/${fid}-plan.md`;
+  const logRelOf = (fid: string) => `docs/plans/202612/logs/${fid}`;
+  const decisionRelOf = (fid: string, n: number) => `${logRelOf(fid)}/build-decision-${n}-1.md`;
+
+  /** A counted `PLAN_REVIEW` pause number `n` of `fid` listing `changes`, owner-accepted or unanswered. */
+  function addPause(
+    root: string,
+    fid: string,
+    n: number,
+    changes: string[],
+    opts: { accepted?: boolean } = {},
+  ) {
+    const file = decisionRelOf(fid, n);
+    const at = `2026-12-27T00:0${n}:00Z`;
+    const decision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRelOf(fid)}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+      ...(changes.length === 0 ? [] : ["**Sensitive-file changes:**", ...changes]),
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const logDir = path.join(root, logRelOf(fid));
+    fs.mkdirSync(logDir, { recursive: true });
+    fs.writeFileSync(path.join(root, file), decision);
+    const rows: object[] = [{ type: "decision-counts", workflow: "build", file, at }];
+    if (n === 1)
+      rows.unshift({ type: "workflow-started", workflow: "build", at, plan: planRelOf(fid) });
+    if (opts.accepted)
+      rows.push({
+        type: "decision-answer",
+        workflow: "build",
+        file,
+        q: 1,
+        answer: "Accept — owner approved",
+        by: "owner",
+        questionHash: planReviewHash(decision),
+        assumed: false,
+        at,
+      });
+    fs.appendFileSync(
+      path.join(logDir, "status.jsonl"),
+      rows.map((row) => `${JSON.stringify(row)}\n`).join(""),
+    );
+  }
+
+  function reviewRepo(prefix: string): string {
+    const repo = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
+    dirs.push(repo);
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: repo }).status).toBe(0);
+    pinBkit(repo);
+    fs.mkdirSync(path.join(repo, "docs", "plans", "202612"), { recursive: true });
+    return repo;
+  }
+
+  async function plansJson(repo: string, argv: string[]) {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(["plans", ...argv, "--json"], [plansCommand], {
+      classicVerbs: new Set(),
+      cwd: repo,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+    expect(code, err.join("")).toBe(EXIT.OK);
+    return JSON.parse(out.join("")) as {
+      count: number;
+      plans: { fid: string; decisionFile: string; worktree: string | null; command: string }[];
+      reviewed: boolean;
+    };
+  }
+
+  const unreviewed = (repo: string) => plansJson(repo, ["unreviewed"]);
+
+  const summaryReviewed = async (repo: string, fid: string) =>
+    (
+      await plansJson(repo, [
+        "summary",
+        `--plan=${planRelOf(fid)}`,
+        `--status=${logRelOf(fid)}/status.jsonl`,
+      ])
+    ).reviewed;
+
+  it("plans unreviewed lists a plan whose newer sensitive-file changes the owner has not approved", async () => {
+    const repo = reviewRepo("bkit-plans-newer-");
+    const fid = "501-wider";
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    expect((await unreviewed(repo)).count).toBe(0);
+
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
+    addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.decisionFile).toBe(decisionRelOf(fid, 2));
+    expect(listed.plans[0]!.command).toContain(`--file="${decisionRelOf(fid, 2)}"`);
+
+    const printed = spawnSync("/bin/sh", ["-c", listed.plans[0]!.command], {
+      cwd: repo,
+      encoding: "utf-8",
+    });
+    expect(printed.status, printed.stderr).toBe(0);
+    const err: string[] = [];
+    const recorded = await runCommand(
+      printed.stdout.trimEnd().split("\n").slice(1),
+      [decisionsCommand],
+      { classicVerbs: new Set(), cwd: repo, io: { stdout: () => {}, stderr: (t) => err.push(t) } },
+    );
+    expect(recorded, err.join("")).toBe(EXIT.OK);
+    expect((await unreviewed(repo)).count).toBe(0);
+  });
+
+  it("plans unreviewed keeps a waiting plan on the list when its plan file is missing or unreadable", async () => {
+    const repo = reviewRepo("bkit-plans-noplan-");
+    // 501: no plan file at all. 502: a folder stands where the plan file should be.
+    fs.mkdirSync(path.join(repo, planRelOf("502-unreadable")));
+    for (const fid of ["501-missing", "502-unreadable"]) {
+      addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+      addPause(repo, fid, 2, [CI_CHANGE, HOOK_CHANGE]);
+    }
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(2);
+    expect(listed.plans.map((p) => p.decisionFile)).toEqual([
+      decisionRelOf("501-missing", 2),
+      decisionRelOf("502-unreadable", 2),
+    ]);
+  });
+
+  it("plans unreviewed counts a confirmed box in the plan as plans summary does", async () => {
+    const repo = reviewRepo("bkit-plans-box-");
+    const fid = "501-box";
+    const changes = [CI_CHANGE, HOOK_CHANGE];
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes));
+    addPause(repo, fid, 1, [], { accepted: true });
+    addPause(repo, fid, 2, changes);
+
+    expect(await summaryReviewed(repo, fid)).toBe(false);
+    expect((await unreviewed(repo)).count).toBe(1);
+
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
+    expect(await summaryReviewed(repo, fid)).toBe(true);
+    expect((await unreviewed(repo)).count).toBe(0);
+  });
+
+  it("an owner Accept in one checkout does not hide the wider plan that waits in another", async () => {
+    const repo = reviewRepo("bkit-plans-two-");
+    const wt = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-two-wt-"))),
+      "wt",
+    );
+    dirs.push(path.dirname(wt));
+    const commit = spawnSync(
+      "git",
+      [
+        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+      ],
+      { cwd: repo },
+    );
+    expect(commit.status).toBe(0);
+    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
+    expect(added.status).toBe(0);
+    const fid = "501-two";
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan([CI_CHANGE]));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan([CI_CHANGE, HOOK_CHANGE]));
+    addPause(wt, fid, 1, [CI_CHANGE, HOOK_CHANGE]);
+
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.worktree).toBe(wt);
+    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
+  });
+
+  it("plans unreviewed escapes shell characters in the bkit path", async () => {
+    const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-esc-")));
+    dirs.push(base);
+    const repo = path.join(base, 'a$(echo PWN)"q"');
+    const wt = path.join(base, "wt");
+    fs.mkdirSync(repo);
+    const git = (...args: string[]) =>
+      spawnSync(
+        "git",
+        [
+          ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+          ...["-c", "commit.gpgsign=false", ...args],
+        ],
+        { cwd: repo, encoding: "utf-8" },
+      );
+    expect(git("init", "-q", "-b", "dev").status).toBe(0);
+    expect(git("commit", "-q", "--allow-empty", "-m", "init").status).toBe(0);
+    expect(git("worktree", "add", "-q", "-b", "feat/501", wt).status).toBe(0);
+    const bkit = pinBkit(repo);
+    writePlanReviewLog(repo, "202612", "501-esc", reviewRows("202612", "501-esc"));
+
+    for (const from of [repo, wt]) {
+      const listed = await unreviewed(from);
+      expect(listed.count, from).toBe(1);
+      const ran = spawnSync("/bin/sh", ["-c", listed.plans[0]!.command], {
+        cwd: from,
+        encoding: "utf-8",
+        env: { PATH: "/usr/bin:/bin" },
+      });
+      expect(ran.status, ran.stderr).toBe(0);
+      expect(ran.stdout.split("\n").slice(0, 4), from).toEqual([
+        bkit,
+        "decisions",
+        "apply",
+        "--by=owner",
+      ]);
+    }
+  });
+
   it("extractPlanSummary ignores headings and check-this-first tags inside fenced code blocks, HTML comments, and inline code spans, and skips nested subheadings", () => {
     const plan = [
       "# Feature Plan",
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 8b8fa5b71..caea6fd46 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -43,7 +43,7 @@ import {
   readContainedText,
   type ReadText,
 } from "./open-decision.js";
-import { resolveBkitBinary } from "./repo.js";
+import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import {
@@ -427,7 +427,7 @@ function formatReviewCommand(bkit: string, target: string): string {
   const quoted = SAFE_SHELL_PATH.test(target)
     ? `"${target}"`
     : `'${target.replace(/'/g, "'\\''")}'`;
-  return `"${bkit}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
+  return `"${escapeDoubleQuoted(bkit)}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
 }
 
 /**
@@ -529,11 +529,35 @@ function activeRoots(root: string): string[] {
   return out;
 }
 
+/**
+ * Whether the owner has reviewed the plan `planText`: a `PLAN_REVIEW` file in `decisionFiles` has
+ * an owner `Accept`, and while `Breaking Changes confirmed` is unticked an approved pause covers
+ * every sensitive-file change the plan lists.
+ */
+function planReviewed(
+  read: ReadText,
+  statusRel: string,
+  decisionFiles: readonly string[],
+  planText: string,
+): boolean {
+  if (!hasOwnerPlanReview(read, statusRel, decisionFiles)) return false;
+  const sensitive = extractSensitiveChanges(planText);
+  if (sensitive === "" || isBreakingChangesConfirmed(planText.split(/\r?\n/))) return true;
+  const required = normalizeSensitiveLines(sensitive);
+  return decisionFiles.some((rel) => {
+    const approved = approvedPlanReviewSensitiveChanges(read, rel, statusRel);
+    if (approved === null) return false;
+    const approvedSet = new Set(normalizeSensitiveLines(approved));
+    return required.every((line) => approvedSet.has(line));
+  });
+}
+
 /**
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
- * returning built plans that have a `From: plan` / `Question: PLAN_REVIEW` decision file without
- * a recorded owner `decision-answer` row. Deduplicates by `(month, fid)`, ignores hand-ticked
- * checkboxes and legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
+ * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
+ * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
+ * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
  */
 export function pendingPlanReviews(
   root: string,
@@ -550,8 +574,11 @@ export function pendingPlanReviews(
   }
   const primary = roots[0]!;
   const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
-  const reviewedKeys = new Set<string>();
-  const pendingByKey = new Map<string, PendingPlanReview>();
+  const accepts = new Map<
+    string,
+    { read: ReadText; statusRel: string; decisionRels: string[] }[]
+  >();
+  const waiting: { key: string; planText: string | null; entry: PendingPlanReview }[] = [];
 
   for (const tree of roots) {
     const plansDir = path.join(tree, "docs", "plans");
@@ -629,36 +656,54 @@ export function pendingPlanReviews(
 
         const key = `${month}/${fid}`;
         const statusRel = path.relative(tree, statusAbs);
-        const decisionRels = countedDecisions.map((f) => path.relative(tree, path.join(logDir, f)));
+        const relOf = (f: string) => path.relative(tree, path.join(logDir, f));
+        const decisionRels = planDecisions.map(relOf);
         if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
-          reviewedKeys.add(key);
-          pendingByKey.delete(key);
-          continue;
-        }
-        if (reviewedKeys.has(key)) continue;
-
-        const latestRel = decisionRels.at(-1)!;
-        const existing = pendingByKey.get(key);
-        if (existing !== undefined) {
-          const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
-          const [nr, nd] = decisionSortKey(path.basename(latestRel));
-          if (nr < er || (nr === er && nd <= ed)) continue;
+          accepts.set(key, [...(accepts.get(key) ?? []), { read, statusRel, decisionRels }]);
         }
+
+        const latestRel = relOf(countedDecisions.at(-1)!);
+        if (hasOwnerPlanReview(read, statusRel, [latestRel])) continue;
+        const planRel = decisionHeader(read(latestRel) ?? "").Plan ?? "";
+        const planText = planRel === "" ? null : read(planRel);
+        if (planText !== null && planReviewed(read, statusRel, decisionRels, planText)) continue;
+
         const isWorktree = tree !== primary;
         const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
         if (hasControlChar(commandTarget)) continue;
-        pendingByKey.set(key, {
-          month,
-          fid,
-          statusFile: statusRel,
-          decisionFile: latestRel,
-          worktree: isWorktree ? tree : null,
-          command: formatReviewCommand(bkit, commandTarget),
+        waiting.push({
+          key,
+          planText,
+          entry: {
+            month,
+            fid,
+            statusFile: statusRel,
+            decisionFile: latestRel,
+            worktree: isWorktree ? tree : null,
+            command: formatReviewCommand(bkit, commandTarget),
+          },
         });
       }
     }
   }
 
+  const pendingByKey = new Map<string, PendingPlanReview>();
+  for (const { key, planText, entry } of waiting) {
+    const covered =
+      planText !== null &&
+      (accepts.get(key) ?? []).some((a) =>
+        planReviewed(a.read, a.statusRel, a.decisionRels, planText),
+      );
+    if (covered) continue;
+    const existing = pendingByKey.get(key);
+    if (existing !== undefined) {
+      const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
+      const [nr, nd] = decisionSortKey(path.basename(entry.decisionFile));
+      if (nr < er || (nr === er && nd <= ed)) continue;
+    }
+    pendingByKey.set(key, entry);
+  }
+
   return [...pendingByKey.values()].sort((a, b) =>
     a.month !== b.month ? a.month.localeCompare(b.month) : a.fid.localeCompare(b.fid),
   );
@@ -1184,18 +1229,7 @@ export const plansCommand: CommandSpec = {
         }
         const read: ReadText = (rel) => readContainedText(checkoutRoot, rel);
         const decisionFiles = [...decisionSet];
-        const planSensitive = extractSensitiveChanges(planText);
-        const planSensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
-        let reviewed = hasOwnerPlanReview(read, statusRel, decisionFiles);
-        if (reviewed && planSensitive !== "" && !planSensitiveConfirmed) {
-          const requiredLines = normalizeSensitiveLines(planSensitive);
-          reviewed = decisionFiles.some((rel) => {
-            const approved = approvedPlanReviewSensitiveChanges(read, rel, statusRel);
-            if (approved === null) return false;
-            const approvedSet = new Set(normalizeSensitiveLines(approved));
-            return requiredLines.every((line) => approvedSet.has(line));
-          });
-        }
+        const reviewed = planReviewed(read, statusRel, decisionFiles, planText);
         const { comment, checkFirst, sensitiveChanges, sensitiveConfirmed } = extractPlanSummary(
           planText,
           {
diff --git a/.bkit/core/engine/commands/workflow/repo.test.ts b/.bkit/core/engine/commands/workflow/repo.test.ts
index 84aca6ef4..18009981f 100644
--- a/.bkit/core/engine/commands/workflow/repo.test.ts
+++ b/.bkit/core/engine/commands/workflow/repo.test.ts
@@ -92,6 +92,21 @@ describe("resolveBkitBinary", () => {
     vi.stubEnv("PATH", tmp("bkit-path-"));
     expect(resolveBkitBinary(root)).toBe(path.join(root, "node_modules", ".bin", "bkit"));
   });
+
+  it("returns an absolute path for a relative PATH entry", () => {
+    const root = tmp("bkit-root-");
+    const from = tmp("bkit-rel-");
+    fs.mkdirSync(path.join(from, "bin"));
+    fs.writeFileSync(path.join(from, "bin", "bkit"), "", { mode: 0o755 });
+    vi.stubEnv("PATH", "bin");
+    const before = process.cwd();
+    process.chdir(from);
+    try {
+      expect(resolveBkitBinary(root)).toBe(path.join(from, "bin", "bkit"));
+    } finally {
+      process.chdir(before);
+    }
+  });
 });
 
 describe("bkit repo info", () => {
diff --git a/.bkit/core/engine/commands/workflow/repo.ts b/.bkit/core/engine/commands/workflow/repo.ts
index 6bd433a95..5140f22ae 100644
--- a/.bkit/core/engine/commands/workflow/repo.ts
+++ b/.bkit/core/engine/commands/workflow/repo.ts
@@ -60,6 +60,11 @@ export function behindDev(cwd: string): { behindDev: number | null; divergedAgo:
   return { behindDev: Number(behind), divergedAgo: ago || null };
 }
 
+/** `value` with each `\`, `"`, `$` and backtick escaped, for use inside a double-quoted shell word. */
+export function escapeDoubleQuoted(value: string): string {
+  return value.replace(/[\\"$`]/g, "\\$&");
+}
+
 /**
  * The bkit binary every later block calls: the repo-pinned one first — it matches
  * the version this repo installed — else `bkit` on PATH (a checkout whose
@@ -71,7 +76,7 @@ export function resolveBkitBinary(root: string): string {
   if (fs.existsSync(pinned)) return pinned;
   for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
     if (dir === "") continue;
-    const candidate = path.join(dir, "bkit");
+    const candidate = path.resolve(dir, "bkit");
     try {
       fs.accessSync(candidate, fs.constants.X_OK);
       return candidate;
diff --git a/DETAILS.md b/DETAILS.md
index eb3693525..16631a314 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3186 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 557215eb4..dd130bd5d 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -42,7 +42,7 @@ import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
 import { approvedPlanReviewSensitiveChanges, bareName, checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, NETWORK_ALLOWLIST, OWNER_ONLY_PROTECTED_PATH, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, planReviewSensitiveChanges, planUntickedSensitiveChanges, questionHashField, readRunPlan, routeProblem, readContainedText, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
-import { resolveBkitBinary } from "./repo.js";
+import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
 import { nextChallengeState, resolveDecisionTarget, resumePoint, WORKFLOW_STEPS, recoveryTarget, } from "./step-table.js";
@@ -500,14 +500,15 @@ function whoMayAnswerParts(file) {
         }
     }
     const questions = lines;
-    const bkit = resolveBkitBinary(mainCheckoutRoot(dir) ?? top);
+    const bkit = escapeDoubleQuoted(resolveBkitBinary(mainCheckoutRoot(dir) ?? top));
+    const target = escapeDoubleQuoted(file);
     const commands = [
         "",
         "Manager command:",
-        `"${bkit}" decisions apply --by=manager --file="${file}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
+        `"${bkit}" decisions apply --by=manager --file="${target}" --answer=Q{n}={letter} --step={1-${LAST_DECISION_STEP}} --reason="{why}" --runner-up="{option}: {why it lost}" --overturns={none, or the decision key or link}`,
         `With step 1-${DECISION_STEP.facts}, answer one question and add --ruled-out={letter}={step} for every other option.`,
         "Owner command:",
-        `"${bkit}" decisions apply --by=owner --file="${file}" --answer=Q{n}={letter}`,
+        `"${bkit}" decisions apply --by=owner --file="${target}" --answer=Q{n}={letter}`,
     ];
     return { questions, commands };
 }
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 9ada9c090..285c58ed9 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -17,7 +17,7 @@ import { FID_PATTERNS } from "./fids.js";
 import { gitRaw, nulList } from "./ledgers.js";
 import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
-import { resolveBkitBinary } from "./repo.js";
+import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, issueClosed, stampMarker, trackerTarget, } from "./tracker.js";
@@ -318,7 +318,7 @@ function formatReviewCommand(bkit, target) {
     const quoted = SAFE_SHELL_PATH.test(target)
         ? `"${target}"`
         : `'${target.replace(/'/g, "'\\''")}'`;
-    return `"${bkit}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
+    return `"${escapeDoubleQuoted(bkit)}" decisions apply --by=owner --file=${quoted} --answer=Q1=A`;
 }
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
@@ -418,11 +418,32 @@ function activeRoots(root) {
     }
     return out;
 }
+/**
+ * Whether the owner has reviewed the plan `planText`: a `PLAN_REVIEW` file in `decisionFiles` has
+ * an owner `Accept`, and while `Breaking Changes confirmed` is unticked an approved pause covers
+ * every sensitive-file change the plan lists.
+ */
+function planReviewed(read, statusRel, decisionFiles, planText) {
+    if (!hasOwnerPlanReview(read, statusRel, decisionFiles))
+        return false;
+    const sensitive = extractSensitiveChanges(planText);
+    if (sensitive === "" || isBreakingChangesConfirmed(planText.split(/\r?\n/)))
+        return true;
+    const required = normalizeSensitiveLines(sensitive);
+    return decisionFiles.some((rel) => {
+        const approved = approvedPlanReviewSensitiveChanges(read, rel, statusRel);
+        if (approved === null)
+            return false;
+        const approvedSet = new Set(normalizeSensitiveLines(approved));
+        return required.every((line) => approvedSet.has(line));
+    });
+}
 /**
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
- * returning built plans that have a `From: plan` / `Question: PLAN_REVIEW` decision file without
- * a recorded owner `decision-answer` row. Deduplicates by `(month, fid)`, ignores hand-ticked
- * checkboxes and legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
+ * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
+ * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
+ * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
+ * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
  */
 export function pendingPlanReviews(root, extraRoots = []) {
     const roots = activeRoots(root);
@@ -436,8 +457,8 @@ export function pendingPlanReviews(root, extraRoots = []) {
     }
     const primary = roots[0];
     const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
-    const reviewedKeys = new Set();
-    const pendingByKey = new Map();
+    const accepts = new Map();
+    const waiting = [];
     for (const tree of roots) {
         const plansDir = path.join(tree, "docs", "plans");
         if (!fs.existsSync(plansDir))
@@ -521,37 +542,52 @@ export function pendingPlanReviews(root, extraRoots = []) {
                     continue;
                 const key = `${month}/${fid}`;
                 const statusRel = path.relative(tree, statusAbs);
-                const decisionRels = countedDecisions.map((f) => path.relative(tree, path.join(logDir, f)));
+                const relOf = (f) => path.relative(tree, path.join(logDir, f));
+                const decisionRels = planDecisions.map(relOf);
                 if (hasOwnerPlanReview(read, statusRel, decisionRels)) {
-                    reviewedKeys.add(key);
-                    pendingByKey.delete(key);
-                    continue;
+                    accepts.set(key, [...(accepts.get(key) ?? []), { read, statusRel, decisionRels }]);
                 }
-                if (reviewedKeys.has(key))
+                const latestRel = relOf(countedDecisions.at(-1));
+                if (hasOwnerPlanReview(read, statusRel, [latestRel]))
+                    continue;
+                const planRel = decisionHeader(read(latestRel) ?? "").Plan ?? "";
+                const planText = planRel === "" ? null : read(planRel);
+                if (planText !== null && planReviewed(read, statusRel, decisionRels, planText))
                     continue;
-                const latestRel = decisionRels.at(-1);
-                const existing = pendingByKey.get(key);
-                if (existing !== undefined) {
-                    const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
-                    const [nr, nd] = decisionSortKey(path.basename(latestRel));
-                    if (nr < er || (nr === er && nd <= ed))
-                        continue;
-                }
                 const isWorktree = tree !== primary;
                 const commandTarget = isWorktree ? path.join(tree, latestRel) : latestRel;
                 if (hasControlChar(commandTarget))
                     continue;
-                pendingByKey.set(key, {
-                    month,
-                    fid,
-                    statusFile: statusRel,
-                    decisionFile: latestRel,
-                    worktree: isWorktree ? tree : null,
-                    command: formatReviewCommand(bkit, commandTarget),
+                waiting.push({
+                    key,
+                    planText,
+                    entry: {
+                        month,
+                        fid,
+                        statusFile: statusRel,
+                        decisionFile: latestRel,
+                        worktree: isWorktree ? tree : null,
+                        command: formatReviewCommand(bkit, commandTarget),
+                    },
                 });
             }
         }
     }
+    const pendingByKey = new Map();
+    for (const { key, planText, entry } of waiting) {
+        const covered = planText !== null &&
+            (accepts.get(key) ?? []).some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText));
+        if (covered)
+            continue;
+        const existing = pendingByKey.get(key);
+        if (existing !== undefined) {
+            const [er, ed] = decisionSortKey(path.basename(existing.decisionFile));
+            const [nr, nd] = decisionSortKey(path.basename(entry.decisionFile));
+            if (nr < er || (nr === er && nd <= ed))
+                continue;
+        }
+        pendingByKey.set(key, entry);
+    }
     return [...pendingByKey.values()].sort((a, b) => a.month !== b.month ? a.month.localeCompare(b.month) : a.fid.localeCompare(b.fid));
 }
 const ARTIFACT_FLAG = {
@@ -995,19 +1031,7 @@ export const plansCommand = {
                 }
                 const read = (rel) => readContainedText(checkoutRoot, rel);
                 const decisionFiles = [...decisionSet];
-                const planSensitive = extractSensitiveChanges(planText);
-                const planSensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
-                let reviewed = hasOwnerPlanReview(read, statusRel, decisionFiles);
-                if (reviewed && planSensitive !== "" && !planSensitiveConfirmed) {
-                    const requiredLines = normalizeSensitiveLines(planSensitive);
-                    reviewed = decisionFiles.some((rel) => {
-                        const approved = approvedPlanReviewSensitiveChanges(read, rel, statusRel);
-                        if (approved === null)
-                            return false;
-                        const approvedSet = new Set(normalizeSensitiveLines(approved));
-                        return requiredLines.every((line) => approvedSet.has(line));
-                    });
-                }
+                const reviewed = planReviewed(read, statusRel, decisionFiles, planText);
                 const { comment, checkFirst, sensitiveChanges, sensitiveConfirmed } = extractPlanSummary(planText, {
                     decisionFile: decisionFlag,
                     reviewed,
diff --git a/dist/commands/workflow/repo.js b/dist/commands/workflow/repo.js
index f40548106..0f05f855b 100644
--- a/dist/commands/workflow/repo.js
+++ b/dist/commands/workflow/repo.js
@@ -48,6 +48,10 @@ export function behindDev(cwd) {
     const ago = mb ? git(cwd, ["show", "-s", "--format=%ar", mb]) : null;
     return { behindDev: Number(behind), divergedAgo: ago || null };
 }
+/** `value` with each `\`, `"`, `$` and backtick escaped, for use inside a double-quoted shell word. */
+export function escapeDoubleQuoted(value) {
+    return value.replace(/[\\"$`]/g, "\\$&");
+}
 /**
  * The bkit binary every later block calls: the repo-pinned one first — it matches
  * the version this repo installed — else `bkit` on PATH (a checkout whose
@@ -61,7 +65,7 @@ export function resolveBkitBinary(root) {
     for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
         if (dir === "")
             continue;
-        const candidate = path.join(dir, "bkit");
+        const candidate = path.resolve(dir, "bkit");
         try {
             fs.accessSync(candidate, fs.constants.X_OK);
             return candidate;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 5c51e8658..dbf10efbe 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3186 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3188 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -309,9 +309,9 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>55 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_repo["repo<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
@@ -495,6 +495,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_plans -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_status -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_commands_workflow_open_decision
@@ -523,7 +524,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_tracker
-  n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -570,6 +570,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_local_dev -->|9| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_loops -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_open_decision -->|9| n_bkit_core_engine_commands_workflow_review_findings
+  n_bkit_core_engine_commands_workflow_plans -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
@@ -679,7 +680,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_loops -->|6| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_compaction_advice
@@ -1058,7 +1058,7 @@ flowchart LR
   linkStyle 225 stroke:#59636eb3,stroke-width:3px
   linkStyle 226 stroke:#59636eb3,stroke-width:3px
   linkStyle 227 stroke:#59636eb3,stroke-width:3px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
   linkStyle 229 stroke:#59636e80,stroke-width:2px
   linkStyle 230 stroke:#59636e80,stroke-width:2px
   linkStyle 231 stroke:#59636e80,stroke-width:2px
