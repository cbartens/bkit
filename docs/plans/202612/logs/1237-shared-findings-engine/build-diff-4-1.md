diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 7a73101f7..6e9229713 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -6,6 +6,7 @@ import * as path from "node:path";
 
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
+import type { StatusRow } from "../../ledgers/status";
 import { runCommand } from "../lib";
 import {
   acceptedLocations,
@@ -15,6 +16,7 @@ import {
   findingGoal,
   mergeFindings,
   parseFindings,
+  resolveAcceptedFindings,
 } from "./challenge";
 import type { Finding } from "./challenge";
 import { derivedTestMatrix, parsePlanBlocks } from "./plan-blocks";
@@ -49,6 +51,10 @@ const preMarkerRun = () =>
     `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" })}\n`,
   );
 const read = (rel: string) => fs.readFileSync(path.join(cwd, rel), "utf-8");
+const readIf = (rel: string): string | null => {
+  const abs = path.join(cwd, rel);
+  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
+};
 
 const planTask = (n: number) =>
   [
@@ -2652,4 +2658,145 @@ describe("bkit challenge merge — shared findings integration", () => {
     expect(typeof vf[1].id).toBe("string");
     expect(typeof vf[1].key).toBe("string");
   });
+
+  it("resolveAcceptedFindings ignores sibling ids in question prose and preserves legacy accepts containing alphanumeric dash tokens", () => {
+    const key1 = "src/a.ts:10|HIGH|Accepted primary bug";
+    const key2 = "src/a.ts:20|HIGH|Unaccepted sibling bug";
+    const keyR2 = "src/r2.ts:40|HIGH|Later round bug";
+    const decisionRel = `${LOG}/build-decision-1-1.md`;
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:01:00Z",
+        round: 1,
+        attempt: 1,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:10",
+            title: "Accepted primary bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/a.ts:20",
+            title: "Unaccepted sibling bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        file: decisionRel,
+        pause: "CHALLENGE",
+        items: 3,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        file: decisionRel,
+        q: 1,
+        answer: "A",
+        by: "owner",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:03:01Z",
+        file: decisionRel,
+        q: 2,
+        answer: "A",
+        by: "owner",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:03:02Z",
+        file: decisionRel,
+        q: 3,
+        answer: "A",
+        by: "owner",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-10-01T00:10:00Z",
+        round: 2,
+        attempt: 2,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C2-1",
+            key: keyR2,
+            severity: "HIGH",
+            location: "src/r2.ts:40",
+            title: "Later round bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ];
+    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+    write(
+      decisionRel,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-10-01T00:00:00Z",
+        "Attempt: 1",
+        "",
+        "**Q1 — Task 3 C1-1 [src/a.ts:10]:** Related to sibling C1-2 in src/a.ts:20.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q2 — Legacy finding [src/legacy.ts:30]:** Mentions token V1-2 in prose.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+        "**Q3 — Task 4 C2-1 [src/r2.ts:40]:** Unknown in attempt 1 snapshot.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+
+    const accepted = resolveAcceptedFindings({
+      decisionFiles: [decisionRel],
+      read: readIf,
+      cwd,
+      rows,
+      workflow: "build",
+    });
+
+    expect(accepted.keys.has(key1)).toBe(true);
+    expect(accepted.keys.has(key2)).toBe(false);
+    expect(accepted.keys.has(keyR2)).toBe(false);
+    expect(accepted.locations.has("src/legacy.ts:30")).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 58828792f..5a16e8bcd 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -131,7 +131,7 @@ export interface AcceptedFindings {
   locations: Set<string>;
 }
 
-const FINDING_ID_RE = /\b([A-Z]\d+-\d+)\b/g;
+const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
 
 /**
  * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
@@ -209,10 +209,11 @@ export function resolveAcceptedFindings(opts: {
     const items = decisionItems(opts.read, file);
     for (const item of items) {
       if (!/^Accept\b/.test(item.decision ?? "")) continue;
-      const ids = [...item.text.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
+      const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
       if (ids.length > 0) {
+        const lookup = attemptMap ?? byId;
         for (const id of ids) {
-          const key = attemptMap?.get(id) ?? byId.get(id);
+          const key = lookup.get(id);
           if (key !== undefined) keys.add(key);
         }
       } else {
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index 4e8718998..0815ac2f3 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -16,6 +16,7 @@ import {
   findingKey,
   matchRoundFindings,
   mergeFindings,
+  normalizeEvidenceFile,
   orderReportPaths,
   parseFindings,
   reviewVerdict,
@@ -1020,4 +1021,18 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
     expect(derived.checksUsed).toBe(1);
     expect(warnings).toHaveLength(0);
   });
+
+  it("normalizeEvidenceFile returns empty string for blank or dot inputs and strips line-range suffixes", () => {
+    expect(normalizeEvidenceFile("")).toBe("");
+    expect(normalizeEvidenceFile("   ")).toBe("");
+    expect(normalizeEvidenceFile("``")).toBe("");
+    expect(normalizeEvidenceFile("`.`")).toBe("");
+    expect(normalizeEvidenceFile(".")).toBe("");
+    expect(normalizeEvidenceFile("./")).toBe("");
+    expect(normalizeEvidenceFile("/repo/root", "/repo/root")).toBe("");
+    expect(normalizeEvidenceFile("src/a.ts:10-20")).toBe("src/a.ts");
+    expect(normalizeEvidenceFile("`./src/a.ts:10-20`")).toBe("src/a.ts");
+    expect(normalizeEvidenceFile("src/a.ts:10:5")).toBe("src/a.ts");
+    expect(normalizeEvidenceFile("/repo/root/src/a.ts:10-20", "/repo/root")).toBe("src/a.ts");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index abb729cc6..ade3afc44 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -115,15 +115,19 @@ export const severityPairKey = (location: string, title: string): string =>
 /** File path portion of a `path:line` location. */
 export const fileOfLocation = (location: string): string => location.replace(/:\d+$/, "");
 
-/** Normalise a repo-relative file path (stripping `:line`, `./`, and backslashes). */
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes). */
 export function normalizeEvidenceFile(raw: string, cwd?: string): string {
   let p = raw
     .trim()
-    .replace(/^`|`$/g, "")
-    .replace(/:\d+(?::\d+)?$/, "")
+    .replace(/^`+|`+$/g, "")
+    .trim()
+    .replace(/:\d+(?:-\d+|:\d+)?$/, "")
     .replace(/\\/g, "/");
+  if (p === "") return "";
   if (cwd && path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
-  return path.posix.normalize(p).replace(/^\.\//, "");
+  if (p === "") return "";
+  const norm = path.posix.normalize(p).replace(/^\.\//, "");
+  return norm === "." || norm === "" ? "" : norm;
 }
 
 /** Extract `**Field:** value` pairs from a single line using the given field regex. */
diff --git a/.bkit/core/engine/commands/workflow/review.integration.test.ts b/.bkit/core/engine/commands/workflow/review.integration.test.ts
index 0ec80cc65..b14013b9a 100644
--- a/.bkit/core/engine/commands/workflow/review.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.integration.test.ts
@@ -71,6 +71,7 @@ beforeEach(() => {
   write("src/b.ts", "export const b = 2;\n");
   git("add", ".");
   git("commit", "-q", "-m", "base on dev");
+  git("update-ref", "refs/remotes/origin/dev", "dev");
   git("checkout", "-q", "-b", "feat/1237-review-int");
 });
 
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index 31d5a430e..fe9a99b46 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -643,4 +643,246 @@ describe("bkit review unit", () => {
     expect(res.json?.unsettledHigh).toEqual([]);
     expect(res.json?.widened).toEqual([]);
   });
+
+  it("review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Unsettled round-1 high bug");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Unsettled round-1 high bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "could not reproduce in round 1",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha,
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:15:00Z",
+        round: 2,
+        attempt: 2,
+        parentSha: sha,
+        verdict: "PASS",
+        challengeFindings: [],
+      },
+    ]);
+
+    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
+    expect(res.code, res.err).toBe(0);
+    expect(res.json?.round).toBe(2);
+
+    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
+    expect(openFindings).toHaveLength(1);
+    expect(openFindings[0]).toMatchObject({
+      id: "C1-1",
+      key: key1,
+      unsettled: true,
+    });
+
+    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
+    expect(unsettledHigh).toHaveLength(1);
+    expect(unsettledHigh[0]).toMatchObject({
+      id: "C1-1",
+      key: key1,
+      severity: "HIGH",
+      location: "src/a.ts:1",
+      title: "Unsettled round-1 high bug",
+    });
+    const checks = unsettledHigh[0]?.checks as Array<Record<string, unknown>>;
+    expect(checks).toHaveLength(1);
+    expect(checks[0]).toMatchObject({
+      result: "unsettled",
+      basis: "ran",
+      why: "could not reproduce in round 1",
+    });
+  });
+
+  it("review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const keyConfirmed = findingKey("src/a.ts:1", "HIGH", "Confirmed high bug");
+    const keyUnsettled = findingKey("src/a.ts:2", "HIGH", "Unsettled high bug");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: keyConfirmed,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Confirmed high bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: keyUnsettled,
+            severity: "HIGH",
+            location: "src/a.ts:2",
+            title: "Unsettled high bug",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: keyConfirmed,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced before fix",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha,
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:07:00Z",
+        id: "C1-2",
+        key: keyUnsettled,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "could not reproduce before fix",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    fs.writeFileSync(path.join(dir, "src/a.ts"), "export const a = 42;\n");
+    spawnSync("git", ["add", "src/a.ts"], { cwd: dir, env, encoding: "utf-8" });
+    spawnSync("git", ["commit", "-q", "-m", "fix confirmed bug"], {
+      cwd: dir,
+      env,
+      encoding: "utf-8",
+    });
+
+    const res = await runReview(["open", "--step=build-challenge", `--file=${statusFile}`], dir);
+    expect(res.code, res.err).toBe(0);
+
+    const openFindings = res.json?.findings as Array<Record<string, unknown>>;
+    const confirmedFinding = openFindings.find((f) => f.id === "C1-1");
+    expect(confirmedFinding).toMatchObject({
+      id: "C1-1",
+      status: "confirmed",
+      unsettled: false,
+    });
+
+    const unsettledHigh = res.json?.unsettledHigh as Array<Record<string, unknown>>;
+    expect(unsettledHigh.map((f) => f.id)).toEqual(["C1-2"]);
+    const unsettledChecks = unsettledHigh[0]?.checks as Array<Record<string, unknown>>;
+    expect(unsettledChecks).toHaveLength(1);
+    expect(unsettledChecks[0]).toMatchObject({
+      result: "unsettled",
+      basis: "ran",
+      why: "could not reproduce before fix",
+    });
+  });
+
+  it("review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 high bug");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: "000000000000000000000000000000000000dead",
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Round-1 high bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-missing-base.md";
+    const res = await runReview(
+      [
+        "open",
+        "--step=build-challenge",
+        `--file=${statusFile}`,
+        "--round=2",
+        `--artifact=${artifactRel}`,
+      ],
+      dir,
+    );
+
+    expect(res.code).not.toBe(0);
+    expect(res.err).toContain("[bkit-review]");
+    expect(fs.existsSync(path.join(dir, artifactRel))).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 2860d5832..d58f244b3 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -40,6 +40,8 @@ export const EXIT_CONFLICT = 24;
 export const EXIT_BUDGET_SPENT = 25;
 /** Exit code: invalid check flag value or missing evidence for rejection. */
 export const EXIT_INVALID_CHECK = 26;
+/** Exit code: round-2 scope diff could not be resolved or written. */
+export const EXIT_DIFF_FAILED = 27;
 
 const CHECK_RESULTS: readonly CheckResult[] = ["confirmed", "rejected", "unsettled"];
 const CHECK_BASES: readonly CheckBasis[] = ["ran", "read"];
@@ -89,6 +91,46 @@ function latestStepSnapshot(
   return { row: matching, findings, round: rowRound };
 }
 
+function foldedStepSnapshot(
+  active: readonly StatusRow[],
+  step: string,
+  requestedRound?: number,
+): { row?: StatusRow; findings: SnapshotFinding[]; round: number } {
+  const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+  const latest =
+    requestedRound !== undefined
+      ? (stepRows.filter((r) => r.round === requestedRound).at(-1) ?? stepRows.at(-1))
+      : stepRows.at(-1);
+  if (!latest) return { findings: [], round: requestedRound ?? 1 };
+  const targetRound = requestedRound ?? (typeof latest.round === "number" ? latest.round : 1);
+  const folded: SnapshotFinding[] = [];
+  const idxByKey = new Map<string, number>();
+  const idxById = new Map<string, number>();
+  for (const r of stepRows) {
+    const rowRound = typeof r.round === "number" ? r.round : 1;
+    if (rowRound > targetRound) continue;
+    const raw = r.challengeFindings ?? r.reviewFindings;
+    const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
+    for (const f of findings) {
+      const existingIdx = idxByKey.get(f.key) ?? idxById.get(f.id);
+      if (existingIdx !== undefined) {
+        const prev = folded[existingIdx]!;
+        if (prev.key !== f.key) idxByKey.delete(prev.key);
+        if (prev.id !== f.id) idxById.delete(prev.id);
+        folded[existingIdx] = f;
+        idxByKey.set(f.key, existingIdx);
+        idxById.set(f.id, existingIdx);
+      } else {
+        const idx = folded.length;
+        folded.push(f);
+        idxByKey.set(f.key, idx);
+        idxById.set(f.id, idx);
+      }
+    }
+  }
+  return { row: latest, findings: folded, round: targetRound };
+}
+
 function headSha(cwd: string): string {
   const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" });
   return res.status === 0 ? res.stdout.trim() : "";
@@ -241,6 +283,7 @@ export const reviewCommand: CommandSpec = {
       },
       exitCodes: {
         [EXIT_NO_STATUS]: "status.jsonl does not exist",
+        [EXIT_DIFF_FAILED]: "round-2 scope diff could not be resolved or written",
       },
       run: (ctx) => {
         const step = String(ctx.flags.step);
@@ -275,7 +318,7 @@ export const reviewCommand: CommandSpec = {
           ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined,
         );
         const active = activeRunRows(rows, workflow);
-        const snap = latestStepSnapshot(active, step, requestedRound);
+        const snap = foldedStepSnapshot(active, step, requestedRound);
         const targetRound = requestedRound ?? snap.round;
 
         let planTasks: PlanTaskBlock[] = [];
@@ -307,20 +350,24 @@ export const reviewCommand: CommandSpec = {
         const logWarn = (m: string) => ctx.log(stripReviewPrefix(m));
         const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
         const currentRoundChecks = checks.filter((c) => c.round === targetRound);
-        const currentStale = checkStaleEvidence(currentRoundChecks, ctx.cwd, logWarn);
+        const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+        const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
         const freshCurrentIds = new Set<string>();
         const freshCurrentKeys = new Set<string>();
         for (const c of currentRoundChecks) {
-          if (!currentStale.staleIds.has(c.id)) {
+          if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
             freshCurrentIds.add(c.id);
             freshCurrentKeys.add(c.key);
           }
         }
-        const unsupersededPriorChecks = checks.filter(
+        const unsupersededPriorRejectedChecks = checks.filter(
           (c) =>
-            c.round < targetRound && !freshCurrentIds.has(c.id) && !freshCurrentKeys.has(c.key),
+            c.round < targetRound &&
+            c.result === "rejected" &&
+            !freshCurrentIds.has(c.id) &&
+            !freshCurrentKeys.has(c.key),
         );
-        const priorStale = checkStaleEvidence(unsupersededPriorChecks, ctx.cwd, logWarn);
+        const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
         const stale = {
           staleIds: new Set<string>([...currentStale.staleIds, ...priorStale.staleIds]),
           staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
@@ -363,7 +410,6 @@ export const reviewCommand: CommandSpec = {
         if (ctx.flags.artifact !== undefined) {
           const artifactArg = String(ctx.flags.artifact);
           const artifactAbs = path.resolve(ctx.cwd, artifactArg);
-          fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
           if (targetRound >= 2) {
             const r1Row =
               active
@@ -375,7 +421,7 @@ export const reviewCommand: CommandSpec = {
                 : typeof r1Row?.commit === "string"
                   ? r1Row.commit
                   : "";
-            let range: string | null = null;
+            let range: string;
             if (commitResolves(ctx.cwd, baseSha)) {
               range = `${baseSha}..HEAD`;
             } else {
@@ -384,28 +430,38 @@ export const reviewCommand: CommandSpec = {
                 `round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`,
               );
               try {
-                range = defaultRange(ctx.cwd).range;
-              } catch {
-                range = null;
+                const fallback = defaultRange(ctx.cwd);
+                if (!commitResolves(ctx.cwd, fallback.base)) {
+                  throw new Error(`fallback base "${fallback.base}" does not resolve`);
+                }
+                range = fallback.range;
+              } catch (err) {
+                const detail = err instanceof Error ? err.message : String(err);
+                throw new CommandError(
+                  EXIT_DIFF_FAILED,
+                  `round-${targetRound} scope diff failed: base commit "${baseSha || "missing"}" unresolved and fallback whole-run diff failed (${detail})`,
+                );
               }
             }
-            if (range !== null) {
-              const written = tryWriteDiffArtifact(
-                ctx.cwd,
-                artifactAbs,
-                artifactArg,
-                range,
-                undefined,
-                { rawDir: rawDirFor(ctx.cwd, fid) },
+            fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+            const written = tryWriteDiffArtifact(
+              ctx.cwd,
+              artifactAbs,
+              artifactArg,
+              range,
+              undefined,
+              { rawDir: rawDirFor(ctx.cwd, fid) },
+            );
+            if (!written.ok) {
+              if (fs.existsSync(artifactAbs)) fs.rmSync(artifactAbs, { force: true });
+              throw new CommandError(
+                EXIT_DIFF_FAILED,
+                `round-${targetRound} scope diff failed for ${artifactArg}: ${written.error}`,
               );
-              if (written.ok) {
-                if (log !== undefined) appendRecord(log, written.result.record);
-                if (fs.existsSync(artifactAbs)) {
-                  diffText = fs.readFileSync(artifactAbs, "utf-8");
-                }
-              } else {
-                ctx.log(`${artifactArg}: ${written.error}`);
-              }
+            }
+            if (log !== undefined) appendRecord(log, written.result.record);
+            if (fs.existsSync(artifactAbs)) {
+              diffText = fs.readFileSync(artifactAbs, "utf-8");
             }
             for (const file of stale.staleFiles) {
               const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
@@ -415,6 +471,8 @@ export const reviewCommand: CommandSpec = {
               });
               widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
             }
+          } else {
+            fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
           }
           fs.writeFileSync(
             artifactAbs,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index c7568d998..dc459e6ef 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -134,3 +134,4 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797302248907,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":22,"lastConfirmed":1797302248907}
+{"schema":3,"ts":1797332516112,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797332516112}
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 9eebf6bea..4c12ca391 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -61,7 +61,7 @@ export function challengeGate(stat, limit = CHALLENGE_SMALL) {
         };
 }
 const rank = (s) => SEVERITY_ORDER.indexOf(s);
-const FINDING_ID_RE = /\b([A-Z]\d+-\d+)\b/g;
+const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
 /**
  * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
  * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
@@ -131,10 +131,11 @@ export function resolveAcceptedFindings(opts) {
         for (const item of items) {
             if (!/^Accept\b/.test(item.decision ?? ""))
                 continue;
-            const ids = [...item.text.matchAll(FINDING_ID_RE)].map((x) => x[1]);
+            const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]);
             if (ids.length > 0) {
+                const lookup = attemptMap ?? byId;
                 for (const id of ids) {
-                    const key = attemptMap?.get(id) ?? byId.get(id);
+                    const key = lookup.get(id);
                     if (key !== undefined)
                         keys.add(key);
                 }
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index 3dacbf042..dd1adbfce 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -19,16 +19,22 @@ export const findingKey = (location, severity, title) => `${location}|${severity
 export const severityPairKey = (location, title) => `${location}|${normalizedTitle(title)}`;
 /** File path portion of a `path:line` location. */
 export const fileOfLocation = (location) => location.replace(/:\d+$/, "");
-/** Normalise a repo-relative file path (stripping `:line`, `./`, and backslashes). */
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes). */
 export function normalizeEvidenceFile(raw, cwd) {
     let p = raw
         .trim()
-        .replace(/^`|`$/g, "")
-        .replace(/:\d+(?::\d+)?$/, "")
+        .replace(/^`+|`+$/g, "")
+        .trim()
+        .replace(/:\d+(?:-\d+|:\d+)?$/, "")
         .replace(/\\/g, "/");
+    if (p === "")
+        return "";
     if (cwd && path.isAbsolute(p))
         p = path.relative(cwd, p).split(path.sep).join("/");
-    return path.posix.normalize(p).replace(/^\.\//, "");
+    if (p === "")
+        return "";
+    const norm = path.posix.normalize(p).replace(/^\.\//, "");
+    return norm === "." || norm === "" ? "" : norm;
 }
 /** Extract `**Field:** value` pairs from a single line using the given field regex. */
 function extractInlineFields(line, pattern) {
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 3c257e82a..494b736b3 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -25,6 +25,8 @@ export const EXIT_CONFLICT = 24;
 export const EXIT_BUDGET_SPENT = 25;
 /** Exit code: invalid check flag value or missing evidence for rejection. */
 export const EXIT_INVALID_CHECK = 26;
+/** Exit code: round-2 scope diff could not be resolved or written. */
+export const EXIT_DIFF_FAILED = 27;
 const CHECK_RESULTS = ["confirmed", "rejected", "unsettled"];
 const CHECK_BASES = ["ran", "read"];
 const MAX_CHECK_TEXT = 500;
@@ -71,6 +73,45 @@ function latestStepSnapshot(active, step, round) {
     const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
     return { row: matching, findings, round: rowRound };
 }
+function foldedStepSnapshot(active, step, requestedRound) {
+    const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
+    const latest = requestedRound !== undefined
+        ? (stepRows.filter((r) => r.round === requestedRound).at(-1) ?? stepRows.at(-1))
+        : stepRows.at(-1);
+    if (!latest)
+        return { findings: [], round: requestedRound ?? 1 };
+    const targetRound = requestedRound ?? (typeof latest.round === "number" ? latest.round : 1);
+    const folded = [];
+    const idxByKey = new Map();
+    const idxById = new Map();
+    for (const r of stepRows) {
+        const rowRound = typeof r.round === "number" ? r.round : 1;
+        if (rowRound > targetRound)
+            continue;
+        const raw = r.challengeFindings ?? r.reviewFindings;
+        const findings = snapshotFindings(raw, { prefix: stepPrefix(step), round: rowRound }) ?? [];
+        for (const f of findings) {
+            const existingIdx = idxByKey.get(f.key) ?? idxById.get(f.id);
+            if (existingIdx !== undefined) {
+                const prev = folded[existingIdx];
+                if (prev.key !== f.key)
+                    idxByKey.delete(prev.key);
+                if (prev.id !== f.id)
+                    idxById.delete(prev.id);
+                folded[existingIdx] = f;
+                idxByKey.set(f.key, existingIdx);
+                idxById.set(f.id, existingIdx);
+            }
+            else {
+                const idx = folded.length;
+                folded.push(f);
+                idxByKey.set(f.key, idx);
+                idxById.set(f.id, idx);
+            }
+        }
+    }
+    return { row: latest, findings: folded, round: targetRound };
+}
 function headSha(cwd) {
     const res = spawnSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf-8" });
     return res.status === 0 ? res.stdout.trim() : "";
@@ -204,6 +245,7 @@ export const reviewCommand = {
             },
             exitCodes: {
                 [EXIT_NO_STATUS]: "status.jsonl does not exist",
+                [EXIT_DIFF_FAILED]: "round-2 scope diff could not be resolved or written",
             },
             run: (ctx) => {
                 const step = String(ctx.flags.step);
@@ -230,7 +272,7 @@ export const reviewCommand = {
                 const rows = readStatusRows(filePath);
                 const workflow = inferWorkflow(step, rows, ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined);
                 const active = activeRunRows(rows, workflow);
-                const snap = latestStepSnapshot(active, step, requestedRound);
+                const snap = foldedStepSnapshot(active, step, requestedRound);
                 const targetRound = requestedRound ?? snap.round;
                 let planTasks = [];
                 if (ctx.flags.plan !== undefined) {
@@ -259,17 +301,21 @@ export const reviewCommand = {
                 const logWarn = (m) => ctx.log(stripReviewPrefix(m));
                 const checks = activeCheckRows(rows, workflow, step).filter((c) => c.round <= targetRound);
                 const currentRoundChecks = checks.filter((c) => c.round === targetRound);
-                const currentStale = checkStaleEvidence(currentRoundChecks, ctx.cwd, logWarn);
+                const currentRejectedChecks = currentRoundChecks.filter((c) => c.result === "rejected");
+                const currentStale = checkStaleEvidence(currentRejectedChecks, ctx.cwd, logWarn);
                 const freshCurrentIds = new Set();
                 const freshCurrentKeys = new Set();
                 for (const c of currentRoundChecks) {
-                    if (!currentStale.staleIds.has(c.id)) {
+                    if (c.result !== "rejected" || !currentStale.staleIds.has(c.id)) {
                         freshCurrentIds.add(c.id);
                         freshCurrentKeys.add(c.key);
                     }
                 }
-                const unsupersededPriorChecks = checks.filter((c) => c.round < targetRound && !freshCurrentIds.has(c.id) && !freshCurrentKeys.has(c.key));
-                const priorStale = checkStaleEvidence(unsupersededPriorChecks, ctx.cwd, logWarn);
+                const unsupersededPriorRejectedChecks = checks.filter((c) => c.round < targetRound &&
+                    c.result === "rejected" &&
+                    !freshCurrentIds.has(c.id) &&
+                    !freshCurrentKeys.has(c.key));
+                const priorStale = checkStaleEvidence(unsupersededPriorRejectedChecks, ctx.cwd, logWarn);
                 const stale = {
                     staleIds: new Set([...currentStale.staleIds, ...priorStale.staleIds]),
                     staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
@@ -307,7 +353,6 @@ export const reviewCommand = {
                 if (ctx.flags.artifact !== undefined) {
                     const artifactArg = String(ctx.flags.artifact);
                     const artifactAbs = path.resolve(ctx.cwd, artifactArg);
-                    fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
                     if (targetRound >= 2) {
                         const r1Row = active
                             .filter((r) => r.type === "step-done" && r.step === step && r.round === 1)
@@ -317,7 +362,7 @@ export const reviewCommand = {
                             : typeof r1Row?.commit === "string"
                                 ? r1Row.commit
                                 : "";
-                        let range = null;
+                        let range;
                         if (commitResolves(ctx.cwd, baseSha)) {
                             range = `${baseSha}..HEAD`;
                         }
@@ -325,25 +370,29 @@ export const reviewCommand = {
                             fallbackWholeDiff = true;
                             ctx.log(`round-${targetRound} base commit "${baseSha || "missing"}" unresolved; falling back to whole-run diff`);
                             try {
-                                range = defaultRange(ctx.cwd).range;
-                            }
-                            catch {
-                                range = null;
-                            }
-                        }
-                        if (range !== null) {
-                            const written = tryWriteDiffArtifact(ctx.cwd, artifactAbs, artifactArg, range, undefined, { rawDir: rawDirFor(ctx.cwd, fid) });
-                            if (written.ok) {
-                                if (log !== undefined)
-                                    appendRecord(log, written.result.record);
-                                if (fs.existsSync(artifactAbs)) {
-                                    diffText = fs.readFileSync(artifactAbs, "utf-8");
+                                const fallback = defaultRange(ctx.cwd);
+                                if (!commitResolves(ctx.cwd, fallback.base)) {
+                                    throw new Error(`fallback base "${fallback.base}" does not resolve`);
                                 }
+                                range = fallback.range;
                             }
-                            else {
-                                ctx.log(`${artifactArg}: ${written.error}`);
+                            catch (err) {
+                                const detail = err instanceof Error ? err.message : String(err);
+                                throw new CommandError(EXIT_DIFF_FAILED, `round-${targetRound} scope diff failed: base commit "${baseSha || "missing"}" unresolved and fallback whole-run diff failed (${detail})`);
                             }
                         }
+                        fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+                        const written = tryWriteDiffArtifact(ctx.cwd, artifactAbs, artifactArg, range, undefined, { rawDir: rawDirFor(ctx.cwd, fid) });
+                        if (!written.ok) {
+                            if (fs.existsSync(artifactAbs))
+                                fs.rmSync(artifactAbs, { force: true });
+                            throw new CommandError(EXIT_DIFF_FAILED, `round-${targetRound} scope diff failed for ${artifactArg}: ${written.error}`);
+                        }
+                        if (log !== undefined)
+                            appendRecord(log, written.result.record);
+                        if (fs.existsSync(artifactAbs)) {
+                            diffText = fs.readFileSync(artifactAbs, "utf-8");
+                        }
                         for (const file of stale.staleFiles) {
                             const ref = commitResolves(ctx.cwd, baseSha) ? baseSha : "HEAD";
                             const res = spawnSync("git", ["diff", ref, "--", file], {
@@ -353,6 +402,9 @@ export const reviewCommand = {
                             widenedDiffs.push({ file, diff: res.status === 0 ? res.stdout : "" });
                         }
                     }
+                    else {
+                        fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
+                    }
                     fs.writeFileSync(artifactAbs, renderOpenArtifact({
                         step,
                         round: targetRound,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index e7686ed2e..c073935e7 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -741,3 +741,4 @@
 {"schema":3,"ts":1797260962739,"firstTs":1794960537165,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-text-ceiling-mjs-47","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-text-ceiling.mjs",".bkit/core/engine/audits/repo/agent-text-ceiling.test.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A PR grows a workflow above its ceiling, and the CI unit job (a `fetch-depth: 1` checkout) prints `Files that grew most:` with no file under it, because `git log -1 -- {record}` in a shallow clone returns the shallow boundary commit, so every file's delta against it is 0","description":"LOW build challenge finding at scripts/gate/bkit-text-ceiling.mjs:47: A PR grows a workflow above its ceiling, and the CI unit job (a `fetch-depth: 1` checkout) prints `Files that grew most:` with no file under it, because `git log -1 -- {record}` in a shallow clone returns the shallow boundary commit, so every file's delta against it is 0. Done when: `grownFiles` treats a record commit that is a shallow boundary (the clone is shallow and the commit is listed in its `shallow` file) as no commit and falls back to the five largest files, so an above-ceiling `check` in a shallow clone names files under `Files that grew most:`; the existing `names only the files that grew since the record's last commit` test still passes","source":"scripts/gate/bkit-text-ceiling.mjs:47","status":"CLOSED","remediation":"Fixed in #1044: grownFiles in scripts/gate/bkit-text-ceiling.mjs treats a record commit listed in git rev-parse --git-path shallow in a shallow clone as no commit and falls back to the five largest files; covered by shallow-clone test in agent-text-ceiling.test.ts."}
 {"schema":3,"ts":1797260962740,"firstTs":1794960537166,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-72","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:72: An agent step deletes an unused prompt file and updates `.bkit/prompts.md`; `bkit tests changed` passes only files that still exist, so `bkit-gate-changed.mjs` never sees the deleted path, skips the ceiling test and goes green, and the below-ceiling failure first shows at a later gate that runs the whole unit tier. Done when: a `bkit:gate:changed` run whose arguments name no file under `.bkit/core/workflows/` or `.bkit/core/prompts/`, in a checkout where a tracked file there (or `scripts/gate/bkit-text-ceiling.json`) is deleted against `HEAD`, runs `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` in its `named` stage; the `Changed files` bullet of `docs/testing.md` says a deleted text file also runs it","source":"scripts/gate/bkit-gate-changed.mjs:72","status":"CLOSED","remediation":"Fixed in #1044: planChanged in scripts/gate/bkit-gate-changed.mjs detects deleted tracked workflow, prompt and ceiling-record files against HEAD and runs the text ceiling test; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
 {"schema":3,"ts":1797260962741,"firstTs":1794960537167,"updates":2,"kind":"deferral","key":"1028-gate-fails-workflow-challenge-low-scripts-gate-bkit-gate-changed-mjs-81","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:close-1044-deferrals"},"references":["1028-gate-fails-workflow","1044","scripts/gate/bkit-gate-changed.mjs","scripts/gate/bkit-gate-changed.test.mjs","docs/testing.md"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:81: The ceiling test file is renamed or moved and `CEILING_TEST` keeps the old path; the `named` stage hands it to `vitest run --passWithNoTests`, which prints `No test files found, exiting with code 0`, so every workflow or prompt change passes the changed-file gate with no ceiling check. Done when: when a changed path touches the ceiling and `CEILING_TEST` does not exist under the root, the `named` stage fails with one `[bkit:gate:changed]` line naming the missing ceiling test and the gate exits 1, the same fail-closed handling the other `named` sources get from their existence filter","source":"scripts/gate/bkit-gate-changed.mjs:81","status":"CLOSED","remediation":"Fixed in #1044: planChanged and namedCeilingTarget in scripts/gate/bkit-gate-changed.mjs fail the named stage when touchesCeiling is true and the ceiling test file is missing; documented in docs/testing.md and covered in bkit-gate-changed.test.mjs."}
+{"schema":3,"ts":1797329522372,"firstTs":1797329522372,"updates":1,"kind":"deferral","key":"1237-shared-findings-engine-challenge-low-bkit-core-engine-commands-workflow-challenge-ts-827-2d83c2cc","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1237-shared-findings-engine"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`challenge merge` calls `parseFindings` without passing a `warn` callback, leaving the documented per-report unmarked-confidence warning unreachable in production","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/challenge.ts:827: `challenge merge` calls `parseFindings` without passing a `warn` callback, leaving the documented per-report unmarked-confidence warning unreachable in production. Done when: `challenge merge` passes a warning callback to `parseFindings` that logs the per-report all-unmarked-confidence warning to stderr without double-prefixing","source":".bkit/core/engine/commands/workflow/challenge.ts:827","status":"OPEN"}
