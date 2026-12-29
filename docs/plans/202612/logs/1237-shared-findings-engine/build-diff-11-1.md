diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index facaca9be..099c6cf4f 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -25,11 +25,11 @@ import * as fs from "node:fs";
 import { createHash } from "node:crypto";
 import * as path from "node:path";
 
-import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/status.js";
+import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, DEV, EXIT, git, runGit, type CommandSpec } from "../lib.js";
 import { EXIT_BASE, diffNumstat, type DiffStat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
-import { decisionHeader, decisionItems } from "./open-decision.js";
+import { decisionItems, resolveAcceptedFindings, type AcceptedFindings } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import {
   challengeGroupTitle,
@@ -126,115 +126,7 @@ export function challengeGate(
 
 const rank = (s: Severity) => SEVERITY_ORDER.indexOf(s);
 
-export interface AcceptedFindings {
-  keys: Set<string>;
-  locations: Set<string>;
-}
-
-const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
-
-/**
- * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
- * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
- * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
- * same line); pre-P-1 items lacking an id fall back to bare locations.
- */
-export function resolveAcceptedFindings(opts: {
-  decisionFiles: readonly string[];
-  read: (rel: string) => string | null;
-  cwd: string;
-  rows?: readonly StatusRow[];
-  workflow?: string;
-  fallbackFindings?: readonly Pick<SnapshotFinding, "id" | "key">[];
-}): AcceptedFindings {
-  const keys = new Set<string>();
-  const locations = new Set<string>();
-  const workflow = opts.workflow ?? "build";
-  const starts = (opts.rows ?? []).filter(
-    (r) => r.type === "workflow-started" && r.workflow === workflow,
-  );
-  const activeRunNum = starts.length;
-  const activeRunAt =
-    starts.length > 0 && typeof starts.at(-1)?.at === "string"
-      ? String(starts.at(-1)!.at)
-      : undefined;
-
-  const byAttempt = new Map<number, Map<string, string>>();
-  const byDecisionFile = new Map<string, Map<string, string>>();
-  const byId = new Map<string, string>();
-  for (const f of opts.fallbackFindings ?? []) byId.set(f.id, f.key);
-  let latestChallengeSnap: Map<string, string> | undefined;
-  for (const r of activeRunRows(opts.rows ?? [], workflow)) {
-    if (r.type === "step-done" && r.step === "build-challenge") {
-      const snap = snapshotFindings(r.challengeFindings, {
-        prefix: "C",
-        round: typeof r.round === "number" ? r.round : 1,
-      });
-      if (!snap) continue;
-      const snapMap = new Map<string, string>();
-      const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
-      const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
-      for (const f of snap) {
-        byId.set(f.id, f.key);
-        snapMap.set(f.id, f.key);
-        attemptMap?.set(f.id, f.key);
-      }
-      latestChallengeSnap = snapMap;
-      if (attempt !== undefined && attemptMap !== undefined) byAttempt.set(attempt, attemptMap);
-    } else if (
-      r.type === "decision-counts" &&
-      typeof r.file === "string" &&
-      latestChallengeSnap !== undefined &&
-      !byDecisionFile.has(path.basename(r.file))
-    ) {
-      byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
-    }
-  }
-
-  for (const file of opts.decisionFiles) {
-    if (activeRunNum > 0) {
-      const m = /^build-decision-(\d+)-/.exec(path.basename(file));
-      if (m !== null && Number(m[1]) !== activeRunNum) continue;
-    }
-    const text = opts.read(file);
-    if (text === null) continue;
-    const header = decisionHeader(text);
-    const questionHeader = header.Question?.trim();
-    if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
-      continue;
-    }
-    const fromHeader = header.From?.trim();
-    if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
-      continue;
-    }
-    if (activeRunAt !== undefined) {
-      const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
-      if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt) continue;
-    }
-    const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
-    const attemptMap =
-      byDecisionFile.get(path.basename(file)) ??
-      (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
-    const items = decisionItems(opts.read, file);
-    for (const item of items) {
-      if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;
-      const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
-      if (ids.length > 0) {
-        const lookup = attemptMap ?? byId;
-        for (const id of ids) {
-          const key = lookup.get(id);
-          if (key !== undefined) keys.add(key);
-        }
-      } else {
-        for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
-          const loc = normalizeLocation(m[0], opts.cwd);
-          if (loc !== null) locations.add(loc);
-        }
-      }
-    }
-  }
-  return { keys, locations };
-}
+export { resolveAcceptedFindings, type AcceptedFindings };
 
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 7d0f87562..e3e1dff4b 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -2021,4 +2021,127 @@ describe("continuedByOwner — build.challenge UNSETTLED", () => {
 
     expect(continuedByOwner(statusFile, "build", "build.challenge")).toBe(false);
   });
+
+  it("continuedByOwner reads decisionHeader Question for UNSETTLED and ignores Question UNSETTLED prose in other pauses", () => {
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-unsettled-header-"));
+    dirs.push(dir);
+
+    // Owner-approved UNSETTLED pause with non-contiguous question numbers (Q2, Q4).
+    fs.writeFileSync(
+      path.join(dir, "build-decision-1-1.md"),
+      [
+        "Question: UNSETTLED",
+        "From: build-challenge",
+        "",
+        "**Q2 — First unsettled item:** Still unsettled after round 2.",
+        "A) Try again — grant one more challenge round",
+        "B) Stop — stop the build here",
+        "",
+        "**Q4 — Second unsettled item:** Also unsettled after round 2.",
+        "A) Try again — grant one more challenge round",
+        "B) Stop — stop the build here",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+
+    // Later CHALLENGE pause whose body quotes `Question: UNSETTLED` on its own line.
+    fs.writeFileSync(
+      path.join(dir, "build-decision-2-1.md"),
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "",
+        "**Q1 — Quoted unsettled header:** The reviewer noted:",
+        "Question: UNSETTLED",
+        "A) Accept — record as accepted",
+        "B) Fix now — add a fix task",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+
+    const statusFile = path.join(dir, "status.jsonl");
+    const writeRows = (rows: Array<Record<string, unknown>>) => {
+      fs.writeFileSync(statusFile, `${rows.map((r) => JSON.stringify(r)).join("\n")}\n`, "utf-8");
+      return statusFile;
+    };
+
+    const baseRows: Array<Record<string, unknown>> = [
+      started("build", "2026-10-01T00:00:00Z"),
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:01:00Z",
+        file: "build-decision-1-1.md",
+        questions: 2,
+      },
+    ];
+
+    // Answering contiguous Q1/Q2 instead of the parsed Q2/Q4 must NOT satisfy the pause.
+    expect(
+      continuedByOwner(
+        writeRows([
+          ...baseRows,
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: "2026-10-01T00:02:00Z",
+            file: "build-decision-1-1.md",
+            q: 1,
+            by: "owner",
+            answer: "Try again — grant one more challenge round",
+          },
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: "2026-10-01T00:02:01Z",
+            file: "build-decision-1-1.md",
+            q: 2,
+            by: "owner",
+            answer: "Try again — grant one more challenge round",
+          },
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(false);
+
+    // Answering parsed Q2 and Q4 as owner, followed by a later CHALLENGE pause quoting
+    // `Question: UNSETTLED` in its body, must still recognize the UNSETTLED approval.
+    expect(
+      continuedByOwner(
+        writeRows([
+          ...baseRows,
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: "2026-10-01T00:02:00Z",
+            file: "build-decision-1-1.md",
+            q: 2,
+            by: "owner",
+            answer: "Try again — grant one more challenge round",
+          },
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: "2026-10-01T00:02:01Z",
+            file: "build-decision-1-1.md",
+            q: 4,
+            by: "owner",
+            answer: "Try again — grant one more challenge round",
+          },
+          {
+            type: "decision-counts",
+            workflow: "build",
+            at: "2026-10-01T00:03:00Z",
+            file: "build-decision-2-1.md",
+            questions: 1,
+          },
+        ]),
+        "build",
+        "build.challenge",
+      ),
+    ).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 2abf74869..c8332f0f4 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -21,6 +21,12 @@ import {
 } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import {
+  activeRunRows,
+  normalizeLocation,
+  snapshotFindings,
+  type SnapshotFinding,
+} from "./review-findings.js";
 import { headlessRun } from "./runtime.js";
 
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
@@ -1293,3 +1299,113 @@ export function openDecision(
   }
   return null;
 }
+
+export interface AcceptedFindings {
+  keys: Set<string>;
+  locations: Set<string>;
+}
+
+const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
+
+/**
+ * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
+ * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
+ * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
+ * same line); pre-P-1 items lacking an id fall back to bare locations.
+ */
+export function resolveAcceptedFindings(opts: {
+  decisionFiles: readonly string[];
+  read: (rel: string) => string | null;
+  cwd: string;
+  rows?: readonly StatusRow[];
+  workflow?: string;
+  fallbackFindings?: readonly Pick<SnapshotFinding, "id" | "key">[];
+}): AcceptedFindings {
+  const keys = new Set<string>();
+  const locations = new Set<string>();
+  const workflow = opts.workflow ?? "build";
+  const starts = (opts.rows ?? []).filter(
+    (r) => r.type === "workflow-started" && r.workflow === workflow,
+  );
+  const activeRunNum = starts.length;
+  const activeRunAt =
+    starts.length > 0 && typeof starts.at(-1)?.at === "string"
+      ? String(starts.at(-1)!.at)
+      : undefined;
+
+  const byAttempt = new Map<number, Map<string, string>>();
+  const byDecisionFile = new Map<string, Map<string, string>>();
+  const byId = new Map<string, string>();
+  for (const f of opts.fallbackFindings ?? []) byId.set(f.id, f.key);
+  let latestChallengeSnap: Map<string, string> | undefined;
+  for (const r of activeRunRows(opts.rows ?? [], workflow)) {
+    if (r.type === "step-done" && r.step === "build-challenge") {
+      const snap = snapshotFindings(r.challengeFindings, {
+        prefix: "C",
+        round: typeof r.round === "number" ? r.round : 1,
+      });
+      if (!snap) continue;
+      const snapMap = new Map<string, string>();
+      const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
+      const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
+      for (const f of snap) {
+        byId.set(f.id, f.key);
+        snapMap.set(f.id, f.key);
+        attemptMap?.set(f.id, f.key);
+      }
+      latestChallengeSnap = snapMap;
+      if (attempt !== undefined && attemptMap !== undefined) byAttempt.set(attempt, attemptMap);
+    } else if (
+      r.type === "decision-counts" &&
+      typeof r.file === "string" &&
+      latestChallengeSnap !== undefined &&
+      !byDecisionFile.has(path.basename(r.file))
+    ) {
+      byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
+    }
+  }
+
+  for (const file of opts.decisionFiles) {
+    if (activeRunNum > 0) {
+      const m = /^build-decision-(\d+)-/.exec(path.basename(file));
+      if (m !== null && Number(m[1]) !== activeRunNum) continue;
+    }
+    const text = opts.read(file);
+    if (text === null) continue;
+    const header = decisionHeader(text);
+    const questionHeader = header.Question?.trim();
+    if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
+      continue;
+    }
+    const fromHeader = header.From?.trim();
+    if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
+      continue;
+    }
+    if (activeRunAt !== undefined) {
+      const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
+      if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt) continue;
+    }
+    const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
+    const attemptMap =
+      byDecisionFile.get(path.basename(file)) ??
+      (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
+    const items = decisionItems(opts.read, file);
+    for (const item of items) {
+      if (item.rejected || !/^Accept\b/.test(item.decision ?? "")) continue;
+      const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]!);
+      if (ids.length > 0) {
+        const lookup = attemptMap ?? byId;
+        for (const id of ids) {
+          const key = lookup.get(id);
+          if (key !== undefined) keys.add(key);
+        }
+      } else {
+        for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
+          const loc = normalizeLocation(m[0], opts.cwd);
+          if (loc !== null) locations.add(loc);
+        }
+      }
+    }
+  }
+  return { keys, locations };
+}
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index e7f448a95..8a756f438 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -8,6 +8,7 @@ import { afterEach, describe, expect, it } from "vitest";
 import { EXIT, runCommand } from "../lib";
 import {
   EXIT_CONFLICT,
+  EXIT_DIFF_FAILED,
   EXIT_INVALID_CHECK,
   EXIT_NO_FINDING,
   EXIT_NO_STATUS,
@@ -1904,4 +1905,153 @@ describe("bkit review unit", () => {
     expect(openFindings).toHaveLength(1);
     expect(openFindings[0]).toMatchObject({ id: "C2-1", status: "confirmed" });
   });
+
+  it("review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const env: NodeJS.ProcessEnv = {
+      ...process.env,
+      GIT_AUTHOR_NAME: "test",
+      GIT_AUTHOR_EMAIL: "test@example.com",
+      GIT_COMMITTER_NAME: "test",
+      GIT_COMMITTER_EMAIL: "test@example.com",
+    };
+    const git = (...args: string[]) => {
+      const res = spawnSync("git", args, { cwd: dir, env, encoding: "utf-8" });
+      expect(res.status, `git ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
+      return res.stdout.trim();
+    };
+
+    fs.writeFileSync(path.join(dir, "src/widened.ts"), "export const widened = 1;\n");
+    fs.writeFileSync(path.join(dir, "src/other.ts"), "export const other = 1;\n");
+    git("add", "src/widened.ts", "src/other.ts");
+    git("commit", "-q", "-m", "add widened and other");
+    const baseSha = git("rev-parse", "HEAD");
+    git("update-ref", "refs/remotes/origin/dev", baseSha);
+
+    // Commit an unrelated change so `${baseSha}..HEAD` is non-empty, while keeping
+    // the edit to `src/widened.ts` uncommitted in the working tree.
+    fs.writeFileSync(path.join(dir, "src/other.ts"), "export const other = 2;\n");
+    git("add", "src/other.ts");
+    git("commit", "-q", "-m", "commit unrelated fix");
+
+    fs.writeFileSync(
+      path.join(dir, "src/widened.ts"),
+      "export const widened = 2; // uncommitted working-tree edit\n",
+    );
+
+    const key1 = findingKey("src/widened.ts:1", "HIGH", "Widened working-tree regression");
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
+        parentSha: baseSha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/widened.ts:1",
+            title: "Widened working-tree regression",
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
+        result: "rejected",
+        basis: "ran",
+        why: "did not reproduce before working-tree edit",
+        evidence: { run: "pnpm test", files: ["src/widened.ts"] },
+        sha: baseSha,
+      },
+    ]);
+
+    const artifactRel = "docs/plans/202612/logs/1237-test/build-review-open-r2-working-tree.md";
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
+    expect(res.code, res.err).toBe(0);
+    expect(res.json?.fallbackWholeDiff).toBe(false);
+    expect(res.json?.widened).toEqual(["src/widened.ts"]);
+
+    const artifactText = fs.readFileSync(path.join(dir, artifactRel), "utf-8");
+    expect(artifactText).toContain("### `src/widened.ts`");
+    expect(artifactText).toContain("+export const widened = 2; // uncommitted working-tree edit");
+  });
+
+  it("review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const logPath = path.join(dir, "docs/plans/202612/logs/1237-test/clamp-log.jsonl");
+    fs.mkdirSync(path.dirname(logPath), { recursive: true });
+
+    // Case 1: malformed status.jsonl must exit EXIT_NO_STATUS without truncating the clamp log.
+    const originalMalformedLog = '{"artifact":"prior-1","clamped":false}\n';
+    fs.writeFileSync(logPath, originalMalformedLog, "utf-8");
+    fs.writeFileSync(statusFile, "{not valid json\n", "utf-8");
+
+    const malformedRes = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`, `--log=${logPath}`, "--reset-log"],
+      dir,
+    );
+    expect(malformedRes.code).toBe(EXIT_NO_STATUS);
+    expect(fs.readFileSync(logPath, "utf-8")).toBe(originalMalformedLog);
+
+    // Case 2: round-2 diff resolution failure must exit EXIT_DIFF_FAILED without truncating the clamp log.
+    const originalDiffFailLog = '{"artifact":"prior-2","clamped":false}\n';
+    fs.writeFileSync(logPath, originalDiffFailLog, "utf-8");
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
+        challengeFindings: [],
+      },
+    ]);
+
+    const diffFailRes = await runReview(
+      [
+        "open",
+        "--step=build-challenge",
+        `--file=${statusFile}`,
+        "--round=2",
+        "--artifact=docs/plans/202612/logs/1237-test/build-review-open-r2-fail.md",
+        `--log=${logPath}`,
+        "--reset-log",
+      ],
+      dir,
+    );
+    expect(diffFailRes.code).toBe(EXIT_DIFF_FAILED);
+    expect(fs.readFileSync(logPath, "utf-8")).toBe(originalDiffFailLog);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 567714428..d8b542d08 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -226,11 +226,22 @@ function stripReviewPrefix(msg: string): string {
   return msg.replace(/^\[bkit-review\]\s*/, "");
 }
 
+function gitDiffFile(cwd: string, diffSpec: string, file: string): string {
+  const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", diffSpec, "--", file], {
+    cwd: checkoutRoot(cwd),
+    encoding: "utf-8",
+    maxBuffer: 1 << 29,
+  });
+  if (res.error || res.status !== 0 || !res.stdout) return "";
+  return res.stdout.trimEnd();
+}
+
 function readWidenedDiff(
   cwd: string,
-  range: string,
+  primarySpec: string,
   file: string,
   maxLines: number,
+  fallbackSpec?: string,
 ): { diff: string; linesUsed: number; truncated: boolean } {
   if (maxLines <= 0) {
     return {
@@ -239,15 +250,10 @@ function readWidenedDiff(
       truncated: true,
     };
   }
-  const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
-    cwd: checkoutRoot(cwd),
-    encoding: "utf-8",
-    maxBuffer: 1 << 29,
-  });
-  if (res.error || res.status !== 0 || !res.stdout) {
-    return { diff: "", linesUsed: 0, truncated: false };
+  let raw = gitDiffFile(cwd, primarySpec, file);
+  if (!raw && fallbackSpec && fallbackSpec !== primarySpec) {
+    raw = gitDiffFile(cwd, fallbackSpec, file);
   }
-  const raw = res.stdout.trimEnd();
   if (!raw) return { diff: "", linesUsed: 0, truncated: false };
   const lines = raw.split("\n");
   if (lines.length <= maxLines) {
@@ -420,15 +426,11 @@ export const reviewCommand: CommandSpec = {
         if (!fs.existsSync(filePath)) {
           throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
         }
-        if (ctx.flags.resetLog === true) {
-          if (log === undefined) {
-            throw new CommandError(
-              EXIT.USAGE,
-              "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)",
-            );
-          }
-          fs.mkdirSync(path.dirname(log), { recursive: true });
-          fs.writeFileSync(log, "");
+        if (ctx.flags.resetLog === true && log === undefined) {
+          throw new CommandError(
+            EXIT.USAGE,
+            "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)",
+          );
         }
         const rows = readStatusRows(filePath);
         const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
@@ -511,6 +513,7 @@ export const reviewCommand: CommandSpec = {
         const stale = {
           staleIds: new Set<string>([...currentStale.staleIds, ...priorStale.staleIds]),
           staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
+          diffFailed: currentStale.diffFailed || priorStale.diffFailed,
         };
         const derived = deriveFindingStatuses({
           findings: snap.findings,
@@ -599,15 +602,31 @@ export const reviewCommand: CommandSpec = {
                 `round-${targetRound} scope diff failed for ${artifactArg}: ${written.error}`,
               );
             }
+            if (ctx.flags.resetLog === true && log !== undefined) {
+              fs.mkdirSync(path.dirname(log), { recursive: true });
+              fs.writeFileSync(log, "");
+            }
             if (log !== undefined) appendRecord(log, written.result.record);
             if (fs.existsSync(artifactAbs)) {
               diffText = fs.readFileSync(artifactAbs, "utf-8");
             }
             let widenedRemaining = DIFF_GUARD.totalLines;
             let widenedTruncated = false;
+            const widenedPrimary = fallbackWholeDiff ? range : baseSha;
+            let widenedFallback: string | undefined;
+            if (fallbackWholeDiff) {
+              widenedFallback = "HEAD";
+            } else if (stale.diffFailed) {
+              try {
+                const fb = defaultRange(ctx.cwd);
+                if (refResolves(ctx.cwd, fb.base)) widenedFallback = fb.range;
+              } catch {
+                widenedFallback = undefined;
+              }
+            }
             for (const file of stale.staleFiles) {
               const budget = Math.min(DIFF_GUARD.perFileLines, widenedRemaining);
-              const w = readWidenedDiff(ctx.cwd, range, file, budget);
+              const w = readWidenedDiff(ctx.cwd, widenedPrimary, file, budget, widenedFallback);
               widenedRemaining = Math.max(0, widenedRemaining - w.linesUsed);
               if (w.truncated) widenedTruncated = true;
               widenedDiffs.push({ file, diff: w.diff });
@@ -625,6 +644,10 @@ export const reviewCommand: CommandSpec = {
               }),
             );
           } else {
+            if (ctx.flags.resetLog === true && log !== undefined) {
+              fs.mkdirSync(path.dirname(log), { recursive: true });
+              fs.writeFileSync(log, "");
+            }
             fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
             fs.writeFileSync(
               artifactAbs,
@@ -638,6 +661,9 @@ export const reviewCommand: CommandSpec = {
               }),
             );
           }
+        } else if (ctx.flags.resetLog === true && log !== undefined) {
+          fs.mkdirSync(path.dirname(log), { recursive: true });
+          fs.writeFileSync(log, "");
         }
 
         ctx.emit({
diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 712615ff4..d41370b93 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -2623,4 +2623,96 @@ describe("modelsBlock", TIMEOUT, () => {
       "PASS",
     );
   });
+
+  it("buildBlock respects owner-accepted challenge findings when computing floored build.challenge.verdict", () => {
+    const decisionDir = tmp();
+    fs.writeFileSync(
+      path.join(decisionDir, "build-decision-1-1.md"),
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-10-01T00:00:00Z",
+        "",
+        "**Q1 — Task 9 C1-1 [src/c.ts:5]:** Possible critical finding.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+      "utf-8",
+    );
+    const statusFile = path.join(decisionDir, "status.jsonl");
+    const rawRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-10-01T00:00:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        parentSha: "",
+        artifacts: [],
+        attempt: 1,
+        round: 1,
+        verdict: "PASS",
+        failures: 0,
+        at: "2026-10-01T00:01:00Z",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: "src/c.ts:5|CRITICAL|Possible critical finding",
+            severity: "CRITICAL",
+            location: "src/c.ts:5",
+            title: "Possible critical finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-10-01T00:02:00Z",
+        id: "C1-1",
+        key: "src/c.ts:5|CRITICAL|Possible critical finding",
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "unsettled",
+        basis: "ran",
+        why: "inconclusive",
+        evidence: { run: "pnpm test", files: ["src/c.ts"] },
+        sha: "",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        file: "build-decision-1-1.md",
+        questions: 1,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:04:00Z",
+        file: "build-decision-1-1.md",
+        q: 1,
+        by: "owner",
+        answer: "Accept — the item is recorded as accepted",
+      },
+    ];
+    fs.writeFileSync(
+      statusFile,
+      `${rawRows.map((row) => JSON.stringify(row)).join("\n")}\n`,
+      "utf-8",
+    );
+    const rows = readStatusEvents(statusFile);
+
+    expect(buildBlock(rows, [], [], decisionDir).challenge?.verdict).toBe("PASS");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 4b66110bc..bdd4d0c81 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -41,6 +41,7 @@ import {
 } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
+import { resolveAcceptedFindings } from "./open-decision.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
 import {
@@ -245,6 +246,8 @@ export function buildBlock(
   rows: Row[],
   plans: string[],
   deferrals: Array<Record<string, unknown>>,
+  decisionDir?: string,
+  cwd?: string,
 ): BuildBlock {
   const steps = rows.filter((r) => r.type === "step-done");
   const verify = steps
@@ -336,6 +339,36 @@ export function buildBlock(
         }
       }
       if (hasSnapshot || missingReport) {
+        let acceptedKeys: Set<string> | undefined;
+        let acceptedLocations: Set<string> | undefined;
+        if (hasSnapshot && decisionDir !== undefined && fs.existsSync(decisionDir)) {
+          const decisionFiles = fs
+            .readdirSync(decisionDir)
+            .filter((name) => name.startsWith("build-decision-") && name.endsWith(".md"));
+          if (decisionFiles.length > 0) {
+            const statusPath = path.join(decisionDir, "status.jsonl");
+            const diskRows = fs.existsSync(statusPath) ? readStatusEvents(statusPath) : undefined;
+            const diskStarts =
+              diskRows?.filter((r) => r.type === "workflow-started" && r.workflow === "build")
+                .length ?? 0;
+            const rowStarts = rows.filter(
+              (r) => r.type === "workflow-started" && r.workflow === "build",
+            ).length;
+            const accepted = resolveAcceptedFindings({
+              decisionFiles,
+              read: (relFile) => {
+                const p = path.join(decisionDir, relFile);
+                return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
+              },
+              cwd: cwd ?? decisionDir,
+              rows: diskRows !== undefined && diskStarts > rowStarts ? diskRows : rows,
+              workflow: "build",
+              fallbackFindings: folded,
+            });
+            acceptedKeys = accepted.keys;
+            acceptedLocations = accepted.locations;
+          }
+        }
         const derived = hasSnapshot
           ? deriveFindingStatuses({
               findings: folded,
@@ -344,6 +377,8 @@ export function buildBlock(
               step: "build-challenge",
               round,
               planTasks: allPlanTasks,
+              acceptedKeys,
+              acceptedLocations,
             }).findings
           : [];
         challengeVerdict = reviewVerdict({
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index f027cf8b1..4929ac3ef 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1652,7 +1652,13 @@ export function closeWorkflow(
     ...(plan === undefined ? {} : { plan }),
     ...(workflow === "build"
       ? {
-          build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
+          build: buildBlock(
+            runRowsOf,
+            planFiles(where.tree, where.month, o.fid),
+            runDeferrals(),
+            path.dirname(where.status),
+            where.tree,
+          ),
         }
       : {}),
     ...(context === undefined ? {} : { context }),
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 4bea99b3a..9dc6d5a87 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -27,7 +27,7 @@ import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, DEV, EXIT, git, runGit } from "../lib.js";
 import { EXIT_BASE, diffNumstat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
-import { decisionHeader, decisionItems } from "./open-decision.js";
+import { decisionItems, resolveAcceptedFindings } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import { challengeGroupTitle, derivedTestMatrix, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
 import { readBkitConfig } from "../../shared/settings.js";
@@ -61,105 +61,7 @@ export function challengeGate(stat, limit = CHALLENGE_SMALL) {
         };
 }
 const rank = (s) => SEVERITY_ORDER.indexOf(s);
-const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
-/**
- * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
- * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
- * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
- * same line); pre-P-1 items lacking an id fall back to bare locations.
- */
-export function resolveAcceptedFindings(opts) {
-    const keys = new Set();
-    const locations = new Set();
-    const workflow = opts.workflow ?? "build";
-    const starts = (opts.rows ?? []).filter((r) => r.type === "workflow-started" && r.workflow === workflow);
-    const activeRunNum = starts.length;
-    const activeRunAt = starts.length > 0 && typeof starts.at(-1)?.at === "string"
-        ? String(starts.at(-1).at)
-        : undefined;
-    const byAttempt = new Map();
-    const byDecisionFile = new Map();
-    const byId = new Map();
-    for (const f of opts.fallbackFindings ?? [])
-        byId.set(f.id, f.key);
-    let latestChallengeSnap;
-    for (const r of activeRunRows(opts.rows ?? [], workflow)) {
-        if (r.type === "step-done" && r.step === "build-challenge") {
-            const snap = snapshotFindings(r.challengeFindings, {
-                prefix: "C",
-                round: typeof r.round === "number" ? r.round : 1,
-            });
-            if (!snap)
-                continue;
-            const snapMap = new Map();
-            const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
-            const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
-            for (const f of snap) {
-                byId.set(f.id, f.key);
-                snapMap.set(f.id, f.key);
-                attemptMap?.set(f.id, f.key);
-            }
-            latestChallengeSnap = snapMap;
-            if (attempt !== undefined && attemptMap !== undefined)
-                byAttempt.set(attempt, attemptMap);
-        }
-        else if (r.type === "decision-counts" &&
-            typeof r.file === "string" &&
-            latestChallengeSnap !== undefined &&
-            !byDecisionFile.has(path.basename(r.file))) {
-            byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
-        }
-    }
-    for (const file of opts.decisionFiles) {
-        if (activeRunNum > 0) {
-            const m = /^build-decision-(\d+)-/.exec(path.basename(file));
-            if (m !== null && Number(m[1]) !== activeRunNum)
-                continue;
-        }
-        const text = opts.read(file);
-        if (text === null)
-            continue;
-        const header = decisionHeader(text);
-        const questionHeader = header.Question?.trim();
-        if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
-            continue;
-        }
-        const fromHeader = header.From?.trim();
-        if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
-            continue;
-        }
-        if (activeRunAt !== undefined) {
-            const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
-            if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt)
-                continue;
-        }
-        const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
-        const attemptMap = byDecisionFile.get(path.basename(file)) ??
-            (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
-        const items = decisionItems(opts.read, file);
-        for (const item of items) {
-            if (item.rejected || !/^Accept\b/.test(item.decision ?? ""))
-                continue;
-            const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]);
-            if (ids.length > 0) {
-                const lookup = attemptMap ?? byId;
-                for (const id of ids) {
-                    const key = lookup.get(id);
-                    if (key !== undefined)
-                        keys.add(key);
-                }
-            }
-            else {
-                for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
-                    const loc = normalizeLocation(m[0], opts.cwd);
-                    if (loc !== null)
-                        locations.add(loc);
-                }
-            }
-        }
-    }
-    return { keys, locations };
-}
+export { resolveAcceptedFindings };
 /**
  * Locations named in a `Decision: Accept` item of any `build-decision-*.md` in `logDir`, the
  * decision read by `parseDecisionItems` (so `Decision: A) Accept …` counts). An
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 742626244..3929cac72 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -12,6 +12,7 @@ import * as path from "node:path";
 import { fold, parseStatusLines, } from "../../ledgers/status.js";
 import { CommandError, runGit } from "../lib.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
+import { activeRunRows, normalizeLocation, snapshotFindings, } from "./review-findings.js";
 import { headlessRun } from "./runtime.js";
 /** Exit code: the `status.jsonl` beside the decision file is missing or has a malformed line. */
 export const EXIT_NO_STATUS = 3;
@@ -1122,3 +1123,102 @@ export function openDecision(logDir, tree, workflow, run, finished = []) {
     }
     return null;
 }
+const FINDING_ID_RE = /\b([CPD]\d+-\d+)\b/g;
+/**
+ * Resolve accepted findings from `build-decision-*.md` files scoped to the active run.
+ * Items carrying a finding id (`Task {N} {id} [{loc}]` / `{id} [{loc}]`) resolve to exact
+ * finding keys against the pause attempt's snapshot (never matching a sibling finding on the
+ * same line); pre-P-1 items lacking an id fall back to bare locations.
+ */
+export function resolveAcceptedFindings(opts) {
+    const keys = new Set();
+    const locations = new Set();
+    const workflow = opts.workflow ?? "build";
+    const starts = (opts.rows ?? []).filter((r) => r.type === "workflow-started" && r.workflow === workflow);
+    const activeRunNum = starts.length;
+    const activeRunAt = starts.length > 0 && typeof starts.at(-1)?.at === "string"
+        ? String(starts.at(-1).at)
+        : undefined;
+    const byAttempt = new Map();
+    const byDecisionFile = new Map();
+    const byId = new Map();
+    for (const f of opts.fallbackFindings ?? [])
+        byId.set(f.id, f.key);
+    let latestChallengeSnap;
+    for (const r of activeRunRows(opts.rows ?? [], workflow)) {
+        if (r.type === "step-done" && r.step === "build-challenge") {
+            const snap = snapshotFindings(r.challengeFindings, {
+                prefix: "C",
+                round: typeof r.round === "number" ? r.round : 1,
+            });
+            if (!snap)
+                continue;
+            const snapMap = new Map();
+            const attempt = typeof r.attempt === "number" ? r.attempt : undefined;
+            const attemptMap = attempt !== undefined ? (byAttempt.get(attempt) ?? new Map()) : undefined;
+            for (const f of snap) {
+                byId.set(f.id, f.key);
+                snapMap.set(f.id, f.key);
+                attemptMap?.set(f.id, f.key);
+            }
+            latestChallengeSnap = snapMap;
+            if (attempt !== undefined && attemptMap !== undefined)
+                byAttempt.set(attempt, attemptMap);
+        }
+        else if (r.type === "decision-counts" &&
+            typeof r.file === "string" &&
+            latestChallengeSnap !== undefined &&
+            !byDecisionFile.has(path.basename(r.file))) {
+            byDecisionFile.set(path.basename(r.file), latestChallengeSnap);
+        }
+    }
+    for (const file of opts.decisionFiles) {
+        if (activeRunNum > 0) {
+            const m = /^build-decision-(\d+)-/.exec(path.basename(file));
+            if (m !== null && Number(m[1]) !== activeRunNum)
+                continue;
+        }
+        const text = opts.read(file);
+        if (text === null)
+            continue;
+        const header = decisionHeader(text);
+        const questionHeader = header.Question?.trim();
+        if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
+            continue;
+        }
+        const fromHeader = header.From?.trim();
+        if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
+            continue;
+        }
+        if (activeRunAt !== undefined) {
+            const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
+            if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt)
+                continue;
+        }
+        const attemptHeader = /^Attempt:[ \t]*(\d+)/m.exec(text)?.[1];
+        const attemptMap = byDecisionFile.get(path.basename(file)) ??
+            (attemptHeader !== undefined ? byAttempt.get(Number(attemptHeader)) : undefined);
+        const items = decisionItems(opts.read, file);
+        for (const item of items) {
+            if (item.rejected || !/^Accept\b/.test(item.decision ?? ""))
+                continue;
+            const ids = [...item.title.matchAll(FINDING_ID_RE)].map((x) => x[1]);
+            if (ids.length > 0) {
+                const lookup = attemptMap ?? byId;
+                for (const id of ids) {
+                    const key = lookup.get(id);
+                    if (key !== undefined)
+                        keys.add(key);
+                }
+            }
+            else {
+                for (const m of item.text.matchAll(/(?<![\w@./-])[\w@./-]*[A-Za-z_][\w@./-]*:\d+/g)) {
+                    const loc = normalizeLocation(m[0], opts.cwd);
+                    if (loc !== null)
+                        locations.add(loc);
+                }
+            }
+        }
+    }
+    return { keys, locations };
+}
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 4e0305ea3..bff728936 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -178,7 +178,17 @@ function deriveFid(filePath, explicit) {
 function stripReviewPrefix(msg) {
     return msg.replace(/^\[bkit-review\]\s*/, "");
 }
-function readWidenedDiff(cwd, range, file, maxLines) {
+function gitDiffFile(cwd, diffSpec, file) {
+    const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", diffSpec, "--", file], {
+        cwd: checkoutRoot(cwd),
+        encoding: "utf-8",
+        maxBuffer: 1 << 29,
+    });
+    if (res.error || res.status !== 0 || !res.stdout)
+        return "";
+    return res.stdout.trimEnd();
+}
+function readWidenedDiff(cwd, primarySpec, file, maxLines, fallbackSpec) {
     if (maxLines <= 0) {
         return {
             diff: `# total line budget reached; ${file} not shown`,
@@ -186,15 +196,10 @@ function readWidenedDiff(cwd, range, file, maxLines) {
             truncated: true,
         };
     }
-    const res = spawnSync("git", ["-c", "core.quotepath=false", "diff", range, "--", file], {
-        cwd: checkoutRoot(cwd),
-        encoding: "utf-8",
-        maxBuffer: 1 << 29,
-    });
-    if (res.error || res.status !== 0 || !res.stdout) {
-        return { diff: "", linesUsed: 0, truncated: false };
+    let raw = gitDiffFile(cwd, primarySpec, file);
+    if (!raw && fallbackSpec && fallbackSpec !== primarySpec) {
+        raw = gitDiffFile(cwd, fallbackSpec, file);
     }
-    const raw = res.stdout.trimEnd();
     if (!raw)
         return { diff: "", linesUsed: 0, truncated: false };
     const lines = raw.split("\n");
@@ -337,12 +342,8 @@ export const reviewCommand = {
                 if (!fs.existsSync(filePath)) {
                     throw new CommandError(EXIT_NO_STATUS, `${filePath} does not exist`);
                 }
-                if (ctx.flags.resetLog === true) {
-                    if (log === undefined) {
-                        throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)");
-                    }
-                    fs.mkdirSync(path.dirname(log), { recursive: true });
-                    fs.writeFileSync(log, "");
+                if (ctx.flags.resetLog === true && log === undefined) {
+                    throw new CommandError(EXIT.USAGE, "--reset-log needs --log, or --fid (or a logs/<fid>/status.jsonl --file)");
                 }
                 const rows = readStatusRows(filePath);
                 const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
@@ -417,6 +418,7 @@ export const reviewCommand = {
                 const stale = {
                     staleIds: new Set([...currentStale.staleIds, ...priorStale.staleIds]),
                     staleFiles: [...new Set([...currentStale.staleFiles, ...priorStale.staleFiles])].sort(),
+                    diffFailed: currentStale.diffFailed || priorStale.diffFailed,
                 };
                 const derived = deriveFindingStatuses({
                     findings: snap.findings,
@@ -486,6 +488,10 @@ export const reviewCommand = {
                                 fs.rmSync(artifactAbs, { force: true });
                             throw new CommandError(EXIT_DIFF_FAILED, `round-${targetRound} scope diff failed for ${artifactArg}: ${written.error}`);
                         }
+                        if (ctx.flags.resetLog === true && log !== undefined) {
+                            fs.mkdirSync(path.dirname(log), { recursive: true });
+                            fs.writeFileSync(log, "");
+                        }
                         if (log !== undefined)
                             appendRecord(log, written.result.record);
                         if (fs.existsSync(artifactAbs)) {
@@ -493,9 +499,24 @@ export const reviewCommand = {
                         }
                         let widenedRemaining = DIFF_GUARD.totalLines;
                         let widenedTruncated = false;
+                        const widenedPrimary = fallbackWholeDiff ? range : baseSha;
+                        let widenedFallback;
+                        if (fallbackWholeDiff) {
+                            widenedFallback = "HEAD";
+                        }
+                        else if (stale.diffFailed) {
+                            try {
+                                const fb = defaultRange(ctx.cwd);
+                                if (refResolves(ctx.cwd, fb.base))
+                                    widenedFallback = fb.range;
+                            }
+                            catch {
+                                widenedFallback = undefined;
+                            }
+                        }
                         for (const file of stale.staleFiles) {
                             const budget = Math.min(DIFF_GUARD.perFileLines, widenedRemaining);
-                            const w = readWidenedDiff(ctx.cwd, range, file, budget);
+                            const w = readWidenedDiff(ctx.cwd, widenedPrimary, file, budget, widenedFallback);
                             widenedRemaining = Math.max(0, widenedRemaining - w.linesUsed);
                             if (w.truncated)
                                 widenedTruncated = true;
@@ -512,6 +533,10 @@ export const reviewCommand = {
                         }));
                     }
                     else {
+                        if (ctx.flags.resetLog === true && log !== undefined) {
+                            fs.mkdirSync(path.dirname(log), { recursive: true });
+                            fs.writeFileSync(log, "");
+                        }
                         fs.mkdirSync(path.dirname(artifactAbs), { recursive: true });
                         fs.writeFileSync(artifactAbs, renderOpenArtifact({
                             step,
@@ -523,6 +548,10 @@ export const reviewCommand = {
                         }));
                     }
                 }
+                else if (ctx.flags.resetLog === true && log !== undefined) {
+                    fs.mkdirSync(path.dirname(log), { recursive: true });
+                    fs.writeFileSync(log, "");
+                }
                 ctx.emit({
                     step,
                     round: targetRound,
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index bd26918c4..4d39f42be 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -13,6 +13,7 @@ import { getHooksRoot } from "../../shared/package-roots.js";
 import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, } from "../../shared/chats.js";
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
+import { resolveAcceptedFindings } from "./open-decision.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { activeRunRows, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
@@ -182,7 +183,7 @@ const str = (v) => (typeof v === "string" ? v : null);
  * `plans`, LOW from its `build-challenge` rows among `deferrals` (the run's rows). The
  * challenge block carries the latest `challenge-gate` row's size as `gate`, when one exists.
  */
-export function buildBlock(rows, plans, deferrals) {
+export function buildBlock(rows, plans, deferrals, decisionDir, cwd) {
     const steps = rows.filter((r) => r.type === "step-done");
     const verify = steps
         .filter((r) => r.step === "build-plan-verify")
@@ -272,6 +273,33 @@ export function buildBlock(rows, plans, deferrals) {
                 }
             }
             if (hasSnapshot || missingReport) {
+                let acceptedKeys;
+                let acceptedLocations;
+                if (hasSnapshot && decisionDir !== undefined && fs.existsSync(decisionDir)) {
+                    const decisionFiles = fs
+                        .readdirSync(decisionDir)
+                        .filter((name) => name.startsWith("build-decision-") && name.endsWith(".md"));
+                    if (decisionFiles.length > 0) {
+                        const statusPath = path.join(decisionDir, "status.jsonl");
+                        const diskRows = fs.existsSync(statusPath) ? readStatusEvents(statusPath) : undefined;
+                        const diskStarts = diskRows?.filter((r) => r.type === "workflow-started" && r.workflow === "build")
+                            .length ?? 0;
+                        const rowStarts = rows.filter((r) => r.type === "workflow-started" && r.workflow === "build").length;
+                        const accepted = resolveAcceptedFindings({
+                            decisionFiles,
+                            read: (relFile) => {
+                                const p = path.join(decisionDir, relFile);
+                                return fs.existsSync(p) ? fs.readFileSync(p, "utf-8") : null;
+                            },
+                            cwd: cwd ?? decisionDir,
+                            rows: diskRows !== undefined && diskStarts > rowStarts ? diskRows : rows,
+                            workflow: "build",
+                            fallbackFindings: folded,
+                        });
+                        acceptedKeys = accepted.keys;
+                        acceptedLocations = accepted.locations;
+                    }
+                }
                 const derived = hasSnapshot
                     ? deriveFindingStatuses({
                         findings: folded,
@@ -280,6 +308,8 @@ export function buildBlock(rows, plans, deferrals) {
                         step: "build-challenge",
                         round,
                         planTasks: allPlanTasks,
+                        acceptedKeys,
+                        acceptedLocations,
                     }).findings
                     : [];
                 challengeVerdict = reviewVerdict({
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 3318e2ac5..a1a3b4bbc 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1298,7 +1298,7 @@ export function closeWorkflow(cwd, o, log) {
         ...(plan === undefined ? {} : { plan }),
         ...(workflow === "build"
             ? {
-                build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals()),
+                build: buildBlock(runRowsOf, planFiles(where.tree, where.month, o.fid), runDeferrals(), path.dirname(where.status), where.tree),
             }
             : {}),
         ...(context === undefined ? {} : { context }),
