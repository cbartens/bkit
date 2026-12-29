Enforced: true
Verdict: CONCERNS
Gaps: 10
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
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | red | not passed |
| 4 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live" | red | not passed |

## Gaps

- Task 1 `not-green` — "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" failure: verify none 1: expected 'continue' to be 'pause' // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` — not-green — Fixable: true
- Task 1 `not-green` — "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" failure: promise resolved "{ code: 2, json: {}, …(1) }" instead of rejecting — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` — not-green — Fixable: true
- Task 2 `not-green` — "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" failure: verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green — Fixable: true
- Task 3 `not-green` — "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" failure: expected undefined to match object { number: 8, subStep: 7 } — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` — not-green — Fixable: true
- Task 4 `not-green` — "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" failure: expected '### 🧠 Step 8 — Plan Verify\n\nCode f…' to match /loops next/ — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` — not-green — Fixable: true
- Task 4 `not-green` — "Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1" failure: expected 15 to be less than 14 — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1` — not-green — Fixable: true
- Task 4 `not-green` — "Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides" failure: expected '## 🧠 Step 10 — Plan Verify Holistic\…' not to match /^(?:8|9|10|11)\. /m — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides` — not-green — Fixable: true
- Task 4 `not-green` — "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" failure: expected [ 'exit 81 → end turn, re-run', …(9) ] to have a length of 1 but got 10 — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` — not-green — Fixable: true
- Task 4 `not-green` — "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" failure: expected '---\ndescription: "Build Feature — Au…' to match /Invoke `@bkit-build-plan-gaps-remedia…/ — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` — not-green — Fixable: true
- Task 4 `not-green` — "bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live" failure: expected '---\ndescription: "Build Feature — Au…' not to contain 'counters route' — Fixable: true — log: TASK 4: `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live` — not-green — Fixable: true

## Already landed

- Task 3 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route recovers missing verification commits without an allowance or tick" — passed at the group's red, and the tests step accepted it: decisions.ts:1796 already returns recovery before allowances and task ticking for these persisted cases; no red is due

## Runner output — `.bkit/core/engine/commands/workflow/loops.test.ts`

```
    286|         expect(result.json.next, `${loop} ${changed} ${fixed}`).toBe(w…
       |                                                                 ^
    287|         expect(result.json).toHaveProperty("attempt", 1);
    288|       }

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

 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:317:37
    315|   broken.check("verify", "FAIL");
    316|   broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, par…
    317|   await expect(broken.next("verify")).rejects.toBeInstanceOf(CommandEr…
       |                                     ^
    318| });
    319|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 18 passed (21)
   Start at  19:59:01
   Duration  4.21s (tests 94%, transform 3%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-D5Th4h/junit.xml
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
   Start at  19:59:25
   Duration  25.84s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-C7SBaf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:1869:82
    1867|       const bodies = new Map(sections.map((s) => [s.number, s.body]));
    1868|       for (const entry of table.filter((s) => s.step !== undefined)) {
    1869|         expect(String(bodies.get(entry.number)), `${name} Step ${entry…
       |                                                                                  ^
    1870|           new RegExp(`--step=${entry.step}(?=[\\s"]|$)`, "m"),
    1871|         );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/8]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > fix loops ask only when the last round made no progress > build takes a further test round without asking unless the trend is stuck or worse
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   "\"{BKIT}\" counters progress --file=\"{STATUS}\" --workflow=build --check=build-run-tests --fix=build-failure-remediate",
- ]
+ []

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:3116:76
    3114|   it("build takes a further test round without asking unless the trend…
    3115|     const step12 = section(workflow("build"), /Step 12 — Run Tests/);
    3116|     expect(commandLines(step12, "counters progress").map((l) => l.trim…
       |                                                                            ^
    3117|       '"{BKIT}" counters progress --file="{STATUS}" --workflow=build -…
    3118|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/8]⎯


 Test Files  1 failed (1)
      Tests  8 failed | 413 passed (421)
   Start at  19:59:56
   Duration  2.03s (tests 68%, import 17%, transform 12%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-TZTTSl/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`

````
4. Test files changed since the latest passing holistic gate or fix run, falling back to the feature base. **If** `HOLISTIC_ATTEMPT` is not held → read the current attempt:
   ```bash
   \"{BKIT}\" counters derive --file=\"{STATUS}\" --workflow=build --step=build-plan-verify-holistic --position=current
   ```
   Hold `value` as `HOLISTIC_ATTEMPT`. The gate writes the trimmed log to the artifact:
   ```bash
   \"{BKIT}\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log=\"{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log\" --artifact=\"docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md\" --fid={FID} --file=\"{STATUS}\" --workflow=build --step=build-holistic-gate --attempt={HOLISTIC_ATTEMPT}
   ```
   Route:
   - **If** exit 0 **or** 1 → hold `verdict` as `GATE_VERDICT`, `scope` as `TEST_SCOPE` and `artifact` as `GATE_ARTIFACT` (empty when null) → sub-step 5.
   - **If** exit 81 → end turn, re-run this block.
   - **Else** → **Failure Path**.
5. Finish:
   ```bash
   set --
   if [ -n \"{GATE_ARTIFACT}\" ]; then set -- --derived-artifact=\"{GATE_ARTIFACT}\" --clamp-log=\"build-holistic-gate:<attempt>\"; fi
   \"{BKIT}\" steps finish --workflow=build --step=build-holistic-gate --file=\"{STATUS}\" --verdict={GATE_VERDICT} --scope=\"{TEST_SCOPE}\" --attempt-of=build-plan-verify-holistic:current \"$@\" --number=10 --post --title=\"Holistic Gate\" --message=\"chore({FID}): holistic-gate attempt <attempt>\"
   ```
6. Route — first match wins:
   - **If** `GATE_VERDICT` = FAIL → sub-step 7, for a round that fixes the gate.
   - **If** `HOLISTIC_VE...

 ❯ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts:59:20
     57|       expect(String(result.json.gateCommand)).toContain(names[loop]);
     58|       const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-buil…
     59|       expect(text).toMatch(/Invoke `@bkit-build-plan-gaps-remediate`[\…
       |                    ^
     60|     } finally {
     61|       f.cleanup();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 50 passed | 3 skipped (55)
   Start at  20:00:00
   Duration  1.62s (transform 45%, import 26%, tests 25%, setup 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-UXtTuM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````

## Runner output — `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`

```

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 4. completeness — every block that routes on or writes a counter derives it in-block > RED-PROOF: deriving a DIFFERENT counter does not excuse a bare read
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:593:57
    591|     ].join("\n");
    592|     const v = findIncompleteBlocks([{ path: "synthetic.md", content: i…
    593|     expect(v.some((x) => x.counter === "TEST_ATTEMPT")).toBe(true);
       |                                                         ^
    594|     expect(v.some((x) => x.counter === "VERIFY_ATTEMPT")).toBe(false);
    595|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts > 10. unattended loops and used-up limits take their recommendation (Decision order) > build exhausted limits take their recommendation without asking
AssertionError: used-up limits reach the Decision Pause: expected 2 to be greater than or equal to 3
 ❯ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts:933:73
    931|       matchesAll(l, /\bexit 1\b/, /\*\*Decision Pause\*\*/),
    932|     );
    933|     expect(exhausted.length, "used-up limits reach the Decision Pause"…
       |                                                                         ^
    934|     for (const l of exhausted) {
    935|       expect(l, "a used-up limit reaches the pause whether or not ask …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 74 passed (84)
   Start at  20:00:03
   Duration  736ms (tests 62%, transform 17%, setup 12%, import 7%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-4fw5qL/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
