Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 2

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | vacuous | passed |
| 24 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | vacuous | passed |
| 25 | `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" | taken-over | passed |
| 26 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" | taken-over | passed |

## Gaps

None.

## Taken over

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

- Task 23 `.bkit/core/engine/commands/workflow/status.test.ts` "decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
- Task 24 `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-build.md exit 81 re-run outranks every step route Else" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
