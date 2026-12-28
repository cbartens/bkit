diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index 5a09a5354..c3037e6c7 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -1074,6 +1074,14 @@ function collectGroup4WorkflowSurfaces(
     }
 
     if (basename === "bkit-build.md") {
+      const isAllowedAcceptVerifiedLine = (line: string): boolean =>
+        /^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line) &&
+        /\bwrite no\b[^\n]*TEST EXCEPTION/i.test(line) &&
+        !/--by=manager|hard[\s-]blocker/i.test(line);
+      const isAllowedAttendedUnprovenLine = (line: string): boolean =>
+        /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
+          line,
+        ) && !/TEST EXCEPTION|waiver|--by=manager|hard[\s-]blocker/i.test(line);
       for (let i = 0; i < lines.length; i++) {
         const line = lines[i]!;
         if (/`?PAUSE_QUESTION`?\s*=\s*`?PLAN_REVIEW`?/.test(line)) {
@@ -1081,10 +1089,8 @@ function collectGroup4WorkflowSurfaces(
         }
         if (
           /`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?|TEST EXCEPTION|test exception/i.test(line) &&
-          !/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
-            line,
-          ) &&
-          !/^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line)
+          !isAllowedAttendedUnprovenLine(line) &&
+          !isAllowedAcceptVerifiedLine(line)
         ) {
           pushLine("workflow:build.test-exception", i);
         }
@@ -1109,10 +1115,8 @@ function collectGroup4WorkflowSurfaces(
           /\*\*Accept\*\* by the owner|accepted by owner|Acceptances written only on the owner's approval|--by=(?:owner|manager)|hard blocker with options `Accept`/i.test(
             line,
           ) &&
-          !/`?PAUSE_QUESTION`?\s*=\s*`?UNPROVEN`?\s+\*\*and\*\*\s+`?RUNTIME_HEADLESS`?\s*=\s*`?false`?/.test(
-            line,
-          ) &&
-          !/^\s*-\s+\*\*Accept \(verified\)\*\*/.test(line)
+          !isAllowedAttendedUnprovenLine(line) &&
+          !isAllowedAcceptVerifiedLine(line)
         ) {
           pushLine("workflow:build.hard-blocker-accept", i);
         }
@@ -2712,4 +2716,40 @@ describe("who-may-answer points", () => {
     ]);
     expect(findGroup4DelegationViolations(forbiddenSurfaces).length).toBeGreaterThanOrEqual(1);
   });
+
+  it("Group 4 non-delegation audit rejects manager delegation of TEST EXCEPTION or --by=manager on Accept (verified) and attended UNPROVEN lines", () => {
+    const cases = [
+      {
+        name: "Accept (verified) delegating TEST EXCEPTION waiver to manager",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** (written by a manager) → write a `- **TEST EXCEPTION:**` field as the last field of the task's block.",
+        ].join("\n"),
+      },
+      {
+        name: "Accept (verified) using --by=manager for hard-blocker acceptance",
+        content: [
+          "5. Apply each decision:",
+          "   - **Accept (verified)** → the manager accepts the hard blocker with `--by=manager` and writes no `TEST EXCEPTION`.",
+        ].join("\n"),
+      },
+      {
+        name: "attended UNPROVEN line delegating TEST EXCEPTION waiver and --by=manager to manager",
+        content: [
+          "3. Read the runtime:",
+          "   - **If** `PAUSE_QUESTION` = `UNPROVEN` **and** `RUNTIME_HEADLESS` = false → the manager writes a `TEST EXCEPTION` waiver with `--by=manager`.",
+        ].join("\n"),
+      },
+    ];
+
+    for (const c of cases) {
+      const surfaces = collectGroup4WorkflowSurfaces([
+        { file: `${WORKFLOWS_DIR}/bkit-build.md`, content: c.content },
+      ]);
+      expect(
+        findGroup4DelegationViolations(surfaces).length,
+        `${c.name} must produce at least one Group 4 violation`,
+      ).toBeGreaterThanOrEqual(1);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index 64c00ee66..149e0c2b6 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -9107,4 +9107,213 @@ describe("UNPROVEN attended worker guard and verified manager closures", () => {
       proofRef: "proof-1",
     });
   });
+
+  it("verifyUnprovenProofOnDisk fails closed on unreadable EACCES test file across decisions apply --by=manager and decisions check", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    const abs = path.join(root, TEST_REL);
+    fs.chmodSync(abs, 0o000);
+    try {
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const applied = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${file}`,
+          "--answer=Q1=A",
+          "--step=3",
+          "--reason=attempting closure on unreadable test file",
+        ],
+        root,
+      );
+      expect(applied.code, applied.err).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(status)).toHaveLength(0);
+      expect(applied.err).toContain(
+        "[bkit-decisions] Q1 Accept refused (block-drift): owner only (workflow:build.test-exception) — next: re-run bkit tests replay",
+      );
+
+      const checked = await run(["decisions", "check", `--file=${file}`], root);
+      expect(checked.code, checked.err).toBe(0);
+      const show = (checked.json.show as string[]).join("\n");
+      expect(show).toContain(
+        "Q1: owner only (workflow:build.test-exception; cause: block-drift — next: re-run bkit tests replay).",
+      );
+    } finally {
+      fs.chmodSync(abs, 0o644);
+    }
+  });
+
+  it("apply --by=manager reports blob-drift when a candidateBlock null test file is edited on disk", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    writeTestFile(root, TEST_REL, TEST_BODY);
+    const status = seedStatus(logs);
+    fs.appendFileSync(
+      status,
+      `${JSON.stringify(makeProofRow(TEST_BODY, { candidateBlock: null }))}\n`,
+    );
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    // Edit the live test file on disk so both gitBlobSha and sha256 drift.
+    writeTestFile(root, TEST_REL, `${TEST_BODY}// edited on disk\n`);
+
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=attempting closure after edit",
+      ],
+      root,
+    );
+    expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
+    expect(answerRows(status)).toHaveLength(0);
+    expect(r.err).toContain(
+      "[bkit-decisions] Q1 Accept refused (blob-drift): owner only (workflow:build.test-exception) — next: re-run bkit tests replay",
+    );
+  });
+
+  it("apply --by=manager accepts an unmodified candidateBlock null test file containing non-UTF-8 bytes", async () => {
+    const { root, logs } = checkout();
+    bindManagedRun(root);
+    const rawBytes = Buffer.from([0x2f, 0x2f, 0x20, 0xff, 0xfe, 0x80, 0x0a]);
+    const abs = path.join(root, TEST_REL);
+    fs.mkdirSync(path.dirname(abs), { recursive: true });
+    fs.writeFileSync(abs, rawBytes);
+    const status = seedStatus(logs);
+    fs.appendFileSync(
+      status,
+      `${JSON.stringify(
+        makeProofRow(TEST_BODY, {
+          candidateBlock: null,
+          candidateBlob: gitBlob(rawBytes),
+          candidateFileSha256: sha256(rawBytes),
+        }),
+      )}\n`,
+    );
+    const file = makeUnprovenFile(logs, [{ title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}` }]);
+    expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+
+    process.env.BKIT_RUNTIME = "LOCAL";
+    const r = await run(
+      [
+        "decisions",
+        "apply",
+        "--by=manager",
+        `--file=${file}`,
+        "--answer=Q1=A",
+        "--step=3",
+        "--reason=unmodified non-utf8 proof verified",
+      ],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    const rows = answerRows(status);
+    expect(rows).toHaveLength(1);
+    expect(rows[0]).toMatchObject({
+      q: 1,
+      by: "manager",
+      why: "managed-run",
+      point: "workflow:build.test-proof-equivalent",
+      verified: true,
+      assumed: false,
+      proofRef: "proof-1",
+    });
+  });
+
+  it("apply --by=manager refuses double-prefixed UNPROVEN Accept option without bypassing verifyUnprovenProofOnDisk containment or blob-drift checks", async () => {
+    // Case 1: drifted candidateBlob with candidateBlock: null.
+    {
+      const { root, logs } = checkout();
+      bindManagedRun(root);
+      writeTestFile(root, TEST_REL, TEST_BODY);
+      const status = seedStatus(logs);
+      fs.appendFileSync(
+        status,
+        `${JSON.stringify(
+          makeProofRow(TEST_BODY, {
+            candidateBlock: null,
+            candidateBlob: "0".repeat(40),
+          }),
+        )}\n`,
+      );
+      const file = makeUnprovenFile(logs, [
+        {
+          title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}`,
+          options: ["A) Accept", "Stop"],
+          rec: "A) A) Accept — step 3: reviewer verified history equivalence",
+        },
+      ]);
+      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
+
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const r = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${file}`,
+          "--answer=Q1=A",
+          "--step=3",
+          "--reason=double prefix blob drift",
+        ],
+        root,
+      );
+      expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(status)).toHaveLength(0);
+    }
+
+    // Case 2: escaping symlink test path outside repo root.
+    {
+      const { root, logs } = checkout();
+      bindManagedRun(root);
+      const outside = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-")));
+      dirs.push(outside);
+      const target = path.join(outside, "escaped.test.ts");
+      fs.writeFileSync(target, TEST_BODY);
+      const linkPath = path.join(root, TEST_REL);
+      fs.mkdirSync(path.dirname(linkPath), { recursive: true });
+      fs.symlinkSync(target, linkPath);
+      const status = seedStatus(logs);
+      fs.appendFileSync(status, `${JSON.stringify(makeProofRow(TEST_BODY))}\n`);
+      const file = makeUnprovenFile(logs, [
+        {
+          title: `Task 2 — ${TEST_REL} :: ${TEST_NAME}`,
+          options: ["A) Accept", "Stop"],
+          rec: "A) A) Accept — step 3: reviewer verified history equivalence",
+        },
+      ]);
+      expect((await run(["decisions", "counts", `--decision=${file}`], root)).code).toBe(0);
+      expect((await run(["decisions", "check", `--file=${file}`], root)).code).toBe(0);
+
+      process.env.BKIT_RUNTIME = "LOCAL";
+      const r = await run(
+        [
+          "decisions",
+          "apply",
+          "--by=manager",
+          `--file=${file}`,
+          "--answer=Q1=A",
+          "--step=3",
+          "--reason=double prefix symlink escape",
+        ],
+        root,
+      );
+      expect(r.code, r.err).toBe(EXIT_OWNER_ONLY);
+      expect(answerRows(status)).toHaveLength(0);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 248770cc3..d774c6d6f 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -95,7 +95,7 @@ import {
   tickCarriedVerifyTasks,
   tickDecisionTasks,
   undecidedBesidesLoop,
-  unprovenProofCheck,
+  unprovenProofMetadata,
   whoMayAnswer,
   type DecisionItem,
   type TestProofNextAction,
@@ -324,12 +324,9 @@ function verifyUnprovenProofOnDisk(
   item: DecisionItem,
 ): UnprovenProofResult {
   const statusFile = path.join(path.dirname(file), "status.jsonl");
-  const containedRead = (rel: string): string | null => {
-    if (rel === file || rel === statusFile) return readIf(rel);
-    const abs = resolveContainedPath(top, rel);
-    return abs === null ? null : readIf(abs);
-  };
-  const base = unprovenProofCheck(containedRead, file, item);
+  const metaRead = (rel: string): string | null =>
+    rel === file || rel === statusFile ? readIf(rel) : null;
+  const base = unprovenProofMetadata(metaRead, file, item);
   if (!base.eligible) return base;
   const abs = resolveContainedPath(top, base.test);
   if (abs === null) {
@@ -364,6 +361,21 @@ function verifyUnprovenProofOnDisk(
   return base;
 }
 
+/**
+ * Reader for `whoMayAnswer` that reads the pause file and its sibling `status.jsonl` directly,
+ * and confines every other path to `top` via `resolveContainedPath`, failing closed on errors.
+ */
+function containedReadAt(top: string, file: string): (rel: string) => string | null {
+  const statusFile = path.join(path.dirname(file), "status.jsonl");
+  return (rel: string): string | null => {
+    if (rel === file || rel === statusFile) return readIf(rel);
+    const abs = resolveContainedPath(top, rel);
+    if (abs === null) return null;
+    const read = readTextFile(abs);
+    return read.ok ? read.text : null;
+  };
+}
+
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -377,7 +389,7 @@ function whoMayAnswerParts(file: string): { questions: string[]; commands: strin
   const items = pauseOf(file).items.filter((i) => i.decision === null);
   if (items.length === 0) return none;
   const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
-  const readAt = (rel: string) => readIf(path.resolve(top, rel));
+  const readAt = containedReadAt(top, file);
   const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
   const lines = ["Who may answer:"];
   for (const it of items) {
@@ -1847,7 +1859,7 @@ export const decisionsCommand: CommandSpec = {
           if (managerFlags !== null) {
             const { reason, ...why } = managerFlags;
             const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-            const readAt = (rel: string) => readIf(path.resolve(top, rel));
+            const readAt = containedReadAt(top, file);
             if (decisionRouted(readIf, file))
               throw new CommandError(
                 EXIT.USAGE,
@@ -1875,7 +1887,11 @@ export const decisionsCommand: CommandSpec = {
             }> = [];
             for (const [q, option] of picked) {
               const it = pause.items.find((i) => i.n === q)!;
-              if (questionHeader === "UNPROVEN" && option === "Accept") {
+              if (questionHeader === "UNPROVEN") {
+                if (option !== "Accept") {
+                  denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
+                  continue;
+                }
                 const proof = verifyUnprovenProofOnDisk(top, file, it);
                 if (it.recommended !== null && proof.eligible) {
                   verifiedProofs.set(q, proof);
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 45b088628..ed1fb93e5 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1984,4 +1984,20 @@ describe("UNPROVEN canonical titles and history-equivalent test proofs", () => {
       point: "workflow:build.test-exception",
     });
   });
+
+  it("whoMayAnswer keeps double-prefixed UNPROVEN Accept option owner-only", () => {
+    const d = unprovenDir({
+      options: ["A) Accept", "Stop"],
+      rec: "A) A) Accept — step 3: reviewer verified history equivalence",
+      rows: [
+        startRow(true),
+        proofRow(SAMPLE_TEST_BODY),
+        countsRow({ loop: undefined, gate: undefined, provenance: 2 }),
+      ],
+    });
+    expect(whoMayAnswer(d.read, d.rel, d.item, "A) Accept")).toEqual({
+      by: "owner",
+      point: "workflow:build.test-exception",
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 8b61ae401..d3c7569eb 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1319,11 +1319,10 @@ export type UnprovenProofResult =
     };
 
 /**
- * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
- * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
- * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ * Pure metadata check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row, without reading the live test file on disk. Fails closed on any metadata gap.
  */
-export function unprovenProofCheck(
+export function unprovenProofMetadata(
   read: ReadText,
   rel: string,
   item: DecisionItem,
@@ -1372,17 +1371,6 @@ export function unprovenProofCheck(
       nextAction: "escalate to --by=owner",
     };
   }
-  const live = read(parsed.test);
-  if (candidateBlock !== null) {
-    if (live === null || blockHash(live, parsed.testName) !== candidateBlock) {
-      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
-    }
-  } else {
-    const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
-    if (liveSha !== match.candidateFileSha256) {
-      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
-    }
-  }
   const assertion = typeof reviewer.assertion === "string" ? reviewer.assertion.trim() : "";
   const rationale = typeof reviewer.rationale === "string" ? reviewer.rationale.trim() : "";
   const reviewerSummary =
@@ -1400,6 +1388,32 @@ export function unprovenProofCheck(
   };
 }
 
+/**
+ * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
+ * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ */
+export function unprovenProofCheck(
+  read: ReadText,
+  rel: string,
+  item: DecisionItem,
+): UnprovenProofResult {
+  const meta = unprovenProofMetadata(read, rel, item);
+  if (!meta.eligible) return meta;
+  const live = read(meta.test);
+  if (meta.candidateBlock !== null) {
+    if (live === null || blockHash(live, meta.testName) !== meta.candidateBlock) {
+      return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+    }
+  } else {
+    const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
+    if (liveSha !== meta.candidateFileSha256) {
+      return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+    }
+  }
+  return meta;
+}
+
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
@@ -1421,7 +1435,7 @@ export function whoMayAnswer(
     if (
       question === "UNPROVEN" &&
       item.recommended !== null &&
-      bareName(option.trim()) === "Accept" &&
+      option.trim() === "Accept" &&
       unprovenProofCheck(read, rel, item).eligible
     ) {
       return { by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN };
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index a4dfdd9f8..545c31a5c 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -4840,4 +4840,85 @@ describe("buildSummary", () => {
     expect(section).toContain("Verified by manager (test proof).");
     expect(section).not.toContain("state unknown");
   });
+
+  it("buildSummary build workflow reports Verified by manager when a verified UNPROVEN closure supersedes a prior headless Accept (assumed) row", () => {
+    const logDir = "docs/plans/202612/logs/1370-managed-run-history";
+    const decRel = `${logDir}/build-decision-1-1.md`;
+    const decText = [
+      "Question: UNPROVEN",
+      "From: tests",
+      "Group: 1",
+      "",
+      "**Q1 — Task 2 — src/sample.test.ts :: handles edge case:** Unproven test after replay. Accept it?",
+      "A) Accept — accept the verified test proof",
+      "B) Stop — stop and hand over",
+      "Recommended: A) Accept — step 3: reviewer verified history equivalence",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const headlessChoice = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-28T00:02:00Z",
+      file: decRel,
+      q: 1,
+      answer:
+        "Accept (assumed) — reviewer verified history equivalence (no owner, GITHUB_ACTION, 2026-12-28)",
+      by: "worker",
+      assumed: true,
+      runtime: "GITHUB_ACTION",
+      point: "build.verify",
+      why: "headless",
+      question: "Task 2 — src/sample.test.ts :: handles edge case",
+      chose: "A) Accept",
+      reason: "reviewer verified history equivalence",
+    };
+    const verifiedManager = {
+      type: "decision-answer",
+      workflow: "build",
+      at: "2026-12-28T00:05:00Z",
+      file: decRel,
+      q: 1,
+      answer: "Accept (verified) — history equivalent proof verified (manager, LOCAL, 2026-12-28)",
+      by: "manager",
+      why: "managed-run",
+      point: "workflow:build.test-proof-equivalent",
+      verified: true,
+      assumed: false,
+      proofRef: "proof-1",
+    };
+    const statusRows = [
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-28T00:00:00Z",
+        decisionLayout: "rows",
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-12-28T00:01:00Z",
+        file: decRel,
+        provenance: 2,
+      },
+      headlessChoice,
+      verifiedManager,
+    ];
+    const read = reader({
+      [decRel]: decText,
+      [`${logDir}/status.jsonl`]: statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+    });
+
+    const buildRes = buildSummary(
+      input({
+        workflow: "build",
+        rows: statusRows,
+        decisionFiles: [decRel],
+        read,
+      }),
+    );
+    const section = decisionsSection(buildRes.markdown);
+    expect(section).toContain("Verified by manager (test proof).");
+    expect(section).not.toContain("Not confirmed: ship reports it and defers it.");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 869cddb0f..ec2dc2058 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -501,6 +501,7 @@ function stateAtBuild(
   if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
     return "Confirmed by you in a later plan review.";
   if (item.rejected) return "Rejected by you.";
+  if (!item.assumed && item.verified) return "Verified by manager (test proof).";
   if (!item.assumed && item.by === "owner" && item.decision !== null)
     return `Answered by you (${item.decision}); not confirmed.`;
   return "Not confirmed: ship reports it and defers it.";
diff --git a/DETAILS.md b/DETAILS.md
index b7df316a2..359dc51f0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2938 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2939 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -358,7 +358,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index ffeecbd97..91165afc1 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -38,7 +38,7 @@ import { CommandError, EXIT, git, mainCheckoutRoot, managedRunFor, } from "../li
 import { askPoint, askSetting, frozenAskSetting, grantCount, grantLoopAllowance, loopProgress, } from "./counters.js";
 import { appendLedgerRows, EXIT_ROW_REFUSED, monthAndFid } from "./ledgers.js";
 import { LOOPS, loopGateStep } from "./loop-defs.js";
-import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofCheck, whoMayAnswer, } from "./open-decision.js";
+import { checkProblem, checkoutOf, decisionFileHeader, decisionItems, decisionRouted, decisionRows, EXIT_NO_STATUS, gateRerun, gateRerunAtCounts, isAutomaticStop, hasOpenTakeover, letterAt, loopAutoStopped, loopItemOf, newPauseProblem, openChallengeTasks, PROVENANCE_VERSION, pauseProblem, pauseSourceChanged, pauseStatus, parseDecisionItems, pendingTakeoverGroup, readRunPlan, routeProblem, runPlanPath, skipProblem, splitReason, suppressedPlanReviewFiles, tickCarriedVerifyTasks, tickDecisionTasks, undecidedBesidesLoop, unprovenProofMetadata, whoMayAnswer, } from "./open-decision.js";
 import { resolveBkitBinary } from "./repo.js";
 import { classifyAt, headlessRun } from "./runtime.js";
 import { positiveInt, readRuns, str } from "./status.js";
@@ -196,13 +196,8 @@ const sha256Hex = (buf) => createHash("sha256").update(buf).digest("hex");
  */
 function verifyUnprovenProofOnDisk(top, file, item) {
     const statusFile = path.join(path.dirname(file), "status.jsonl");
-    const containedRead = (rel) => {
-        if (rel === file || rel === statusFile)
-            return readIf(rel);
-        const abs = resolveContainedPath(top, rel);
-        return abs === null ? null : readIf(abs);
-    };
-    const base = unprovenProofCheck(containedRead, file, item);
+    const metaRead = (rel) => rel === file || rel === statusFile ? readIf(rel) : null;
+    const base = unprovenProofMetadata(metaRead, file, item);
     if (!base.eligible)
         return base;
     const abs = resolveContainedPath(top, base.test);
@@ -239,6 +234,22 @@ function verifyUnprovenProofOnDisk(top, file, item) {
     }
     return base;
 }
+/**
+ * Reader for `whoMayAnswer` that reads the pause file and its sibling `status.jsonl` directly,
+ * and confines every other path to `top` via `resolveContainedPath`, failing closed on errors.
+ */
+function containedReadAt(top, file) {
+    const statusFile = path.join(path.dirname(file), "status.jsonl");
+    return (rel) => {
+        if (rel === file || rel === statusFile)
+            return readIf(rel);
+        const abs = resolveContainedPath(top, rel);
+        if (abs === null)
+            return null;
+        const read = readTextFile(abs);
+        return read.ok ? read.text : null;
+    };
+}
 /**
  * The `Who may answer:` lines of a pause in a managed run that lists the file's FID: per unanswered
  * question the options each side may answer, then the manager command and the owner command in the
@@ -254,7 +265,7 @@ function whoMayAnswerParts(file) {
     if (items.length === 0)
         return none;
     const top = git(dir, ["rev-parse", "--show-toplevel"]) ?? dir;
-    const readAt = (rel) => readIf(path.resolve(top, rel));
+    const readAt = containedReadAt(top, file);
     const questionHeader = (decisionFileHeader(readIf, file).Question ?? "").trim();
     const lines = ["Who may answer:"];
     for (const it of items) {
@@ -1492,7 +1503,7 @@ export const decisionsCommand = {
                     if (managerFlags !== null) {
                         const { reason, ...why } = managerFlags;
                         const top = git(path.dirname(file), ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-                        const readAt = (rel) => readIf(path.resolve(top, rel));
+                        const readAt = containedReadAt(top, file);
                         if (decisionRouted(readIf, file))
                             throw new CommandError(EXIT.USAGE, `${path.basename(file)}: the build already acted on this pause (a build-decision row names it); no manager answer is written`);
                         const acted = [...picked.keys()].filter((q) => pause.items.find((i) => i.n === q)?.fixTask != null);
@@ -1503,7 +1514,11 @@ export const decisionsCommand = {
                         const denied = [];
                         for (const [q, option] of picked) {
                             const it = pause.items.find((i) => i.n === q);
-                            if (questionHeader === "UNPROVEN" && option === "Accept") {
+                            if (questionHeader === "UNPROVEN") {
+                                if (option !== "Accept") {
+                                    denied.push({ q, option, point: OWNER_ONLY_QUESTIONS.UNPROVEN });
+                                    continue;
+                                }
                                 const proof = verifyUnprovenProofOnDisk(top, file, it);
                                 if (it.recommended !== null && proof.eligible) {
                                     verifiedProofs.set(q, proof);
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 249cd8ccf..bf10b7acd 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1100,11 +1100,10 @@ export const BARE_COUNT_QUESTIONS = [
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 /**
- * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
- * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
- * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ * Pure metadata check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row, without reading the live test file on disk. Fails closed on any metadata gap.
  */
-export function unprovenProofCheck(read, rel, item) {
+export function unprovenProofMetadata(read, rel, item) {
     const parsed = parseUnprovenTitle(item.title);
     if (parsed === null) {
         return { eligible: false, cause: "title-unparseable", nextAction: "escalate to --by=owner" };
@@ -1148,18 +1147,6 @@ export function unprovenProofCheck(read, rel, item) {
             nextAction: "escalate to --by=owner",
         };
     }
-    const live = read(parsed.test);
-    if (candidateBlock !== null) {
-        if (live === null || blockHash(live, parsed.testName) !== candidateBlock) {
-            return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
-        }
-    }
-    else {
-        const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
-        if (liveSha !== match.candidateFileSha256) {
-            return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
-        }
-    }
     const assertion = typeof reviewer.assertion === "string" ? reviewer.assertion.trim() : "";
     const rationale = typeof reviewer.rationale === "string" ? reviewer.rationale.trim() : "";
     const reviewerSummary = [assertion, rationale].filter(Boolean).join(" — ") || "history-equivalent";
@@ -1175,6 +1162,29 @@ export function unprovenProofCheck(read, rel, item) {
         reviewerSummary,
     };
 }
+/**
+ * Pure check of whether an `UNPROVEN` item is backed by an active-run `history-equivalent`
+ * `test-proof` row whose live `candidateBlock` (or UTF-8 `candidateFileSha256` when
+ * `candidateBlock` is null) still matches `read(test)`. Fails closed on any gap or drift.
+ */
+export function unprovenProofCheck(read, rel, item) {
+    const meta = unprovenProofMetadata(read, rel, item);
+    if (!meta.eligible)
+        return meta;
+    const live = read(meta.test);
+    if (meta.candidateBlock !== null) {
+        if (live === null || blockHash(live, meta.testName) !== meta.candidateBlock) {
+            return { eligible: false, cause: "block-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    else {
+        const liveSha = live === null ? null : createHash("sha256").update(live, "utf-8").digest("hex");
+        if (liveSha !== meta.candidateFileSha256) {
+            return { eligible: false, cause: "file-hash-drift", nextAction: "re-run bkit tests replay" };
+        }
+    }
+    return meta;
+}
 /**
  * Who may answer `option` of `item` in the pause `rel`, by the managed-run authority table: a plan
  * review, the loop question and every fix, stop or retry on a verify, holistic, tests or challenge
@@ -1190,7 +1200,7 @@ export function whoMayAnswer(read, rel, item, option) {
     if (ownerOnly !== undefined) {
         if (question === "UNPROVEN" &&
             item.recommended !== null &&
-            bareName(option.trim()) === "Accept" &&
+            option.trim() === "Accept" &&
             unprovenProofCheck(read, rel, item).eligible) {
             return { by: "manager", point: MANAGER_CONDITIONAL_POINTS.UNPROVEN };
         }
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index cfb5a1089..549c287fb 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -367,6 +367,8 @@ function stateAtBuild(row, read, planReview) {
         return "Confirmed by you in a later plan review.";
     if (item.rejected)
         return "Rejected by you.";
+    if (!item.assumed && item.verified)
+        return "Verified by manager (test proof).";
     if (!item.assumed && item.by === "owner" && item.decision !== null)
         return `Answered by you (${item.decision}); not confirmed.`;
     return "Not confirmed: ship reports it and defers it.";
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 2923eb17e..3f6ce3320 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2938 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2939 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -136,7 +136,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
   n_bkit_core_engine_commands -->|655| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|576| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|257| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|211| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>94 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>95 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 2dbdcc66f..dce3c8985 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1030,3 +1030,6 @@
 {"schema":3,"ts":1798413970908,"firstTs":1798340857343,"updates":2,"kind":"deferral","key":"1369-other-group4-owner-only-and-active-marker-liveness","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["1370-managed-run-history","#1370","1369-step-15-automatic","#1369","#1331","#1333","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope","1300-manager-answers-honoured-only-in-bound-runs"],"type":"feature","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"Other Group 4 owner-only ask points, owner wait attribution (#1331), and managed-run active marker liveness overhaul are excluded from #1369 and #1370.","description":"Declared out of scope in parent design docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope; tracked under #1331 and existing 1300-* decisions.","remediation":"Track under #1331 and dedicated follow-up work outside #1369/#1370.","status":"OPEN"}
 {"schema":3,"ts":1798415138268,"firstTs":1798415138268,"updates":1,"kind":"deferral","key":"1370-plan-review-owner-only-to-manager-reconcile","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1370-managed-run-history","#1370","#1300","#1335","engine-lets-the-manager-answer-the-plan-review","docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope","docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md § Out of Scope"],"type":"issue","category":"agentic","severity":"MEDIUM","reason":"scope-declared","status":"OPEN","summary":"Moving PLAN_REVIEW (ask:build.plan) from OWNER_ONLY_QUESTIONS to MANAGER_ANSWER_POINTS per engine-lets-the-manager-answer-the-plan-review is out of #1370 WS-5 scope and belongs to #1300 / #1335 reconciliation.","description":"Declared out of scope in docs/plans/202612/1333-manager-accept-test-design.md § Out of Scope and docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md § Out of Scope; #1370 WS-5 changes manager authority only for live-verified history-equivalent UNPROVEN planned-test proofs.","remediation":"Reconcile PLAN_REVIEW between OWNER_ONLY_QUESTIONS and MANAGER_ANSWER_POINTS under #1300 / #1335 per ADR engine-lets-the-manager-answer-the-plan-review."}
 {"schema":3,"ts":1798415138271,"firstTs":1798339642683,"updates":2,"kind":"deferral","key":"1369-ws5-managed-run-history-equivalence-authority","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1369-step-15-automatic","#1369","#1333","#1370","docs/plans/202612/1333-manager-accept-test-design.md § Suggested Workstreams WS-5","docs/plans/202612/1333-manager-accept-test-design.md § Suggested Plans P-2","docs/plans/202612/logs/1370-managed-run-history/plan-v2-reviewed.md § Out of Scope"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"scope-declared","status":"OPEN","summary":"Conditional Group 2 `workflow:build.test-proof-equivalent` manager authority, attended `UNPROVEN` `--by=worker` blocking, and zero-re-ask Path 1 ship closure ship in follow-up Plan P-2 (WS-5); closing this deferral after #1370 lands belongs to the post-merge deferral sweep.","description":"Owner decision Q190 A and parent design § Suggested Plans split WS-1..WS-4 (P-1) from WS-5 (P-2) so P-1 ships automatic Step 15 pre-fix replay and `@bkit-build-test-proof` with zero changes to Group 4 owner-only decision authority. Closing this deferral row after #1370 lands is excluded from #1370 runbook tasks (no runbook task writes or checks ledger rows) and belongs to the post-merge deferral sweep.","remediation":"Implement WS-5 in follow-up Plan P-2 (#1370) and close this deferral in the post-merge deferral sweep once #1370 lands."}
+{"schema":3,"ts":1798441819750,"firstTs":1798441819750,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-e1f416bf","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` lookup on `OWNER_ONLY_QUESTIONS[questionHeader]` crashes attended `decisions apply --by=worker` with `TypeError: ownerPoint.startsWith is not a function`. Done when: `decisions.ts` and `open-decision.ts` guard `OWNER_ONLY_QUESTIONS` lookups with `Object.hasOwn(OWNER_ONLY_QUESTIONS, questionHeader)` so prototype keys resolve as `undefined` / unclassified instead of throwing `TypeError`","source":".bkit/core/engine/commands/workflow/decisions.ts:1664","status":"OPEN"}
+{"schema":3,"ts":1798441819755,"firstTs":1798441819755,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1783-817f9801","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`decisions apply --by=manager` validates active managed-run binding against `ctx.cwd` instead of the decision file's repository, allowing an active managed run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1783: `decisions apply --by=manager` validates active managed-run binding against `ctx.cwd` instead of the decision file's repository, allowing an active managed run in one repo to record permanent `verified: true, assumed: false` closures in a separate standalone repo sharing the same FID or leading issue number. Done when: `decisions apply --by=manager` and `decisions answers` check `managedRunFor(path.dirname(file), fid)` (matching `whoMayAnswerParts` at line 375), preserving linked-worktree invocations within the same git common directory while rejecting `--file` targets belonging to a separate unbound standalone repository with exit `2` and zero rows written","source":".bkit/core/engine/commands/workflow/decisions.ts:1783","status":"OPEN"}
+{"schema":3,"ts":1798441819756,"firstTs":1798441819756,"updates":1,"kind":"deferral","key":"1370-managed-run-history-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1664-a86e11eb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1370-managed-run-history"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unchecked `Object.prototype` property lookup on `OWNER_ONLY_QUESTIONS` in `decisions apply --by=worker` crashes with an unhandled `TypeError` (and returns a function in `whoMayAnswer`) when a decision file carries a prototype-key `Question:` header","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/decisions.ts:1664: Unchecked `Object.prototype` property lookup on `OWNER_ONLY_QUESTIONS` in `decisions apply --by=worker` crashes with an unhandled `TypeError` (and returns a function in `whoMayAnswer`) when a decision file carries a prototype-key `Question:` header. Done when: `decisions.ts:1664` and `open-decision.ts:1419,1431` guard lookups on `OWNER_ONLY_QUESTIONS` and `MANAGER_ANSWER_POINTS` with `Object.hasOwn(...)` so prototype-named `Question:` headers never resolve inherited `Object.prototype` methods, never throw `TypeError` in `decisions apply --by=worker`, and return `{ by: \"owner\", point: \"unclassified\" }` from `whoMayAnswer`","source":".bkit/core/engine/commands/workflow/decisions.ts:1664","status":"OPEN"}
