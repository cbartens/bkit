Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 6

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
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" | red | passed |
| 1 | `.bkit/core/engine/commands/conventions.test.ts` "registered commands include bkit loops next with workflow conventions" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume suppresses gate rerun during verification recovery" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume reruns the gate after a lone rerun answer before build-decision finish" | changed | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/step-table.test.ts` "resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision parses Holistic attempt from a holistic pause header for gateRerun resume" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route recovers missing verification commits without an allowance or tick" | passed-accepted | passed |
| 3 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision preserves same-attempt holistic pauses and same-second headerless pauses" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` "bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff" | taken-over | passed |
| 7 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows" | taken-over | passed |
| 8 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |
| 9 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | lint | passed |
| 17 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" | taken-over | passed |
| 11 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | taken-over | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "every clause reaches the cut-off of one surface it applies to" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "the removed clauses stay on record, and the cut-off skips them" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix progress includes intermediate commits since the preceding step" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix comparison errors survive an empty diff and Fixed 0" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "only tests pause early on stuck or worse progress" | passed-accepted | passed |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "repeatLine preserves the Repeat tests prefix and ordered names across resume" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan review clears a stale loop before entering Decision Pause" | passed-accepted | passed |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests" | passed-accepted | passed |
| 15 | `.bkit/core/engine/checks/status-holes.test.ts` "holistic Step 9 replay accounts for both remediation branches" | passed-accepted | passed |
| 19 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check refuses a verify or holistic pause without its attempt line" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/loops.test.ts` "loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance" | taken-over | passed |
| 21 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" | taken-over | passed |
| 22 | `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" | taken-over | passed |
| 23 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | vacuous | passed |
| 24 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | vacuous | passed |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | taken-over | passed |
| 26 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | taken-over | passed |
| 27 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop" | changed | passed |
| 28 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` "bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open" | changed | passed |
| 30 | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` "bkit-auto Commands bullet routes no exit 80 to gh MCP fallback" | red | passed |

## Gaps

None.

## Test exceptions

- Task 15 — honoured; cleared nothing

## Already landed

- Task 3 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route recovers missing verification commits without an allowance or tick" — passed at the group's red, and the tests step accepted it: decisions.ts:1796 already returns recovery before allowances and task ticking for these persisted cases; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix progress includes intermediate commits since the preceding step" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix comparison errors survive an empty diff and Fixed 0" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "only tests pause early on stuck or worse progress" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/commands/workflow/loops.test.ts` "repeatLine preserves the Repeat tests prefix and ordered names across resume" — passed at the group's red, and the tests step accepted it: already written and green on the branch (Q78 manual repair landed); left unchanged; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" — passed at the group's red, and the tests step accepted it: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan review clears a stale loop before entering Decision Pause" — passed at the group's red, and the tests step accepted it: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset; no red is due
- Task 15 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests" — passed at the group's red, and the tests step accepted it: bkit-build.md Step 9 already hands GATE_COMMAND only on FAIL and Step 14 already re-runs Step 12; no red is due
- Task 15 `.bkit/core/engine/checks/status-holes.test.ts` "holistic Step 9 replay accounts for both remediation branches" — passed at the group's red, and the tests step accepted it: Step 9 already carries both finish keys and the contract replay is clean for each branch; no red is due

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
  +        const attemptLabels: Record<string, string> = { verify: "Verify", holistic: "Holistic" };
           const file = f.report(
             "build-decision-1-1.md",
  -          `Question: CHALLENGE\nFrom: ${loop}\nGroup: 1\nSource changed: false\nGate: FAIL\n\n**Q1 — Verify loop:** another round?\nA) Try again — retry\nB) Decide — decide\nRecommended: A) Try again — step 3: progress\n`,
  +          `Question: CHALLENGE\nFrom: ${loop}\n${groupHeaders[loop]}${attemptLabels[loop]} attempt: ${attempt}\n`,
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

- Task 10 `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values", () => {
     const text = workflow("build");
     for (const number of [8, 9, 10, 12]) {
       const body = stepBody(text, new RegExp(`Step ${number} —`));
       expect(body).toMatch(/loops next/);
       expect(body).not.toMatch(
         /counters route|status route[^\n]*--require=(?:verdict|repeat-tests|loosened|scope)/,
       );
  -    expect(body).not.toMatch(
  +    const routing = body.slice(body.lastIndexOf('"{BKIT}" loops next'));
  +    expect(routing).toContain("Route on `LOOP_NEXT`:");
  +    expect(routing).not.toMatch(
         /\*\*If\*\*[^\n]*(?:VERIFY_VERDICT|HOLISTIC_VERDICT|GATE_VERDICT|LIMIT_EXCEEDED|REPEAT_TESTS)/,
       );
  +    expect(body).toContain("Code failure: `NEXT_STEP` = `/bkit-debug {FID}`");
     }
  +  const verify = stepBody(text, /Step 8 —/);
  +  expect(verify).toMatch(/\*\*If\*\* `VERIFY_VERDICT` = PASS → list the plan's groups/);
  +  expect(verify).toContain("tests plan-check");
  +  expect(verify.indexOf("tests plan-check")).toBeLessThan(verify.indexOf("loops next"));
  +  expect(verify).toContain("printed `groups` hold a group numbered above `GROUP`");
     const fixes = stepBody(text, /Step 9 —/);
     expect(fixes).toContain("--step=build-plan-gaps-remediate ");
     expect(fixes).toContain("--step=build-plan-gaps-remediate-holistic ");
     expect(fixes).toContain("--number=9");
     expect(fixes).toContain('--who="{HELPER_WHO}"');
  -  expect(fixes).toContain("Code failure: NEXT_STEP");
  -  expect(fixes).toContain("APPROVED_SENSITIVE");
  +  expect(fixes.match(/steps finish[^\n]*--number=9/g)).toHaveLength(2);
     expect(fixes).toMatch(
       /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*(?:\n[^\n]*){0,4}Read:[^\n]*sensitive-file/,
     );
  +  const failureFix = stepBody(text, /Step 14 —/);
  +  expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
  +  expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
  +  expect(failureFix).toContain("owner-answered `Fix now` `Sensitive files`");
  +  expect(failureFix).toContain("build-decision-{RUN}-*.md");
  +  expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
   });
  ```

- Task 11 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" — taken over from Task 4; recorded `red` after the rewrite

  ````diff
   it("bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists", () => {
     const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
     expect(text.match(/exit 81[^\n]*end turn[^\n]*re-run/g)).toHaveLength(1);
  -  const start = text.search(/^### .*Step 1 —/m);
  +  const start = text.search(/^## .*Step 1 —/m);
     expect(start).toBeGreaterThan(0);
     expect(text.slice(0, start)).toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
     expect(text.slice(start)).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
     const greenRoutes = [...text.matchAll(/tests green[^\n]*\n\s*```([\s\S]*?)(?=\n\d+\.|\n###)/g)];
     expect(greenRoutes).toHaveLength(2);
     for (const route of greenRoutes) expect(route[1]).not.toMatch(/exit >= 2/);
  +  const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
  +  expect(sites).toHaveLength(9);
  +  for (const site of sites) {
  +    expect(site.route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
  +    expect(site.route).not.toMatch(/exit >= 2/);
  +  }
     const catalog = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf8");
     expect(catalog).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
     expect(catalog).toContain("1-minute");
     expect(catalog).toContain("tests red");
     expect(catalog).toContain("tests green");
   });
  ````

- Task 12 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate", async () => {
  -  for (const loop of ["verify", "holistic"]) {
  +  for (const [loop, step, base] of [
  +    ["verify", "build-group-gate-1", "group"],
  +    ["holistic", "build-holistic-gate", "feature-base"],
  +  ] as const) {
       const f = loopFixture();
       try {
         f.check(loop, "FAIL");
         f.gate(loop, "FAIL");
         const result = await f.next(loop);
         expect(result.code, result.err).toBe(0);
  -      expect(String(result.json.gateCommand)).toContain("/opt/test/bkit");
  -      expect(String(result.json.gateCommand)).toContain("tests run");
  -      const names: Record<string, string> = { verify: "Group gate", holistic: "Holistic gate" };
  -      expect(String(result.json.gateCommand)).toContain(names[loop]);
  +      const words = String(result.json.gateCommand)
  +        .match(/(?:'[^']*'|[^\s'])+/g)!
  +        .map((word) => word.replaceAll("'", ""));
  +      expect(words.slice(0, 3)).toEqual(["/opt/test/bkit", "tests", "run"]);
  +      const flags = parseFlags(
  +        words.slice(3),
  +        COMMANDS.find((command) => command.noun === "tests")!.verbs.run!.flags,
  +      );
  +      const bases = { group: f.sha, "feature-base": "feature-base" };
  +      expect(flags).toEqual({
  +        gate: ["bkit:gate:static-unit"],
  +        workflow: "build",
  +        step: `${step}-fix`,
  +        attempt: "1",
  +        file: f.file,
  +        log: path.join(f.logs, `${step}-1-fix.log`),
  +        changedSince: bases[base],
  +        sincePassOf: `${step},${step}-fix`,
  +      });
         const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
  -      expect(text).toMatch(/Invoke `@bkit-build-plan-gaps-remediate`[\s\S]*?\{GATE_COMMAND\}/);
  +      const context = text.match(
  +        /Invoke `@bkit-build-plan-gaps-remediate`[^\n]*\n\s*Context: ([^\n]+)/,
  +      )![1]!;
  +      expect(context).toContain(
  +        "supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic",
  +      );
  +      expect(context).toContain("`GATE_VERDICT` = FAIL");
       } finally {
         f.cleanup();
       }
     }
   });
  ```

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

- Task 25 `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" — taken over from Task 23; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer", async () => {
     const cases = [
       { from: "verify", step: "build-plan-verify", subStep: 7 },
       { from: "holistic", step: "build-plan-verify-holistic", subStep: 4 },
     ];
     for (const { from, step, subStep } of cases) {
       const f = loopFixture();
       dirs.push(f.root);
       f.check(from, "PASS", 0);
       f.gate(from, "FAIL");
       const decision = f.report("build-decision-1-1.md", recoveryPause(from));
       f.row("decision-counts", {
         file: decision,
         sourceChanged: false,
         gate: "FAIL",
         loop: {
           title: "Verify",
           options: ["Try again", "Stop"],
           recommended: "Try again",
           reason: "step 3: progress",
         },
       });
       f.git("add", ".");
       f.git(
         "-c",
         "user.name=test",
         "-c",
         "user.email=test@example.invalid",
         "commit",
         "-qm",
         "verify",
       );
       const args = ["decisions", "route", `--file=${path.join(f.root, decision)}`, "--rerun"];
       const first = await f.command(args);
       expect(first.code, first.err).toBe(0);
       const answersAfterFirst = fs.readFileSync(f.file, "utf8").split('"decision-answer"').length;
       const resumed = await f.command(["status", "resume", "--workflow=build", `--file=${f.file}`]);
       expect(resumed.code, resumed.err).toBe(0);
       expect(resumed.json).toMatchObject({ gateRerun: true, rerunFrom: from });
       const second = await f.command(args);
       expect(second.code, second.err).toBe(0);
       expect(second.json).toMatchObject({
         route: from,
         record: from,
         step,
         subStep,
         gateRerun: true,
       });
       const persisted = fs.readFileSync(f.file, "utf8");
       expect(persisted.split('"decision-answer"').length).toBe(answersAfterFirst);
       expect(persisted).not.toContain('"step":"build-decision"');
       expect(persisted).not.toContain('"type":"allowance-granted"');
     }
   });
  ```

- Task 26 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
   it("bkit-build.md exit 81 re-run outranks every step route Else", () => {
     const text = fs.readFileSync(path.join(WORKFLOWS_DIR, "bkit-build.md"), "utf8");
     const commands = text.split("\n").find((line) => line.startsWith("- **Commands:**"));
     expect(commands, "header Commands bullet").toBeDefined();
     const rule = commands!.slice(commands!.indexOf("exit 81"));
     expect(rule).toMatch(/end turn[^\n]*re-run/);
     expect(rule).toMatch(/(?:before|outranks?|precedes?|ahead of|takes precedence)[^\n]*Route/i);
     expect(rule).toMatch(/Else/);
     const sites = commandRoutes(text, /tests (?:run|red|green)\b|branches push\b/);
     const withElse = sites.filter(({ route }) => /\*\*Else\*\* → \*\*Failure Path\*\*/.test(route));
     expect(withElse).toHaveLength(9);
     for (const { route } of withElse) {
       expect(route).not.toMatch(/exit 81[^\n]*end turn[^\n]*re-run/);
     }
   });
  ```


## Unproven

- Task 2 `.bkit/core/engine/commands/workflow/status.test.ts` "status resume reruns the gate after a lone rerun answer before build-decision finish" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 9 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps" — the tests step left it as `lint`, not red; the owner answers it at the end of the build
- Task 23 `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 24 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 27 `.bkit/core/engine/commands/workflow/status.test.ts` "status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
- Task 29 `.bkit/core/engine/commands/workflow/status.test.ts` "status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open" — the test's lines changed after its recorded red without an approved takeover or TEST EXCEPTION; the owner answers it at the end of the build
