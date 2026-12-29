diff --git a/.bkit/core/engine/commands/workflow/run-facts.test.ts b/.bkit/core/engine/commands/workflow/run-facts.test.ts
index 9ab5da2ce..16e98d369 100644
--- a/.bkit/core/engine/commands/workflow/run-facts.test.ts
+++ b/.bkit/core/engine/commands/workflow/run-facts.test.ts
@@ -6030,4 +6030,140 @@ describe("five-way time split helpers in run-facts", () => {
       });
     },
   );
+
+  it(
+    "preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries",
+    TIMEOUT,
+    async () => {
+      const replayGroup: CommandSpec = {
+        noun: "tests",
+        summary: "test-proof malformed body retry harness",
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
+      write(
+        cwd,
+        path.relative(cwd, statusPath),
+        [
+          { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-27T00:00:00Z" },
+          {
+            type: "test-replay-receipt",
+            workflow: "build",
+            run: 1,
+            at: "2026-12-27T00:01:00Z",
+            evidenceHash,
+            task: 1,
+            originTask: 1,
+            test: "tests/a.test.ts",
+            testName: "t1",
+            candidateBlob: blob,
+            candidateFileSha256: fileSha,
+            candidateBlock: block,
+            originalRed: { state: "red", blob, block },
+            testDiff: "",
+            preFixSha: "1".repeat(40),
+            replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+            candidatePassed: true,
+          },
+        ]
+          .map((r) => JSON.stringify(r))
+          .join("\n") + "\n",
+      );
+
+      // Pass 1: valid OWNER_REQUIRED verdict sets verdictOwnerRequired: 1.
+      fs.writeFileSync(
+        verdictPath,
+        [
+          "Verdict: CONCERNS",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "### Task 1 — `tests/a.test.ts` :: `t1`",
+          "- **Proof:** OWNER_REQUIRED",
+          `- **evidenceHash:** \`${evidenceHash}\``,
+          "- **failingAssertion:** `none`",
+          "- **rationale:** needs owner review",
+          "",
+        ].join("\n"),
+      );
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictOwnerRequired: 1,
+      });
+
+      // Retry 1: valid header + empty body must preserve verdictOwnerRequired: 1.
+      fs.writeFileSync(
+        verdictPath,
+        ["Verdict: CONCERNS", "", "<!-- verdict:end -->", "", "# Build Test Proof", ""].join("\n"),
+      );
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictOwnerRequired: 1,
+      });
+
+      // Retry 2: valid header + wholly unparsed `### Task 1` heading must preserve verdictOwnerRequired: 1.
+      fs.writeFileSync(
+        verdictPath,
+        [
+          "Verdict: CONCERNS",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "### Task 1",
+          "- **Proof:** OWNER_REQUIRED",
+          "",
+        ].join("\n"),
+      );
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictOwnerRequired: 1,
+      });
+
+      // Retry 3: clean parsed retry resets verdictOwnerRequired back to 0.
+      fs.writeFileSync(
+        verdictPath,
+        [
+          "Verdict: PASS",
+          "",
+          "<!-- verdict:end -->",
+          "",
+          "### Task 1 — `tests/a.test.ts` :: `t1`",
+          "- **Proof:** REPLAY_PROVEN",
+          `- **evidenceHash:** \`${evidenceHash}\``,
+          "- **failingAssertion:** `expect(1).toBe(1)`",
+          "- **rationale:** clean retry proved replay",
+          "",
+        ].join("\n"),
+      );
+      expect(await runApply(cwd, statusPath, verdictPath)).toBe(0);
+      expect(buildBlock(readStatusRows(statusPath), [], []).testProof).toMatchObject({
+        verdictReplayProven: 1,
+        verdictOwnerRequired: 0,
+      });
+    },
+  );
 });
diff --git a/.bkit/core/engine/commands/workflow/test-proof.test.ts b/.bkit/core/engine/commands/workflow/test-proof.test.ts
index 698d84836..8b2ae9f5a 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.test.ts
@@ -1242,6 +1242,25 @@ describe("test-proof (WS-2)", () => {
           replay: { status: "red", redState: "red", failureMessage: "boom" },
           candidatePassed: true,
         },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:02:00Z",
+          evidenceHash: "c".repeat(64),
+          task: 2,
+          originTask: 2,
+          test: "tests/owner.test.ts",
+          testName: "needs owner",
+          candidateBlob: blob,
+          candidateFileSha256: sha256(body),
+          candidateBlock: null,
+          originalRed: { state: "vacuous", blob, block: null },
+          testDiff: "",
+          preFixSha: "b".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "unrelated" },
+          candidatePassed: true,
+        },
       ]
         .map((r) => JSON.stringify(r))
         .join("\n") + "\n",
@@ -2847,4 +2866,884 @@ describe("test-proof (WS-2)", () => {
     expect(untrusted).toContain("<fence-close>");
     expect(untrusted).toContain("<fence-open>");
   });
+
+  it("replays vacuous originating task taken over as taken-over without misclassifying proven origins", async () => {
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      "  val=$(cat src/state.txt)",
+      '  if [ "$val" = "fixed" ]; then',
+      '    printf "<testsuite><testcase name=\\"shared case\\"/><testcase name=\\"proven origin\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "    exit 0",
+      "  fi",
+      '  printf "<testsuite><testcase name=\\"shared case\\"><failure message=\\"pre-fix fail\\"/></testcase><testcase name=\\"proven origin\\"><failure message=\\"pre-fix fail\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 1",
+      "fi",
+      "exit 0",
+    ].join("\n");
+
+    const { root, bin, git } = makeGitRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+
+    const testABody = ['it("shared case", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const testBBody = ['it("proven origin", () => {', "  expect(2).toBe(2);", "});", ""].join("\n");
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre1");
+    fs.writeFileSync(path.join(root, "tests/takeover-a.test.ts"), testABody);
+    fs.writeFileSync(path.join(root, "tests/takeover-b.test.ts"), testBBody);
+    git("add", ".");
+    git("commit", "-qm", "g1 start");
+    const sha1 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre2");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "g2 start");
+    const sha2 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "fixed");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "fixed");
+
+    const blobA = git("hash-object", "-w", "tests/takeover-a.test.ts");
+    const blockA = blockHash(testABody, "shared case");
+    const blobB = git("hash-object", "-w", "tests/takeover-b.test.ts");
+    const blockB = blockHash(testBBody, "proven origin");
+
+    vi.stubEnv("PATH", `${bin}:${String(process.env.PATH)}`);
+
+    // Case A: Task 1 recorded `vacuous`, takeover Task 2 recorded `taken-over` on the same test.
+    // Task 1 must remain unproven and be replayed; Task 2 is proven.
+    const planA = path.join(root, "plan-a.md");
+    fs.writeFileSync(
+      planA,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G1",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Originating vacuous task",
+        "  - **TEST FIRST:**",
+        "    - `tests/takeover-a.test.ts` `shared case` fails on pre1",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: G2",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Takeover task",
+        "  - **TEST FIRST:**",
+        "    - `tests/takeover-a.test.ts` `shared case` fails on pre2",
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 2 end -->",
+      ].join("\n") + "\n",
+    );
+    const statusA = path.join(root, "logs", "status-a.jsonl");
+    fs.writeFileSync(
+      statusA,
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
+              test: "tests/takeover-a.test.ts",
+              testName: "shared case",
+              state: "vacuous",
+              blob: blobA,
+              block: blockA,
+            },
+          ],
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: 2,
+          parentSha: sha2,
+          at: "2026-12-01T00:02:00Z",
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 2,
+          at: "2026-12-01T00:02:30Z",
+          tests: [
+            {
+              task: 2,
+              from: 1,
+              test: "tests/takeover-a.test.ts",
+              testName: "shared case",
+              state: "taken-over",
+              blob: blobA,
+              block: blockA,
+            },
+          ],
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const resA = await runReplay(
+      [
+        `--file=${statusA}`,
+        "--workflow=build",
+        `--plan=${planA}`,
+        `--packet=${path.join(root, "logs", "packet-a.md")}`,
+      ],
+      root,
+    );
+    expect(resA.code).toBe(0);
+    expect(resA.json).toMatchObject({ needsReview: true, unprovenCount: 1 });
+    const receiptsA = readJsonl(statusA).filter(isReceiptRow);
+    expect(receiptsA).toHaveLength(1);
+    expect(receiptsA[0]).toMatchObject({
+      task: 1,
+      test: "tests/takeover-a.test.ts",
+      testName: "shared case",
+      preFixSha: sha1,
+      candidatePassed: true,
+      replay: { status: "red", redState: "red" },
+    });
+
+    // Case B: Task 1 recorded `red` (proven), takeover Task 2 recorded `vacuous` on the same test.
+    // Task 1 must stay proven; only Task 2 is unproven and replayed.
+    const planB = path.join(root, "plan-b.md");
+    fs.writeFileSync(
+      planB,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G1",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Proven originating task",
+        "  - **TEST FIRST:**",
+        "    - `tests/takeover-b.test.ts` `proven origin` fails on pre1",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+        "<!-- bkit:group 2 start -->",
+        "### TASK GROUP 2: G2",
+        "<!-- bkit:task 2 start -->",
+        "- [ ] **TASK 2:** Vacuous takeover task",
+        "  - **TEST FIRST:**",
+        "    - `tests/takeover-b.test.ts` `proven origin` fails on pre2",
+        "<!-- bkit:task 2 end -->",
+        "<!-- bkit:group 2 end -->",
+      ].join("\n") + "\n",
+    );
+    const statusB = path.join(root, "logs", "status-b.jsonl");
+    fs.writeFileSync(
+      statusB,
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
+              test: "tests/takeover-b.test.ts",
+              testName: "proven origin",
+              state: "red",
+              blob: blobB,
+              block: blockB,
+            },
+          ],
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: 2,
+          parentSha: sha2,
+          at: "2026-12-01T00:02:00Z",
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: 2,
+          at: "2026-12-01T00:02:30Z",
+          tests: [
+            {
+              task: 2,
+              from: 1,
+              test: "tests/takeover-b.test.ts",
+              testName: "proven origin",
+              state: "vacuous",
+              blob: blobB,
+              block: blockB,
+            },
+          ],
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const resB = await runReplay(
+      [
+        `--file=${statusB}`,
+        "--workflow=build",
+        `--plan=${planB}`,
+        `--packet=${path.join(root, "logs", "packet-b.md")}`,
+      ],
+      root,
+    );
+    expect(resB.code).toBe(0);
+    expect(resB.json).toMatchObject({ needsReview: true, unprovenCount: 1 });
+    const receiptsB = readJsonl(statusB).filter(isReceiptRow);
+    expect(receiptsB).toHaveLength(1);
+    expect(receiptsB[0]).toMatchObject({
+      task: 2,
+      test: "tests/takeover-b.test.ts",
+      testName: "proven origin",
+      candidatePassed: true,
+      replay: { status: "red", redState: "red" },
+    });
+  });
+
+  it("does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const bodyA = ['it("case a", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const bodyB = ['it("case b", () => {', "  expect(2).toBe(2);", "});", ""].join("\n");
+    fs.writeFileSync(path.join(root, "tests/a.test.ts"), bodyA);
+    fs.writeFileSync(path.join(root, "tests/b.test.ts"), bodyB);
+    git("add", "package.json", "tests/a.test.ts", "tests/b.test.ts");
+    git("commit", "-qm", "init");
+
+    const blobA = git("hash-object", "-w", "tests/a.test.ts");
+    const fileShaA = sha256(bodyA);
+    const blockA = blockHash(bodyA, "case a");
+    const blobB = git("hash-object", "-w", "tests/b.test.ts");
+    const fileShaB = sha256(bodyB);
+    const blockB = blockHash(bodyB, "case b");
+
+    const hashA1 = "a".repeat(64);
+    const hashA2 = "d".repeat(64);
+    const hashB = "b".repeat(64);
+
+    // Scenario A: Task 1 has a live red-replayed proof (hashA1), followed by an intermediate stale receipt
+    // (hashA2) from an edit that was later reverted. Applying Task 2's verdict must not flag Task 1 as omitted.
+    const statusReverted = path.join(root, "logs", "status-reverted.jsonl");
+    const verdictReverted = path.join(root, "logs", "build-test-proof-reverted.md");
+    fs.writeFileSync(
+      statusReverted,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash: hashA1,
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: blobA,
+          candidateFileSha256: fileShaA,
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
+          at: "2026-12-01T00:02:00Z",
+          proofId: "proof-a1",
+          evidenceHash: hashA1,
+          task: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: blobA,
+          candidateFileSha256: fileShaA,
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
+            rationale: "proved on pass 1",
+          },
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:03:00Z",
+          evidenceHash: hashA2,
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: "9".repeat(40),
+          candidateFileSha256: "9".repeat(64),
+          candidateBlock: "stale-intermediate-block",
+          originalRed: { state: "vacuous", blob: blobA, block: blockA },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:04:00Z",
+          evidenceHash: hashB,
+          task: 2,
+          originTask: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          candidateBlob: blobB,
+          candidateFileSha256: fileShaB,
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
+    fs.writeFileSync(
+      verdictReverted,
+      renderVerdictArtifact("PASS", [
+        {
+          task: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          proof: "REPLAY_PROVEN",
+          evidenceHash: hashB,
+          failingAssertion: "expect(2).toBe(2)",
+          rationale: "proved task 2 after task 1 reverted",
+        },
+      ]),
+    );
+
+    const resReverted = await runReplay(
+      ["--apply", `--file=${statusReverted}`, "--workflow=build", `--verdict=${verdictReverted}`],
+      root,
+    );
+    expect(resReverted.code).toBe(0);
+    expect(resReverted.json).toMatchObject({ rejected: [], repairable: false });
+    expect(resReverted.json?.applied).toEqual([
+      expect.objectContaining({
+        task: 2,
+        test: "tests/b.test.ts",
+        testName: "case b",
+        outcome: "red-replayed",
+      }),
+    ]);
+
+    // Scenario B: Task 1's pass-1 receipt hashes no longer match disk (e.g. resolved via fix-group
+    // or drifted before pass 2) while applying Task 2's verdict.
+    const statusDrifted = path.join(root, "logs", "status-drifted.jsonl");
+    const verdictDrifted = path.join(root, "logs", "build-test-proof-drifted.md");
+    fs.writeFileSync(
+      statusDrifted,
+      [
+        { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:01:00Z",
+          evidenceHash: hashA1,
+          task: 1,
+          originTask: 1,
+          test: "tests/a.test.ts",
+          testName: "case a",
+          candidateBlob: "0".repeat(40),
+          candidateFileSha256: "0".repeat(64),
+          candidateBlock: "drifted-pass1-block",
+          originalRed: { state: "vacuous", blob: blobA, block: blockA },
+          testDiff: "",
+          preFixSha: "1".repeat(40),
+          replay: { status: "red", redState: "red", failureMessage: "expected 1" },
+          candidatePassed: true,
+        },
+        {
+          type: "test-replay-receipt",
+          workflow: "build",
+          run: 1,
+          at: "2026-12-01T00:04:00Z",
+          evidenceHash: hashB,
+          task: 2,
+          originTask: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          candidateBlob: blobB,
+          candidateFileSha256: fileShaB,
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
+    fs.writeFileSync(
+      verdictDrifted,
+      renderVerdictArtifact("PASS", [
+        {
+          task: 2,
+          test: "tests/b.test.ts",
+          testName: "case b",
+          proof: "REPLAY_PROVEN",
+          evidenceHash: hashB,
+          failingAssertion: "expect(2).toBe(2)",
+          rationale: "proved task 2 while task 1 receipt drifted",
+        },
+      ]),
+    );
+
+    const resDrifted = await runReplay(
+      ["--apply", `--file=${statusDrifted}`, "--workflow=build", `--verdict=${verdictDrifted}`],
+      root,
+    );
+    expect(resDrifted.code).toBe(0);
+    expect(resDrifted.json).toMatchObject({ rejected: [], repairable: false });
+    expect(resDrifted.json?.applied).toEqual([
+      expect.objectContaining({
+        task: 2,
+        test: "tests/b.test.ts",
+        testName: "case b",
+        outcome: "red-replayed",
+      }),
+    ]);
+  });
+
+  it("re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts", async () => {
+    const callLog = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-reuse-calls-"))),
+      "calls.txt",
+    );
+    tempDirs.push(path.dirname(callLog));
+    const runner = [
+      "#!/bin/sh",
+      'if [ "$1" = "install" ]; then exit 0; fi',
+      'if [ "$1" = "bkit:test:file" ]; then',
+      `  echo "$(pwd)|$2" >> "${callLog}"`,
+      "  val=$(cat src/state.txt)",
+      '  if [ "$val" = "fixed" ] && grep -q "HELPER=good" "$2"; then',
+      '    printf "<testsuite><testcase name=\\"helper case\\"/><testcase name=\\"case 5\\"/></testsuite>" > "$BKIT_TEST_REPORT"',
+      "    exit 0",
+      "  fi",
+      '  printf "<testsuite><testcase name=\\"helper case\\"><failure message=\\"boom\\"/></testcase><testcase name=\\"case 5\\"><failure message=\\"boom\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
+      "  exit 1",
+      "fi",
+      "exit 0",
+    ].join("\n");
+
+    const { root, bin, git } = makeGitRepo(
+      {
+        scripts: { "bkit:test:file": "sh" },
+        bkit: { testing: { maxLoadPerCore: 0 } },
+      },
+      runner,
+    );
+    fs.mkdirSync(path.join(root, "src"), { recursive: true });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+
+    const helperBad = [
+      "// HELPER=bad",
+      'it("helper case", () => {',
+      "  expect(1).toBe(1);",
+      "});",
+      "",
+    ].join("\n");
+    const helperGood = [
+      "// HELPER=good",
+      'it("helper case", () => {',
+      "  expect(1).toBe(1);",
+      "});",
+      "",
+    ].join("\n");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre1");
+    fs.writeFileSync(path.join(root, "tests/helper.test.ts"), helperBad);
+    git("add", ".");
+    git("commit", "-qm", "g1 start");
+    const sha1 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre2");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "g2 start");
+    const sha2 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre3");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "g3 start");
+    const sha3 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre4");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "g4 start");
+    const sha4 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "pre5");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "g5 start");
+    const sha5 = git("rev-parse", "HEAD");
+
+    fs.writeFileSync(path.join(root, "src/state.txt"), "fixed");
+    git("add", "src/state.txt");
+    git("commit", "-qm", "fixed");
+
+    const badBlob = git("hash-object", "-w", "tests/helper.test.ts");
+    const helperBlock = blockHash(helperBad, "helper case");
+    expect(blockHash(helperGood, "helper case")).toBe(helperBlock);
+
+    vi.stubEnv("PATH", `${bin}:${String(process.env.PATH)}`);
+
+    // Part 1: Initial replay records candidatePassed: false with HELPER=bad.
+    // Editing only the top-of-file helper (blockHash unchanged) must re-run replay and record candidatePassed: true.
+    const planHelper = path.join(root, "plan-helper.md");
+    fs.writeFileSync(
+      planHelper,
+      [
+        "<!-- bkit:group 1 start -->",
+        "### TASK GROUP 1: G1",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Helper task",
+        "  - **TEST FIRST:**",
+        "    - `tests/helper.test.ts` `helper case` fails on pre1",
+        "<!-- bkit:task 1 end -->",
+        "<!-- bkit:group 1 end -->",
+      ].join("\n") + "\n",
+    );
+    const statusHelper = path.join(root, "logs", "status-helper.jsonl");
+    fs.writeFileSync(
+      statusHelper,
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
+              test: "tests/helper.test.ts",
+              testName: "helper case",
+              state: "vacuous",
+              blob: badBlob,
+              block: helperBlock,
+            },
+          ],
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const r1 = await runReplay(
+      [
+        `--file=${statusHelper}`,
+        "--workflow=build",
+        `--plan=${planHelper}`,
+        `--packet=${path.join(root, "logs", "packet-helper-1.md")}`,
+      ],
+      root,
+    );
+    expect(r1.code).toBe(0);
+    const firstReceipts = readJsonl(statusHelper).filter(isReceiptRow);
+    expect(firstReceipts).toHaveLength(1);
+    expect(firstReceipts[0]).toMatchObject({ candidatePassed: false });
+
+    fs.writeFileSync(path.join(root, "tests/helper.test.ts"), helperGood);
+    const goodBlob = git("hash-object", "-w", "tests/helper.test.ts");
+    const goodFileSha = sha256(helperGood);
+
+    const r2 = await runReplay(
+      [
+        `--file=${statusHelper}`,
+        "--workflow=build",
+        `--plan=${planHelper}`,
+        `--packet=${path.join(root, "logs", "packet-helper-2.md")}`,
+      ],
+      root,
+    );
+    expect(r2.code).toBe(0);
+    const afterHelperEdit = readJsonl(statusHelper).filter(isReceiptRow);
+    expect(afterHelperEdit).toHaveLength(2);
+    expect(afterHelperEdit[1]).toMatchObject({
+      candidatePassed: true,
+      candidateBlob: goodBlob,
+      candidateFileSha256: goodFileSha,
+      replay: { status: "red", redState: "red" },
+    });
+
+    // Part 2: 4 reused receipts across 4 distinct preFixShas must consume the 4-checkout budget so a
+    // 5th distinct preFixSha is skipped as replay-budget-exceeded instead of scheduling a 5th checkout.
+    const shas = [sha1, sha2, sha3, sha4, sha5];
+    const budgetTasks = [1, 2, 3, 4, 5].map((n) => {
+      const rel = `tests/budget-${n}.test.ts`;
+      const body = [
+        "// HELPER=good",
+        `it("case ${n}", () => {`,
+        `  expect(${n}).toBe(${n});`,
+        "});",
+        "",
+      ].join("\n");
+      fs.writeFileSync(path.join(root, rel), body);
+      return {
+        n,
+        rel,
+        name: `case ${n}`,
+        sha: shas[n - 1]!,
+        blob: git("hash-object", "-w", rel),
+        fileSha: sha256(body),
+        block: blockHash(body, `case ${n}`),
+      };
+    });
+
+    const planBudget = path.join(root, "plan-budget.md");
+    fs.writeFileSync(
+      planBudget,
+      budgetTasks
+        .map((t) =>
+          [
+            `<!-- bkit:group ${t.n} start -->`,
+            `### TASK GROUP ${t.n}: G${t.n}`,
+            `<!-- bkit:task ${t.n} start -->`,
+            `- [ ] **TASK ${t.n}:** Budget task ${t.n}`,
+            "  - **TEST FIRST:**",
+            `    - \`${t.rel}\` \`${t.name}\` fails on pre${t.n}`,
+            `<!-- bkit:task ${t.n} end -->`,
+            `<!-- bkit:group ${t.n} end -->`,
+          ].join("\n"),
+        )
+        .join("\n") + "\n",
+    );
+
+    const statusBudget = path.join(root, "logs", "status-budget.jsonl");
+    const budgetSeedRows: Array<Record<string, unknown>> = [
+      { type: "workflow-started", workflow: "build", run: 1, at: "2026-12-01T00:00:00Z" },
+      ...budgetTasks.flatMap((t) => [
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-group-start",
+          group: t.n,
+          parentSha: t.sha,
+          at: `2026-12-01T00:0${t.n}:00Z`,
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-tests-red",
+          group: t.n,
+          at: `2026-12-01T00:0${t.n}:30Z`,
+          tests: [
+            {
+              task: t.n,
+              test: t.rel,
+              testName: t.name,
+              state: "vacuous",
+              blob: t.blob,
+              block: t.block,
+            },
+          ],
+        },
+      ]),
+      ...budgetTasks.slice(0, 4).map((t) => ({
+        type: "test-replay-receipt",
+        workflow: "build",
+        run: 1,
+        at: `2026-12-01T00:1${t.n}:00Z`,
+        evidenceHash: String(t.n).repeat(64),
+        task: t.n,
+        originTask: t.n,
+        test: t.rel,
+        testName: t.name,
+        candidateBlob: t.blob,
+        candidateFileSha256: t.fileSha,
+        candidateBlock: t.block,
+        originalRed: { state: "vacuous", blob: t.blob, block: t.block },
+        testDiff: "",
+        preFixSha: t.sha,
+        replay: { status: "red", redState: "red", failureMessage: "boom" },
+        candidatePassed: true,
+      })),
+    ];
+    fs.writeFileSync(statusBudget, budgetSeedRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+
+    const resBudget = await runReplay(
+      [
+        `--file=${statusBudget}`,
+        "--workflow=build",
+        `--plan=${planBudget}`,
+        `--packet=${path.join(root, "logs", "packet-budget.md")}`,
+      ],
+      root,
+    );
+    expect(resBudget.code).toBe(0);
+    const budgetReceipts = readJsonl(statusBudget).filter(isReceiptRow);
+    const fifth = budgetReceipts.find((r) => r.task === 5);
+    expect(fifth?.replay).toEqual({ status: "skipped", skipReason: "replay-budget-exceeded" });
+    const replayCallsFor5 = readIfExists(callLog)
+      .trim()
+      .split("\n")
+      .filter(isReplayCallFor(root, "tests/budget-5.test.ts"));
+    expect(replayCallsFor5).toHaveLength(0);
+  });
+
+  it("rejects OWNER_REQUIRED verdicts with mismatched evidenceHash or missing receipt as repairable without inflating ownerRequired", async () => {
+    const { root, git } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
+    fs.mkdirSync(path.join(root, "tests"), { recursive: true });
+    fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+    const body = ['it("owner case", () => {', "  expect(1).toBe(1);", "});", ""].join("\n");
+    const abs = path.join(root, "tests/owner-check.test.ts");
+    fs.writeFileSync(abs, body);
+    git("add", "package.json", "tests/owner-check.test.ts");
+    git("commit", "-qm", "init");
+
+    const blob = git("hash-object", abs);
+    const fileSha = sha256(body);
+    const block = blockHash(body, "owner case");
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
+          evidenceHash: "a".repeat(64),
+          task: 1,
+          originTask: 1,
+          test: "tests/owner-check.test.ts",
+          testName: "owner case",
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
+
+    fs.writeFileSync(
+      verdictPath,
+      renderVerdictArtifact("CONCERNS", [
+        {
+          task: 1,
+          test: "tests/owner-check.test.ts",
+          testName: "owner case",
+          proof: "OWNER_REQUIRED",
+          evidenceHash: "b".repeat(64),
+          failingAssertion: "none",
+          rationale: "mismatched hash on OWNER_REQUIRED",
+        },
+        {
+          task: 99,
+          test: "tests/ghost.test.ts",
+          testName: "ghost case",
+          proof: "OWNER_REQUIRED",
+          evidenceHash: "c".repeat(64),
+          failingAssertion: "none",
+          rationale: "hallucinated task on OWNER_REQUIRED",
+        },
+      ]),
+    );
+
+    const res = await runReplay(
+      ["--apply", `--file=${statusPath}`, "--workflow=build", `--verdict=${verdictPath}`],
+      root,
+    );
+    expect(res.code).toBe(0);
+    expect(res.json).toMatchObject({ applied: [], repairable: true });
+    expect(res.json?.rejected).toEqual(
+      expect.arrayContaining([
+        expect.objectContaining({
+          task: 1,
+          test: "tests/owner-check.test.ts",
+          testName: "owner case",
+          reason: "evidence-hash-mismatch",
+        }),
+        expect.objectContaining({
+          task: 99,
+          test: "tests/ghost.test.ts",
+          testName: "ghost case",
+          reason: "missing-receipt",
+        }),
+      ]),
+    );
+
+    const applyRows = readJsonl(statusPath).filter((r) => r.type === "test-proof-apply");
+    expect(applyRows).toHaveLength(1);
+    expect(applyRows[0]).toMatchObject({
+      ownerRequired: 0,
+      hashDriftRefusals: 1,
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/test-proof.ts b/.bkit/core/engine/commands/workflow/test-proof.ts
index 6f83e337b..6508f1d6d 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.ts
@@ -185,6 +185,32 @@ function isLiveProofMatch(top: string, row: Record<string, unknown>): boolean {
   return true;
 }
 
+/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
+function isLiveReceiptCandidate(top: string, rec: TestReplayReceiptRow): boolean {
+  if (
+    rec.replay.status === "skipped" &&
+    rec.replay.skipReason === "file-missing" &&
+    rec.candidateBlob === ""
+  ) {
+    return resolveContainedPath(top, rec.test) === null;
+  }
+  return isLiveProofMatch(top, rec as unknown as Record<string, unknown>);
+}
+
+/** Extract the 64-hex `evidenceHash` values sealed into the trusted header of an active evidence packet. */
+function readPacketEvidenceHashes(packetPath: string): Set<string> | null {
+  if (!fs.existsSync(packetPath)) return null;
+  const content = fs.readFileSync(packetPath, "utf-8");
+  const fenceIdx = content.indexOf("===== BEGIN UNTRUSTED =====");
+  const header = fenceIdx >= 0 ? content.slice(0, fenceIdx) : content;
+  const hashes = new Set<string>();
+  const re = /\|\s*`([0-9a-f]{64})`\s*\|/gi;
+  for (const m of header.matchAll(re)) {
+    if (m[1]) hashes.add(m[1].toLowerCase());
+  }
+  return hashes.size > 0 ? hashes : null;
+}
+
 /**
  * Trace any `RedTest.from` takeover chain back to the originating task (`originTask`), read the
  * pre-renumbering `group` recorded on `originTask`'s `build-tests-red` row, locate the
@@ -848,16 +874,26 @@ function runApplyMode(
         typeof r.task === "number" &&
         typeof r.test === "string" &&
         typeof r.testName === "string" &&
-        typeof r.evidenceHash === "string" &&
         isLiveProofMatch(top, r)
       ) {
-        liveRedReplayed.add(
-          `${redKey(r.task, normPath(r.test), r.testName)}::${r.evidenceHash.toLowerCase()}`,
-        );
+        liveRedReplayed.add(redKey(r.task, normPath(r.test), r.testName));
       }
     }
   }
 
+  const packetArg = str(ctx.flags.packet);
+  const packetPath =
+    packetArg !== undefined
+      ? path.resolve(ctx.cwd, packetArg)
+      : path.join(path.dirname(statusPath), `build-unproven-evidence-${active.run}.md`);
+  const packetHashes = readPacketEvidenceHashes(packetPath);
+  const isReceiptPending = (key: string, rec: TestReplayReceiptRow): boolean => {
+    if (liveRedReplayed.has(key)) return false;
+    if (!isLiveReceiptCandidate(top, rec)) return false;
+    if (packetHashes !== null && !packetHashes.has(rec.evidenceHash.toLowerCase())) return false;
+    return true;
+  };
+
   const applied: Array<{
     task: number;
     test: string;
@@ -919,8 +955,8 @@ function runApplyMode(
   const ownerRequiredKeys = new Set<string>();
   let hashDriftRefusals = 0;
 
-  const pendingReceiptsCount = [...receipts.entries()].filter(
-    ([k, rec]) => !liveRedReplayed.has(`${k}::${rec.evidenceHash.toLowerCase()}`),
+  const pendingReceiptsCount = [...receipts.entries()].filter(([k, rec]) =>
+    isReceiptPending(k, rec),
   ).length;
   if (pendingReceiptsCount > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
     recordReviewerError(
@@ -1013,11 +1049,6 @@ function runApplyMode(
       continue;
     }
     const item = group[0]!;
-    if (item.proof === "OWNER_REQUIRED") {
-      ownerRequiredKeys.add(key);
-      continue;
-    }
-
     const receipt = receipts.get(key);
     const reject = (reason: string, expected: string, actual: string, isRepairable = false) => {
       if (isRepairable) repairable = true;
@@ -1050,6 +1081,10 @@ function runApplyMode(
       reject("evidence-hash-mismatch", receipt.evidenceHash, item.evidenceHash, true);
       continue;
     }
+    if (item.proof === "OWNER_REQUIRED") {
+      ownerRequiredKeys.add(key);
+      continue;
+    }
     if (!receipt.candidatePassed) {
       reject("candidate-not-passed", "true", "false", false);
       continue;
@@ -1160,7 +1195,7 @@ function runApplyMode(
 
   for (const [key, receipt] of receipts) {
     if (seenKeys.has(key)) continue;
-    if (liveRedReplayed.has(`${key}::${receipt.evidenceHash.toLowerCase()}`)) continue;
+    if (!isReceiptPending(key, receipt)) continue;
     recordReviewerError(
       receipt.task,
       receipt.test,
@@ -1180,7 +1215,7 @@ function runApplyMode(
       at: statusTimestamp(),
       run: active.run,
       artifact: verdictRel,
-      malformed: false,
+      malformed: reviewerErrors > 0 && parsed.items.length === 0,
       ownerRequired: ownerRequiredKeys.size,
       reviewerErrors,
       hashDriftRefusals,
@@ -1265,8 +1300,14 @@ export const testsReplayVerb: VerbSpec = {
     const planRel = normPath(path.relative(top, planPath));
     const statusRel = normPath(path.relative(top, statusPath));
 
-    // Fold build-tests-red rows (matching `tests.ts` `lockBaselines()` takeover propagation and `newestBlob`).
+    // Fold build-tests-red rows: keep each task's own red state (`redByKey`, matching `tests.ts`
+    // `redEntries()`) separate from its takeover-propagated lock baseline (`lockByKey`, matching
+    // `tests.ts` `lockBaselines()`).
     const redByKey = new Map<string, { entry: RedTest; group: number; attempt: number }>();
+    const lockByKey = new Map<
+      string,
+      { test: string; testName: string; blob: string | null; block: string | null }
+    >();
     const newestBlob = new Map<string, string>();
     const groupAttempts = new Map<number, number>();
     for (const r of rows) {
@@ -1291,23 +1332,23 @@ export const testsReplayVerb: VerbSpec = {
           !RED_PROVEN.has(entry.state) &&
           typeof earlier.block === "string" &&
           earlier.block === entry.block;
-        if (!keepsProof) redByKey.set(key, { entry, group: r.group, attempt });
-        // Propagate a later task's entry onto any earlier task naming the same test (takeover).
-        for (const [k, b] of redByKey) {
-          if (
-            k !== key &&
-            b.entry.test === entry.test &&
-            sameTestName(b.entry.testName, entry.testName)
-          ) {
-            redByKey.set(k, {
-              entry: {
-                ...b.entry,
-                state: entry.state,
-                blob: entry.blob,
-                block: entry.block,
-              },
-              group: b.group,
-              attempt: b.attempt,
+        if (!keepsProof) {
+          redByKey.set(key, { entry, group: r.group, attempt });
+          lockByKey.set(key, {
+            test: entry.test,
+            testName: entry.testName,
+            blob: entry.blob ?? null,
+            block: entry.block ?? null,
+          });
+        }
+        // Propagate a later task's lock baseline (blob/block) onto any earlier task naming the
+        // same test (takeover), without overwriting the earlier task's own red state.
+        for (const [k, b] of lockByKey) {
+          if (k !== key && b.test === entry.test && sameTestName(b.testName, entry.testName)) {
+            lockByKey.set(k, {
+              ...b,
+              blob: entry.blob ?? null,
+              block: entry.block ?? null,
             });
           }
         }
@@ -1329,10 +1370,10 @@ export const testsReplayVerb: VerbSpec = {
     }
 
     // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red blob.
-    for (const rec of redByKey.values()) {
-      const newest = newestBlob.get(rec.entry.test);
-      if (rec.entry.block === null && rec.entry.blob !== null && newest !== undefined) {
-        rec.entry = { ...rec.entry, blob: newest };
+    for (const lock of lockByKey.values()) {
+      const newest = newestBlob.get(lock.test);
+      if (lock.block === null && lock.blob !== null && newest !== undefined) {
+        lock.blob = newest;
       }
     }
 
@@ -1365,6 +1406,7 @@ export const testsReplayVerb: VerbSpec = {
         if (liveProof?.outcome === "red-replayed") continue;
 
         const redRec = redByKey.get(key);
+        const lockRec = lockByKey.get(key);
         let isProven = false;
         if (
           redRec !== undefined &&
@@ -1373,11 +1415,12 @@ export const testsReplayVerb: VerbSpec = {
           const abs = resolveContainedPath(top, test);
           if (abs !== null) {
             const buf = fs.readFileSync(abs);
-            const block = redRec.entry.block ?? null;
+            const block = lockRec?.block ?? redRec.entry.block ?? null;
+            const blob = lockRec?.blob ?? redRec.entry.blob ?? null;
             if (block !== null) {
               isProven = blockHash(buf.toString("utf-8"), tf.name) === block;
-            } else if (redRec.entry.blob !== null) {
-              isProven = gitBlobSha(buf) === redRec.entry.blob;
+            } else if (blob !== null) {
+              isProven = gitBlobSha(buf) === blob;
             }
           }
         }
@@ -1403,11 +1446,34 @@ export const testsReplayVerb: VerbSpec = {
     }
 
     // Index existing active-run receipts so retries skip already-completed checkouts.
+    const receiptReuseKey = (
+      task: number,
+      test: string,
+      testName: string,
+      candidateBlob: string,
+      candidateFileSha256: string,
+      candidateBlock: string | null,
+      preFixSha: string | null,
+    ): string =>
+      `${redKey(task, normPath(test), testName)}::${candidateBlob}::${candidateFileSha256}::${candidateBlock ?? "null"}::${preFixSha ?? "null"}`;
+    const transientSkipReasons = new Set<ReplaySkipReason>([
+      "wait-budget-exceeded",
+      "replay-timeout",
+      "install-failed",
+    ]);
     const existingReceipts = new Map<string, TestReplayReceiptRow>();
     for (const r of activeRows) {
       if (r.type !== "test-replay-receipt" || r.workflow !== workflow) continue;
       const rec = r as unknown as TestReplayReceiptRow;
-      const k = `${redKey(rec.task, normPath(rec.test), rec.testName)}::${rec.candidateBlock ?? rec.candidateBlob}::${rec.preFixSha ?? "null"}`;
+      const k = receiptReuseKey(
+        rec.task,
+        rec.test,
+        rec.testName,
+        rec.candidateBlob,
+        rec.candidateFileSha256,
+        rec.candidateBlock,
+        rec.preFixSha,
+      );
       existingReceipts.set(k, rec);
     }
 
@@ -1544,10 +1610,30 @@ export const testsReplayVerb: VerbSpec = {
           : "";
         const testDiff = scrubBound(rawDiff, top, MAX_TEST_DIFF_CHARS);
 
-        // Reuse existing receipt if this exact (task, test, testName, hash, preFixSha) already ran.
-        const receiptKey = `${redKey(u.task, u.test, u.testName)}::${candidateBlock ?? candidateBlob}::${origin.preFixSha ?? "null"}`;
+        // Reuse existing receipt only when the whole file still matches disk, candidatePassed is
+        // true, and the prior result was not a transient skip.
+        const receiptKey = receiptReuseKey(
+          u.task,
+          u.test,
+          u.testName,
+          candidateBlob,
+          candidateFileSha256,
+          candidateBlock,
+          origin.preFixSha,
+        );
         const reused = existingReceipts.get(receiptKey);
-        if (reused !== undefined) {
+        const isTransientSkip =
+          reused?.replay.status === "skipped" &&
+          reused.replay.skipReason !== undefined &&
+          transientSkipReasons.has(reused.replay.skipReason);
+        if (reused !== undefined && reused.candidatePassed === true && !isTransientSkip) {
+          if (
+            reused.preFixSha !== null &&
+            reused.replay.status !== "skipped" &&
+            !distinctShas.has(reused.preFixSha)
+          ) {
+            distinctShas.set(reused.preFixSha, distinctShas.size);
+          }
           finalReceipts.push(reused);
           packetItems.push({
             task: u.task,
diff --git a/dist/commands/workflow/test-proof.js b/dist/commands/workflow/test-proof.js
index 01f311912..5d92a55a7 100644
--- a/dist/commands/workflow/test-proof.js
+++ b/dist/commands/workflow/test-proof.js
@@ -69,6 +69,30 @@ function isLiveProofMatch(top, row) {
         return false;
     return true;
 }
+/** True when a `test-replay-receipt` row's candidate hashes still match the live file on disk. */
+function isLiveReceiptCandidate(top, rec) {
+    if (rec.replay.status === "skipped" &&
+        rec.replay.skipReason === "file-missing" &&
+        rec.candidateBlob === "") {
+        return resolveContainedPath(top, rec.test) === null;
+    }
+    return isLiveProofMatch(top, rec);
+}
+/** Extract the 64-hex `evidenceHash` values sealed into the trusted header of an active evidence packet. */
+function readPacketEvidenceHashes(packetPath) {
+    if (!fs.existsSync(packetPath))
+        return null;
+    const content = fs.readFileSync(packetPath, "utf-8");
+    const fenceIdx = content.indexOf("===== BEGIN UNTRUSTED =====");
+    const header = fenceIdx >= 0 ? content.slice(0, fenceIdx) : content;
+    const hashes = new Set();
+    const re = /\|\s*`([0-9a-f]{64})`\s*\|/gi;
+    for (const m of header.matchAll(re)) {
+        if (m[1])
+            hashes.add(m[1].toLowerCase());
+    }
+    return hashes.size > 0 ? hashes : null;
+}
 /**
  * Trace any `RedTest.from` takeover chain back to the originating task (`originTask`), read the
  * pre-renumbering `group` recorded on `originTask`'s `build-tests-red` row, locate the
@@ -538,12 +562,25 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
                 typeof r.task === "number" &&
                 typeof r.test === "string" &&
                 typeof r.testName === "string" &&
-                typeof r.evidenceHash === "string" &&
                 isLiveProofMatch(top, r)) {
-                liveRedReplayed.add(`${redKey(r.task, normPath(r.test), r.testName)}::${r.evidenceHash.toLowerCase()}`);
+                liveRedReplayed.add(redKey(r.task, normPath(r.test), r.testName));
             }
         }
     }
+    const packetArg = str(ctx.flags.packet);
+    const packetPath = packetArg !== undefined
+        ? path.resolve(ctx.cwd, packetArg)
+        : path.join(path.dirname(statusPath), `build-unproven-evidence-${active.run}.md`);
+    const packetHashes = readPacketEvidenceHashes(packetPath);
+    const isReceiptPending = (key, rec) => {
+        if (liveRedReplayed.has(key))
+            return false;
+        if (!isLiveReceiptCandidate(top, rec))
+            return false;
+        if (packetHashes !== null && !packetHashes.has(rec.evidenceHash.toLowerCase()))
+            return false;
+        return true;
+    };
     const applied = [];
     const rejected = [];
     let repairable = false;
@@ -567,7 +604,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     }
     const ownerRequiredKeys = new Set();
     let hashDriftRefusals = 0;
-    const pendingReceiptsCount = [...receipts.entries()].filter(([k, rec]) => !liveRedReplayed.has(`${k}::${rec.evidenceHash.toLowerCase()}`)).length;
+    const pendingReceiptsCount = [...receipts.entries()].filter(([k, rec]) => isReceiptPending(k, rec)).length;
     if (pendingReceiptsCount > 0 && parsed.items.length === 0 && parsed.malformed.length === 0) {
         recordReviewerError(0, "", "", "empty verdict body (zero parsed task blocks)", `${pendingReceiptsCount} verdict block(s)`, "0", verdictRel);
     }
@@ -631,10 +668,6 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             continue;
         }
         const item = group[0];
-        if (item.proof === "OWNER_REQUIRED") {
-            ownerRequiredKeys.add(key);
-            continue;
-        }
         const receipt = receipts.get(key);
         const reject = (reason, expected, actual, isRepairable = false) => {
             if (isRepairable)
@@ -663,6 +696,10 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
             reject("evidence-hash-mismatch", receipt.evidenceHash, item.evidenceHash, true);
             continue;
         }
+        if (item.proof === "OWNER_REQUIRED") {
+            ownerRequiredKeys.add(key);
+            continue;
+        }
         if (!receipt.candidatePassed) {
             reject("candidate-not-passed", "true", "false", false);
             continue;
@@ -759,7 +796,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
     for (const [key, receipt] of receipts) {
         if (seenKeys.has(key))
             continue;
-        if (liveRedReplayed.has(`${key}::${receipt.evidenceHash.toLowerCase()}`))
+        if (!isReceiptPending(key, receipt))
             continue;
         recordReviewerError(receipt.task, receipt.test, receipt.testName, `omitted active receipt for Task ${receipt.task} (${receipt.test} :: ${receipt.testName})`, "verdict block for active receipt", "omitted", `${receipt.test} :: ${receipt.testName}`);
     }
@@ -769,7 +806,7 @@ function runApplyMode(ctx, top, statusPath, workflow, rows) {
         at: statusTimestamp(),
         run: active.run,
         artifact: verdictRel,
-        malformed: false,
+        malformed: reviewerErrors > 0 && parsed.items.length === 0,
         ownerRequired: ownerRequiredKeys.size,
         reviewerErrors,
         hashDriftRefusals,
@@ -843,8 +880,11 @@ export const testsReplayVerb = {
         const matrix = derivedTestMatrix(planText);
         const planRel = normPath(path.relative(top, planPath));
         const statusRel = normPath(path.relative(top, statusPath));
-        // Fold build-tests-red rows (matching `tests.ts` `lockBaselines()` takeover propagation and `newestBlob`).
+        // Fold build-tests-red rows: keep each task's own red state (`redByKey`, matching `tests.ts`
+        // `redEntries()`) separate from its takeover-propagated lock baseline (`lockByKey`, matching
+        // `tests.ts` `lockBaselines()`).
         const redByKey = new Map();
+        const lockByKey = new Map();
         const newestBlob = new Map();
         const groupAttempts = new Map();
         for (const r of rows) {
@@ -867,22 +907,23 @@ export const testsReplayVerb = {
                     !RED_PROVEN.has(entry.state) &&
                     typeof earlier.block === "string" &&
                     earlier.block === entry.block;
-                if (!keepsProof)
+                if (!keepsProof) {
                     redByKey.set(key, { entry, group: r.group, attempt });
-                // Propagate a later task's entry onto any earlier task naming the same test (takeover).
-                for (const [k, b] of redByKey) {
-                    if (k !== key &&
-                        b.entry.test === entry.test &&
-                        sameTestName(b.entry.testName, entry.testName)) {
-                        redByKey.set(k, {
-                            entry: {
-                                ...b.entry,
-                                state: entry.state,
-                                blob: entry.blob,
-                                block: entry.block,
-                            },
-                            group: b.group,
-                            attempt: b.attempt,
+                    lockByKey.set(key, {
+                        test: entry.test,
+                        testName: entry.testName,
+                        blob: entry.blob ?? null,
+                        block: entry.block ?? null,
+                    });
+                }
+                // Propagate a later task's lock baseline (blob/block) onto any earlier task naming the
+                // same test (takeover), without overwriting the earlier task's own red state.
+                for (const [k, b] of lockByKey) {
+                    if (k !== key && b.test === entry.test && sameTestName(b.testName, entry.testName)) {
+                        lockByKey.set(k, {
+                            ...b,
+                            blob: entry.blob ?? null,
+                            block: entry.block ?? null,
                         });
                     }
                 }
@@ -902,10 +943,10 @@ export const testsReplayVerb = {
             liveProofs.set(redKey(r.task, normPath(r.test), r.testName), r);
         }
         // Mirror `lockBaselines()`: a `block === null` entry locks against the file's newest recorded red blob.
-        for (const rec of redByKey.values()) {
-            const newest = newestBlob.get(rec.entry.test);
-            if (rec.entry.block === null && rec.entry.blob !== null && newest !== undefined) {
-                rec.entry = { ...rec.entry, blob: newest };
+        for (const lock of lockByKey.values()) {
+            const newest = newestBlob.get(lock.test);
+            if (lock.block === null && lock.blob !== null && newest !== undefined) {
+                lock.blob = newest;
             }
         }
         const unproven = [];
@@ -927,18 +968,20 @@ export const testsReplayVerb = {
                 if (liveProof?.outcome === "red-replayed")
                     continue;
                 const redRec = redByKey.get(key);
+                const lockRec = lockByKey.get(key);
                 let isProven = false;
                 if (redRec !== undefined &&
                     (redRec.entry.state === "passed-accepted" || RED_PROVEN.has(redRec.entry.state))) {
                     const abs = resolveContainedPath(top, test);
                     if (abs !== null) {
                         const buf = fs.readFileSync(abs);
-                        const block = redRec.entry.block ?? null;
+                        const block = lockRec?.block ?? redRec.entry.block ?? null;
+                        const blob = lockRec?.blob ?? redRec.entry.blob ?? null;
                         if (block !== null) {
                             isProven = blockHash(buf.toString("utf-8"), tf.name) === block;
                         }
-                        else if (redRec.entry.blob !== null) {
-                            isProven = gitBlobSha(buf) === redRec.entry.blob;
+                        else if (blob !== null) {
+                            isProven = gitBlobSha(buf) === blob;
                         }
                     }
                 }
@@ -960,12 +1003,18 @@ export const testsReplayVerb = {
             return EXIT.OK;
         }
         // Index existing active-run receipts so retries skip already-completed checkouts.
+        const receiptReuseKey = (task, test, testName, candidateBlob, candidateFileSha256, candidateBlock, preFixSha) => `${redKey(task, normPath(test), testName)}::${candidateBlob}::${candidateFileSha256}::${candidateBlock ?? "null"}::${preFixSha ?? "null"}`;
+        const transientSkipReasons = new Set([
+            "wait-budget-exceeded",
+            "replay-timeout",
+            "install-failed",
+        ]);
         const existingReceipts = new Map();
         for (const r of activeRows) {
             if (r.type !== "test-replay-receipt" || r.workflow !== workflow)
                 continue;
             const rec = r;
-            const k = `${redKey(rec.task, normPath(rec.test), rec.testName)}::${rec.candidateBlock ?? rec.candidateBlob}::${rec.preFixSha ?? "null"}`;
+            const k = receiptReuseKey(rec.task, rec.test, rec.testName, rec.candidateBlob, rec.candidateFileSha256, rec.candidateBlock, rec.preFixSha);
             existingReceipts.set(k, rec);
         }
         const pkg = readPackageJson(top);
@@ -1066,10 +1115,19 @@ export const testsReplayVerb = {
                     ? (baselineDiff(top, origEntry?.blob ?? null, u.test, u.testName)?.diff ?? "")
                     : "";
                 const testDiff = scrubBound(rawDiff, top, MAX_TEST_DIFF_CHARS);
-                // Reuse existing receipt if this exact (task, test, testName, hash, preFixSha) already ran.
-                const receiptKey = `${redKey(u.task, u.test, u.testName)}::${candidateBlock ?? candidateBlob}::${origin.preFixSha ?? "null"}`;
+                // Reuse existing receipt only when the whole file still matches disk, candidatePassed is
+                // true, and the prior result was not a transient skip.
+                const receiptKey = receiptReuseKey(u.task, u.test, u.testName, candidateBlob, candidateFileSha256, candidateBlock, origin.preFixSha);
                 const reused = existingReceipts.get(receiptKey);
-                if (reused !== undefined) {
+                const isTransientSkip = reused?.replay.status === "skipped" &&
+                    reused.replay.skipReason !== undefined &&
+                    transientSkipReasons.has(reused.replay.skipReason);
+                if (reused !== undefined && reused.candidatePassed === true && !isTransientSkip) {
+                    if (reused.preFixSha !== null &&
+                        reused.replay.status !== "skipped" &&
+                        !distinctShas.has(reused.preFixSha)) {
+                        distinctShas.set(reused.preFixSha, distinctShas.size);
+                    }
                     finalReceipts.push(reused);
                     packetItems.push({
                         task: u.task,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 0a5babef0..1676720f9 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -972,3 +972,8 @@
 {"schema":3,"ts":1798386781723,"firstTs":1798386781723,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-base-ts-1199-8a65f1d7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1199: `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree. Done when: `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories. Tests: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target","remediation":"`sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories","source":".bkit/core/engine/commands/workflow/tests-base.ts:1199","status":"OPEN"}
 {"schema":3,"ts":1798394658410,"firstTs":1798394658410,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1327-adf689b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1327: `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`. Done when: `verifyCandidate()` appends a `step: \"tests-replay\"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability","source":".bkit/core/engine/commands/workflow/test-proof.ts:1327","status":"OPEN"}
 {"schema":3,"ts":1798394658411,"firstTs":1798394658411,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-out-of-goal-bkit-core-engine-commands-workflow-tests-base-ts-1197-8a65f1d7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/tests-base.ts:1197: `sweepStaleReplayWorktrees` follows symlinks in shared `os.tmpdir()` and passes them to `dropLandTree` (`git worktree remove --force --force`), allowing a planted symlink on a shared `/tmp` to destroy an active linked git worktree. Done when: `sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories. Tests: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `skips symlinks in tmpRoot during sweepStaleReplayWorktrees without removing the symlink or target worktree` fails on `sweepStaleReplayWorktrees` passing a `bkit-replay-<hash>-0-*` symlink to `dropLandTree`, removing the symlink and invoking `git worktree remove --force --force` on its linked-worktree target","remediation":"`sweepStaleReplayWorktrees` checks each matching `tmpRoot` entry with `fs.lstatSync`, skips symlinks, non-directories, entries with `pid <= 0`, and entries whose `uid` does not match `process.getuid()` (on POSIX), and only invokes `dropLandTree` on verified user-owned non-symlink replay directories","source":".bkit/core/engine/commands/workflow/tests-base.ts:1197","status":"OPEN"}
+{"schema":3,"ts":1798399616827,"firstTs":1798399616827,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1770-6e194545","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`testsReplayVerb` discards completed sibling file replay results in a `preFixSha` batch when a later file in the batch hits `res.lockWait`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1770: `testsReplayVerb` discards completed sibling file replay results in a `preFixSha` batch when a later file in the batch hits `res.lockWait`. Done when: When `proveAtParent` returns `res.lockWait: true` with completed entries in `res.files`, `testsReplayVerb` evaluates and persists receipts for those completed sibling files before returning `EXIT.AGENT_WAIT` or recording `wait-budget-exceeded` for the remaining unrun files","source":".bkit/core/engine/commands/workflow/test-proof.ts:1770","status":"OPEN"}
+{"schema":3,"ts":1798399616828,"firstTs":1798399616828,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-test-proof-ts-1464-adf689b1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/test-proof.ts:1464: `verifyCandidate` in `test-proof.ts` omits `appendTestSpan` on non-lock-wait candidate test runs, misattributing live candidate test time and acquired lock wait to `agentWork`. Done when: `verifyCandidate()` appends a `step: \"tests-replay\"` `test-span` row for every `runTestFile` invocation (both `acquired` and `lock-wait`/`load-high`), matching `docs/observability.md` § Step 15 test-proof replay observability","source":".bkit/core/engine/commands/workflow/test-proof.ts:1464","status":"OPEN"}
+{"schema":3,"ts":1798399616829,"firstTs":1798399616829,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-630-b9c3b5a4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption on malformed rows","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:630: Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption on malformed rows. Done when: `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` accumulate `replaySkippedByReason` counts only for keys in the closed `REPLAY_SKIP_REASONS` set using a `Map` or null-prototype object, preventing `Object.prototype` property concatenation (`toString`, `constructor`) on malformed rows","source":".bkit/core/engine/commands/workflow/run-facts.ts:630","status":"OPEN"}
+{"schema":3,"ts":1798399616830,"firstTs":1798399616830,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-summary-ts-1161-8cfbd02f","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`buildSummary` does not fold superseded active-run `test-proof` rows by `(task, test, testName)`, rendering stale duplicate rows in `build-summary.md` `## Test Proofs`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/summary.ts:1161: `buildSummary` does not fold superseded active-run `test-proof` rows by `(task, test, testName)`, rendering stale duplicate rows in `build-summary.md` `## Test Proofs`. Done when: `buildSummary` folds active-run `test-proof` rows by `(task, test, testName)` (latest wins, matching `run-facts.ts` `buildBlock`) before rendering `## Test Proofs`, so superseded proof rows do not duplicate in `build-summary.md`","source":".bkit/core/engine/commands/workflow/summary.ts:1161","status":"OPEN"}
+{"schema":3,"ts":1798399616831,"firstTs":1798399616831,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-630-fe0b53a7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:630: Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection. Done when: `buildBlock` (`run-facts.ts`), `computeTestProofStats` (`analysis.ts`), and `renderReport` (`scripts/harvest/bkit-harvest.mjs`) aggregate `replaySkippedByReason` into null-prototype maps (`Object.create(null)` or `Map`) filtered against the closed `REPLAY_SKIP_REASONS` allowlist (ignoring prototype keys like `toString`, `constructor`, and `__proto__` and unknown keys), and table renderers escape `|` and newlines in cell text","source":".bkit/core/engine/commands/workflow/run-facts.ts:630","status":"OPEN"}
