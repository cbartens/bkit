Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "extracts testBlock, computes blockHash, and classifies judgeRed/judgeGreen without importing tests.ts" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "computes lineDiff and baselineDiff across edits and missing baselines" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "parses matrix Type column and classifies e2e in testTier" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses hand-written test-replay-receipt and test-proof rows with tests replay owner hints" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "skips test-replay-receipt and test-proof mark rows and treats load-high test-span rows as wait-only in step timing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/tests.test.ts` "invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/junit.test.ts` "terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "filters build-output directories from worktreeCopy and logs replay copy filtered" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "sweeps dead-PID bkit-replay temp directories scoped to this repo before checkout" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "records tests-replay test-span including load-high contention waitMs" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resolves takeover chain back to originating task pre-renumbering groupStartSha" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "classifies shared-stack and all closed ReplaySkipReason skips with [bkit-tests] diagnostics" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "enforces mechanical floor rejecting red-not-loaded, missing, no-report, lint, and vacuous" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals scrubbed bounded evidence packet with single untrusted fence and short-circuits on live proof" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "executes batched pre-fix replay and live candidate check end-to-end against a real git worktree" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "emits [bkit-tests] diagnostics and tool-failure friction on malformed reviewer output without aborting Step 15" | red-not-loaded | passed |
| 5 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | taken-over | passed |
| 6 | `.bkit/core/engine/audits/workflows/models-table-parity.test.ts` "registers bkit-build-test-proof in § Models with xhigh effort and 100 maxTurns" | red | passed |
| 6 | `.bkit/core/engine/render/models.test.ts` "pairs all 28 Opus roles with Astra and all 13 Sonnet roles with Sol" | red | passed |
| 6 | `.bkit/core/engine/render/hosts.test.ts` "no shipped bkit prompt source contains autoCompactWindow" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish" | red | passed |
| 7 | `.bkit/core/engine/checks/status-holes.test.ts` "recognizes conditional build-test-proof step including post-replay Decision Pause before build-summary" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/untrusted-fence.test.ts` "bkit-build.md names build-unproven-evidence untrusted input on the Context: line above Read:" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/summary.test.ts` "renders side-by-side Test Proofs table when test-proof rows exist and omits it on clean builds" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "computes outcome.build.testProof counters from test-replay-receipt and test-proof rows" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts load-high tests-replay test-span waitMinutes and giveUps in outcome.testsLock" | red | passed |
| 9 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates outcome.build.testProof counters and rejects unknown replaySkippedByReason keys" | red | passed |
| 9 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" | red | passed |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest" | red | passed |
| 10 | `scripts/harvest/bkit-harvest.test.mjs` "surfaces outcome.build.testProof counters in harvest stats report" | red | passed |
| 13 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" | taken-over | passed |
| 14 | `.bkit/core/engine/commands/workflow/tests.test.ts` "keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/steps.test.ts` "allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "refuses symlinked candidate overlay source escaping the checkout in proveAtParent" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" | taken-over | passed |
| 19 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | taken-over | passed |
| 24 | `scripts/harvest/bkit-harvest.test.mjs` "folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "sanitizes fence markers in test names and prevents code-fence or newline breakout in sealEvidencePacket" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/test-identity.test.ts` "rejects existing directory paths in resolveContainedPath with and without allowMissing" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "safe-skips directory test paths as file-missing instead of crashing with EISDIR" | red | passed |
| 33 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "resets stale ownerRequired after clean retry, preserves it across malformed retries, and folds superseded test-proof rows by test key" | red | passed |
| 34 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply" | red | passed |
| 35 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket" | red | passed |
| 38 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "replays vacuous originating task taken over as taken-over without misclassifying proven origins" | red | passed |
| 39 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass" | red | passed |
| 40 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts" | red | passed |
| 41 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "rejects OWNER_REQUIRED verdicts with mismatched evidenceHash or missing receipt as repairable without inflating ownerRequired" | red | passed |
| 42 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries" | red | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("captures scrubbed bounded failureMessage and failureDetail on tests red", async () => {
       spawnSync("git", ["-C", cwd, "commit", "-q", "--allow-empty", "-m", "base"], {
         env: {
           ...process.env,
           GIT_AUTHOR_NAME: "t",
           GIT_AUTHOR_EMAIL: "t@t",
           GIT_COMMITTER_NAME: "t",
           GIT_COMMITTER_EMAIL: "t@t",
         },
       });
       fs.writeFileSync(
         path.join(cwd, "package.json"),
         scripts({ [BKIT_TEST_FILE_SCRIPT]: "x", [SHALLOW]: "y" }),
       );
       fs.mkdirSync(path.join(cwd, "src"), { recursive: true });
       fs.mkdirSync(path.join(cwd, "logs"), { recursive: true });
       const TEST = "src/token.test.ts";
       fs.writeFileSync(
         path.join(cwd, TEST),
         'it("rejects bad token", () => {\n  expect(false).toBe(true);\n});\n',
       );
       fs.writeFileSync(
         path.join(cwd, "plan.md"),
         [
           "<!-- bkit:group 1 start -->",
           "### TASK GROUP 1: G",
           "<!-- bkit:task 1 start -->",
           "- [ ] **TASK 1:** T.",
           "  - **DONE WHEN:** done",
           "  - **TEST FIRST:**",
           `    - \`${TEST}\` \`rejects bad token\` fails on invalid token`,
           "<!-- bkit:task 1 end -->",
           "<!-- bkit:group 1 end -->",
         ].join("\n"),
       );
       fs.writeFileSync(
         path.join(cwd, STATUS),
  -      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 })}\n`,
  +      [
  +        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
  +        {
  +          type: "step-done",
  +          workflow: "build",
  +          step: "build-plan-tests",
  +          status: "DONE",
  +          at: "2026-12-01T00:00:10Z",
  +          group: 1,
  +        },
  +      ]
  +        .map((row) => JSON.stringify(row))
  +        .join("\n") + "\n",
       );
   
       const longMsg = `sk-secret1234567890 ${"m".repeat(700)}`;
       const longDetail = `Authorization: Bearer supersecret99999 ${"d".repeat(2500)}`;
       vi.stubEnv(
         "FAKE_JUNIT",
         `<testsuite><testcase name="rejects bad token"><failure message="${longMsg}">${longDetail}</failure></testcase></testsuite>`,
       );
       vi.stubEnv("FAKE_EXIT", "1");
   
       const r = await run(
         [`--file=${STATUS}`, "--workflow=build", "--group=1", "--plan=plan.md", "--log=logs/red.md"],
         cwd,
         "red",
       );
       expect(r.code).toBe(0);
   
       const rows = fs
         .readFileSync(path.join(cwd, STATUS), "utf-8")
         .trim()
         .split("\n")
         .map((l) => JSON.parse(l) as Record<string, unknown>);
       const redRow = rows.find(isRedRow);
       const entry = (redRow?.tests as Array<Record<string, unknown>> | undefined)?.[0];
       expect(typeof entry?.failureMessage).toBe("string");
       expect(typeof entry?.failureDetail).toBe("string");
       expect((entry?.failureMessage as string).length).toBeLessThanOrEqual(500);
       expect((entry?.failureDetail as string).length).toBeLessThanOrEqual(2000);
       expect(entry?.failureMessage as string).not.toContain("sk-secret1234567890");
       expect(entry?.failureMessage as string).toContain("<redacted>");
       expect(entry?.failureDetail as string).not.toContain("supersecret99999");
       expect(entry?.failureDetail as string).toContain("<redacted>");
     });
  ```

- Task 12 `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it(
       "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven",
       () => {
  -      const { root, planPath, statusPath, redRow, env } = setupReplayRepo();
  +      const { root, planPath, statusPath, redRow, env, fid, month } = setupReplayRepo();
         const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
         const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
   
         const prep = runCli(
           [
             "tests",
             "replay",
             `--file=${statusPath}`,
             "--workflow=build",
             `--plan=${planPath}`,
             `--packet=${packetPath}`,
             "--json",
           ],
           root,
           env,
         );
         expect(prep.code).toBe(0);
   
         const receipts = readJsonl(statusPath).filter(isReceiptRow);
         const bugReceipt = receipts.find((r) => r.testName === "catches bug")!;
         const histReceipt = receipts.find((r) => r.testName === "history only")!;
   
         fs.writeFileSync(
           verdictPath,
           [
             "Verdict: PASS",
             "",
             "<!-- verdict:end -->",
             "",
             "# Build Test Proof",
             "",
             "## Verdicts",
             "",
             "### Task 1 — `tests/feature.test.ts` :: `catches bug`",
             "",
             "- **Proof:** REPLAY_PROVEN",
             `- **evidenceHash:** \`${String(bugReceipt.evidenceHash)}\``,
             "- **failingAssertion:** `expect(impl).toBe(fixed)`",
             "- **rationale:** Pre-fix failure directly reproduced the bug.",
             "",
             "### Task 1 — `tests/feature.test.ts` :: `history only`",
             "",
             "- **Proof:** HISTORY_EQUIVALENT",
             `- **evidenceHash:** \`${String(histReceipt.evidenceHash)}\``,
             "- **failingAssertion:** `expect(ok).toBe(ok)`",
             "- **rationale:** Original red covers the same assertion.",
             "",
           ].join("\n"),
         );
   
         const applied = runCli(
           [
             "tests",
             "replay",
             "--apply",
             `--file=${statusPath}`,
             "--workflow=build",
             `--verdict=${verdictPath}`,
             "--json",
           ],
           root,
           env,
         );
         expect(applied.code).toBe(0);
         expect((applied.json?.applied as unknown[]).length).toBe(2);
   
         const green = runCli(
           [
             "tests",
             "green",
             `--file=${statusPath}`,
             "--workflow=build",
             "--group=1",
             `--plan=${planPath}`,
             "--log=logs/green.md",
             "--json",
           ],
           root,
           env,
         );
         const unprovenNames = (green.json?.unproven as Array<{ name: string }>).map((u) => u.name);
         expect(unprovenNames).not.toContain("catches bug");
         expect(unprovenNames).toContain("history only");
   
         // Original build-tests-red row was never rewritten.
         const persistedRed = readJsonl(statusPath).find(isRedRow);
         expect(persistedRed).toEqual(redRow);
   
         // Zero pending decisions for /bkit-ship.
  -      const pending = runCli(["decisions", "pending", `--file=${statusPath}`, "--json"], root, env);
  +      const pending = runCli(
  +        ["decisions", "pending", `--fid=${fid}`, `--month=${month}`, "--json"],
  +        root,
  +        env,
  +      );
         expect(pending.code).toBe(0);
  -      expect(pending.json?.pending).toEqual([]);
  +      expect(pending.json?.items).toEqual([]);
  +      expect(pending.json?.count).toBe(0);
       },
       localLimit(25_000),
     );
  ```

- Task 13 `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("aggregates and surfaces outcome.build.testProof counters in bkit stats output", () => {
       const statsPath = path.join(tmpDir, "test-proof-stats.jsonl");
       const run1 = {
         ...outcomeRow(1_700_000_080_000, 120, 3),
         build: {
           testProof: {
             unprovenInput: 2,
             replayAttempted: 2,
             replayRed: 1,
             replayRejectedFloor: 1,
             replaySkippedByReason: {},
             verdictReplayProven: 1,
             verdictHistoryEquivalent: 1,
             verdictOwnerRequired: 0,
             reviewerErrors: 0,
             hashDriftRefusals: 0,
             managerVerifiedClosures: 0,
             ownerWaivers: 0,
           },
         },
       };
       const run2 = {
         ...outcomeRow(1_700_000_090_000, 80, 2),
         build: {
           testProof: {
             unprovenInput: 1,
             replayAttempted: 0,
             replayRed: 0,
             replayRejectedFloor: 0,
             replaySkippedByReason: { "shared-stack": 1 },
             verdictReplayProven: 0,
             verdictHistoryEquivalent: 0,
             verdictOwnerRequired: 1,
             reviewerErrors: 0,
             hashDriftRefusals: 0,
             managerVerifiedClosures: 0,
             ownerWaivers: 1,
           },
         },
       };
       fs.writeFileSync(
         statsPath,
         [run1, run2].map((r) => JSON.stringify(r)).join("\n") + "\n",
         "utf-8",
       );
   
       const report = runAnalysis([statsPath]);
       expect(report.runs.workflow).toMatchObject({
         testProof: {
           runs: 2,
           unprovenInput: 3,
           replayAttempted: 2,
           replayRed: 1,
           replayRejectedFloor: 1,
           replaySkippedByReason: { "shared-stack": 1 },
           verdictReplayProven: 1,
           verdictHistoryEquivalent: 1,
           verdictOwnerRequired: 1,
           reviewerErrors: 0,
           hashDriftRefusals: 0,
           managerVerifiedClosures: 0,
           ownerWaivers: 1,
         },
       });
       expect(report.reportLines.join("\n")).toMatch(/test[- ]?proof/i);
     });
  ```

- Task 27 `.bkit/core/engine/commands/workflow/test-proof.test.ts` "seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING" — taken over from Task 16; changed hands and passes after the rewrite: not proven failing, and never a gap

  `````diff
     it("seals evidence packet with collision-safe fences when diffs contain triple backticks and PENDING", () => {
       const { root } = makeGitRepo({ scripts: { "bkit:test:file": "sh" } });
       const diffWithTicks = ["@@ -1,2 +1,5 @@", "+```md", "+Verdict: PENDING", "+```"].join("\n");
       const detailWithFourTicks = [
         "failure snippet:",
         "````text",
         "PENDING inside 4-tick block",
         "````",
       ].join("\n");
   
       const packet = sealEvidencePacket({
         cwd: root,
         run: 1,
         items: [
           {
             task: 1,
             originTask: 1,
             test: "tests/fence.test.ts",
             testName: "handles backticks",
             evidenceHash: "f".repeat(64),
             planFailsOn: "fails on fence breakout",
             replayStatus: "red",
             candidatePassed: true,
             originalRedState: "vacuous",
             testDiff: diffWithTicks,
             replayFailureDetail: detailWithFourTicks,
           },
         ],
       });
   
       // Must not use a 3-backtick fence when the embedded diff contains triple backticks.
       expect(packet).not.toMatch(/^```diff$/m);
       expect(packet).toMatch(/^`{4,}diff$/m);
       // Must use a 5+ backtick fence when replayFailureDetail contains 4-backtick runs.
  -    expect(packet).not.toMatch(/^`{3,4}text$/m);
  +    expect(packet).not.toMatch(/### replayFailureDetail\n`{3,4}text$/m);
       expect(packet).toMatch(/^`{5,}text$/m);
       expect(packet).toContain("+Verdict: PENDING");
       expect(packet).toContain("PENDING inside 4-tick block");
     });
  `````

- Task 28 `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" — taken over from Task 22; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("preserves sibling file replay results when another file in the same preFixSha batch times out", async () => {
       const runner = [
         "#!/bin/sh",
         'if [ "$1" = "install" ]; then exit 0; fi',
         'if [ "$1" = "bkit:test:file" ]; then',
         '  if [ "$2" = "tests/slow.test.ts" ]; then',
         "    sleep 5",
         "    exit 0",
         "  fi",
         '  printf "<testsuite><testcase name=\\"fast case\\"><failure message=\\"pre-fix boom\\"/></testcase></testsuite>" > "$BKIT_TEST_REPORT"',
         "  exit 1",
         "fi",
         "exit 0",
       ].join("\n");
       const { root, bin, git } = mkRepo(
         {
           scripts: { "bkit:test:file": "sh" },
           bkit: { testing: { maxLoadPerCore: 0 } },
         },
         runner,
       );
       fs.mkdirSync(path.join(root, "tests"), { recursive: true });
       fs.writeFileSync(path.join(root, "tests/slow.test.ts"), 'it("slow case", () => {});\n');
       fs.writeFileSync(path.join(root, "tests/fast.test.ts"), 'it("fast case", () => {});\n');
       git("add", "package.json", "tests/slow.test.ts", "tests/fast.test.ts");
       git("commit", "-qm", "pre-fix-batch");
       const preFixSha = git("rev-parse", "HEAD");
   
       const result = await proveAtParent({
         top: root,
         sha: preFixSha,
         files: ["tests/slow.test.ts", "tests/fast.test.ts"],
         overlayFrom: root,
         logDir: path.join(root, ".logs"),
         testTimeoutMs: 250,
         baseEnv: { ...process.env, PATH: `${bin}:${String(process.env.PATH)}` },
       });
   
       expect(result.ok).toBe(true);
       expect(result.files.get("tests/slow.test.ts")?.timedOut).toBe(true);
       const fast = result.files.get("tests/fast.test.ts");
       expect(fast).toBeDefined();
       expect(fast?.timedOut).toBe(false);
       expect(fast?.exitCode).toBe(1);
       expect(fast?.cases).toEqual([
  -      expect.objectContaining({ name: "fast case", passed: false, message: "pre-fix boom" }),
  +      expect.objectContaining({ name: "fast case", state: "failure", message: "pre-fix boom" }),
       ]);
     });
  ```

