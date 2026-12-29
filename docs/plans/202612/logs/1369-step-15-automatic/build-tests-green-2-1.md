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
| 11 | `.bkit/core/engine/commands/workflow/tests.test.ts` "captures scrubbed bounded failureMessage and failureDetail on tests red" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/test-proof.integration.test.ts` "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven" | taken-over | passed |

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

