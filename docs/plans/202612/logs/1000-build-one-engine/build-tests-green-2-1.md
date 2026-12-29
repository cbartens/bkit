Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" | taken-over | passed |
| 7 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" | taken-over | passed |
| 8 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | red | not passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | lint | passed |

## Gaps

- Task 8 `not-green` — "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" failure: verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality — Fixable: true — log: TASK 8: `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` — not-green — Fixable: true

## Taken over

- Task 6 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff", async () => {
  -  for (const loop of ["verify", "holistic"]) {
  -    for (const changed of ["source", "plan", "none"]) {
  -      for (const fixed of ["1", "0", "absent"]) {
  +  for (const loop of ["verify", "holistic"] as const) {
  +    for (const changed of ["source", "plan", "none"] as const) {
  +      for (const fixed of ["1", "0", "absent"] as const) {
           const f = fixture();
           f.check(loop, "FAIL");
           f.step(fixMode[loop]!.step, {
             attempt: 1,
             ...fixMode[loop]!.group,
             artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
           });
           fs.mkdirSync(path.join(f.root, "src"), { recursive: true });
           const targets = {
             source: path.join(f.root, "src/a.ts"),
             plan: f.plan,
  -          none: path.join(f.root, "notes.md"),
  +          none: path.join(f.logs, "notes.md"),
           };
           fs.writeFileSync(targets[changed], "changed\n");
           f.git("add", ".");
           f.git(
             "-c",
             "user.name=test",
             "-c",
             "user.email=test@example.invalid",
             "commit",
             "-qm",
             "fix",
           );
           const result = await f.next(loop);
           const wanted = postFixNext(changed, fixed);
           expect(result.json.next, `${loop} ${changed} ${fixed}`).toBe(wanted);
           expect(result.json).toHaveProperty("attempt", 1);
         }
       }
     }
   });
  ```

- Task 7 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" — taken over from Task 1; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows", async () => {
     const f = fixture();
     f.check("verify", "FAIL");
     f.gate("verify", "FAIL");
     const base = ["loops", "next", `--file=${f.file}`];
     for (const flags of [
       ["--workflow=unknown", "--loop=verify", "--group=1"],
       ["--loop=fix"],
       ["--loop=soak"],
       ["--loop=unknown"],
       ["--loop=verify"],
       ["--loop=holistic", "--group=1"],
       ["--loop=tests", "--group=1"],
       ["--loop=verify", "--group=1"],
     ]) {
       expect((await f.command([...base, ...flags])).code, flags.join(" ")).toBe(2);
     }
     const empty = fixture();
     expect((await empty.next("verify")).code).toBe(4);
     fs.rmSync(empty.file);
     expect((await empty.next("verify")).code).toBe(3);
     const broken = fixture();
     broken.check("verify", "FAIL");
     broken.step("build-plan-gaps-remediate", { group: 1, attempt: 1, parentSha: "f".repeat(40) });
  -  await expect(broken.next("verify")).rejects.toBeInstanceOf(CommandError);
  +  const result = await broken.next("verify");
  +  expect(result.code).toBe(2);
  +  expect(result.err).toContain("[bkit-loops] post-fix git diff failed");
   });
  ```

- Task 8 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
   it("loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance", async () => {
     for (const loop of ["verify", "holistic"]) {
       for (const by of ["rerun", "owner"]) {
         for (const [verdict, max, next] of [
           ["PASS", 1, "continue"],
           ["FAIL", 2, "fix"],
           ["FAIL", 1, "pause"],
         ] as const) {
           const f = fixture(true, max);
           f.check(loop, "FAIL");
           f.gate(loop, "FAIL");
  +        const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
           const file = f.report(
             "build-decision-1-1.md",
  -          `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
  +          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}Source changed: false\nGate: FAIL\n`,
           );
           f.row("decision-counts", {
             file,
             sourceChanged: false,
             gate: "FAIL",
             loop: {
               title: "Verify",
               options: ["Try again", "Decide"],
               recommended: "Try again",
               reason: "progress",
             },
           });
           f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
           const routes: Record<string, string> = { rerun: loop, owner: "retry" };
           f.step("build-decision", { route: routes[by], artifacts: [file] });
           f.gate(loop, verdict);
           expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
         }
       }
     }
   });
  ```


## Unproven

- Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" — the tests step left it as `lint`, not red; the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/commands/workflow/loops.test.ts`

```
   ✓ loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows 159ms
   ✓ build fix loops (11)
     ✓ loopGateStep names the gate's test-run step, per group for a grouped loop 0ms
     ✓ fixTestStep(build-plan-gaps-remediate, 3) is build-group-gate-3 0ms
     ✓ fixTestStep(build-plan-gaps-remediate, undefined) is undefined 0ms
     ✓ fixTestStep(build-plan-gaps-remediate-holistic, undefined) is build-holistic-gate 0ms
     ✓ fixTestStep(build-failure-diagnose, undefined) is build-run-tests 0ms
     ✓ fixTestStep(debug-failure-diagnose, undefined) is debug-run-tests 0ms
     ✓ fixTestStep(build-challenge, undefined) is undefined 0ms
     ✓ gatedCheckStep(build-plan-gaps-remediate) is build-plan-verify: only a loop with a gate has one 0ms
     ✓ gatedCheckStep(build-plan-gaps-remediate-holistic) is build-plan-verify-holistic: only a loop with a gate has one 0ms
     ✓ gatedCheckStep(build-failure-diagnose) is undefined: only a loop with a gate has one 0ms
     ✓ gatedCheckStep(debug-failure-diagnose) is undefined: only a loop with a gate has one 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/loops.test.ts > loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance
AssertionError: verify owner PASS 1: expected 'pause' to be 'continue' // Object.is equality

Expected: "continue"
Received: "pause"

 ❯ .bkit/core/engine/commands/workflow/loops.test.ts:177:83
    175|         f.step("build-decision", { route: routes[by], artifacts: [file…
    176|         f.gate(loop, verdict);
    177|         expect((await f.next(loop)).json.next, `${loop} ${by} ${verdic…
       |                                                                                   ^
    178|       }
    179|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 22 passed (23)
   Start at  21:21:04
   Duration  5.24s (tests 96%, import 2%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rmkF5v/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
