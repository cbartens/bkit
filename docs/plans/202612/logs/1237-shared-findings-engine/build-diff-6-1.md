diff --git a/.bkit/core/engine/commands/workflow/challenge.test.ts b/.bkit/core/engine/commands/workflow/challenge.test.ts
index 047110203..37fdce889 100644
--- a/.bkit/core/engine/commands/workflow/challenge.test.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.test.ts
@@ -2941,4 +2941,153 @@ describe("bkit challenge merge — shared findings integration", () => {
       widened: 0,
     });
   });
+
+  it("resolveAcceptedFindings matches finding ids only in item title and ignores non-CHALLENGE pauses like UNPROVEN", () => {
+    const key1 = findingKey("src/a.ts:10", "HIGH", "Accepted challenge bug");
+    const key2 = findingKey("src/a.ts:20", "HIGH", "Sibling challenge bug");
+    const key3 = findingKey("src/crit.ts:30", "CRITICAL", "Unrelated critical bug");
+    const challengeDec = `${LOG}/build-decision-1-1.md`;
+    const unprovenDec = `${LOG}/build-decision-1-2.md`;
+    const legacyDec = `${LOG}/build-decision-1-3.md`;
+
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
+        verdict: "FAIL",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:10",
+            title: "Accepted challenge bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-2",
+            key: key2,
+            severity: "HIGH",
+            location: "src/a.ts:20",
+            title: "Sibling challenge bug",
+            goal: "in",
+            confidence: "likely",
+            confidenceMarked: true,
+          },
+          {
+            id: "C1-3",
+            key: key3,
+            severity: "CRITICAL",
+            location: "src/crit.ts:30",
+            title: "Unrelated critical bug",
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
+        file: challengeDec,
+        pause: "CHALLENGE",
+        items: 1,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:02:30Z",
+        file: challengeDec,
+        q: 1,
+        answer: "A",
+        by: "owner",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:03:00Z",
+        file: unprovenDec,
+        pause: "UNPROVEN",
+        items: 1,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-10-01T00:03:30Z",
+        file: unprovenDec,
+        q: 1,
+        answer: "A",
+        by: "headless",
+      },
+    ];
+    write(`${LOG}/status.jsonl`, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+
+    write(
+      challengeDec,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-10-01T00:00:00Z",
+        "Attempt: 1",
+        "",
+        "**Q1 — Task 3 C1-1 [src/a.ts:10]:** Mentions sibling C1-2 in src/a.ts:20 in prose.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+
+    write(
+      unprovenDec,
+      [
+        "Question: UNPROVEN",
+        "From: tests",
+        "Run: 2026-10-01T00:00:00Z",
+        "Attempt: 1",
+        "",
+        "**Q1 — Unproven test for C1-3 [src/crit.ts:30]:** Test could not prove red.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — rewrite the test",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+
+    write(
+      legacyDec,
+      [
+        "Status: DECIDED",
+        "",
+        "**Q1 — Legacy headerless finding [src/legacy.ts:44]:** Accepted without Question/From header.",
+        "Decision: Accept — owner accepted",
+        "",
+      ].join("\n"),
+    );
+
+    const accepted = resolveAcceptedFindings({
+      decisionFiles: [challengeDec, unprovenDec, legacyDec],
+      read: readIf,
+      cwd,
+      rows,
+      workflow: "build",
+    });
+
+    expect(accepted.keys.has(key1)).toBe(true);
+    expect(accepted.keys.has(key2)).toBe(false);
+    expect(accepted.keys.has(key3)).toBe(false);
+    expect(accepted.locations.has("src/crit.ts:30")).toBe(false);
+    expect(accepted.locations.has("src/legacy.ts:44")).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/challenge.ts b/.bkit/core/engine/commands/workflow/challenge.ts
index 70516b072..49cefd887 100644
--- a/.bkit/core/engine/commands/workflow/challenge.ts
+++ b/.bkit/core/engine/commands/workflow/challenge.ts
@@ -29,7 +29,7 @@ import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/statu
 import { CommandError, DEV, EXIT, git, runGit, type CommandSpec } from "../lib.js";
 import { EXIT_BASE, diffNumstat, type DiffStat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
-import { decisionItems } from "./open-decision.js";
+import { decisionHeader, decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import {
   challengeGroupTitle,
@@ -198,6 +198,15 @@ export function resolveAcceptedFindings(opts: {
     }
     const text = opts.read(file);
     if (text === null) continue;
+    const header = decisionHeader(text);
+    const questionHeader = header.Question?.trim();
+    if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
+      continue;
+    }
+    const fromHeader = header.From?.trim();
+    if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
+      continue;
+    }
     if (activeRunAt !== undefined) {
       const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
       if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt) continue;
diff --git a/.bkit/core/engine/commands/workflow/review-findings.test.ts b/.bkit/core/engine/commands/workflow/review-findings.test.ts
index ecb1af736..624707922 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.test.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.test.ts
@@ -1163,4 +1163,86 @@ describe("review-findings Task 2: status derivation, binding, red-test join, mat
     expect(emptyRes.staleFiles).toEqual(["src/b.ts"]);
     expect(emptyWarnings.some((w) => w.includes("[bkit-review]"))).toBe(true);
   });
+
+  it("parseFindings accepts backticked Confidence and Prior and meta lines starting with Confidence before Severity", () => {
+    const blockBackticked = [
+      "<!-- bkit:task 1 start -->",
+      "- [ ] **TASK 1:** Backticked confidence and prior",
+      "  **Severity:** HIGH · **Fixable:** true · **Location:** `src/a.ts:10`",
+      "  **Confidence:** `possible`",
+      "  **Prior:** `C1-1`",
+      "  - **DONE WHEN:** Fixed in src/a.ts",
+      "  - **TEST FIRST:**",
+      "    - `src/a.test.ts` `fixes a`",
+      "<!-- bkit:task 1 end -->",
+    ].join("\n");
+
+    const blockLeadingConfidence = [
+      "<!-- bkit:task 2 start -->",
+      "- [ ] **TASK 2:** Meta line starting with Confidence before Severity",
+      "  **Confidence:** `likely` · **Severity:** HIGH · **Fixable:** true · **Location:** `src/b.ts:20` · **Prior:** `C1-2`",
+      "  - **DONE WHEN:** Fixed in src/b.ts",
+      "  - **TEST FIRST:**",
+      "    - `src/b.test.ts` `fixes b`",
+      "<!-- bkit:task 2 end -->",
+    ].join("\n");
+
+    const report = challengeReport([blockBackticked, blockLeadingConfidence], "CONCERNS", 2);
+    const findings = parseFindings(report, "build-challenge-1.md", "/repo");
+
+    expect(findings).toHaveLength(2);
+    expect(findings[0]).toMatchObject({
+      severity: "HIGH",
+      fixable: true,
+      location: "src/a.ts:10",
+      confidence: "possible",
+      confidenceMarked: true,
+      prior: "C1-1",
+    });
+    expect(findings[1]).toMatchObject({
+      severity: "HIGH",
+      fixable: true,
+      location: "src/b.ts:20",
+      confidence: "likely",
+      confidenceMarked: true,
+      prior: "C1-2",
+    });
+
+    const round1: SnapshotFinding[] = [
+      makeSnapshot({
+        id: "C1-1",
+        severity: "HIGH",
+        location: "src/a.ts:10",
+        title: "Backticked confidence and prior",
+        confidence: "possible",
+      }),
+      makeSnapshot({
+        id: "C1-2",
+        severity: "HIGH",
+        location: "src/b.ts:20",
+        title: "Meta line starting with Confidence before Severity",
+        confidence: "likely",
+      }),
+    ];
+    const assigned = assignFindingIds(findings, {
+      prefix: "C",
+      round: 2,
+      priorIds: new Set(["C1-1", "C1-2"]),
+    });
+    expect(assigned.unknownPrior).toBe(0);
+    expect(assigned.findings.map((f) => f.id)).toEqual(["C1-1", "C1-2"]);
+    const round2Snapshots: SnapshotFinding[] = assigned.findings.map((f) =>
+      makeSnapshot({
+        id: f.id,
+        severity: f.severity,
+        location: f.location,
+        title: f.title,
+        confidence: f.confidence,
+        prior: f.prior,
+      }),
+    );
+    const matched = matchRoundFindings(round2Snapshots, round1);
+    expect(matched.cameBack).toBe(2);
+    expect(matched.findings.map((f) => f.match)).toEqual(["cited", "cited"]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review-findings.ts b/.bkit/core/engine/commands/workflow/review-findings.ts
index a0d132466..17c978d7a 100644
--- a/.bkit/core/engine/commands/workflow/review-findings.ts
+++ b/.bkit/core/engine/commands/workflow/review-findings.ts
@@ -1,8 +1,9 @@
 import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
 import * as path from "node:path";
 
 import type { StatusRow } from "../../ledgers/status.js";
-import { CommandError } from "../lib.js";
+import { CommandError, repoRoot } from "../lib.js";
 import {
   ANY_SPAN,
   nextFence,
@@ -115,17 +116,72 @@ export const severityPairKey = (location: string, title: string): string =>
 /** File path portion of a `path:line` location. */
 export const fileOfLocation = (location: string): string => location.replace(/:\d+$/, "");
 
-/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes). */
+const URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]+:/;
+
+function realPathOrNearest(target: string): string {
+  const abs = path.resolve(target);
+  try {
+    return fs.realpathSync(abs);
+  } catch {
+    const tail: string[] = [];
+    let cur = abs;
+    while (true) {
+      const parent = path.dirname(cur);
+      if (parent === cur) return abs;
+      tail.unshift(path.basename(cur));
+      cur = parent;
+      try {
+        return path.join(fs.realpathSync(cur), ...tail);
+      } catch {
+        // Walk up until an existing ancestor resolves.
+      }
+    }
+  }
+}
+
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce repo containment when `cwd` is given. */
 export function normalizeEvidenceFile(raw: string, cwd?: string): string {
   let p = raw
     .trim()
     .replace(/^`+|`+$/g, "")
-    .trim()
-    .replace(/:\d+(?:-\d+|:\d+)?$/, "")
-    .replace(/\\/g, "/");
-  if (p === "") return "";
-  if (cwd && path.isAbsolute(p)) p = path.relative(cwd, p).split(path.sep).join("/");
-  if (p === "") return "";
+    .trim();
+  if (p === "" || URI_SCHEME.test(p)) return "";
+  p = p.replace(/:\d+(?:-\d+|:\d+)?$/, "").replace(/\\/g, "/");
+  if (p === "" || p === "." || p === "./") return "";
+  if (cwd) {
+    let rootBase = cwd;
+    try {
+      rootBase = repoRoot(cwd);
+    } catch {
+      rootBase = cwd;
+    }
+    const realRoot = realPathOrNearest(rootBase);
+    const realCwd = realPathOrNearest(cwd);
+    const candidate = path.isAbsolute(p) ? p : path.resolve(realCwd, p);
+    const realTarget = realPathOrNearest(candidate);
+    const relRoot = path.relative(realRoot, realTarget).split(path.sep).join("/");
+    if (
+      relRoot === "" ||
+      relRoot === "." ||
+      relRoot === ".." ||
+      relRoot.startsWith("../") ||
+      path.isAbsolute(relRoot)
+    ) {
+      return "";
+    }
+    const relCwd = path.relative(realCwd, realTarget).split(path.sep).join("/");
+    if (
+      relCwd !== "" &&
+      relCwd !== "." &&
+      relCwd !== ".." &&
+      !relCwd.startsWith("../") &&
+      !path.isAbsolute(relCwd)
+    ) {
+      p = relCwd;
+    } else {
+      p = relRoot;
+    }
+  }
   const norm = path.posix.normalize(p).replace(/^\.\//, "");
   return norm === "." || norm === "" ? "" : norm;
 }
@@ -163,12 +219,19 @@ export function metaFields(text: string): Map<string, string> {
   for (const line of lines.slice(titleIdx + 1)) {
     const own = OWN_LINE_FIELD.exec(line);
     if (own) {
-      const rest = own[2]!.trim();
-      const extra = extractInlineFields(line, INLINE_FIELD);
-      if (extra.size > 1) {
-        for (const [k, v] of extra) values.set(k, v);
+      const allMeta = extractInlineFields(line, META);
+      const hasCoreMeta =
+        allMeta.has("Severity") || allMeta.has("Fixable") || allMeta.has("Location");
+      if (hasCoreMeta && !sawMeta) {
+        sawMeta = true;
+        for (const [k, v] of allMeta) values.set(k, v);
       } else {
-        values.set(own[1]!, rest.replace(/[\s·]+$/, ""));
+        const extra = extractInlineFields(line, INLINE_FIELD);
+        if (extra.size > 1) {
+          for (const [k, v] of extra) values.set(k, v);
+        } else {
+          values.set(own[1]!, own[2]!.trim().replace(/[\s·]+$/, ""));
+        }
       }
       continue;
     }
@@ -357,16 +420,23 @@ export function parseFindings(
     const rawEvidence = values.get("Evidence") ?? firstLineFields.get("Evidence");
     const rawPrior = values.get("Prior") ?? firstLineFields.get("Prior");
 
+    const stripTicks = (v: string): string =>
+      v
+        .trim()
+        .replace(/^`+|`+$/g, "")
+        .trim();
     const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
-    const prior = rawPrior?.trim() ? rawPrior.trim().split(/\s/)[0] : undefined;
+    const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
+    const prior = priorToken ? stripTicks(priorToken) : undefined;
 
     let confidence: Confidence = "likely";
     let confidenceMarked = false;
-    if (rawConfidence !== undefined && rawConfidence.trim() !== "") {
-      const norm = rawConfidence.trim().toLowerCase();
+    const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
+    if (cleanedConfidence !== "") {
+      const norm = cleanedConfidence.toLowerCase();
       if (!isConfidence(norm))
         throw refuse(
-          `has **Confidence:** "${rawConfidence.trim()}" outside proven|likely|possible`,
+          `has **Confidence:** "${rawConfidence!.trim()}" outside proven|likely|possible`,
         );
       confidenceMarked = true;
       confidence = norm === "proven" && evidence === undefined ? "likely" : norm;
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index ef55c2421..4c6698050 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -6,7 +6,7 @@ import * as path from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
-import { reviewCommand } from "./review";
+import { EXIT_INVALID_CHECK, EXIT_NO_FINDING, EXIT_NO_STATUS, reviewCommand } from "./review";
 import { findingKey } from "./review-findings";
 
 const dirs: string[] = [];
@@ -983,4 +983,164 @@ describe("bkit review unit", () => {
     expect(artifactText).toContain("### `src/widened.ts`");
     expect(artifactText).toContain("+export const widened = 2; // committed widened change");
   });
+
+  it("review check refuses empty dot and out-of-repo evidence-file paths", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Possible null dereference");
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
+            title: "Possible null dereference",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const baseArgs = [
+      "check",
+      `--file=${statusFile}`,
+      "--step=build-challenge",
+      "--round=1",
+      "--attempt=1",
+      "--id=C1-1",
+      `--key=${key1}`,
+      "--basis=read",
+      "--why=checked evidence path",
+    ];
+    const outsideAbs = path.join(path.dirname(dir), "outside-secret.ts");
+
+    const invalidCases: Array<{ label: string; args: string[] }> = [
+      { label: "empty rejected", args: ["--result=rejected", "--evidence-file="] },
+      {
+        label: "dot confirmed",
+        args: ["--result=confirmed", "--evidence-file=."],
+      },
+      {
+        label: "parent traversal",
+        args: ["--result=rejected", "--evidence-file=../outside.ts"],
+      },
+      {
+        label: "out-of-repo absolute",
+        args: ["--result=rejected", `--evidence-file=${outsideAbs}`],
+      },
+      {
+        label: "uri scheme",
+        args: ["--result=rejected", "--evidence-file=file:///etc/passwd"],
+      },
+    ];
+
+    for (const c of invalidCases) {
+      const res = await runReview([...baseArgs, ...c.args], dir);
+      expect(res.code, `${c.label}: ${res.err}`).toBe(EXIT_INVALID_CHECK);
+    }
+
+    const rowsAfterInvalid = readStatus(statusFile);
+    expect(rowsAfterInvalid.filter((r) => r.type === "finding-check")).toHaveLength(0);
+
+    const valid = await runReview(
+      [...baseArgs, "--result=rejected", "--evidence-file=src/a.ts"],
+      dir,
+    );
+    expect(valid.code, valid.err).toBe(0);
+    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
+    expect(checkRows).toHaveLength(1);
+    expect(checkRows[0]?.evidence).toEqual({ run: "", files: ["src/a.ts"] });
+  });
+
+  it("review check refuses a round that has no step-done snapshot instead of falling back to an earlier round", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 finding");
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
+            title: "Round-1 finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+    ]);
+
+    const res = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=confirmed",
+        "--basis=ran",
+        "--why=attempted check against non-existent round 2 snapshot",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+
+    expect(res.code, res.err).toBe(EXIT_NO_FINDING);
+    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
+    expect(checkRows).toHaveLength(0);
+  });
+
+  it("review open exits EXIT_NO_STATUS with structured error on malformed or null status.jsonl lines", async () => {
+    const { dir, statusFile } = initTempRepo(5);
+    const validLine = JSON.stringify({
+      type: "workflow-started",
+      workflow: "build",
+      at: "2026-12-14T10:00:00Z",
+    });
+
+    fs.writeFileSync(statusFile, `${validLine}\n{malformed json\n`);
+    const malformed = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`],
+      dir,
+    );
+    expect(malformed.code, malformed.err).toBe(EXIT_NO_STATUS);
+    expect(malformed.err).toContain("[bkit-review]");
+    expect(malformed.err).toMatch(/line\s*2\b/i);
+
+    fs.writeFileSync(statusFile, `${validLine}\nnull\n`);
+    const nullRow = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`],
+      dir,
+    );
+    expect(nullRow.code, nullRow.err).toBe(EXIT_NO_STATUS);
+    expect(nullRow.err).toContain("[bkit-review]");
+    expect(nullRow.err).toMatch(/line\s*2\b/i);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 361978c29..62e3012b9 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -5,7 +5,12 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 
 import { clampLogPath } from "../../ledgers/clamp-log.js";
-import { appendLine, statusTimestamp, type StatusRow } from "../../ledgers/status.js";
+import {
+  appendLine,
+  parseStatusLines,
+  statusTimestamp,
+  type StatusRow,
+} from "../../ledgers/status.js";
 import { CommandError, EXIT, type CommandSpec } from "../lib.js";
 import {
   appendRecord,
@@ -55,12 +60,15 @@ const CHECK_BASES: readonly CheckBasis[] = ["ran", "read"];
 const MAX_CHECK_TEXT = 500;
 
 function readStatusRows(filePath: string): StatusRow[] {
-  return fs
-    .readFileSync(filePath, "utf-8")
-    .split(/\r?\n/)
-    .map((l) => l.trim())
-    .filter(Boolean)
-    .map((l) => JSON.parse(l) as StatusRow);
+  const parsed = parseStatusLines(fs.readFileSync(filePath, "utf-8"), filePath);
+  if ("problem" in parsed) {
+    throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${parsed.line}: ${parsed.problem}`);
+  }
+  const arrayIdx = parsed.rows.findIndex((r) => Array.isArray(r));
+  if (arrayIdx !== -1) {
+    throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${arrayIdx + 1}: not a JSON object`);
+  }
+  return parsed.rows;
 }
 
 function inferWorkflow(step: string, rows: readonly StatusRow[], explicit?: string): string {
@@ -89,7 +97,7 @@ function latestStepSnapshot(
   const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
   const matching =
     round !== undefined
-      ? (stepRows.filter((r) => r.round === round).at(-1) ?? stepRows.at(-1))
+      ? stepRows.filter((r) => (typeof r.round === "number" ? r.round : 1) === round).at(-1)
       : stepRows.at(-1);
   if (!matching) return { findings: [], round: round ?? 1 };
   const rowRound = typeof matching.round === "number" ? matching.round : 1;
@@ -684,9 +692,44 @@ export const reviewCommand: CommandSpec = {
         }
         const result = resultRaw as CheckResult;
         const basis = basisRaw as CheckBasis;
-        const evidenceFiles = [
-          ...new Set(rawFiles.map((f) => normalizeEvidenceFile(f, ctx.cwd)).filter(Boolean)),
-        ];
+        const normalizedFiles: string[] = [];
+        for (const rawFile of rawFiles) {
+          const trimmed = rawFile
+            .trim()
+            .replace(/^`+|`+$/g, "")
+            .trim();
+          if (
+            trimmed === "" ||
+            trimmed === "." ||
+            trimmed === "./" ||
+            /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(trimmed) ||
+            trimmed === ".." ||
+            trimmed.startsWith("../") ||
+            trimmed.startsWith("..\\")
+          ) {
+            throw new CommandError(
+              EXIT_INVALID_CHECK,
+              `invalid --evidence-file "${rawFile}": must be a non-empty repo-relative path`,
+            );
+          }
+          const norm = normalizeEvidenceFile(rawFile, ctx.cwd);
+          if (
+            norm === "" ||
+            norm === "." ||
+            norm === ".." ||
+            norm.startsWith("../") ||
+            norm.startsWith("/") ||
+            path.isAbsolute(norm) ||
+            /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm)
+          ) {
+            throw new CommandError(
+              EXIT_INVALID_CHECK,
+              `invalid --evidence-file "${rawFile}": must stay within the repository root`,
+            );
+          }
+          normalizedFiles.push(norm);
+        }
+        const evidenceFiles = [...new Set(normalizedFiles)];
         if (result === "rejected" && evidenceFiles.length === 0 && runRaw.trim() === "") {
           throw new CommandError(
             EXIT_INVALID_CHECK,
diff --git a/DETAILS.md b/DETAILS.md
index 42171f881..25748e3d9 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2563 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2567 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/challenge.js b/dist/commands/workflow/challenge.js
index 90c35f827..d580d0f2f 100644
--- a/dist/commands/workflow/challenge.js
+++ b/dist/commands/workflow/challenge.js
@@ -27,7 +27,7 @@ import { appendLine, statusTimestamp } from "../../ledgers/status.js";
 import { CommandError, DEV, EXIT, git, runGit } from "../lib.js";
 import { EXIT_BASE, diffNumstat } from "./context.js";
 import { defaultRange } from "./feature-base.js";
-import { decisionItems } from "./open-decision.js";
+import { decisionHeader, decisionItems } from "./open-decision.js";
 import { EXIT_ROW_REFUSED, EXIT_STAGE, appendLedgerRows } from "./ledgers.js";
 import { challengeGroupTitle, derivedTestMatrix, parsePlanBlocks, spansOf, testTier, } from "./plan-blocks.js";
 import { readBkitConfig } from "../../shared/settings.js";
@@ -119,6 +119,15 @@ export function resolveAcceptedFindings(opts) {
         const text = opts.read(file);
         if (text === null)
             continue;
+        const header = decisionHeader(text);
+        const questionHeader = header.Question?.trim();
+        if (questionHeader !== undefined && questionHeader !== "" && questionHeader !== "CHALLENGE") {
+            continue;
+        }
+        const fromHeader = header.From?.trim();
+        if (fromHeader !== undefined && fromHeader !== "" && fromHeader !== "challenge") {
+            continue;
+        }
         if (activeRunAt !== undefined) {
             const runHeader = /^Run:[ \t]*(\S+)/m.exec(text)?.[1];
             if (runHeader !== undefined && runHeader.includes("T") && runHeader !== activeRunAt)
diff --git a/dist/commands/workflow/review-findings.js b/dist/commands/workflow/review-findings.js
index d3ffc6166..bb5fb516f 100644
--- a/dist/commands/workflow/review-findings.js
+++ b/dist/commands/workflow/review-findings.js
@@ -1,6 +1,7 @@
 import { spawnSync } from "node:child_process";
+import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError } from "../lib.js";
+import { CommandError, repoRoot } from "../lib.js";
 import { ANY_SPAN, nextFence, parsePlanBlocks, TASK_HEAD, } from "./plan-blocks.js";
 /** Exit code: a report is not in task-block form or carries an invalid field value. */
 export const EXIT_OLD_FORMAT = 22;
@@ -19,20 +20,73 @@ export const findingKey = (location, severity, title) => `${location}|${severity
 export const severityPairKey = (location, title) => `${location}|${normalizedTitle(title)}`;
 /** File path portion of a `path:line` location. */
 export const fileOfLocation = (location) => location.replace(/:\d+$/, "");
-/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes). */
+const URI_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]+:/;
+function realPathOrNearest(target) {
+    const abs = path.resolve(target);
+    try {
+        return fs.realpathSync(abs);
+    }
+    catch {
+        const tail = [];
+        let cur = abs;
+        while (true) {
+            const parent = path.dirname(cur);
+            if (parent === cur)
+                return abs;
+            tail.unshift(path.basename(cur));
+            cur = parent;
+            try {
+                return path.join(fs.realpathSync(cur), ...tail);
+            }
+            catch {
+                // Walk up until an existing ancestor resolves.
+            }
+        }
+    }
+}
+/** Normalise a repo-relative file path (stripping `:line` / `:start-end`, `./`, and backslashes) and enforce repo containment when `cwd` is given. */
 export function normalizeEvidenceFile(raw, cwd) {
     let p = raw
         .trim()
         .replace(/^`+|`+$/g, "")
-        .trim()
-        .replace(/:\d+(?:-\d+|:\d+)?$/, "")
-        .replace(/\\/g, "/");
-    if (p === "")
+        .trim();
+    if (p === "" || URI_SCHEME.test(p))
         return "";
-    if (cwd && path.isAbsolute(p))
-        p = path.relative(cwd, p).split(path.sep).join("/");
-    if (p === "")
+    p = p.replace(/:\d+(?:-\d+|:\d+)?$/, "").replace(/\\/g, "/");
+    if (p === "" || p === "." || p === "./")
         return "";
+    if (cwd) {
+        let rootBase = cwd;
+        try {
+            rootBase = repoRoot(cwd);
+        }
+        catch {
+            rootBase = cwd;
+        }
+        const realRoot = realPathOrNearest(rootBase);
+        const realCwd = realPathOrNearest(cwd);
+        const candidate = path.isAbsolute(p) ? p : path.resolve(realCwd, p);
+        const realTarget = realPathOrNearest(candidate);
+        const relRoot = path.relative(realRoot, realTarget).split(path.sep).join("/");
+        if (relRoot === "" ||
+            relRoot === "." ||
+            relRoot === ".." ||
+            relRoot.startsWith("../") ||
+            path.isAbsolute(relRoot)) {
+            return "";
+        }
+        const relCwd = path.relative(realCwd, realTarget).split(path.sep).join("/");
+        if (relCwd !== "" &&
+            relCwd !== "." &&
+            relCwd !== ".." &&
+            !relCwd.startsWith("../") &&
+            !path.isAbsolute(relCwd)) {
+            p = relCwd;
+        }
+        else {
+            p = relRoot;
+        }
+    }
     const norm = path.posix.normalize(p).replace(/^\.\//, "");
     return norm === "." || norm === "" ? "" : norm;
 }
@@ -68,14 +122,22 @@ export function metaFields(text) {
     for (const line of lines.slice(titleIdx + 1)) {
         const own = OWN_LINE_FIELD.exec(line);
         if (own) {
-            const rest = own[2].trim();
-            const extra = extractInlineFields(line, INLINE_FIELD);
-            if (extra.size > 1) {
-                for (const [k, v] of extra)
+            const allMeta = extractInlineFields(line, META);
+            const hasCoreMeta = allMeta.has("Severity") || allMeta.has("Fixable") || allMeta.has("Location");
+            if (hasCoreMeta && !sawMeta) {
+                sawMeta = true;
+                for (const [k, v] of allMeta)
                     values.set(k, v);
             }
             else {
-                values.set(own[1], rest.replace(/[\s·]+$/, ""));
+                const extra = extractInlineFields(line, INLINE_FIELD);
+                if (extra.size > 1) {
+                    for (const [k, v] of extra)
+                        values.set(k, v);
+                }
+                else {
+                    values.set(own[1], own[2].trim().replace(/[\s·]+$/, ""));
+                }
             }
             continue;
         }
@@ -237,12 +299,18 @@ export function parseFindings(text, source, cwd, warn) {
         const rawConfidence = values.get("Confidence") ?? firstLineFields.get("Confidence");
         const rawEvidence = values.get("Evidence") ?? firstLineFields.get("Evidence");
         const rawPrior = values.get("Prior") ?? firstLineFields.get("Prior");
+        const stripTicks = (v) => v
+            .trim()
+            .replace(/^`+|`+$/g, "")
+            .trim();
         const evidence = rawEvidence?.trim() ? rawEvidence.trim() : undefined;
-        const prior = rawPrior?.trim() ? rawPrior.trim().split(/\s/)[0] : undefined;
+        const priorToken = rawPrior ? (stripTicks(rawPrior).split(/\s/)[0] ?? "") : "";
+        const prior = priorToken ? stripTicks(priorToken) : undefined;
         let confidence = "likely";
         let confidenceMarked = false;
-        if (rawConfidence !== undefined && rawConfidence.trim() !== "") {
-            const norm = rawConfidence.trim().toLowerCase();
+        const cleanedConfidence = rawConfidence !== undefined ? stripTicks(rawConfidence) : "";
+        if (cleanedConfidence !== "") {
+            const norm = cleanedConfidence.toLowerCase();
             if (!isConfidence(norm))
                 throw refuse(`has **Confidence:** "${rawConfidence.trim()}" outside proven|likely|possible`);
             confidenceMarked = true;
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index dc4b11179..25696f6eb 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -3,7 +3,7 @@ import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { clampLogPath } from "../../ledgers/clamp-log.js";
-import { appendLine, statusTimestamp } from "../../ledgers/status.js";
+import { appendLine, parseStatusLines, statusTimestamp, } from "../../ledgers/status.js";
 import { CommandError, EXIT } from "../lib.js";
 import { appendRecord, DIFF_GUARD, PARTIAL_MARK, rawDirFor, tryWriteDiffArtifact, } from "./context.js";
 import { resolveAcceptedFindings } from "./challenge.js";
@@ -31,12 +31,15 @@ const CHECK_RESULTS = ["confirmed", "rejected", "unsettled"];
 const CHECK_BASES = ["ran", "read"];
 const MAX_CHECK_TEXT = 500;
 function readStatusRows(filePath) {
-    return fs
-        .readFileSync(filePath, "utf-8")
-        .split(/\r?\n/)
-        .map((l) => l.trim())
-        .filter(Boolean)
-        .map((l) => JSON.parse(l));
+    const parsed = parseStatusLines(fs.readFileSync(filePath, "utf-8"), filePath);
+    if ("problem" in parsed) {
+        throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${parsed.line}: ${parsed.problem}`);
+    }
+    const arrayIdx = parsed.rows.findIndex((r) => Array.isArray(r));
+    if (arrayIdx !== -1) {
+        throw new CommandError(EXIT_NO_STATUS, `${filePath} line ${arrayIdx + 1}: not a JSON object`);
+    }
+    return parsed.rows;
 }
 function inferWorkflow(step, rows, explicit) {
     if (explicit)
@@ -64,7 +67,7 @@ function stepPrefix(step) {
 function latestStepSnapshot(active, step, round) {
     const stepRows = active.filter((r) => r.type === "step-done" && r.step === step);
     const matching = round !== undefined
-        ? (stepRows.filter((r) => r.round === round).at(-1) ?? stepRows.at(-1))
+        ? stepRows.filter((r) => (typeof r.round === "number" ? r.round : 1) === round).at(-1)
         : stepRows.at(-1);
     if (!matching)
         return { findings: [], round: round ?? 1 };
@@ -575,9 +578,34 @@ export const reviewCommand = {
                 }
                 const result = resultRaw;
                 const basis = basisRaw;
-                const evidenceFiles = [
-                    ...new Set(rawFiles.map((f) => normalizeEvidenceFile(f, ctx.cwd)).filter(Boolean)),
-                ];
+                const normalizedFiles = [];
+                for (const rawFile of rawFiles) {
+                    const trimmed = rawFile
+                        .trim()
+                        .replace(/^`+|`+$/g, "")
+                        .trim();
+                    if (trimmed === "" ||
+                        trimmed === "." ||
+                        trimmed === "./" ||
+                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(trimmed) ||
+                        trimmed === ".." ||
+                        trimmed.startsWith("../") ||
+                        trimmed.startsWith("..\\")) {
+                        throw new CommandError(EXIT_INVALID_CHECK, `invalid --evidence-file "${rawFile}": must be a non-empty repo-relative path`);
+                    }
+                    const norm = normalizeEvidenceFile(rawFile, ctx.cwd);
+                    if (norm === "" ||
+                        norm === "." ||
+                        norm === ".." ||
+                        norm.startsWith("../") ||
+                        norm.startsWith("/") ||
+                        path.isAbsolute(norm) ||
+                        /^[a-zA-Z][a-zA-Z0-9+.-]+:/.test(norm)) {
+                        throw new CommandError(EXIT_INVALID_CHECK, `invalid --evidence-file "${rawFile}": must stay within the repository root`);
+                    }
+                    normalizedFiles.push(norm);
+                }
+                const evidenceFiles = [...new Set(normalizedFiles)];
                 if (result === "rejected" && evidenceFiles.length === 0 && runRaw.trim() === "") {
                     throw new CommandError(EXIT_INVALID_CHECK, "--result=rejected requires evidence (--evidence-file or --run)");
                 }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9cd1e108d..59d5a2b77 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2563 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2567 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -295,8 +295,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review["review<br/>22 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>67 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review["review<br/>24 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
@@ -415,6 +415,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|17| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|17| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
@@ -442,7 +443,6 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|14| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
-  n_bkit_core_engine_commands_workflow_review -->|14| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_roadmap -->|14| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
@@ -626,6 +626,7 @@ flowchart LR
   n_bkit_core_engine_tools_instructions_sources -->|6| n_bkit_core_engine_install_shell_permissions
   n_bkit_core_engine_checks_tips_catalogue -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_commands_workflow_context
   style gncustom_health_checks fill:#8250df0a,stroke:#8250df,stroke-width:2px
   style gncustom_install_engine fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
   style gncustom_telemetry fill:#0969da0a,stroke:#0969da,stroke-width:2px
@@ -1017,6 +1018,7 @@ flowchart LR
   linkStyle 269 stroke:#59636e80,stroke-width:2px
   linkStyle 270 stroke:#59636e80,stroke-width:2px
   linkStyle 271 stroke:#59636e80,stroke-width:2px
+  linkStyle 272 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
