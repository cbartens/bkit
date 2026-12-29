Enforced: true
Verdict: null
Gaps: 6
Unproven: 7

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validates failed outcome cause against FAILURE_CAUSES" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "keys failed outcome identity on time.start without changing done restatement" | red | passed |
| 1 | `.bkit/core/engine/ledgers/telemetry.test.ts` "workflowTelemetry excludes failed outcome rows from close baseline and current close row" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "restateOutcome ignores failed outcome rows sharing parentSha with a closed run" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail writes cause and step on workflow-failed and appends a failed outcome row" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail derives every closed-list cause and validates --cause" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows handover carries the failed outcome row from a shared checkout" | red | passed |
| 3 | `.bkit/core/engine/commands/analysis.test.ts` "computes failed-run rate and cause breakdown separately from completed-run elapsed stats" | red | passed |
| 3 | `.bkit/core/engine/commands/stats.test.ts` "renders Failed runs rate and cause table in .bkit/stats.md" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "partitions run and step windows into five parts and removes owner-pause from build-decision work" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "keeps long test and lock-wait spans out of idle and sets idle null when unmeasured" | red-not-loaded | passed |
| 4 | `.bkit/core/engine/ledgers/telemetry.test.ts` "enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null" | changed | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "reads Claude main and subagent chat timestamps for idle and records null on other hosts" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied" | changed | passed |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows" | red | passed |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module" | red | passed |
| 5 | `scripts/harvest/bkit-harvest.test.mjs` "latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs" | red | passed |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "computes build five-way p50/p90, idle coverage, tests-lock busy share and concurrency advice" | red | passed |
| 6 | `.bkit/core/engine/commands/analysis.test.ts` "guards testsLockBusy against null slots and zero testShare and scopes buildTimeSplit to non-failed runs" | red | passed |
| 6 | `.bkit/core/engine/commands/stats.test.ts` "renders Build time split medians/p90s and Tests lock concurrency advice in .bkit/stats.md" | red | passed |
| 7 | `.bkit/core/engine/commands/lib.test.ts` "readLockStatus parses wait_ms, held_ms and slots and keeps outcome=acquired as gate" | red | passed |
| 7 | `.bkit/core/engine/audits/templates/machine-lock.integration.test.ts` "run writes wait_ms, held_ms and slots to LOCAL_STACK_LOCK_STATUS_FILE across acquired, gave-up, refused and held-too-long runs" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | vacuous | passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "replaces unedited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies idempotently with dry-run parity" | red | passed |
| 9 | `.bkit/core/engine/install/modules/core.integration.test.ts` "keeps consumer-edited v6.2.0 and v6.3.0 bkit-machine-lock.sh copies lacking wait_ms= and prints the merge warning" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" | taken-over | passed |
| 12 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "stepsBlock produces validate-clean total.split across many short steps without rounding drift" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes" | changed | passed |
| 15 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "branches push records a test-span row when another IN_PROGRESS status log exists in the repo" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "tests base records a test-span row when another IN_PROGRESS status log exists in the repo" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "stepsBlock isolates Object.prototype from __proto__ and constructor step names" | changed | passed |
| 20 | `scripts/harvest/bkit-harvest.test.mjs` "runRows isolates Object.prototype from __proto__ and constructor step names" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/tests.test.ts` "tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row" | changed | passed |
| 24 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/branches.test.ts` "pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | red | passed |
| 26 | `scripts/harvest/bkit-harvest.test.mjs` "runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps" | changed | passed |
| 29 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | taken-over | passed |
| 28 | `.bkit/core/engine/ledgers/telemetry.test.ts` "validate rejects outcome testsLock.slots equal to 0" | red | passed |
| 28 | `.bkit/core/engine/commands/analysis.test.ts` "computeTestsLockBusy ignores non-positive slots and keeps queueingStartsAtBuilds consistent with adviceLine when activeWindowMinutes is zero" | red | passed |

## Gaps

- Task 5 `delete-still-referenced` — DELETE `MARK_ROWS` in `.bkit/core/engine/commands/workflow/run-facts.ts` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:242`, `.bkit/core/engine/commands/workflow/run-facts.ts:250`, `.bkit/core/engine/commands/workflow/run-facts.ts:51`, `.bkit/core/engine/commands/workflow/run-facts.ts:59`, `.bkit/core/engine/commands/workflow/time-split.test.ts:30`, and 90 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `IDLE_GAP_MS` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.test.ts:2970`, `.bkit/core/engine/commands/workflow/run-facts.test.ts:2995`, `.bkit/core/engine/commands/workflow/time-split.test.ts:29`, `.bkit/core/engine/commands/workflow/time-split.test.ts:4`, `.bkit/core/engine/commands/workflow/time-split.ts:53`, and 8 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `MARK_ROWS` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/run-facts.ts:242`, `.bkit/core/engine/commands/workflow/run-facts.ts:250`, `.bkit/core/engine/commands/workflow/run-facts.ts:51`, `.bkit/core/engine/commands/workflow/run-facts.ts:59`, `.bkit/core/engine/commands/workflow/time-split.test.ts:30`, and 90 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `activeSpans` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/.bkit/jsonl.md:141`, `.bkit/core/engine/commands/analysis.test.ts:1229`, `.bkit/core/engine/commands/analysis.test.ts:1266`, `.bkit/core/engine/commands/analysis.test.ts:1517`, `.bkit/core/engine/commands/analysis.test.ts:1538`, and 63 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `mergeSpans` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/analysis.ts:37`, `.bkit/core/engine/commands/analysis.ts:865`, `.bkit/core/engine/commands/analysis.ts:871`, `.bkit/core/engine/commands/workflow/time-split.test.ts:200`, `.bkit/core/engine/commands/workflow/time-split.test.ts:7`, and 30 more — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null
- Task 5 `delete-still-referenced` — DELETE `overlapMs` in `scripts/harvest/bkit-harvest.mjs` is still referenced: `.bkit/core/engine/commands/workflow/time-split.test.ts:205`, `.bkit/core/engine/commands/workflow/time-split.test.ts:8`, `.bkit/core/engine/commands/workflow/time-split.ts:139`, `dist/commands/workflow/time-split.js:95` — Fixable: null — log: TASK 5: delete-still-referenced — Fixable: null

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

- Task 29 `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" — taken over from Task 25; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files", () => {
       const dbLock = underTestsLock((lockEnv) => {
         fs.writeFileSync(
           lockEnv[LOCK_STATUS_FILE_ENV]!,
           "lock=database\noutcome=acquired\nholder=other\nwait_ms=1800\nheld_ms=420\nslots=1\n",
         );
         return 0;
       });
       expect(dbLock.lockWaitMs).toBe(0);
       expect(dbLock.slots).toBeNull();
  -    expect(dbLock.lock).toBeNull();
  +    expect(dbLock.lock).toBe("gate");
   
       const unnamedLock = underTestsLock((lockEnv) => {
         fs.writeFileSync(
           lockEnv[LOCK_STATUS_FILE_ENV]!,
           "lock=\noutcome=gave-up\nholder=other\nwait_ms=2500\nslots=1\n",
         );
         return 0;
       });
       expect(unnamedLock.lockWaitMs).toBe(0);
       expect(unnamedLock.slots).toBeNull();
   
       expect(
         resolveSpanTestMs(
           { lock: "database", outcome: "gave-up", holder: "other", waitMs: 3200, slots: 1 },
           900,
           0,
         ),
       ).toBe(900);
       expect(resolveSpanTestMs({ lock: "database", outcome: "refused", holder: "" }, 750, 0)).toBe(
         750,
       );
       expect(
         resolveSpanTestMs(
           { lock: "database", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
           950,
           0,
         ),
       ).toBe(950);
       expect(
         resolveSpanTestMs(
           { lock: "", outcome: "acquired", holder: "", waitMs: 400, heldMs: 120, slots: 1 },
           800,
           0,
         ),
       ).toBe(800);
     });
  ```


## Unproven

- Task 4 `.bkit/core/engine/ledgers/telemetry.test.ts` "enforces time.split, activeSpans and steps.split totals against totalMinutes and accepts idle null" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 8 `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` "records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 14 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 19 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "stepsBlock isolates Object.prototype from __proto__ and constructor step names" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 23 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 27 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
