diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index fad8ef2a5..ffe7b0a2d 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -5757,4 +5757,96 @@ describe("five-way time split helpers in run-facts", () => {
       giveUps: 1,
     });
   });
+
+  it("counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files", () => {
+    const decisionDir = tmp();
+    write(
+      decisionDir,
+      "build-decision-1-1.md",
+      [
+        "Question: UNPROVEN",
+        "From: tests",
+        "Run: 2026-12-27T00:00:00Z",
+        "Attempt: 1",
+        "",
+        "**Q1 — Task 1 (`a.test.ts` `t1`):** Test could not prove red.",
+        "A) Accept — record an owner TEST EXCEPTION",
+        "B) Fix now — rewrite the test",
+        "Recommended: A) Accept — step 5",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      decisionDir,
+      "build-decision-1-2.md",
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Group: 1",
+        "",
+        "**Q1 — Task 2:** Verify gap.",
+        "A) Accept — accept gap",
+        "B) Fix now — fix gap",
+        "Recommended: A) Accept — step 5",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
+      {
+        type: "test-replay-receipt",
+        workflow: "build",
+        at: "2026-12-27T00:05:00Z",
+        run: 1,
+        evidenceHash: "ev-1",
+        task: 1,
+        originTask: 1,
+        test: "a.test.ts",
+        testName: "t1",
+        candidateBlob: "b1",
+        candidateFileSha256: "s1",
+        candidateBlock: "k1",
+        originalRed: { state: "missing", blob: null, block: null },
+        testDiff: "",
+        preFixSha: null,
+        replay: { status: "skipped", skipReason: "shared-stack" },
+        candidatePassed: true,
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-27T00:06:00Z",
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Accept — the owner's choice (owner, 2026-12-27)",
+        by: "owner",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-27T00:06:30Z",
+        file: "build-decision-1-1.md",
+        q: 1,
+        answer: "Accept — updated owner choice (owner, 2026-12-27)",
+        by: "owner",
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-27T00:07:00Z",
+        file: "build-decision-1-2.md",
+        q: 1,
+        answer: "Accept — the owner's choice (owner, 2026-12-27)",
+        by: "owner",
+      },
+    ];
+
+    const block = buildBlock(rows, [], [], decisionDir);
+    expect(block.testProof).toMatchObject({
+      ownerWaivers: 1,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/run-facts.ts b/.bkit/core/engine/commands/workflow/run-facts.ts
index 47fb5bac7..af7aa7531 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.ts
@@ -52,7 +52,7 @@ import {
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { compactionStateFor } from "./compaction-advice.js";
-import { resolveAcceptedFindings } from "./open-decision.js";
+import { decisionHeader, resolveAcceptedFindings } from "./open-decision.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
 import {
@@ -652,12 +652,40 @@ export function buildBlock(
       if (typeof r.ownerRequired === "number") applyOwnerRequired = r.ownerRequired;
     }
     verdictOwnerRequired += applyOwnerRequired;
-    let managerVerifiedClosures = 0;
-    let ownerWaivers = 0;
+    const unprovenFileCache = new Map<string, boolean>();
+    const isUnprovenFile = (file: unknown): boolean => {
+      if (decisionDir === undefined || typeof file !== "string" || !file.trim()) return false;
+      const base = path.basename(file);
+      const cached = unprovenFileCache.get(base);
+      if (cached !== undefined) return cached;
+      const full = path.join(decisionDir, base);
+      let matched = false;
+      if (fs.existsSync(full)) {
+        const header = decisionHeader(fs.readFileSync(full, "utf-8"));
+        matched = (header.Question ?? "").trim() === "UNPROVEN";
+      }
+      unprovenFileCache.set(base, matched);
+      return matched;
+    };
+    const foldedDecisionAnswers = new Map<string, Record<string, unknown>>();
+    let unkeyedIdx = 0;
     for (const r of activeBuildRows) {
       if (r.type !== "decision-answer") continue;
+      if (typeof r.file === "string" && (typeof r.q === "number" || typeof r.q === "string")) {
+        foldedDecisionAnswers.set(`${path.basename(r.file)}\0${String(r.q)}`, r);
+      } else {
+        foldedDecisionAnswers.set(`__idx\0${unkeyedIdx++}`, r);
+      }
+    }
+    let managerVerifiedClosures = 0;
+    let ownerWaivers = 0;
+    for (const r of foldedDecisionAnswers.values()) {
       const answer = typeof r.answer === "string" ? r.answer : "";
-      if (r.question === "UNPROVEN" || r.point === "workflow:build.test-proof-equivalent") {
+      if (
+        r.question === "UNPROVEN" ||
+        r.point === "workflow:build.test-proof-equivalent" ||
+        isUnprovenFile(r.file)
+      ) {
         if (r.by === "manager" && r.verified === true) managerVerifiedClosures++;
         else if (r.by === "owner" && answer.startsWith("Accept")) ownerWaivers++;
       }
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index ad12808fb..bfa5f4813 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -34,6 +34,9 @@ import {
   type UnsettledSummaryItem,
 } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
+import { scrubSecrets } from "./scrub-secrets.js";
+
+const MAX_TEST_PROOF_ASSERTION_CHARS = 500;
 
 /** What a taken-over test's red state proves, in the summary's words. */
 const handedWords = (state: string) => {
@@ -1204,7 +1207,14 @@ export function buildSummary(input: SummaryInput): Summary {
           (typeof replayFailure?.message === "string" && replayFailure.message.trim()
             ? replayFailure.message
             : undefined);
-        const assertionCell = assertionRaw ? esc(assertionRaw) : "—";
+        const assertionCell = assertionRaw
+          ? esc(
+              scrubSecrets(assertionRaw, input.root ?? process.cwd()).slice(
+                0,
+                MAX_TEST_PROOF_ASSERTION_CHARS,
+              ),
+            )
+          : "—";
         const verdictCell =
           typeof reviewer?.verdict === "string" ? `\`${esc(reviewer.verdict)}\`` : "—";
         out.push(
diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
index 1c29a4bfb..61697e980 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -1685,4 +1685,386 @@ describe("test-proof (WS-2)", () => {
     const receipts = readJsonl(statusPath).filter((r) => r.type === "test-replay-receipt");
     expect(receipts.every((r) => r.candidatePassed === false)).toBe(true);
   });
+
+  it("refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const body = [
+      'it("replay case", () => {',
+      "  expect(1).toBe(1);",
+      "});",
+      'it("history case", () => {',
+      "  expect(2).toBe(2);",
+      "});",
+      "",
+    ].join("\n");
+    const abs = path.join(root, "tests/apply.test.ts");
+    fs.writeFileSync(abs, body);
+    git("add", "package.json", "tests/apply.test.ts");
+    git("commit", "-qm", "init");
+
+    const blob = git("hash-object", abs);
+    const fileSha = sha256(body);
+    const blockA = blockHash(body, "replay case");
+    const blockB = blockHash(body, "history case");
+    const hashA = "a".repeat(64);
+    const hashB = "b".repeat(64);
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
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
+          test: "tests/apply.test.ts",
+          testName: "replay case",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: blockA,
+          originalRed: { state: "vacuous", blob, block: blockA },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:02:00Z",
+          evidenceHash: hashB,
+          task: 1,
+          originTask: 1,
+          test: "tests/apply.test.ts",
+          testName: "history case",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: blockB,
+          originalRed: { state: "red", blob, block: blockB, failureMessage: "orig fail" },
+          testDiff: "+expect(2).toBe(2);",
+          preFixSha: null,
+          replay: { status: "skipped", skipReason: "shared-stack" },
+          candidatePassed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    fs.writeFileSync(
+      verdictPath,
+      renderVerdictArtifact("FAIL", [
+        {
+          task: 1,
+          test: "tests/apply.test.ts",
+          testName: "replay case",
+          proof: "REPLAY_PROVEN",
+          evidenceHash: hashA,
+          failingAssertion: "expect(1).toBe(1)",
+          rationale: "fails on pre-fix",
+        },
+        {
+          task: 1,
+          test: "tests/apply.test.ts",
+          testName: "history case",
+          proof: "HISTORY_EQUIVALENT",
+          evidenceHash: hashB,
+          failingAssertion: "expect(2).toBe(2)",
+          rationale: "preserves original assertion",
+        },
+      ]),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ applied: [], repairable: false });
+    const rejected = res.json?.rejected as Array<Record<string, unknown>>;
+    expect(rejected.some((r) => String(r.reason).includes("Verdict: FAIL"))).toBe(true);
+    expect(res.err).toContain("[bkit-tests] replay reviewer output invalid (");
+
+    const rows = readJsonl(statusPath);
+    expect(rows.filter(isProofRow)).toHaveLength(0);
+    const applyRow = rows.find((r) => r.type === "test-proof-apply");
+    expect(Number(applyRow?.reviewerErrors)).toBeGreaterThanOrEqual(1);
+
+    const frictionPath = path.join(root, ".bkit", "friction.jsonl");
+    expect(fs.existsSync(frictionPath)).toBe(true);
+    expect(readJsonl(frictionPath).some(isToolFailureRow)).toBe(true);
+  });
+
+  it("scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const body = ['it("scrub case", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const abs = path.join(root, "tests/scrub.test.ts");
+    fs.writeFileSync(abs, body);
+    git("add", "package.json", "tests/scrub.test.ts");
+    git("commit", "-qm", "init");
+
+    const blob = git("hash-object", abs);
+    const fileSha = sha256(body);
+    const block = blockHash(body, "scrub case");
+    const evidenceHash = "c".repeat(64);
+    const rawToken = "ghp_1234567890abcdef1234567890abcdef1234";
+    const rawUrlPass = "https://user:s3cr3tP4ss@example.com/db";
+    const rawLocalPath = `${root}/tests/scrub.test.ts`;
+    const rawAssertion = `Token ${rawToken} at ${rawLocalPath} ${"a".repeat(700)}`;
+    const rawRationale = `URL ${rawUrlPass} at ${rawLocalPath} ${"b".repeat(700)}`;
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
+    fs.writeFileSync(
+      statusPath,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash,
+          task: 1,
+          originTask: 1,
+          test: "tests/scrub.test.ts",
+          testName: "scrub case",
+          candidateBlob: blob,
+          candidateFileSha256: fileSha,
+          candidateBlock: block,
+          originalRed: { state: "vacuous", blob, block },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    fs.writeFileSync(
+      verdictPath,
+      renderVerdictArtifact("PASS", [
+        {
+          task: 1,
+          test: "tests/scrub.test.ts",
+          testName: "scrub case",
+          proof: "REPLAY_PROVEN",
+          evidenceHash,
+          failingAssertion: rawAssertion,
+          rationale: rawRationale,
+        },
+      ]),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    const proofs = readJsonl(statusPath).filter(isProofRow);
+    expect(proofs).toHaveLength(1);
+
+    const reviewer = proofs[0]?.reviewer as { assertion: string; rationale: string };
+    expect(reviewer.assertion).not.toContain(rawToken);
+    expect(reviewer.assertion).not.toContain(root);
+    expect(reviewer.assertion).toContain("<redacted>");
+    expect(reviewer.assertion.length).toBeLessThanOrEqual(500);
+    expect(reviewer.rationale).not.toContain("s3cr3tP4ss");
+    expect(reviewer.rationale).not.toContain(root);
+    expect(reviewer.rationale).toContain("<redacted>");
+    expect(reviewer.rationale.length).toBeLessThanOrEqual(500);
+
+    const statusText = fs.readFileSync(statusPath, "utf-8");
+    expect(statusText).not.toContain(rawToken);
+    expect(statusText).not.toContain("s3cr3tP4ss");
+    expect(statusText).not.toContain(root);
+  });
+
+  it("does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing", async () => {
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      '  if [ -f "src/fix.txt" ]; then',
+      '    printf "<testsuite><testcase name=\\"unit case\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "    exit 0",
+      "  fi",
+      '  printf "<testsuite><testcase name=\\"unit case\\"><failure message=\\"pre-fix boom\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 1",
+      "fi",
+      "exit 0",
+    ].join("\n");
+    const { root, bin, git } = makeGitRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+
+    const shas: string[] = [];
+    for (const idx of [1, 2, 3, 4]) {
+      fs.writeFileSync(
+        path.join(root, `tests/s${idx}.integration.test.ts`),
+        `it("int case ${idx}", () => { expect(${idx}).toBe(${idx}); });\n`,
+      );
+      git("add", "package.json", `tests/s${idx}.integration.test.ts`);
+      git("commit", "-qm", `base-${idx}`);
+      shas.push(git("rev-parse", "HEAD"));
+    }
+    fs.writeFileSync(
+      path.join(root, "tests/u5.test.ts"),
+      'it("unit case", () => { expect(5).toBe(5); });\n',
+    );
+    git("add", "tests/u5.test.ts");
+    git("commit", "-qm", "base-5");
+    shas.push(git("rev-parse", "HEAD"));
+
+    fs.writeFileSync(path.join(root, "src/fix.txt"), "fixed\n");
+    git("add", "src/fix.txt");
+    git("commit", "-qm", "apply-fix");
+
+    const planPath = path.join(root, "plan.md");
+    fs.writeFileSync(
+      planPath,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: Shared stack 1",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Integration 1",
+        "  - **TEST FIRST:**",
+        "    - `tests/s1.integration.test.ts` `int case 1` fails on int 1",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: Shared stack 2",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Integration 2",
+        "  - **TEST FIRST:**",
+        "    - `tests/s2.integration.test.ts` `int case 2` fails on int 2",
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 2 end -->",
+        "<!-- bkit:group 3 start -->",
+        "### TASK GROUP 3: Shared stack 3",
+        "<!-- bkit:task 3 start -->",
+        "- [ ] **TASK 3:** Integration 3",
+        "  - **TEST FIRST:**",
+        "    - `tests/s3.integration.test.ts` `int case 3` fails on int 3",
+        "<!-- bkit:task 3 end -->",
+        "<!-- bkit:group 3 end -->",
+        "<!-- bkit:group 4 start -->",
+        "### TASK GROUP 4: Shared stack 4",
+        "<!-- bkit:task 4 start -->",
+        "- [ ] **TASK 4:** Integration 4",
+        "  - **TEST FIRST:**",
+        "    - `tests/s4.integration.test.ts` `int case 4` fails on int 4",
+        "<!-- bkit:task 4 end -->",
+        "<!-- bkit:group 4 end -->",
+        "<!-- bkit:group 5 start -->",
+        "### TASK GROUP 5: Eligible unit test",
+        "<!-- bkit:task 5 start -->",
+        "- [ ] **TASK 5:** Unit 5",
+        "  - **TEST FIRST:**",
+        "    - `tests/u5.test.ts` `unit case` fails on pre-fix",
+        "<!-- bkit:task 5 end -->",
+        "<!-- bkit:group 5 end -->",
+      ].join("\n") + "\n",
+    );
+
+    const statusPath = path.join(root, "logs", "status.jsonl");
+    const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
+    const statusRows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+      ...[1, 2, 3, 4].flatMap((idx) => [
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: idx,
+          parentSha: shas[idx - 1],
+          at: `2026-12-01T00:0${idx}:00Z`,
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: idx,
+          at: `2026-12-01T00:0${idx}:30Z`,
+          tests: [
+            {
+              task: idx,
+              test: `tests/s${idx}.integration.test.ts`,
+              testName: `int case ${idx}`,
+              state: "vacuous",
+              blob: null,
+              block: null,
+            },
+          ],
+        },
+      ]),
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-group-start",
+        group: 5,
+        parentSha: shas[4],
+        at: "2026-12-01T00:05:00Z",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-tests-red",
+        group: 5,
+        at: "2026-12-01T00:05:30Z",
+        tests: [
+          {
+            task: 5,
+            test: "tests/u5.test.ts",
+            testName: "unit case",
+            state: "vacuous",
+            blob: null,
+            block: null,
+          },
+        ],
+      },
+    ];
+    fs.writeFileSync(statusPath, statusRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+
+    vi.stubEnv("PATH", `${bin}:${String(process.env.PATH)}`);
+    vi.stubEnv("BKIT_LOCAL_STACK", "1");
+    const res = await runReplay(
+      [`--file=${statusPath}`, "--workflow=build", `--plan=${planPath}`, `--packet=${packetPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+
+    const receipts = readJsonl(statusPath).filter(isReceiptRow);
+    const sharedReceipts = receipts.filter((r) => Number(r.task) <= 4);
+    expect(sharedReceipts.map((r) => r.replay)).toEqual([
+      { status: "skipped", skipReason: "shared-stack" },
+      { status: "skipped", skipReason: "shared-stack" },
+      { status: "skipped", skipReason: "shared-stack" },
+      { status: "skipped", skipReason: "shared-stack" },
+    ]);
+
+    const unitReceipt = receipts.find((r) => r.task === 5);
+    expect(unitReceipt?.replay).toMatchObject({
+      status: "red",
+      redState: "red",
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-proof.ts b/.bkit/core/engine/commands/workflow/test-proof.ts
index a9c92d4e6..9663b0a44 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.ts
@@ -483,8 +483,7 @@ function appendBestEffortToolFailure(
   detail: string,
 ): void {
   try {
-    const dir = path.join(top, ".bkit");
-    if (!fs.existsSync(dir)) return;
+    fs.mkdirSync(path.join(top, ".bkit"), { recursive: true });
     const cleanSummary = scrubSecrets(summary, top)
       .replace(/[\r\n]+/g, " ")
       .trim()
@@ -707,7 +706,12 @@ function runApplyMode(
       : path.join(path.dirname(statusPath), `build-test-proof-${active.run}.md`);
   const verdictRel = path.relative(top, verdictPath).split(path.sep).join("/");
 
-  const failMalformed = (reason: string, actual: string): number => {
+  const failMalformed = (
+    reason: string,
+    actual: string,
+    expected = "PASS|CONCERNS|FAIL",
+    isRepairable = true,
+  ): number => {
     ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
     appendBestEffortToolFailure(
       top,
@@ -731,10 +735,8 @@ function runApplyMode(
     );
     ctx.emit({
       applied: [],
-      rejected: [
-        { task: 0, test: "", testName: "", reason, expected: "PASS|CONCERNS|FAIL", actual },
-      ],
-      repairable: true,
+      rejected: [{ task: 0, test: "", testName: "", reason, expected, actual }],
+      repairable: isRepairable,
     });
     return EXIT.OK;
   };
@@ -747,6 +749,14 @@ function runApplyMode(
   if (!parsed.ok) {
     return failMalformed(parsed.reason, parsed.actual);
   }
+  if (parsed.verdict === "FAIL") {
+    return failMalformed(
+      "top-level Verdict: FAIL (refusing all test-proof promotions)",
+      "FAIL",
+      "PASS|CONCERNS",
+      false,
+    );
+  }
 
   // Index latest receipt per (task, test, testName) in active run.
   const receipts = new Map<string, TestReplayReceiptRow>();
@@ -991,8 +1001,8 @@ function runApplyMode(
         reviewer: {
           artifact: verdictRel,
           verdict: item.proof,
-          assertion: item.failingAssertion,
-          rationale: item.rationale,
+          assertion: scrubBound(item.failingAssertion, top, MAX_FAILURE_MESSAGE_CHARS),
+          rationale: scrubBound(item.rationale, top, MAX_FAILURE_MESSAGE_CHARS),
         },
       };
       fs.appendFileSync(statusPath, appendLine(proofRow), "utf-8");
@@ -1421,11 +1431,7 @@ export const testsReplayVerb: VerbSpec = {
         }
 
         const sha = origin.preFixSha;
-        let checkoutIdx = 0;
-        if (sha !== null) {
-          if (!distinctShas.has(sha)) distinctShas.set(sha, distinctShas.size);
-          checkoutIdx = distinctShas.get(sha)!;
-        }
+        const checkoutIdx = sha !== null ? (distinctShas.get(sha) ?? distinctShas.size) : 0;
 
         const skipped = classifyReplaySkip({
           fileExists,
@@ -1509,6 +1515,7 @@ export const testsReplayVerb: VerbSpec = {
           continue;
         }
 
+        if (!distinctShas.has(sha!)) distinctShas.set(sha!, distinctShas.size);
         const list = batches.get(sha!) ?? [];
         list.push({
           target: u,
@@ -1760,35 +1767,42 @@ export const testsReplayVerb: VerbSpec = {
         for (const it of items) {
           const candidatePassed = candidatePassedMap.get(it) ?? false;
           const fileRes = res.files.get(it.target.test);
-          const namesInFile = items
-            .filter((x) => x.target.test === it.target.test)
-            .map((x) => x.target.testName);
-          const judged = judgeRed(fileRes?.cases ?? null, it.target.testName, it.target.test, {
-            output: fileRes?.output ?? "",
-            names: namesInFile,
-          });
-          const floor = evaluateMechanicalFloor(judged.state);
           let replay: ReplayOutcome;
-          if (floor.status === "red") {
-            const failedCase = fileRes?.cases?.find(
-              (c) =>
-                isNamedCase(c.name, it.target.testName) &&
-                c.state !== "passed" &&
-                c.state !== "skipped",
-            );
-            const msg = scrubBound(failedCase?.message, top, MAX_FAILURE_MESSAGE_CHARS);
-            const detail = scrubBound(failedCase?.detail, top, MAX_FAILURE_DETAIL_CHARS);
-            replay = {
-              status: "red",
-              redState: "red",
-              ...(msg ? { failureMessage: msg } : {}),
-              ...(detail ? { failureDetail: detail } : {}),
-            };
-          } else {
+          if (fileRes?.skipReason === "replay-timeout" || fileRes?.skipReason === "lock-refused") {
             ctx.log(
-              `[bkit-tests] replay floor rejected ${it.target.test} (${it.target.testName}): state=${floor.redState}`,
+              `[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): ${fileRes.skipReason} (${fileRes.reason ?? fileRes.skipReason})`,
             );
-            replay = { status: "rejected-floor", redState: floor.redState };
+            replay = { status: "skipped", skipReason: fileRes.skipReason };
+          } else {
+            const namesInFile = items
+              .filter((x) => x.target.test === it.target.test)
+              .map((x) => x.target.testName);
+            const judged = judgeRed(fileRes?.cases ?? null, it.target.testName, it.target.test, {
+              output: fileRes?.output ?? "",
+              names: namesInFile,
+            });
+            const floor = evaluateMechanicalFloor(judged.state);
+            if (floor.status === "red") {
+              const failedCase = fileRes?.cases?.find(
+                (c) =>
+                  isNamedCase(c.name, it.target.testName) &&
+                  c.state !== "passed" &&
+                  c.state !== "skipped",
+              );
+              const msg = scrubBound(failedCase?.message, top, MAX_FAILURE_MESSAGE_CHARS);
+              const detail = scrubBound(failedCase?.detail, top, MAX_FAILURE_DETAIL_CHARS);
+              replay = {
+                status: "red",
+                redState: "red",
+                ...(msg ? { failureMessage: msg } : {}),
+                ...(detail ? { failureDetail: detail } : {}),
+              };
+            } else {
+              ctx.log(
+                `[bkit-tests] replay floor rejected ${it.target.test} (${it.target.testName}): state=${floor.redState}`,
+              );
+              replay = { status: "rejected-floor", redState: floor.redState };
+            }
           }
           const evidenceHash = computeEvidenceHash({
             task: it.target.task,
@@ -1840,6 +1854,7 @@ export const testsReplayVerb: VerbSpec = {
             testDiff: it.testDiff,
             replayFailureMessage: replay.failureMessage,
             replayFailureDetail: replay.failureDetail,
+            skipReason: replay.skipReason,
             redState: replay.redState,
             preFixSha: sha,
           });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.test.ts b/.bkit/core/engine/commands/workflow/tests-base.test.ts
index 574c58cdd..8c3e03473 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.test.ts
@@ -1469,4 +1469,53 @@ describe("proveAtParent shared detached-worktree runner", () => {
     expect(result.ok).toBe(false);
     expect(fs.existsSync(outsideTarget)).toBe(false);
   });
+
+  it("preserves sibling file replay results when another file in the same preFixSha batch times out", async () => {
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      '  if [ "$2" = "tests/slow.test.ts" ]; then',
+      "    sleep 5",
+      "    exit 0",
+      "  fi",
+      '  printf "<testsuite><testcase name=\\"fast case\\"><failure message=\\"pre-fix boom\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 1",
+      "fi",
+      "exit 0",
+    ].join("\n");
+    const { root, bin, git } = mkRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.writeFileSync(path.join(root, "tests/slow.test.ts"), 'it("slow case", () => {});\n');
+    fs.writeFileSync(path.join(root, "tests/fast.test.ts"), 'it("fast case", () => {});\n');
+    git("add", "package.json", "tests/slow.test.ts", "tests/fast.test.ts");
+    git("commit", "-qm", "pre-fix-batch");
+    const preFixSha = git("rev-parse", "HEAD");
+
+    const result = await proveAtParent({
+      top: root,
+      sha: preFixSha,
+      files: ["tests/slow.test.ts", "tests/fast.test.ts"],
+      overlayFrom: root,
+      logDir: path.join(root, ".logs"),
+      testTimeoutMs: 250,
+      baseEnv: { ...process.env, PATH: `${bin}:${String(process.env.PATH)}` },
+    });
+
+    expect(result.ok).toBe(true);
+    expect(result.files.get("tests/slow.test.ts")?.timedOut).toBe(true);
+    const fast = result.files.get("tests/fast.test.ts");
+    expect(fast).toBeDefined();
+    expect(fast?.timedOut).toBe(false);
+    expect(fast?.exitCode).toBe(1);
+    expect(fast?.cases).toEqual([
+      expect.objectContaining({ name: "fast case", passed: false, message: "pre-fix boom" }),
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/tests-base.ts b/.bkit/core/engine/commands/workflow/tests-base.ts
index 3e879fd88..947d48cc7 100644
--- a/.bkit/core/engine/commands/workflow/tests-base.ts
+++ b/.bkit/core/engine/commands/workflow/tests-base.ts
@@ -1208,6 +1208,8 @@ export interface ProveAtParentFileResult {
   timedOut: boolean;
   lockStatus: LockStatus | null;
   waitedS: number;
+  skipReason?: "replay-timeout" | "lock-refused";
+  reason?: string;
 }
 
 export interface ProveAtParentOptions {
@@ -1429,32 +1431,32 @@ export async function proveAtParent(opts: ProveAtParentOptions): Promise<ProveAt
       }
 
       const output = fs.existsSync(targetLog) ? fs.readFileSync(targetLog, "utf-8") : "";
+      const isTimedOut = ran.timedOut || ran.exitCode === 124;
+      const isLockRefused =
+        !isTimedOut && (ran.exitCode === 73 || ran.lockStatus?.outcome === "refused");
+      const fileSkipReason: "replay-timeout" | "lock-refused" | undefined = isTimedOut
+        ? "replay-timeout"
+        : isLockRefused
+          ? "lock-refused"
+          : undefined;
+      const fileReason = isTimedOut
+        ? `replay timed out (${Math.round(testTimeoutMs / 1000)}s)`
+        : isLockRefused
+          ? `tests lock refused (exit ${ran.exitCode})`
+          : undefined;
       out.set(f, {
         exitCode: ran.exitCode,
         cases: ran.cases,
         output,
-        timedOut: ran.timedOut,
+        timedOut: isTimedOut,
         lockStatus: ran.lockStatus,
         waitedS: ran.waitedS,
+        ...(fileSkipReason !== undefined ? { skipReason: fileSkipReason } : {}),
+        ...(fileReason !== undefined ? { reason: fileReason } : {}),
       });
 
-      if (ran.timedOut || ran.exitCode === 124) {
-        return {
-          ok: false,
-          reason: `replay timed out (${Math.round(testTimeoutMs / 1000)}s)`,
-          skipReason: "replay-timeout",
-          files: out,
-          remainingWaitS,
-        };
-      }
-      if (ran.exitCode === 73 || ran.lockStatus?.outcome === "refused") {
-        return {
-          ok: false,
-          reason: `tests lock refused (exit ${ran.exitCode})`,
-          skipReason: "lock-refused",
-          files: out,
-          remainingWaitS,
-        };
+      if (fileSkipReason !== undefined) {
+        continue;
       }
       if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
         const holder =
diff --git a/dist/commands/workflow/run-facts.js b/dist/commands/workflow/run-facts.js
index af69d759f..1731891f3 100644
--- a/dist/commands/workflow/run-facts.js
+++ b/dist/commands/workflow/run-facts.js
@@ -15,7 +15,7 @@ import { chatFingerprint, listChatsSync, PLATFORMS, readChatSync, unreadFiles, u
 import { git, readAncestry } from "../lib.js";
 import { appendLedgerRows } from "./ledgers.js";
 import { compactionStateFor } from "./compaction-advice.js";
-import { resolveAcceptedFindings } from "./open-decision.js";
+import { decisionHeader, resolveAcceptedFindings } from "./open-decision.js";
 import { readStatusEvents } from "./status.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { activeRunRows, deriveFindingStatuses, reviewVerdict, snapshotFindings, } from "./review-findings.js";
@@ -551,13 +551,42 @@ export function buildBlock(rows, plans, deferrals, decisionDir, cwd, planReviewe
                 applyOwnerRequired = r.ownerRequired;
         }
         verdictOwnerRequired += applyOwnerRequired;
-        let managerVerifiedClosures = 0;
-        let ownerWaivers = 0;
+        const unprovenFileCache = new Map();
+        const isUnprovenFile = (file) => {
+            if (decisionDir === undefined || typeof file !== "string" || !file.trim())
+                return false;
+            const base = path.basename(file);
+            const cached = unprovenFileCache.get(base);
+            if (cached !== undefined)
+                return cached;
+            const full = path.join(decisionDir, base);
+            let matched = false;
+            if (fs.existsSync(full)) {
+                const header = decisionHeader(fs.readFileSync(full, "utf-8"));
+                matched = (header.Question ?? "").trim() === "UNPROVEN";
+            }
+            unprovenFileCache.set(base, matched);
+            return matched;
+        };
+        const foldedDecisionAnswers = new Map();
+        let unkeyedIdx = 0;
         for (const r of activeBuildRows) {
             if (r.type !== "decision-answer")
                 continue;
+            if (typeof r.file === "string" && (typeof r.q === "number" || typeof r.q === "string")) {
+                foldedDecisionAnswers.set(`${path.basename(r.file)}\0${String(r.q)}`, r);
+            }
+            else {
+                foldedDecisionAnswers.set(`__idx\0${unkeyedIdx++}`, r);
+            }
+        }
+        let managerVerifiedClosures = 0;
+        let ownerWaivers = 0;
+        for (const r of foldedDecisionAnswers.values()) {
             const answer = typeof r.answer === "string" ? r.answer : "";
-            if (r.question === "UNPROVEN" || r.point === "workflow:build.test-proof-equivalent") {
+            if (r.question === "UNPROVEN" ||
+                r.point === "workflow:build.test-proof-equivalent" ||
+                isUnprovenFile(r.file)) {
                 if (r.by === "manager" && r.verified === true)
                     managerVerifiedClosures++;
                 else if (r.by === "owner" && answer.startsWith("Accept"))
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 9120a9a33..413a30faa 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -12,6 +12,8 @@ import { managerUnstickEpisodes } from "../../ledgers/status.js";
 import { oneLine } from "../../shared/text.js";
 import { challengeResolution, challengeRowVerdict, reviewRowAssessment, taskVerified, } from "./summary-findings.js";
 import { RED_STEP, redTestsOf, TAKEOVER_STEP } from "./tests.js";
+import { scrubSecrets } from "./scrub-secrets.js";
+const MAX_TEST_PROOF_ASSERTION_CHARS = 500;
 /** What a taken-over test's red state proves, in the summary's words. */
 const handedWords = (state) => {
     if (state === "red" || state === "red-not-loaded")
@@ -919,7 +921,9 @@ export function buildSummary(input) {
                     (typeof replayFailure?.message === "string" && replayFailure.message.trim()
                         ? replayFailure.message
                         : undefined);
-                const assertionCell = assertionRaw ? esc(assertionRaw) : "—";
+                const assertionCell = assertionRaw
+                    ? esc(scrubSecrets(assertionRaw, input.root ?? process.cwd()).slice(0, MAX_TEST_PROOF_ASSERTION_CHARS))
+                    : "—";
                 const verdictCell = typeof reviewer?.verdict === "string" ? `\`${esc(reviewer.verdict)}\`` : "—";
                 out.push(`| ${taskLabel} | ${testCell} | ${origCell} | ${outcomeCell} | ${shaCell} | ${assertionCell} | ${verdictCell} |`);
             }
diff --git a/dist/commands/workflow/test-proof.js b/dist/commands/workflow/test-proof.js
index a99ce11b3..5a21f592f 100644
--- a/dist/commands/workflow/test-proof.js
+++ b/dist/commands/workflow/test-proof.js
@@ -271,9 +271,7 @@ function detectSharedLocalStack(top, env) {
 /** Best-effort `.bkit/friction.jsonl` `tool-failure` append without aborting Step 15. */
 function appendBestEffortToolFailure(top, workflow, summary, detail) {
     try {
-        const dir = path.join(top, ".bkit");
-        if (!fs.existsSync(dir))
-            return;
+        fs.mkdirSync(path.join(top, ".bkit"), { recursive: true });
         const cleanSummary = scrubSecrets(summary, top)
             .replace(/[\r\n]+/g, " ")
             .trim()
@@ -436,7 +434,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
         ? path.resolve(ctx.cwd, verdictArg)
         : path.join(path.dirname(statusPath), `build-test-proof-${active.run}.md`);
     const verdictRel = path.relative(top, verdictPath).split(path.sep).join("/");
-    const failMalformed = (reason, actual) => {
+    const failMalformed = (reason, actual, expected = "PASS|CONCERNS|FAIL", isRepairable = true) => {
         ctx.log(`[bkit-tests] replay reviewer output invalid (${verdictRel}): ${reason}`);
         appendBestEffortToolFailure(top, workflow, `Malformed test-proof artifact: ${reason}`, verdictRel);
         fs.appendFileSync(statusPath, appendLine({
@@ -451,10 +449,8 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
         }), "utf-8");
         ctx.emit({
             applied: [],
-            rejected: [
-                { task: 0, test: "", testName: "", reason, expected: "PASS|CONCERNS|FAIL", actual },
-            ],
-            repairable: true,
+            rejected: [{ task: 0, test: "", testName: "", reason, expected, actual }],
+            repairable: isRepairable,
         });
         return EXIT.OK;
     };
@@ -466,6 +462,9 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     if (!parsed.ok) {
         return failMalformed(parsed.reason, parsed.actual);
     }
+    if (parsed.verdict === "FAIL") {
+        return failMalformed("top-level Verdict: FAIL (refusing all test-proof promotions)", "FAIL", "PASS|CONCERNS", false);
+    }
     // Index latest receipt per (task, test, testName) in active run.
     const receipts = new Map();
     const existingProofIds = new Set();
@@ -632,8 +631,8 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
                 reviewer: {
                     artifact: verdictRel,
                     verdict: item.proof,
-                    assertion: item.failingAssertion,
-                    rationale: item.rationale,
+                    assertion: scrubBound(item.failingAssertion, top, MAX_FAILURE_MESSAGE_CHARS),
+                    rationale: scrubBound(item.rationale, top, MAX_FAILURE_MESSAGE_CHARS),
                 },
             };
             fs.appendFileSync(statusPath, appendLine(proofRow), "utf-8");
@@ -983,12 +982,7 @@ export const testsReplayVerb = {
                     continue;
                 }
                 const sha = origin.preFixSha;
-                let checkoutIdx = 0;
-                if (sha !== null) {
-                    if (!distinctShas.has(sha))
-                        distinctShas.set(sha, distinctShas.size);
-                    checkoutIdx = distinctShas.get(sha);
-                }
+                const checkoutIdx = sha !== null ? (distinctShas.get(sha) ?? distinctShas.size) : 0;
                 const skipped = classifyReplaySkip({
                     fileExists,
                     scriptDeclared,
@@ -1071,6 +1065,8 @@ export const testsReplayVerb = {
                     });
                     continue;
                 }
+                if (!distinctShas.has(sha))
+                    distinctShas.set(sha, distinctShas.size);
                 const list = batches.get(sha) ?? [];
                 list.push({
                     target: u,
@@ -1307,31 +1303,37 @@ export const testsReplayVerb = {
                 for (const it of items) {
                     const candidatePassed = candidatePassedMap.get(it) ?? false;
                     const fileRes = res.files.get(it.target.test);
-                    const namesInFile = items
-                        .filter((x) => x.target.test === it.target.test)
-                        .map((x) => x.target.testName);
-                    const judged = judgeRed(fileRes?.cases ?? null, it.target.testName, it.target.test, {
-                        output: fileRes?.output ?? "",
-                        names: namesInFile,
-                    });
-                    const floor = evaluateMechanicalFloor(judged.state);
                     let replay;
-                    if (floor.status === "red") {
-                        const failedCase = fileRes?.cases?.find((c) => isNamedCase(c.name, it.target.testName) &&
-                            c.state !== "passed" &&
-                            c.state !== "skipped");
-                        const msg = scrubBound(failedCase?.message, top, MAX_FAILURE_MESSAGE_CHARS);
-                        const detail = scrubBound(failedCase?.detail, top, MAX_FAILURE_DETAIL_CHARS);
-                        replay = {
-                            status: "red",
-                            redState: "red",
-                            ...(msg ? { failureMessage: msg } : {}),
-                            ...(detail ? { failureDetail: detail } : {}),
-                        };
+                    if (fileRes?.skipReason === "replay-timeout" || fileRes?.skipReason === "lock-refused") {
+                        ctx.log(`[bkit-tests] replay skipped ${it.target.test} (${it.target.testName}): ${fileRes.skipReason} (${fileRes.reason ?? fileRes.skipReason})`);
+                        replay = { status: "skipped", skipReason: fileRes.skipReason };
                     }
                     else {
-                        ctx.log(`[bkit-tests] replay floor rejected ${it.target.test} (${it.target.testName}): state=${floor.redState}`);
-                        replay = { status: "rejected-floor", redState: floor.redState };
+                        const namesInFile = items
+                            .filter((x) => x.target.test === it.target.test)
+                            .map((x) => x.target.testName);
+                        const judged = judgeRed(fileRes?.cases ?? null, it.target.testName, it.target.test, {
+                            output: fileRes?.output ?? "",
+                            names: namesInFile,
+                        });
+                        const floor = evaluateMechanicalFloor(judged.state);
+                        if (floor.status === "red") {
+                            const failedCase = fileRes?.cases?.find((c) => isNamedCase(c.name, it.target.testName) &&
+                                c.state !== "passed" &&
+                                c.state !== "skipped");
+                            const msg = scrubBound(failedCase?.message, top, MAX_FAILURE_MESSAGE_CHARS);
+                            const detail = scrubBound(failedCase?.detail, top, MAX_FAILURE_DETAIL_CHARS);
+                            replay = {
+                                status: "red",
+                                redState: "red",
+                                ...(msg ? { failureMessage: msg } : {}),
+                                ...(detail ? { failureDetail: detail } : {}),
+                            };
+                        }
+                        else {
+                            ctx.log(`[bkit-tests] replay floor rejected ${it.target.test} (${it.target.testName}): state=${floor.redState}`);
+                            replay = { status: "rejected-floor", redState: floor.redState };
+                        }
                     }
                     const evidenceHash = computeEvidenceHash({
                         task: it.target.task,
@@ -1383,6 +1385,7 @@ export const testsReplayVerb = {
                         testDiff: it.testDiff,
                         replayFailureMessage: replay.failureMessage,
                         replayFailureDetail: replay.failureDetail,
+                        skipReason: replay.skipReason,
                         redState: replay.redState,
                         preFixSha: sha,
                     });
diff --git a/dist/commands/workflow/tests-base.js b/dist/commands/workflow/tests-base.js
index faf2fc17b..287e2fa35 100644
--- a/dist/commands/workflow/tests-base.js
+++ b/dist/commands/workflow/tests-base.js
@@ -1144,31 +1144,30 @@ export async function proveAtParent(opts) {
                 });
             }
             const output = fs.existsSync(targetLog) ? fs.readFileSync(targetLog, "utf-8") : "";
+            const isTimedOut = ran.timedOut || ran.exitCode === 124;
+            const isLockRefused = !isTimedOut && (ran.exitCode === 73 || ran.lockStatus?.outcome === "refused");
+            const fileSkipReason = isTimedOut
+                ? "replay-timeout"
+                : isLockRefused
+                    ? "lock-refused"
+                    : undefined;
+            const fileReason = isTimedOut
+                ? `replay timed out (${Math.round(testTimeoutMs / 1000)}s)`
+                : isLockRefused
+                    ? `tests lock refused (exit ${ran.exitCode})`
+                    : undefined;
             out.set(f, {
                 exitCode: ran.exitCode,
                 cases: ran.cases,
                 output,
-                timedOut: ran.timedOut,
+                timedOut: isTimedOut,
                 lockStatus: ran.lockStatus,
                 waitedS: ran.waitedS,
+                ...(fileSkipReason !== undefined ? { skipReason: fileSkipReason } : {}),
+                ...(fileReason !== undefined ? { reason: fileReason } : {}),
             });
-            if (ran.timedOut || ran.exitCode === 124) {
-                return {
-                    ok: false,
-                    reason: `replay timed out (${Math.round(testTimeoutMs / 1000)}s)`,
-                    skipReason: "replay-timeout",
-                    files: out,
-                    remainingWaitS,
-                };
-            }
-            if (ran.exitCode === 73 || ran.lockStatus?.outcome === "refused") {
-                return {
-                    ok: false,
-                    reason: `tests lock refused (exit ${ran.exitCode})`,
-                    skipReason: "lock-refused",
-                    files: out,
-                    remainingWaitS,
-                };
+            if (fileSkipReason !== undefined) {
+                continue;
             }
             if (classifyLockOutcome(ran.exitCode, ran.lockStatus) === "lock-wait") {
                 const holder = ran.lockStatus?.outcome === "load-high" && ran.lockStatus.holder
