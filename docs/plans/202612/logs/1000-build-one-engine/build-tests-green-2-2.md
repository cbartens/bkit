Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" | taken-over | passed |
| 7 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" | taken-over | passed |
| 8 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | lint | passed |
| 17 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |

## Gaps

None.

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

- Task 8 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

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
  -        f.check(loop, "FAIL");
  -        f.gate(loop, "FAIL");
  +        const priorRepair: Record<string, () => void> = {
  +          verify: () => {},
  +          holistic: () => {
  +            f.check("holistic", "FAIL");
  +            f.step("build-plan-gaps-remediate-holistic", {
  +              attempt: 1,
  +              artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 1\n")],
  +            });
  +          },
  +        };
  +        priorRepair[loop]!();
  +        const attempts: Record<string, number> = { verify: 1, holistic: 2 };
  +        const attempt = attempts[loop]!;
  +        f.check(loop, "FAIL", 1, { attempt });
  +        const gateSteps: Record<string, string> = {
  +          verify: "build-group-gate-1",
  +          holistic: "build-holistic-gate",
  +        };
  +        f.row("test-run", {
  +          step: gateSteps[loop],
  +          verdict: "FAIL",
  +          failures: 1,
  +          attempt,
  +          failedTests: ["a.test.ts > fails"],
  +        });
  +        const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
           const file = f.report(
             "build-decision-1-1.md",
  -          `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
  +          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}`,
           );
           f.row("decision-counts", {
             file,
             sourceChanged: false,
             gate: "FAIL",
             loop: {
               title: "Verify",
  -            options: ["Try again", "Decide"],
  +            options: ["Try again", "Stop"],
               recommended: "Try again",
               reason: "progress",
             },
           });
           f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
           const routes: Record<string, string> = { rerun: loop, owner: "retry" };
           f.step("build-decision", { route: routes[by], artifacts: [file] });
  -        f.gate(loop, verdict);
  +        const failures = { PASS: 0, FAIL: 1 };
  +        f.row("test-run", {
  +          step: gateSteps[loop],
  +          verdict,
  +          failures: failures[verdict],
  +          attempt,
  +          failedTests: ["a.test.ts > fails"],
  +        });
           expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
         }
       }
     }
   });
  ```

- Task 17 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" — taken over from Task 8; changed hands and passes after the rewrite: not proven failing, and never a gap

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
           const priorRepair: Record<string, () => void> = {
             verify: () => {},
             holistic: () => {
               f.check("holistic", "FAIL");
               f.step("build-plan-gaps-remediate-holistic", {
                 attempt: 1,
                 artifacts: [f.report("fix.md", "Verdict: PASS\nFixed: 1\n")],
               });
             },
           };
           priorRepair[loop]!();
           const attempts: Record<string, number> = { verify: 1, holistic: 2 };
           const attempt = attempts[loop]!;
           f.check(loop, "FAIL", 1, { attempt });
           const gateSteps: Record<string, string> = {
             verify: "build-group-gate-1",
             holistic: "build-holistic-gate",
           };
           f.row("test-run", {
             step: gateSteps[loop],
             verdict: "FAIL",
             failures: 1,
             attempt,
             failedTests: ["a.test.ts > fails"],
           });
           const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
           const file = f.report(
             "build-decision-1-1.md",
             `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}`,
           );
           f.row("decision-counts", {
             file,
             sourceChanged: false,
             gate: "FAIL",
             loop: {
               title: "Verify",
               options: ["Try again", "Stop"],
               recommended: "Try again",
               reason: "progress",
             },
           });
           f.row("decision-answer", { file, q: 1, by, answer: "Try again — progress" });
           const routes: Record<string, string> = { rerun: loop, owner: "retry" };
           f.step("build-decision", { route: routes[by], artifacts: [file] });
           const failures = { PASS: 0, FAIL: 1 };
           f.row("test-run", {
             step: gateSteps[loop],
             verdict,
             failures: failures[verdict],
             attempt,
             failedTests: ["a.test.ts > fails"],
           });
           expect((await f.next(loop)).json.next, `${loop} ${by} ${verdict} ${max}`).toBe(next);
         }
       }
     }
   });
  ```


## Unproven

- Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" — the tests step left it as `lint`, not red; the owner answers it at the end of the build
