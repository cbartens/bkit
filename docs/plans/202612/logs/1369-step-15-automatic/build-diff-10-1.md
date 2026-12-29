diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index ffe7b0a2d..9ab5da2ce 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -9,8 +9,11 @@ import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
 import { type StatusEvent, type StatusRow, appendLine, recordAction } from "../../ledgers/status";
 import { foldFrom, SCHEMA, totalsProblem, validate } from "../../ledgers/telemetry";
+import { runCommand, type CommandSpec } from "../lib";
 import { appendLedgerRows } from "./ledgers";
-import { readStatusEvents } from "./status";
+import { readStatusEvents, readStatusRows } from "./status";
+import { blockHash } from "./test-identity";
+import { testsReplayVerb } from "./test-proof";
 import {
   agentContextBlock,
   antigravityTranscripts,
@@ -5849,4 +5852,182 @@ describe("five-way time split helpers in run-facts", () => {
       ownerWaivers: 1,
     });
   });
+
+  it(
+    "resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key",
+    TIMEOUT,
+    async () => {
+      const replayGroup: CommandSpec = {
+        noun: "tests",
+        summary: "test-proof retry harness",
+        verbs: { replay: testsReplayVerb },
+      };
+      const runApply = async (cwd: string, statusPath: string, verdictPath: string) =>
+        runCommand(
+          [
+            "tests",
+            "replay",
+            "--apply",
+            `--file=${statusPath}`,
+            "--workflow=build",
+            `--verdict=${verdictPath}`,
+            "--json",
+          ],
+          [replayGroup],
+          { classicVerbs: new Set(), cwd, io: { stdout: () => {}, stderr: () => {} } },
+        );
+
+      const { cwd } = repo();
+      const testBody = ['it("t1", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+      write(cwd, "tests/a.test.ts", testBody);
+      const blob = git(cwd, "hash-object", "-w", "tests/a.test.ts");
+      const fileSha = createHash("sha256").update(testBody, "utf-8").digest("hex");
+      const block = blockHash(testBody, "t1");
+      const evidenceHash = "e".repeat(64);
+      const statusPath = path.join(cwd, "logs", "status.jsonl");
+      const verdictPath = path.join(cwd, "logs", "build-test-proof-1.md");
+
+      const seedStatus = (targetStatus: string) => {
+        write(
+          cwd,
+          path.relative(cwd, targetStatus),
+          [
+            { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
+            {
+              type: "test-replay-receipt",
+              workflow: "build",
+              run: 1,
+              at: "2026-12-27T00:01:00Z",
+              evidenceHash,
+              task: 1,
+              originTask: 1,
+              test: "tests/a.test.ts",
+              testName: "t1",
+              candidateBlob: blob,
+              candidateFileSha256: fileSha,
+              candidateBlock: block,
+              originalRed: { state: "red", blob, block },
+              testDiff: "",
+              preFixSha: "1".repeat(40),
+              replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+              candidatePassed: true,
+            },
+          ]
+            .map((r) => JSON.stringify(r))
+            .join("\n") + "\n",
+        );
+      };
+
+      const ownerVerdict = [
+        "Verdict: CONCERNS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "### Task 1 — `tests/a.test.ts` :: `t1`",
+        "- **Proof:** OWNER_REQUIRED",
+        `- **evidenceHash:** \`${evidenceHash}\``,
+        "- **failingAssertion:** `none`",
+        "- **rationale:** needs owner review",
+        "",
+      ].join("\n");
+
+      const cleanVerdict = [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "### Task 1 — `tests/a.test.ts` :: `t1`",
+        "- **Proof:** REPLAY_PROVEN",
+        `- **evidenceHash:** \`${evidenceHash}\``,
+        "- **failingAssertion:** `expect(1).toBe(1)`",
+        "- **rationale:** clean retry proved replay",
+        "",
+      ].join("\n");
+
+      // Scenario 1: OWNER_REQUIRED followed by a malformed retry preserves verdictOwnerRequired: 1,
+      // then a clean retry resets verdictOwnerRequired back to 0.
+      seedStatus(statusPath);
+      fs.writeFileSync(verdictPath, ownerVerdict);
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictOwnerRequired: 1,
+      });
+
+      fs.writeFileSync(verdictPath, "Verdict: PASS\nmissing verdict end marker\n");
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictOwnerRequired: 1,
+        reviewerErrors: 1,
+      });
+
+      fs.writeFileSync(verdictPath, cleanVerdict);
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictReplayProven: 1,
+        verdictOwnerRequired: 0,
+      });
+
+      // Scenario 2: Superseded test-proof rows for the same (task, test, testName) with different proofIds
+      // must fold by test key instead of double-counting both history-equivalent and red-replayed.
+      const supersededRows: StatusRow[] = [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
+        {
+          type: "test-proof",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-27T00:05:00Z",
+          proofId: "proof-old",
+          evidenceHash: "ev-1",
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "t1",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: block,
+          outcome: "history-equivalent",
+          originalRed: { state: "red", blob, block },
+          testDiff: "",
+          preFixSha: null,
+          replayFailure: null,
+          candidatePassed: true,
+          reviewer: {
+            artifact: "logs/build-test-proof-1.md",
+            verdict: "HISTORY_EQUIVALENT",
+            assertion: "expect(1).toBe(1)",
+            rationale: "initial history classification",
+          },
+        },
+        {
+          type: "test-proof",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-27T00:06:00Z",
+          proofId: "proof-new",
+          evidenceHash: "ev-2",
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "t1",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: block,
+          outcome: "red-replayed",
+          originalRed: { state: "red", blob, block },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replayFailure: { message: "expected 1" },
+          candidatePassed: true,
+          reviewer: {
+            artifact: "logs/build-test-proof-1.md",
+            verdict: "REPLAY_PROVEN",
+            assertion: "expect(1).toBe(1)",
+            rationale: "superseded by replay proof",
+          },
+        },
+      ];
+      expect(buildBlock(supersededRows, [], []).testProof).toMatchObject({
+        verdictReplayProven: 1,
+        verdictHistoryEquivalent: 0,
+      });
+    },
+  );
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index af7aa7531..bec7520e0 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -601,10 +601,13 @@ export function buildBlock(
     }
     const latestProofs = new Map<string, Record<string, unknown>>();
     for (const r of proofRows) {
-      const k =
-        typeof r.proofId === "string"
+      const hasTestKey =
+        r.task !== undefined || typeof r.test === "string" || typeof r.testName === "string";
+      const k = hasTestKey
+        ? `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`
+        : typeof r.proofId === "string"
           ? r.proofId
-          : `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`;
+          : "";
       latestProofs.set(k, r);
     }
     const replaySkippedByReason: Record<string, number> = {};
@@ -649,7 +652,9 @@ export function buildBlock(
     for (const r of applyRows) {
       if (typeof r.reviewerErrors === "number") reviewerErrors += r.reviewerErrors;
       if (typeof r.hashDriftRefusals === "number") hashDriftRefusals += r.hashDriftRefusals;
-      if (typeof r.ownerRequired === "number") applyOwnerRequired = r.ownerRequired;
+      if (r.malformed !== true && typeof r.ownerRequired === "number") {
+        applyOwnerRequired = r.ownerRequired;
+      }
     }
     verdictOwnerRequired += applyOwnerRequired;
     const unprovenFileCache = new Map<string, boolean>();
diff --git a/.bkit/core/engine/commands/workflow/test-identity.test.ts b/.bkit/core/engine/commands/workflow/test-identity.test.ts
index e53d06c6f..b7c0e1db3 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.test.ts
@@ -185,4 +185,29 @@ describe("test-identity", () => {
       fs.rmSync(outside, { recursive: true, force: true });
     }
   });
+
+  it("rejects existing directory paths in resolveContainedPath with and without allowMissing", () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-contain-dir-")));
+    try {
+      fs.mkdirSync(path.join(root, "tests", "subdir"), { recursive: true });
+      fs.writeFileSync(path.join(root, "tests", "subdir", "ok.test.ts"), "ok");
+      fs.symlinkSync(path.join(root, "tests", "subdir"), path.join(root, "tests", "dir-link"));
+
+      expect(resolveContainedPath(root, "tests/subdir/ok.test.ts")).toBe(
+        path.join(root, "tests", "subdir", "ok.test.ts"),
+      );
+      expect(resolveContainedPath(root, "tests/subdir/ok.test.ts", { allowMissing: true })).toBe(
+        path.join(root, "tests", "subdir", "ok.test.ts"),
+      );
+      expect(resolveContainedPath(root, "tests/subdir")).toBeNull();
+      expect(resolveContainedPath(root, "tests/subdir", { allowMissing: true })).toBeNull();
+      expect(resolveContainedPath(root, "tests/dir-link")).toBeNull();
+      expect(resolveContainedPath(root, "tests/dir-link", { allowMissing: true })).toBeNull();
+      expect(resolveContainedPath(root, "tests/subdir/new.test.ts", { allowMissing: true })).toBe(
+        path.join(root, "tests", "subdir", "new.test.ts"),
+      );
+    } finally {
+      fs.rmSync(root, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-identity.ts b/.bkit/core/engine/commands/workflow/test-identity.ts
index fea43731b..9e3ef61f6 100644
--- a/.bkit/core/engine/commands/workflow/test-identity.ts
+++ b/.bkit/core/engine/commands/workflow/test-identity.ts
@@ -389,6 +389,7 @@ export function resolveContainedPath(
     try {
       const targetReal = fs.realpathSync(candidate);
       if (!isWithinRoot(targetReal, rootReal)) return null;
+      if (!fs.statSync(targetReal).isFile()) return null;
       return targetReal;
     } catch {
       return null;
@@ -420,7 +421,13 @@ export function resolveContainedPath(
       cur = next;
     }
   }
-  return isWithinRoot(cur, rootReal) ? cur : null;
+  if (!isWithinRoot(cur, rootReal)) return null;
+  try {
+    if (!fs.statSync(cur).isFile()) return null;
+  } catch {
+    return null;
+  }
+  return cur;
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
index 0bf023209..b0cdd4fe3 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -2207,4 +2207,464 @@ describe("test-proof (WS-2)", () => {
     const applyRow = rows.find((r) => r.type === "test-proof-apply");
     expect(Number(applyRow?.reviewerErrors)).toBeGreaterThanOrEqual(1);
   });
+
+  it("does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const bodyA = ['it("case a", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const absA = path.join(root, "tests/a.test.ts");
+    fs.writeFileSync(absA, bodyA);
+    git("add", "package.json", "tests/a.test.ts");
+    git("commit", "-qm", "init");
+
+    const blobA = git("hash-object", absA);
+    const hashA = "a".repeat(64);
+    const hashB = "b".repeat(64);
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
+
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash: hashA,
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: blobA,
+          candidateFileSha256: sha256(bodyA),
+          candidateBlock: blockHash(bodyA, "case a"),
+          originalRed: { state: "vacuous", blob: blobA, block: blockHash(bodyA, "case a") },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    fs.writeFileSync(
+      verdictPath,
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Test Proof",
+        "",
+        "## Verdicts",
+        "",
+        "### Task 1 — `tests/a.test.ts` :: `case a`",
+        `- **evidenceHash:** \`${hashA}\``,
+        "- **failingAssertion:** `expect(1).toBe(1)`",
+        "- **rationale:** omitted Proof line",
+        "",
+        "### Task 2 — tests/b.test.ts :: case b",
+        "- **Proof:** REPLAY_PROVEN",
+        `- **evidenceHash:** \`${hashB}\``,
+        "- **failingAssertion:** `expect(2).toBe(2)`",
+        "- **rationale:** unparsed heading should not leak Proof into Task 1",
+        "",
+      ].join("\n"),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ applied: [], repairable: true });
+    expect(readJsonl(statusPath).filter(isProofRow)).toHaveLength(0);
+    expect(res.json?.rejected).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({ reason: "invalid Proof: missing" }),
+        expect.objectContaining({ reason: "unparsed task heading" }),
+      ]),
+    );
+  });
+
+  it("round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const pipeName = "accepts PASS | FAIL verdicts";
+    const tickName = "handles `code` spans";
+    const body = [
+      `it("${pipeName}", () => {`,
+      "  expect(1).toBe(1);",
+      "});",
+      `it("${tickName}", () => {`,
+      "  expect(2).toBe(2);",
+      "});",
+      "",
+    ].join("\n");
+    const abs = path.join(root, "tests/special.test.ts");
+    fs.writeFileSync(abs, body);
+    git("add", "package.json", "tests/special.test.ts");
+    git("commit", "-qm", "init");
+
+    const blob = git("hash-object", abs);
+    const fileSha = sha256(body);
+    const pipeBlock = blockHash(body, pipeName);
+    const tickBlock = blockHash(body, tickName);
+    const hash1 = "1".repeat(64);
+    const hash2 = "2".repeat(64);
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
+
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash: hash1,
+          task: 1,
+          originTask: 1,
+          test: "tests/special.test.ts",
+          testName: pipeName,
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: pipeBlock,
+          originalRed: { state: "vacuous", blob, block: pipeBlock },
+          testDiff: "",
+          preFixSha: "a".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected PASS" },
+          candidatePassed: true,
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:01Z",
+          evidenceHash: hash2,
+          task: 2,
+          originTask: 2,
+          test: "tests/special.test.ts",
+          testName: tickName,
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: tickBlock,
+          originalRed: { state: "vacuous", blob, block: tickBlock },
+          testDiff: "",
+          preFixSha: "a".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected code" },
+          candidatePassed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const packet = sealEvidencePacket({
+      cwd: root,
+      run: 1,
+      items: [
+        {
+          task: 1,
+          originTask: 1,
+          test: "tests/special.test.ts",
+          testName: pipeName,
+          evidenceHash: hash1,
+          planFailsOn: "fails on pipe verdict",
+          replayStatus: "red",
+          candidatePassed: true,
+          originalRedState: "vacuous",
+          preFixSha: "a".repeat(40),
+          replayFailureMessage: "expected PASS",
+        },
+        {
+          task: 2,
+          originTask: 2,
+          test: "tests/special.test.ts",
+          testName: tickName,
+          evidenceHash: hash2,
+          planFailsOn: "fails on backtick span",
+          replayStatus: "red",
+          candidatePassed: true,
+          originalRedState: "vacuous",
+          preFixSha: "a".repeat(40),
+          replayFailureMessage: "expected code",
+        },
+      ],
+    });
+
+    const heading1 = packet.split("\n").find((line) => line.startsWith("## Task 1 — "));
+    const heading2 = packet.split("\n").find((line) => line.startsWith("## Task 2 — "));
+    expect(heading1).toBeDefined();
+    expect(heading2).toBeDefined();
+
+    // Table rows above the untrusted fence must keep escaped pipes so columns stay intact.
+    const [header = ""] = packet.split(FENCE_OPEN);
+    const tableRow1 = header.split("\n").find((line) => line.startsWith("| 1 | 1 |"));
+    expect(tableRow1).toContain("\\|");
+
+    fs.writeFileSync(
+      verdictPath,
+      [
+        "Verdict: PASS",
+        "",
+        "<!-- verdict:end -->",
+        "",
+        "# Build Test Proof",
+        "",
+        "## Verdicts",
+        "",
+        heading1!.replace(/^## /, "### "),
+        "- **Proof:** REPLAY_PROVEN",
+        `- **evidenceHash:** \`${hash1}\``,
+        "- **failingAssertion:** `expect(1).toBe(1)`",
+        "- **rationale:** reproduced pipe verdict failure",
+        "",
+        heading2!.replace(/^## /, "### "),
+        "- **Proof:** REPLAY_PROVEN",
+        `- **evidenceHash:** \`${hash2}\``,
+        "- **failingAssertion:** `expect(2).toBe(2)`",
+        "- **rationale:** reproduced backtick span failure",
+        "",
+      ].join("\n"),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ rejected: [], repairable: false });
+    expect(res.json?.applied).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          task: 1,
+          test: "tests/special.test.ts",
+          testName: pipeName,
+          outcome: "red-replayed",
+        }),
+        expect.objectContaining({
+          task: 2,
+          test: "tests/special.test.ts",
+          testName: tickName,
+          outcome: "red-replayed",
+        }),
+      ]),
+    );
+    expect(readJsonl(statusPath).filter(isProofRow)).toHaveLength(2);
+  });
+
+  it("does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    fs.mkdirSync(path.join(root, ".bkit"), { recursive: true });
+
+    const bodyA = ['it("case a", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const bodyB = ['it("case b", () => {', "  expect(2).toBe(2);", "});", ""].join("\n");
+    const absA = path.join(root, "tests/a.test.ts");
+    const absB = path.join(root, "tests/b.test.ts");
+    fs.writeFileSync(absA, bodyA);
+    fs.writeFileSync(absB, bodyB);
+    git("add", "package.json", "tests/a.test.ts", "tests/b.test.ts");
+    git("commit", "-qm", "init");
+
+    const blobA = git("hash-object", absA);
+    const blobB = git("hash-object", absB);
+    const blockA = blockHash(bodyA, "case a");
+    const blockB = blockHash(bodyB, "case b");
+    const hashA = "a".repeat(64);
+    const hashB = "b".repeat(64);
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
+
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash: hashA,
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: blobA,
+          candidateFileSha256: sha256(bodyA),
+          candidateBlock: blockA,
+          originalRed: { state: "vacuous", blob: blobA, block: blockA },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+        {
+          type: "test-proof",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:30Z",
+          proofId: sha256(`${hashA}:red-replayed`).slice(0, 16),
+          evidenceHash: hashA,
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: blobA,
+          candidateFileSha256: sha256(bodyA),
+          candidateBlock: blockA,
+          outcome: "red-replayed",
+          originalRed: { state: "vacuous", blob: blobA, block: blockA },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replayFailure: { message: "expected 1" },
+          candidatePassed: true,
+          reviewer: {
+            artifact: "logs/build-test-proof-1.md",
+            verdict: "REPLAY_PROVEN",
+            assertion: "expect(1).toBe(1)",
+            rationale: "already proved in pass 1",
+          },
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:02:00Z",
+          evidenceHash: hashB,
+          task: 2,
+          originTask: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          candidateBlob: blobB,
+          candidateFileSha256: sha256(bodyB),
+          candidateBlock: blockB,
+          originalRed: { state: "vacuous", blob: blobB, block: blockB },
+          testDiff: "",
+          preFixSha: "2".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 2" },
+          candidatePassed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    fs.writeFileSync(
+      verdictPath,
+      renderVerdictArtifact("PASS", [
+        {
+          task: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          proof: "REPLAY_PROVEN",
+          evidenceHash: hashB,
+          failingAssertion: "expect(2).toBe(2)",
+          rationale: "reproduced failure for remaining unproven test",
+        },
+      ]),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ rejected: [], repairable: false });
+    expect(res.json?.applied).toEqual([
+      expect.objectContaining({
+        task: 2,
+        test: "tests/b.test.ts",
+        testName: "case b",
+        outcome: "red-replayed",
+      }),
+    ]);
+
+    const rows = readJsonl(statusPath);
+    expect(rows.filter(isProofRow)).toHaveLength(2);
+    const errorApplyRows = rows
+      .filter((r) => r.type === "test-proof-apply")
+      .filter((r) => Number(r.reviewerErrors) > 0);
+    expect(errorApplyRows).toHaveLength(0);
+    expect(readIfExists(path.join(root, ".bkit", "friction.jsonl"))).toBe("");
+  });
+
+  it("safe-skips directory test paths as file-missing instead of crashing with EISDIR", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests", "dir-as-test"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    fs.writeFileSync(path.join(root, "tests", "dir-as-test", "keep.txt"), "x\n");
+    git("add", "package.json", "tests/dir-as-test/keep.txt");
+    git("commit", "-qm", "init");
+    const sha1 = git("rev-parse", "HEAD");
+
+    const planPath = path.join(root, "plan.md");
+    fs.writeFileSync(
+      planPath,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Dir path",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Dir task",
+        "  - **TEST FIRST:**",
+        "    - `tests/dir-as-test` `dir case` fails on dir",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n") + "\n",
+    );
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: 1,
+          parentSha: sha1,
+          at: "2026-12-01T00:01:00Z",
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 1,
+          at: "2026-12-01T00:01:30Z",
+          tests: [
+            {
+              task: 1,
+              test: "tests/dir-as-test",
+              testName: "dir case",
+              state: "vacuous",
+              blob: null,
+              block: null,
+            },
+          ],
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const res = await runReplay(
+      [`--file=${statusPath}`, "--workflow=build", `--plan=${planPath}`, `--packet=${packetPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    const receipts = readJsonl(statusPath).filter(isReceiptRow);
+    expect(receipts).toHaveLength(1);
+    expect(receipts[0]?.replay).toEqual({ status: "skipped", skipReason: "file-missing" });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-proof.ts b/.bkit/core/engine/commands/workflow/test-proof.ts
index a4e95d6e8..2811c296a 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.ts
@@ -382,8 +382,11 @@ const scrubBound = (text: string | undefined, cwd: string, maxChars: number): st
 const scrubSingleLine = (text: string | undefined, cwd: string, maxChars: number): string =>
   scrubBound(text, cwd, maxChars).replace(/[\r\n]+/g, " ");
 
+const sanitizeHeadingCode = (text: string, cwd: string, maxChars: number): string =>
+  scrubSingleLine(text, cwd, maxChars).replaceAll("`", "'");
+
 const sanitizeTableCell = (text: string, cwd: string, maxChars: number): string =>
-  scrubSingleLine(text, cwd, maxChars).replaceAll("|", "\\|").replaceAll("`", "'");
+  sanitizeHeadingCode(text, cwd, maxChars).replaceAll("|", "\\|");
 
 /** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
 function collisionSafeFence(text: string): string {
@@ -419,8 +422,8 @@ export function sealEvidencePacket(input: {
   ];
 
   const untrustedSections = input.items.map((it) => {
-    const safeTest = sanitizeTableCell(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
-    const safeTestName = sanitizeTableCell(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+    const safeTest = sanitizeHeadingCode(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+    const safeTestName = sanitizeHeadingCode(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
     const origMsg = scrubSingleLine(
       it.originalFailureMessage,
       input.cwd,
@@ -665,7 +668,9 @@ function parseVerdictArtifact(text: string):
   for (let i = 0; i < matches.length; i++) {
     const m = matches[i]!;
     const start = m.index! + m[0].length;
-    const end = i + 1 < matches.length ? matches[i + 1]!.index! : body.length;
+    const rest = body.slice(start);
+    const nextHeading = /^#{1,6}\s+/m.exec(rest);
+    const end = nextHeading !== null ? start + nextHeading.index : body.length;
     const chunk = body.slice(start, end);
     const field = (label: string): string | null => {
       const re = new RegExp(`^\\s*-\\s+\\*\\*${label}:\\*\\*\\s*(.+?)\\s*$`, "m");
@@ -740,6 +745,7 @@ function runApplyMode(
         at: statusTimestamp(),
         run: active.run,
         artifact: verdictRel,
+        malformed: true,
         ownerRequired: 0,
         reviewerErrors: 1,
         hashDriftRefusals: 0,
@@ -774,16 +780,25 @@ function runApplyMode(
   // Index latest receipt per (task, test, testName) in active run.
   const receipts = new Map<string, TestReplayReceiptRow>();
   const existingProofIds = new Set<string>();
+  const liveRedReplayed = new Set<string>();
   for (const r of activeRows) {
     if (r.type === "test-replay-receipt" && r.workflow === workflow) {
       const rec = r as unknown as TestReplayReceiptRow;
       receipts.set(redKey(rec.task, normPath(rec.test), rec.testName), rec);
-    } else if (
-      r.type === "test-proof" &&
-      r.workflow === workflow &&
-      typeof r.proofId === "string"
-    ) {
-      existingProofIds.add(r.proofId);
+    } else if (r.type === "test-proof" && r.workflow === workflow) {
+      if (typeof r.proofId === "string") existingProofIds.add(r.proofId);
+      if (
+        r.outcome === "red-replayed" &&
+        typeof r.task === "number" &&
+        typeof r.test === "string" &&
+        typeof r.testName === "string" &&
+        typeof r.evidenceHash === "string" &&
+        isLiveProofMatch(top, r)
+      ) {
+        liveRedReplayed.add(
+          `${redKey(r.task, normPath(r.test), r.testName)}::${r.evidenceHash.toLowerCase()}`,
+        );
+      }
     }
   }
 
@@ -848,21 +863,58 @@ function runApplyMode(
   const ownerRequiredKeys = new Set<string>();
   let hashDriftRefusals = 0;
 
-  if (receipts.size > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
+  const pendingReceiptsCount = [...receipts.entries()].filter(
+    ([k, rec]) => !liveRedReplayed.has(`${k}::${rec.evidenceHash.toLowerCase()}`),
+  ).length;
+  if (pendingReceiptsCount > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
     recordReviewerError(
       0,
       "",
       "",
       "empty verdict body (zero parsed task blocks)",
-      `${receipts.size} verdict block(s)`,
+      `${pendingReceiptsCount} verdict block(s)`,
       "0",
       verdictRel,
     );
   }
 
+  const receiptAliases = new Map<string, string[]>();
+  const registerAlias = (alias: string, canonicalKey: string) => {
+    if (alias === canonicalKey) return;
+    const list = receiptAliases.get(alias) ?? [];
+    if (!list.includes(canonicalKey)) list.push(canonicalKey);
+    receiptAliases.set(alias, list);
+  };
+  for (const [canonicalKey, rec] of receipts) {
+    const headingAlias = redKey(
+      rec.task,
+      normPath(sanitizeHeadingCode(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)),
+      sanitizeHeadingCode(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS),
+    );
+    const tableAlias = redKey(
+      rec.task,
+      normPath(sanitizeTableCell(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)),
+      sanitizeTableCell(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS),
+    );
+    registerAlias(headingAlias, canonicalKey);
+    registerAlias(tableAlias, canonicalKey);
+  }
+
+  const resolveReceiptKey = (item: ParsedVerdictItem): string => {
+    const rawKey = redKey(item.task, item.test, item.testName);
+    if (receipts.has(rawKey)) return rawKey;
+    const candidates = receiptAliases.get(rawKey);
+    if (!candidates || candidates.length === 0) return rawKey;
+    if (candidates.length === 1) return candidates[0]!;
+    const byHash = candidates.filter(
+      (k) => receipts.get(k)?.evidenceHash.toLowerCase() === item.evidenceHash,
+    );
+    return byHash.length === 1 ? byHash[0]! : rawKey;
+  };
+
   const itemsByKey = new Map<string, ParsedVerdictItem[]>();
   for (const item of parsed.items) {
-    const key = redKey(item.task, item.test, item.testName);
+    const key = resolveReceiptKey(item);
     const list = itemsByKey.get(key) ?? [];
     list.push(item);
     itemsByKey.set(key, list);
@@ -1035,6 +1087,7 @@ function runApplyMode(
 
   for (const [key, receipt] of receipts) {
     if (seenKeys.has(key)) continue;
+    if (liveRedReplayed.has(`${key}::${receipt.evidenceHash.toLowerCase()}`)) continue;
     recordReviewerError(
       receipt.task,
       receipt.test,
@@ -1046,22 +1099,21 @@ function runApplyMode(
     );
   }
 
-  if (ownerRequiredKeys.size > 0 || reviewerErrors > 0 || hashDriftRefusals > 0) {
-    fs.appendFileSync(
-      statusPath,
-      appendLine({
-        type: "test-proof-apply",
-        workflow,
-        at: statusTimestamp(),
-        run: active.run,
-        artifact: verdictRel,
-        ownerRequired: ownerRequiredKeys.size,
-        reviewerErrors,
-        hashDriftRefusals,
-      }),
-      "utf-8",
-    );
-  }
+  fs.appendFileSync(
+    statusPath,
+    appendLine({
+      type: "test-proof-apply",
+      workflow,
+      at: statusTimestamp(),
+      run: active.run,
+      artifact: verdictRel,
+      malformed: false,
+      ownerRequired: ownerRequiredKeys.size,
+      reviewerErrors,
+      hashDriftRefusals,
+    }),
+    "utf-8",
+  );
 
   ctx.emit({ applied, rejected, repairable });
   return EXIT.OK;
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index 1731891f3..1b391d54d 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -496,9 +496,12 @@ export function buildBlock(rows, plans, deferrals, decisionDir, cwd, planReviewe
         }
         const latestProofs = new Map();
         for (const r of proofRows) {
-            const k = typeof r.proofId === "string"
-                ? r.proofId
-                : `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`;
+            const hasTestKey = r.task !== undefined || typeof r.test === "string" || typeof r.testName === "string";
+            const k = hasTestKey
+                ? `${String(r.task ?? "")}\0${String(r.test ?? "")}\0${String(r.testName ?? "")}`
+                : typeof r.proofId === "string"
+                    ? r.proofId
+                    : "";
             latestProofs.set(k, r);
         }
         const replaySkippedByReason = {};
@@ -547,8 +550,9 @@ export function buildBlock(rows, plans, deferrals, decisionDir, cwd, planReviewe
                 reviewerErrors += r.reviewerErrors;
             if (typeof r.hashDriftRefusals === "number")
                 hashDriftRefusals += r.hashDriftRefusals;
-            if (typeof r.ownerRequired === "number")
+            if (r.malformed !== true && typeof r.ownerRequired === "number") {
                 applyOwnerRequired = r.ownerRequired;
+            }
         }
         verdictOwnerRequired += applyOwnerRequired;
         const unprovenFileCache = new Map();
diff --git a/dist/commands/workflow/test-identity.js b/dist/commands/workflow/test-identity.js
index b73d7bd17..bf926ddd2 100644
--- a/dist/commands/workflow/test-identity.js
+++ b/dist/commands/workflow/test-identity.js
@@ -320,6 +320,8 @@ export function resolveContainedPath(root, relPath, opts) {
             const targetReal = fs.realpathSync(candidate);
             if (!isWithinRoot(targetReal, rootReal))
                 return null;
+            if (!fs.statSync(targetReal).isFile())
+                return null;
             return targetReal;
         }
         catch {
@@ -358,7 +360,16 @@ export function resolveContainedPath(root, relPath, opts) {
             cur = next;
         }
     }
-    return isWithinRoot(cur, rootReal) ? cur : null;
+    if (!isWithinRoot(cur, rootReal))
+        return null;
+    try {
+        if (!fs.statSync(cur).isFile())
+            return null;
+    }
+    catch {
+        return null;
+    }
+    return cur;
 }
 /**
  * The line diff of the test's own lines from the baseline text `blob` to the file now, and
diff --git a/dist/commands/workflow/test-proof.js b/dist/commands/workflow/test-proof.js
index 32683a093..55258e4d0 100644
--- a/dist/commands/workflow/test-proof.js
+++ b/dist/commands/workflow/test-proof.js
@@ -193,7 +193,8 @@ const scrubBound = (text, cwd, maxChars) => {
     return sanitizeFenceToken(scrubSecrets(text, cwd)).slice(0, maxChars);
 };
 const scrubSingleLine = (text, cwd, maxChars) => scrubBound(text, cwd, maxChars).replace(/[\r\n]+/g, " ");
-const sanitizeTableCell = (text, cwd, maxChars) => scrubSingleLine(text, cwd, maxChars).replaceAll("|", "\\|").replaceAll("`", "'");
+const sanitizeHeadingCode = (text, cwd, maxChars) => scrubSingleLine(text, cwd, maxChars).replaceAll("`", "'");
+const sanitizeTableCell = (text, cwd, maxChars) => sanitizeHeadingCode(text, cwd, maxChars).replaceAll("|", "\\|");
 /** Return a backtick fence strictly longer than any contiguous backtick run in `text` (at least 3). */
 function collisionSafeFence(text) {
     let maxRun = 0;
@@ -223,8 +224,8 @@ export function sealEvidencePacket(input) {
         "",
     ];
     const untrustedSections = input.items.map((it) => {
-        const safeTest = sanitizeTableCell(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
-        const safeTestName = sanitizeTableCell(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const safeTest = sanitizeHeadingCode(it.test, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
+        const safeTestName = sanitizeHeadingCode(it.testName, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
         const origMsg = scrubSingleLine(it.originalFailureMessage, input.cwd, MAX_FAILURE_MESSAGE_CHARS);
         const origDetail = scrubBound(it.originalFailureDetail, input.cwd, MAX_FAILURE_DETAIL_CHARS);
         const diff = scrubBound(it.testDiff, input.cwd, MAX_TEST_DIFF_CHARS);
@@ -397,7 +398,9 @@ function parseVerdictArtifact(text) {
     for (let i = 0; i < matches.length; i++) {
         const m = matches[i];
         const start = m.index + m[0].length;
-        const end = i + 1 < matches.length ? matches[i + 1].index : body.length;
+        const rest = body.slice(start);
+        const nextHeading = /^#{1,6}\s+/m.exec(rest);
+        const end = nextHeading !== null ? start + nextHeading.index : body.length;
         const chunk = body.slice(start, end);
         const field = (label) => {
             const re = new RegExp(`^\\s*-\\s+\\*\\*${label}:\\*\\*\\s*(.+?)\\s*$`, "m");
@@ -451,6 +454,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             at: statusTimestamp(),
             run: active.run,
             artifact: verdictRel,
+            malformed: true,
             ownerRequired: 0,
             reviewerErrors: 1,
             hashDriftRefusals: 0,
@@ -476,15 +480,23 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     // Index latest receipt per (task, test, testName) in active run.
     const receipts = new Map();
     const existingProofIds = new Set();
+    const liveRedReplayed = new Set();
     for (const r of activeRows) {
         if (r.type === "test-replay-receipt" && r.workflow === workflow) {
             const rec = r;
             receipts.set(redKey(rec.task, normPath(rec.test), rec.testName), rec);
         }
-        else if (r.type === "test-proof" &&
-            r.workflow === workflow &&
-            typeof r.proofId === "string") {
-            existingProofIds.add(r.proofId);
+        else if (r.type === "test-proof" && r.workflow === workflow) {
+            if (typeof r.proofId === "string")
+                existingProofIds.add(r.proofId);
+            if (r.outcome === "red-replayed" &&
+                typeof r.task === "number" &&
+                typeof r.test === "string" &&
+                typeof r.testName === "string" &&
+                typeof r.evidenceHash === "string" &&
+                isLiveProofMatch(top, r)) {
+                liveRedReplayed.add(`${redKey(r.task, normPath(r.test), r.testName)}::${r.evidenceHash.toLowerCase()}`);
+            }
         }
     }
     const applied = [];
@@ -510,12 +522,40 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     }
     const ownerRequiredKeys = new Set();
     let hashDriftRefusals = 0;
-    if (receipts.size > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
-        recordReviewerError(0, "", "", "empty verdict body (zero parsed task blocks)", `${receipts.size} verdict block(s)`, "0", verdictRel);
+    const pendingReceiptsCount = [...receipts.entries()].filter(([k, rec]) => !liveRedReplayed.has(`${k}::${rec.evidenceHash.toLowerCase()}`)).length;
+    if (pendingReceiptsCount > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
+        recordReviewerError(0, "", "", "empty verdict body (zero parsed task blocks)", `${pendingReceiptsCount} verdict block(s)`, "0", verdictRel);
+    }
+    const receiptAliases = new Map();
+    const registerAlias = (alias, canonicalKey) => {
+        if (alias === canonicalKey)
+            return;
+        const list = receiptAliases.get(alias) ?? [];
+        if (!list.includes(canonicalKey))
+            list.push(canonicalKey);
+        receiptAliases.set(alias, list);
+    };
+    for (const [canonicalKey, rec] of receipts) {
+        const headingAlias = redKey(rec.task, normPath(sanitizeHeadingCode(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)), sanitizeHeadingCode(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS));
+        const tableAlias = redKey(rec.task, normPath(sanitizeTableCell(rec.test, top, MAX_FAILURE_MESSAGE_CHARS)), sanitizeTableCell(rec.testName, top, MAX_FAILURE_MESSAGE_CHARS));
+        registerAlias(headingAlias, canonicalKey);
+        registerAlias(tableAlias, canonicalKey);
     }
+    const resolveReceiptKey = (item) => {
+        const rawKey = redKey(item.task, item.test, item.testName);
+        if (receipts.has(rawKey))
+            return rawKey;
+        const candidates = receiptAliases.get(rawKey);
+        if (!candidates || candidates.length === 0)
+            return rawKey;
+        if (candidates.length === 1)
+            return candidates[0];
+        const byHash = candidates.filter((k) => receipts.get(k)?.evidenceHash.toLowerCase() === item.evidenceHash);
+        return byHash.length === 1 ? byHash[0] : rawKey;
+    };
     const itemsByKey = new Map();
     for (const item of parsed.items) {
-        const key = redKey(item.task, item.test, item.testName);
+        const key = resolveReceiptKey(item);
         const list = itemsByKey.get(key) ?? [];
         list.push(item);
         itemsByKey.set(key, list);
@@ -658,20 +698,21 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     for (const [key, receipt] of receipts) {
         if (seenKeys.has(key))
             continue;
+        if (liveRedReplayed.has(`${key}::${receipt.evidenceHash.toLowerCase()}`))
+            continue;
         recordReviewerError(receipt.task, receipt.test, receipt.testName, `omitted active receipt for Task ${receipt.task} (${receipt.test} :: ${receipt.testName})`, "verdict block for active receipt", "omitted", `${receipt.test} :: ${receipt.testName}`);
     }
-    if (ownerRequiredKeys.size > 0 || reviewerErrors > 0 || hashDriftRefusals > 0) {
-        fs.appendFileSync(statusPath, appendLine({
-            type: "test-proof-apply",
-            workflow,
-            at: statusTimestamp(),
-            run: active.run,
-            artifact: verdictRel,
-            ownerRequired: ownerRequiredKeys.size,
-            reviewerErrors,
-            hashDriftRefusals,
-        }), "utf-8");
-    }
+    fs.appendFileSync(statusPath, appendLine({
+        type: "test-proof-apply",
+        workflow,
+        at: statusTimestamp(),
+        run: active.run,
+        artifact: verdictRel,
+        malformed: false,
+        ownerRequired: ownerRequiredKeys.size,
+        reviewerErrors,
+        hashDriftRefusals,
+    }), "utf-8");
     ctx.emit({ applied, rejected, repairable });
     return EXIT.OK;
 }
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 2db0f7d8d..0a5babef0 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -970,3 +970,5 @@
 {"schema":3,"ts":1798386781720,"firstTs":1798386781720,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1244-adf689b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1244: `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`. Done when: `verifyCandidate()` appends a `step: \"tests-replay\"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability","source":".bkit/core/engine/commands/workflow/test-proof.ts:1244","status":"OPEN"}
 {"schema":3,"ts":1798386781722,"firstTs":1798386781722,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-627-fe0b53a7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:627: Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection. Done when: `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` accumulate `replaySkippedByReason` counts only for keys present in the closed `REPLAY_SKIP_REASONS` set (using `Object.hasOwn` or a `Map`/null-prototype accumulator), preventing `Object.prototype` property concatenation (`toString`, `constructor`) and unescaped pipe/newline injection into `.bkit/stats.md` or `harvest/stats.md`","source":".bkit/core/engine/commands/workflow/run-facts.ts:627","status":"OPEN"}
 {"schema":3,"ts":1798386781723,"firstTs":1798386781723,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-base-ts-1199-8a65f1d7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1199: `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree. Done when: `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories. Tests: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target","remediation":"`sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories","source":".bkit/core/engine/commands/workflow/tests-base.ts:1199","status":"OPEN"}
+{"schema":3,"ts":1798394658410,"firstTs":1798394658410,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1327-adf689b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1327: `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`. Done when: `verifyCandidate()` appends a `step: \"tests-replay\"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability","source":".bkit/core/engine/commands/workflow/test-proof.ts:1327","status":"OPEN"}
+{"schema":3,"ts":1798394658411,"firstTs":1798394658411,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-base-ts-1197-8a65f1d7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1197: `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree. Done when: `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories. Tests: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target","remediation":"`sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories","source":".bkit/core/engine/commands/workflow/tests-base.ts:1197","status":"OPEN"}
