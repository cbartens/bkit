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
| 10 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values" | taken-over | passed |
| 11 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists" | red | passed |
| 12 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate" | taken-over | passed |
| 13 | `.bkit/core/engine/tools/instructions.test.ts` "every clause reaches the cut-off of one surface it applies to" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "the removed clauses stay on record, and the cut-off skips them" | red | passed |
| 14 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | red | passed |

## Gaps

None.

## Taken over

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

