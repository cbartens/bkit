Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/lib.test.ts` "readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate" | red | passed |
| 7 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | vacuous | passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity" | red | passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" — taken over from Task 8; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts", () => {
       const statusRel = "docs/plans/202612/logs/952-span-test/status.jsonl";
       const statusFile = path.join(cwd, statusRel);
       fs.mkdirSync(path.dirname(statusFile), { recursive: true });
       fs.writeFileSync(
         statusFile,
         JSON.stringify({
           type: "workflow-started",
           workflow: "build",
           at: "2026-12-15T10:00:00.000Z",
         }) + "\n",
       );
   
       const spansNow = () => readJsonl(statusFile).filter((r) => r.type === "test-span");
   
       // 1. tests changed
       fs.appendFileSync(path.join(cwd, TEST), "// changed for span test\n");
       const changed = execute(["changed", `--fallback=${GATE}`, "--lock-wait-s=5"]);
       expect(changed.status, changed.stderr).toBe(0);
       expect(spansNow().length).toBeGreaterThanOrEqual(1);
       const afterChangedCount = spansNow().length;
   
       // 2. tests red (lock-free -> lockWaitMs: 0)
       fs.appendFileSync(
         statusFile,
         JSON.stringify({
           type: "step-done",
           workflow: "build",
           step: "build-plan-tests",
           group: 1,
           status: "DONE",
           at: "2026-12-15T10:00:01.000Z",
         }) + "\n",
       );
       const red = execute([
         "red",
         `--file=${statusRel}`,
         "--workflow=build",
         "--group=1",
         "--plan=plan.md",
         "--log=logs/red.md",
       ]);
       expect(red.status, red.stderr).toBe(0);
       expect(spansNow().length).toBeGreaterThan(afterChangedCount);
       expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
       const afterRedCount = spansNow().length;
   
       // 3. tests green (lock-free -> lockWaitMs: 0)
       fs.writeFileSync(
         path.join(cwd, "report.mjs"),
         `import fs from "node:fs";\nfs.writeFileSync(process.env.BKIT_TEST_REPORT, '<testsuite tests="1" failures="0"><testcase name="${NAME}" file="${TEST}"/></testsuite>');\nprocess.exit(0);\n`,
       );
       const green = execute([
         "green",
         `--file=${statusRel}`,
         "--workflow=build",
         "--group=1",
         "--plan=plan.md",
         "--log=logs/green.md",
       ]);
       expect(green.status, green.stderr).toBe(0);
       expect(spansNow().length).toBeGreaterThan(afterRedCount);
       expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
       const afterGreenCount = spansNow().length;
   
       // 4. tests base (runs runTestFile in throwaway base checkout, records test-span in active top status.jsonl)
       const remote = path.join(tmp, "origin.git");
       spawnSync("git", ["init", "--bare", "-q", remote], { env, encoding: "utf-8" });
       git("remote", "add", "origin", remote);
       git("push", "-q", "-u", "origin", "dev");
   
       const baseLog = path.join(cwd, "logs", "base-gate.md");
       const baseReports = `${baseLog}.reports`;
       fs.mkdirSync(baseReports, { recursive: true });
       fs.writeFileSync(baseLog, "failed gate\n");
       fs.writeFileSync(
         path.join(baseReports, "junit.xml"),
         `<testsuite tests="1" failures="1"><testcase name="${NAME}" file="${TEST}"><failure message="boom">failed</failure></testcase></testsuite>`,
       );
       const baseRes = execute([
         "base",
         "--log=logs/base-gate.md",
         `--file=${statusRel}`,
         "--workflow=build",
       ]);
       expect(baseRes.status, baseRes.stderr).toBe(0);
       expect(spansNow().length).toBeGreaterThan(afterGreenCount);
       expect(spansNow().at(-1)).toMatchObject({ type: "test-span", lockWaitMs: 0 });
       const afterBaseCount = spansNow().length;
   
       // 5. branches push with pre-push running `bkit ci push-gate` (preserves push receipt!)
       git("checkout", "-q", "-b", "feat/952-span-test");
       fs.appendFileSync(path.join(cwd, "src", "feature.ts"), "export const ok = true;\n");
       git("add", "src/feature.ts", "report.mjs", TEST);
       git("commit", "-q", "-m", "feat(952-span-test): add feature");
   
       const hookPath = path.join(cwd, ".git", "hooks", "pre-push");
       fs.writeFileSync(
         hookPath,
         `#!/bin/sh\nexec "${requireTsx()}" "${CLI}" ci push-gate --gate=${GATE}\n`,
         {
           mode: 0o755,
         },
       );
   
       const push = spawnSync(
         requireTsx(),
         [CLI, "branches", "push", "--mode=feature", "--set-upstream", "--json"],
         {
           cwd,
           env,
           encoding: "utf-8",
           timeout: BUDGET.testTimeout,
         },
       );
       expect(push.status, push.stderr).toBe(0);
       expect(spansNow().length).toBeGreaterThan(afterBaseCount);
       const pushSpan = spansNow().at(-1)!;
       expect(pushSpan).toMatchObject({
         type: "test-span",
         workflow: "build",
         slots: 1,
       });
       expect(typeof pushSpan.testMs).toBe("number");
       expect(typeof pushSpan.lockWaitMs).toBe("number");
   
       const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
         cwd,
         env,
         encoding: "utf-8",
       }).stdout.trim();
       const receiptFile = path.join(cwd, ".git", "bkit-outbox", "push-gates", `${headSha}.json`);
       expect(fs.existsSync(receiptFile), "push receipt missing after branches push").toBe(true);
       const receipt = JSON.parse(fs.readFileSync(receiptFile, "utf-8")) as Record<string, unknown>;
       expect(receipt).toMatchObject({ sha: headSha, gate: GATE, passed: true });
     });
  ```


## Unproven

- Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
