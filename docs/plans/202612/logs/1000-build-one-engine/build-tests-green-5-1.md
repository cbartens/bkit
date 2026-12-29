Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |
| 21 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | taken-over | passed |
| 22 | `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 20 `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" — taken over from Task 17; changed hands and passes after the rewrite: not proven failing, and never a gap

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
  +        const attemptLabels: Record<string, string> = { verify: "Verify", holistic: "Holistic" };
           const file = f.report(
             "build-decision-1-1.md",
  -          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}`,
  +          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}${attemptLabels[loop]} attempt: ${attempt}\n`,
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

- Task 21 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps", async () => {
  -    const retry = fixture({ pause: pauseText({ from: "holistic", loop: "Try again — progress" }) });
  +    const retry = fixture({
  +      pause: pauseText({
  +        from: "holistic",
  +        headers: ["Holistic attempt: 1", "Source changed: false"],
  +        loop: "Try again — progress",
  +      }),
  +    });
       const result = await retry.route();
       expect(result.code, result.err).toBe(0);
       expect(result.json).toMatchObject({
         route: "retry",
         step: "build-plan-gaps-remediate-holistic",
         number: 9,
         subStep: 1,
       });
  +    const attemptLabels = { verify: "Verify", holistic: "Holistic" };
       for (const [from, number, subStep] of [
         ["verify", 8, 7],
         ["holistic", 10, 4],
       ] as const) {
         const f = fixture({
           pause: pauseText({
             from,
  -          headers: ["Source changed: false", "Gate: FAIL"],
  +          headers: [`${attemptLabels[from]} attempt: 1`, "Source changed: false", "Gate: FAIL"],
             loop: "Try again — progress",
           })
             .replace(/^Decision:.*\n/gm, "")
             .replace("Status: DECIDED", "Status: OPEN"),
         });
         const rerun = await f.route("--rerun");
         expect(rerun.code, rerun.err).toBe(0);
         expect(rerun.json).toMatchObject({ number, subStep });
         expect(f.allowances()).toEqual([]);
   
         const counted = fixture({
  -        pause: `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n`,
  +        pause: `Question: CHALLENGE\nFrom: ${from}\nGroup: 1\n${attemptLabels[from]} attempt: 1\n`,
           verified: (sha) => [
             rowOf("build-plan-verify", 1, sha, { group: 1, failures: 0 }),
             rowOf("build-plan-verify-holistic", 2, sha, { failures: 0 }),
           ],
         });
         const baseCheck = path.join(counted.root, "base-check.json");
         fs.writeFileSync(
           baseCheck,
           JSON.stringify({
             verdict: "none",
             reason: null,
             base: counted.sha,
             source: "local",
             failing: 3,
             baseRed: 0,
             branch: 3,
             undetermined: 0,
             cases: [],
             adopt: false,
           }),
         );
         const counts = await run(
           [
             "decisions",
             "counts",
             `--decision=${counted.file}`,
             `--file=${counted.status}`,
             `--loop=${from}`,
             "--group=1",
             "--attempt=1",
             "--max=2",
             `--base-check=${baseCheck}`,
           ],
           counted.root,
         );
         expect(counts.code, counts.err).toBe(0);
         expect(counts.json).toMatchObject({ gateRerun: true, rerunFrom: from });
         const resumed = await run(
           ["status", "resume", "--workflow=build", `--file=${counted.status}`],
           counted.root,
         );
         expect(resumed.code, resumed.err).toBe(0);
         expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
         expect(counted.allowances()).toEqual([]);
       }
     });
  ```

- Task 22 `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" — taken over from Task 15; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("latest matching repair supersedes a gate rerun in both build loops", async () => {
     const groupHeaders: Record<string, string> = { verify: "Group: 1\n", holistic: "" };
     for (const loop of ["verify", "holistic"] as const) {
       for (const by of ["rerun", "owner"] as const) {
         for (const [rerunVerdict, fixed, changed, wanted] of [
           ["FAIL", "1", true, "continue"],
           ["PASS", "1", true, "continue"],
           ["PASS", "0", true, "pause"],
           ["FAIL", "1", false, "pause"],
         ] as const) {
           const f = fixture();
           f.check(loop, "FAIL");
           f.gate(loop, "FAIL");
           answerRerun(f, loop, by, groupHeaders[loop]!, rerunVerdict);
           f.step(fixMode[loop]!.step, {
             attempt: 1,
             ...fixMode[loop]!.group,
             artifacts: [f.report("fix.md", `Verdict: PASS\n${fixedHeader[fixed]}`)],
           });
           commitChange(f, changed);
           const label = `${loop} ${by} rerun ${rerunVerdict} Fixed ${fixed} changed ${changed}`;
           expect((await f.next(loop)).json.next, label).toBe(wanted);
         }
       }
     }
     const foreign = fixture();
     foreign.check("verify", "FAIL");
     foreign.gate("verify", "FAIL");
     answerRerun(foreign, "verify", "owner", "Group: 2\n", "PASS");
     expect((await foreign.next("verify")).json.next, "a rerun decided for another group").toBe("fix");
   });
  ```

