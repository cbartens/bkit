Enforced: true
Verdict: CONCERNS
Gaps: 7
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/loop-defs.test.ts` "loop-defs exports all five LOOPS entries and helpers with zero command-module imports" | red-not-loaded | passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" | red | not passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" | red | not passed |
| 1 | `.bkit/core/engine/commands/conventions.test.ts` "registered commands include bkit loops next with workflow conventions" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume suppresses gate rerun during verification recovery" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume reruns the gate after a lone rerun answer before build-decision finish" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | red | not passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | red | not passed |
| 3 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision parses Holistic attempt from a holistic pause header for gateRerun resume" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route recovers missing verification commits without an allowance or tick" | passed-accepted | passed |
| 3 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision preserves same-attempt holistic pauses and same-second headerless pauses" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live" | red | passed |

## Gaps

- Task 1 `not-green` — "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" failure: verify none 1: expected 'continue' to be 'pause' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` — not-green — Fixable: true
- Task 1 `not-green` — "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" failure: promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` — not-green — Fixable: true
- Task 2 `not-green` — "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" failure: verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green — Fixable: true
- Task 3 `not-green` — "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" failure: expected undefined to match object { number: 8, subStep: 7 } — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` — not-green — Fixable: true
- Task 4 `not-green` — "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" failure: expected '### 🧠 Step 8 — Plan Verify\n\nCode f…' not to match /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOL…/ — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` — not-green — Fixable: true
- Task 4 `not-green` — "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" failure: expected -1 to be greater than 0 — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` — not-green — Fixable: true
- Task 4 `not-green` — "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" failure: expected '\'/opt/test/bkit\' tests run --gate=b…' to contain 'Group gate' — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` — not-green — Fixable: true

## Already landed

- Task 3 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route recovers missing verification commits without an allowance or tick" — passed at the group's red, and the tests step accepted it: decisions.ts:1796 already returns recovery before allowances and task ticking for these persisted cases; no red is due

## Runner output — `.bkit/core/engine/commands/workflow/loops.test.ts`

```
    334|         expect(result.json.next, `${loop} ${changed} ${fixed}`).toBe(w…
       |                                                                 ^
    335|         expect(result.json).toHaveProperty("attempt", 1);
    336|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/loops.test.ts > loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows
AssertionError: promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "code": 2,
+   "err": "[bkit-loops] post-fix git diff failed
+ ",
+   "json": {},
  }

 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:365:37
    363|   broken.check("verify", "FAIL");
    364|   broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, par…
    365|   await expect(broken.next("verify")).rejects.toBeInstanceOf(CommandEr…
       |                                     ^
    366| });
    367|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 20 passed (23)
   Start at  20:58:12
   Duration  4.28s (tests 95%, transform 2%, import 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-fBGB8G/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```
 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:1719:34
    1717|       const resumed = await run(["status", "resume", "--workflow=build…
    1718|       expect(resumed.code, from).toBe(0);
    1719|       expect(resumed.json, from).toMatchObject({ gateRerun: true, reru…
       |                                  ^
    1720|     }
    1721|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions route > decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps
AssertionError: expected undefined to match object { number: 8, subStep: 7 }

- Expected:
{
  "number": 8,
  "subStep": 7,
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5213:47
    5211|         }),
    5212|       });
    5213|       expect((await f.route("--rerun")).json).toMatchObject({ number, …
       |                                               ^
    5214|     }
    5215|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 226 passed (228)
   Start at  20:58:22
   Duration  14.50s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PGDJOh/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````
+ 1. Derive the attempt the holistic report is named for:
+    ```bash
+    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify-holistic --position=next
+    ```
+    Hold `value` as `HOLISTIC_ATTEMPT`.
+ 2. Write the run's diff to the file the agent reads:
+    ```bash
+    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=build-plan-verify-holistic >/dev/null || exit 2
+    ```
+    **Subagent:** Invoke `@bkit-build-plan-verify` using `Agent` tool:
+    Context: You are a subagent in the Build phase. Holistic plan verification (every group), attempt `{HOLISTIC_ATTEMPT}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task.
+    Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-*.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, `tmp/bkit-diff-{FID}.md` (the run's diff; review full feature diff for cross-group integration).
+    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`.
+ 3. Finish and tick satisfied tasks:
+    ```bash
+    "{BKIT}" steps finish --workflow=build --step=build-plan-verify-holistic --file="{STATUS}" --attempt-of=build-plan-verify-holistic:next --agent=bkit-build-plan-verify --artifact="docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-<attempt>.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" --number=10 --post --title="Plan Verify Holistic" --message="chore({FID}): plan-verify-holistic attempt <attempt>"
+    ```
+    Hold `verdict` as `HOLISTIC_VERDICT`, `failures` as `HOLISTIC_FAILURES`, `fields.Fixable` as `HOLISTIC_FIXABLE`.
+ 4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base:
+    ```bash
+    "{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gat

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4752:28
    4750|       expect(idx, step).toBeGreaterThan(-1);
    4751|       const window = text.slice(idx, idx + 4500);
    4752|       expect(window, step).toContain("repeatTests");
       |                            ^
    4753|       expect(window, step).toContain("REPEAT_TESTS");
    4754|       expect(window, step).toContain("Repeat tests");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[18/18]⎯


 Test Files  1 failed (1)
      Tests  18 failed | 403 passed (421)
   Start at  20:58:39
   Duration  762ms (tests 67%, import 20%, transform 10%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-SwVG0d/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

```
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > group gate scope > the remediate Group gate command writes a build-group-gate fix row from the same passing runs
AssertionError: expected '' to contain '--since-pass-of=build-group-gate-{GRO…'

- Expected
+ Received

- --since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROUP}-fix

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:761:21
    759|     const { line } = gateContext(build());
    760|     const command = contextCommand(line, "Group gate");
    761|     expect(command).toContain(
       |                     ^
    762|       "--since-pass-of=build-group-gate-{GROUP},build-group-gate-{GROU…
    763|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/12]⎯

 FAIL  .bkit/core/engine/audits/workflows/local-gate-audit.test.ts > group gate scope > both group-gate sites re-derive GROUP_BASE before the changed-since gate
AssertionError: the Step 9 Group gate Context's sub-step: expected -1 to be greater than or equal to 0
 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:777:78
    775|     const context = gateContext(body);
    776|     const step = subStepBefore(body, context.at + context.line.length);
    777|     expect(step.indexOf(DERIVE), "the Step 9 Group gate Context's sub-…
       |                                                                              ^
    778|       0,
    779|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/12]⎯


 Test Files  1 failed (1)
      Tests  12 failed | 40 passed | 3 skipped (55)
   Start at  20:58:41
   Duration  457ms (import 37%, tests 37%, transform 20%, setup 5%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2ISeH2/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
